'use client';

import { useState, useMemo, useEffect } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ALGORITHMS } from '@/lib/algorithmData';
import { AlgorithmMeta, AlgorithmCategory } from '@/types';
import { motion, AnimatePresence } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { setBookmarks, toggleBookmark } from '@/store/slices/bookmarksSlice';
import { RootState } from '@/store';
import { Search, X, Bookmark, BookmarkCheck, Clock, Cpu, ChevronDown, ChevronUp } from 'lucide-react';
import { COMPLEXITY_COLORS, DIFFICULTY_COLORS } from '@/lib/utils';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

const CATEGORIES: { id: AlgorithmCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'sorting', label: 'Sorting' },
  { id: 'searching', label: 'Searching' },
  { id: 'graph', label: 'Graph' },
  { id: 'tree', label: 'Tree' },
];

function AlgorithmCard({ algo, expanded, onToggle }: {
  algo: AlgorithmMeta;
  expanded: boolean;
  onToggle: () => void;
}) {
  const dispatch = useDispatch();
  const bookmarks = useSelector((s: RootState) => s.bookmarks.bookmarkedIds);
  const isBookmarked = bookmarks.includes(algo.id);
  const { user } = useAuth();

  const onToggleBookmark = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    dispatch(toggleBookmark(algo.id));
    if (!user) return;
    await fetch('/api/user/bookmarks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ algorithmId: algo.id }),
    });
  };

  return (
    <motion.div layout style={{
      background: 'var(--bg-surface)', border: '1px solid var(--border)',
      borderRadius: '14px', overflow: 'hidden',
      transition: 'border-color 0.2s',
    }}>
      {/* Header */}
      <div
        onClick={onToggle}
        style={{
          padding: '20px 24px', cursor: 'pointer',
          display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px',
        }}
      >
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px', flexWrap: 'wrap' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>{algo.name}</h3>
            <span className={DIFFICULTY_COLORS[algo.difficulty]} style={{
              fontSize: '0.7rem', fontWeight: 600, padding: '2px 8px',
              borderRadius: '5px', border: '1px solid',
            }}>{algo.difficulty}</span>
            <span style={{
              fontSize: '0.7rem', fontWeight: 500, padding: '2px 8px',
              borderRadius: '5px', background: 'var(--bg-elevated)',
              border: '1px solid var(--border)', color: 'var(--text-muted)',
              textTransform: 'capitalize',
            }}>{algo.category}</span>
          </div>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{algo.description}</p>

          {/* Complexity pills */}
          <div style={{ display: 'flex', gap: '8px', marginTop: '10px', flexWrap: 'wrap' }}>
            <ComplexityPill label="Avg" value={algo.timeComplexity.average} icon={<Clock size={10} />} />
            <ComplexityPill label="Space" value={algo.spaceComplexity} icon={<Cpu size={10} />} />
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
          <button
            onClick={onToggleBookmark}
            style={{
              width: 32, height: 32, borderRadius: '8px',
              border: '1px solid var(--border)', background: 'var(--bg-elevated)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', color: isBookmarked ? 'var(--accent-amber)' : 'var(--text-muted)',
            }}
          >
            {isBookmarked ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
          </button>
          <div style={{ color: 'var(--text-muted)' }}>
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </div>
        </div>
      </div>

      {/* Expanded detail */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{ borderTop: '1px solid var(--border)', overflow: 'hidden' }}
          >
            <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Complexity table */}
              <div>
                <h4 style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '10px' }}>Time Complexity</h4>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  {(['best', 'average', 'worst'] as const).map(k => (
                    <div key={k} style={{ background: 'var(--bg-elevated)', borderRadius: '8px', padding: '10px 14px', border: '1px solid var(--border)', flex: 1, minWidth: '80px' }}>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '4px', textTransform: 'capitalize' }}>{k}</div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', fontWeight: 700, color: COMPLEXITY_COLORS[algo.timeComplexity[k]] || 'var(--accent-violet)' }}>
                        {algo.timeComplexity[k]}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div>
                <h4 style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' }}>About</h4>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>{algo.longDescription}</p>
              </div>

              {/* Pseudocode */}
              <div>
                <h4 style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' }}>Pseudocode</h4>
                <pre style={{
                  fontFamily: 'var(--font-mono)', fontSize: '0.8rem', lineHeight: 1.6,
                  background: 'var(--bg-overlay)', borderRadius: '8px', padding: '16px',
                  border: '1px solid var(--border)', color: 'var(--accent-violet)',
                  overflowX: 'auto', whiteSpace: 'pre-wrap', margin: 0,
                }}>{algo.pseudocode}</pre>
              </div>

              {/* Use cases */}
              <div>
                <h4 style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' }}>Use Cases</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {algo.useCases.map(uc => (
                    <span key={uc} style={{
                      fontSize: '0.78rem', padding: '4px 10px', borderRadius: '6px',
                      background: 'rgba(34,211,238,0.08)', border: '1px solid rgba(34,211,238,0.15)',
                      color: 'var(--accent-cyan)',
                    }}>{uc}</span>
                  ))}
                </div>
              </div>

              {algo.prerequisites && algo.prerequisites.length > 0 && (
                <div>
                  <h4 style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' }}>Prerequisites</h4>
                  <ul style={{ margin: 0, paddingLeft: '18px', color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.6 }}>
                    {algo.prerequisites.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              )}

              {algo.commonMistakes && algo.commonMistakes.length > 0 && (
                <div>
                  <h4 style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' }}>Common Mistakes</h4>
                  <ul style={{ margin: 0, paddingLeft: '18px', color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.6 }}>
                    {algo.commonMistakes.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              )}

              {algo.deepDiveQuestions && algo.deepDiveQuestions.length > 0 && (
                <div>
                  <h4 style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' }}>Deep Dive Questions</h4>
                  <ul style={{ margin: 0, paddingLeft: '18px', color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.6 }}>
                    {algo.deepDiveQuestions.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              )}

              {/* CTA */}
              <div style={{ display: 'flex', gap: '10px' }}>
                <Link href={`/visualizer?cat=${algo.category}&algo=${algo.id}`} style={{ textDecoration: 'none' }}>
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: '6px',
                    padding: '9px 18px', borderRadius: '9px', fontSize: '0.85rem', fontWeight: 600,
                    background: 'linear-gradient(135deg, var(--accent-violet-dark), var(--accent-violet))',
                    color: 'white', cursor: 'pointer',
                  }}>⚡ Visualize</div>
                </Link>
                <Link href={`/playground?template=${algo.id}`} style={{ textDecoration: 'none' }}>
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: '6px',
                    padding: '9px 18px', borderRadius: '9px', fontSize: '0.85rem', fontWeight: 600,
                    background: 'var(--bg-elevated)', border: '1px solid var(--border)',
                    color: 'var(--text-secondary)', cursor: 'pointer',
                  }}>💻 Code</div>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function ComplexityPill({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '5px',
      padding: '3px 10px', borderRadius: '5px',
      background: 'var(--bg-elevated)', border: '1px solid var(--border)',
      fontSize: '0.75rem', color: 'var(--text-muted)',
    }}>
      {icon}
      <span style={{ color: 'var(--text-muted)' }}>{label}:</span>
      <span style={{ fontFamily: 'var(--font-mono)', color: COMPLEXITY_COLORS[value] || 'var(--text-secondary)', fontWeight: 600 }}>{value}</span>
    </div>
  );
}

