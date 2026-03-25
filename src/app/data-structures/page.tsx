'use client';

import { useMemo, useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { DATA_STRUCTURES, DataStructureItem } from '@/lib/dataStructuresData';
import { motion } from 'framer-motion';

const FAMILIES: Array<DataStructureItem['family'] | 'all'> = ['all', 'linear', 'non-linear', 'hashing', 'advanced'];

export default function DataStructuresPage() {
  const [query, setQuery] = useState('');
  const [family, setFamily] = useState<DataStructureItem['family'] | 'all'>('all');

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return DATA_STRUCTURES.filter((d) => {
      const familyOk = family === 'all' || d.family === family;
      const text = `${d.name} ${d.description} ${d.useCases.join(' ')}`.toLowerCase();
      return familyOk && (!q || text.includes(q));
    });
  }, [query, family]);

  return (
    <div className="mesh-bg" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <div style={{ flex: 1, paddingTop: '80px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '32px 24px' }}>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '22px' }}>
            <h1 style={{ fontSize: 'clamp(1.7rem, 3.5vw, 2.4rem)', fontWeight: 800, marginBottom: '6px' }}>
              Data Structures <span className="gradient-text">Knowledge Hub</span>
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Learn core and advanced data structures with operations, use cases, and pitfalls.
            </p>
          </motion.div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '16px' }}>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search data structures..."
              style={{ flex: 1, minWidth: '220px', padding: '10px 12px', borderRadius: '10px', border: '1px solid var(--border)', background: 'var(--bg-surface)', color: 'var(--text-primary)' }}
            />
            {FAMILIES.map((f) => (
              <button
                key={f}
                onClick={() => setFamily(f)}
                style={{
                  padding: '8px 12px',
                  borderRadius: '8px',
                  border: family === f ? '1px solid rgba(167,139,250,0.5)' : '1px solid var(--border)',
                  background: family === f ? 'rgba(167,139,250,0.14)' : 'var(--bg-elevated)',
                  color: family === f ? 'var(--accent-violet)' : 'var(--text-secondary)',
                  cursor: 'pointer',
                  textTransform: 'capitalize',
                }}
              >
                {f}
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gap: '12px' }}>
            {filtered.map((item) => (
              <section key={item.id} style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
                  <h3 style={{ margin: 0, fontSize: '1rem' }}>{item.name}</h3>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'capitalize' }}>{item.family}</span>
                </div>
                <p style={{ marginTop: '8px', color: 'var(--text-secondary)', fontSize: '0.86rem' }}>{item.description}</p>

                <div style={{ marginTop: '10px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '8px' }}>
                  {item.operations.map((op) => (
                    <div key={op.name} style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: '8px', padding: '8px 10px' }}>
                      <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{op.name}</div>
                      <div style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--accent-violet)' }}>{op.time}</div>
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: '10px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <strong>Use cases:</strong> {item.useCases.join(', ')}
                </div>
                <div style={{ marginTop: '6px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <strong>Pitfalls:</strong> {item.pitfalls.join(', ')}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
