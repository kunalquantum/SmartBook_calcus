import { useState, useMemo } from 'react';
import { FORMULAS } from '@data/formulas';
import { TOPICS } from '@data/topics';
import FormulaCard from '@components/formula/FormulaCard';
import styles from './FormulaSheet.module.css';

export default function FormulaSheet() {
  const [topicFilter,   setTopicFilter]   = useState('all');
  const [chapterFilter, setChapterFilter] = useState('all');
  const [search,        setSearch]        = useState('');

  const chapters = useMemo(() => {
    if (topicFilter === 'all') return [];
    return TOPICS.find(t => t.id === topicFilter)?.chapters || [];
  }, [topicFilter]);

  const filtered = useMemo(() => FORMULAS.filter(f => {
    const topicOk   = topicFilter   === 'all' || f.topic   === topicFilter;
    const chapterOk = chapterFilter === 'all' || f.chapter === chapterFilter;
    const searchOk  = !search.trim() ||
      f.name.toLowerCase().includes(search.toLowerCase()) ||
      f.latex.toLowerCase().includes(search.toLowerCase());
    return topicOk && chapterOk && searchOk;
  }), [topicFilter, chapterFilter, search]);

  // Group by chapter for display
  const grouped = useMemo(() => {
    const map = {};
    filtered.forEach(f => {
      const key = `${f.topic}:${f.chapter}`;
      if (!map[key]) map[key] = { topic: f.topic, chapter: f.chapter, formulas: [] };
      map[key].formulas.push(f);
    });
    return Object.values(map);
  }, [filtered]);

  const getChapterLabel = (topicId, chapterId) => {
    const topic = TOPICS.find(t => t.id === topicId);
    return topic?.chapters.find(c => c.id === chapterId)?.label || chapterId;
  };

  return (
    <div className={`${styles.page} page-enter`}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Formula Sheet</h1>
          <p className={styles.sub}>{FORMULAS.length} formulas — click any card to expand</p>
        </div>
      </div>

      {/* Filters */}
      <div className={styles.filters}>
        {/* Search */}
        <input
          className={styles.search}
          type="search"
          placeholder="Search formulas…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          aria-label="Search formulas"
        />

        {/* Topic pills */}
        <div className={styles.pillRow}>
          {['all', ...TOPICS.map(t => t.id)].map(v => (
            <button
              key={v}
              className={`${styles.pill} ${topicFilter === v ? styles.pillActive : ''}`}
              onClick={() => { setTopicFilter(v); setChapterFilter('all'); }}
            >
              {v === 'all' ? 'All Topics' : TOPICS.find(t => t.id === v)?.label}
            </button>
          ))}
        </div>

        {/* Chapter pills (only when a topic is selected) */}
        {chapters.length > 0 && (
          <div className={styles.pillRow}>
            <button
              className={`${styles.pill} ${chapterFilter === 'all' ? styles.pillActive : ''}`}
              onClick={() => setChapterFilter('all')}
            >
              All Chapters
            </button>
            {chapters.map(ch => (
              <button
                key={ch.id}
                className={`${styles.pill} ${chapterFilter === ch.id ? styles.pillActive : ''}`}
                onClick={() => setChapterFilter(ch.id)}
              >
                {ch.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Grouped formula cards */}
      {grouped.length === 0
        ? <p className={styles.empty}>No formulas match your filters.</p>
        : grouped.map(group => (
          <section key={`${group.topic}:${group.chapter}`} className={styles.group}>
            <div className={styles.groupHead}>
              <span className={`tag ${group.topic === 'differentiation' ? 'tag-diff' : 'tag-integ'}`}>
                {group.topic === 'differentiation' ? 'Differentiation' : 'Integration'}
              </span>
              <h2 className={styles.groupTitle}>
                {getChapterLabel(group.topic, group.chapter)}
              </h2>
            </div>
            <div className={styles.grid}>
              {group.formulas.map(f => (
                <FormulaCard key={f.id} formula={f} topic={group.topic} />
              ))}
            </div>
          </section>
        ))
      }
    </div>
  );
}