export default function ExplorerPage() {
  const dispatch = useDispatch();
  const { user } = useAuth();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<AlgorithmCategory | 'all'>('all');
  const [difficulty, setDifficulty] = useState<AlgorithmMeta['difficulty'] | 'all'>('all');
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    const loadBookmarks = async () => {
      try {
        const res = await fetch('/api/user/bookmarks');
        const data = await res.json();
        if (res.ok && Array.isArray(data.bookmarks)) {
          dispatch(setBookmarks(data.bookmarks));
        }
      } catch {
        // Ignore; keep local state fallback
      }
    };
    loadBookmarks();
  }, [dispatch, user]);

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    ALGORITHMS.forEach((algo) => algo.tags.forEach((tag) => tags.add(tag)));
    return Array.from(tags).sort();
  }, []);

  const filtered = useMemo(() => {
    return ALGORITHMS.filter(a => {
      const matchCat = category === 'all' || a.category === category;
      const matchDifficulty = difficulty === 'all' || a.difficulty === difficulty;
      const matchTag = selectedTag === 'all' || a.tags.includes(selectedTag);
      const q = query.toLowerCase();
      const textBlob = [
        a.name,
        a.description,
        a.longDescription,
        ...(a.prerequisites ?? []),
        ...(a.commonMistakes ?? []),
        ...(a.whenToUse ?? []),
        ...(a.whenNotToUse ?? []),
        ...(a.deepDiveQuestions ?? []),
      ].join(' ').toLowerCase();
      const matchQ = !q || textBlob.includes(q) || a.tags.some(t => t.includes(q));
      return matchCat && matchDifficulty && matchTag && matchQ;
    });
  }, [query, category, difficulty, selectedTag]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }} className="mesh-bg">
      <Navbar />
      <div style={{ flex: 1, paddingTop: '80px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '32px 24px' }}>
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '32px' }}>
            <h1 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '6px' }}>
              Algorithm <span className="gradient-text">Explorer</span>
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Search and deep-dive into any algorithm — complexity, pseudocode, use cases, and more.
            </p>
          </motion.div>

          {/* Search + Filter */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, position: 'relative', minWidth: '200px' }}>
              <Search size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search algorithms..."
                style={{
                  width: '100%', padding: '11px 40px 11px 36px',
                  background: 'var(--bg-surface)', border: '1px solid var(--border)',
                  borderRadius: '10px', color: 'var(--text-primary)',
                  fontSize: '0.9rem', outline: 'none',
                  fontFamily: 'var(--font-sans)',
                }}
              />
              {query && (
                <button onClick={() => setQuery('')} style={{
                  position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)',
                }}>
                  <X size={14} />
                </button>
              )}
            </div>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {CATEGORIES.map(({ id, label }) => (
                <button key={id} onClick={() => setCategory(id)}
                  style={{
                    padding: '9px 16px', borderRadius: '9px', fontSize: '0.82rem', fontWeight: 600,
                    border: category === id ? '1px solid rgba(167,139,250,0.4)' : '1px solid var(--border)',
                    background: category === id ? 'rgba(167,139,250,0.12)' : 'var(--bg-elevated)',
                    color: category === id ? 'var(--accent-violet)' : 'var(--text-secondary)',
                    cursor: 'pointer', transition: 'all 0.15s',
                  }}>
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '10px',
            marginBottom: '18px',
            padding: '12px',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border)',
            borderRadius: '10px',
          }}>
            <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Difficulty
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as AlgorithmMeta['difficulty'] | 'all')}
                style={{ background: 'var(--bg-elevated)', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '8px' }}
              >
                <option value="all">All levels</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </label>

            <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Focus Tag
              <select
                value={selectedTag}
                onChange={(e) => setSelectedTag(e.target.value)}
                style={{ background: 'var(--bg-elevated)', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '8px' }}
              >
                <option value="all">All tags</option>
                {allTags.map((tag) => (
                  <option key={tag} value={tag}>{tag}</option>
                ))}
              </select>
            </label>
          </div>

          {/* Results count */}
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
            {filtered.length} algorithm{filtered.length !== 1 ? 's' : ''} found
          </div>

          {/* Algorithm list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {filtered.map((algo, i) => (
              <motion.div key={algo.id}
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                <AlgorithmCard
                  algo={algo}
                  expanded={expandedId === algo.id}
                  onToggle={() => setExpandedId(expandedId === algo.id ? null : algo.id)}
                />
              </motion.div>
            ))}

            {filtered.length === 0 && (
              <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
                <div style={{ fontSize: '2rem', marginBottom: '12px' }}>🔍</div>
                <div style={{ fontSize: '1rem', fontWeight: 600 }}>No algorithms found</div>
                <div style={{ fontSize: '0.85rem', marginTop: '4px' }}>Try a different search term</div>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
