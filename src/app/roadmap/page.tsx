'use client';

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { motion } from 'framer-motion';

const ROADMAP = [
  {
    phase: 'Phase 1 - Foundations',
    goals: ['Arrays, Strings, Hashing', 'Big-O intuition', 'Two pointers + sliding window'],
  },
  {
    phase: 'Phase 2 - Core Structures',
    goals: ['Stack/Queue', 'Linked List', 'Trees and BST basics', 'Binary Search patterns'],
  },
  {
    phase: 'Phase 3 - Intermediate',
    goals: ['Recursion + Backtracking', 'Heap/Priority Queue', 'Greedy patterns', 'Graph traversal BFS/DFS'],
  },
  {
    phase: 'Phase 4 - Advanced',
    goals: ['Shortest path', 'Dynamic Programming', 'Union-Find', 'Segment Tree/Fenwick Tree'],
  },
];

export default function RoadmapPage() {
  return (
    <div className="mesh-bg" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <div style={{ flex: 1, paddingTop: '80px' }}>
        <div style={{ maxWidth: '980px', margin: '0 auto', padding: '32px 24px' }}>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '20px' }}>
            <h1 style={{ fontSize: 'clamp(1.7rem, 3.5vw, 2.4rem)', fontWeight: 800, marginBottom: '6px' }}>
              DSA <span className="gradient-text">Mastery Roadmap</span>
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              A large structured path to prepare for interviews and advanced engineering problem solving.
            </p>
          </motion.div>

          <div style={{ display: 'grid', gap: '12px' }}>
            {ROADMAP.map((row, idx) => (
              <motion.section
                key={row.phase}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08 }}
                style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '16px' }}
              >
                <h3 style={{ margin: 0, marginBottom: '8px', fontSize: '1rem' }}>{row.phase}</h3>
                <ul style={{ margin: 0, paddingLeft: '18px', color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '0.9rem' }}>
                  {row.goals.map((goal) => <li key={goal}>{goal}</li>)}
                </ul>
              </motion.section>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
