'use client';

import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SortingVisualizer } from '@/components/visualizer/SortingVisualizer';
import { GraphVisualizer } from '@/components/visualizer/GraphVisualizer';
import { TreeVisualizer } from '@/components/visualizer/TreeVisualizer';
import { useAnimationStore } from '@/store/animationStore';
import { motion } from 'framer-motion';
import { VisualizerCategory } from '@/types';

const CATEGORIES: { id: VisualizerCategory; label: string; icon: string; color: string; accent: string }[] = [
  { id: 'sorting', label: 'Sorting', icon: '⚡', color: 'rgba(167,139,250,0.1)', accent: 'var(--accent-violet)' },
  { id: 'graph', label: 'Graph', icon: '🕸️', color: 'rgba(34,211,238,0.1)', accent: 'var(--accent-cyan)' },
  { id: 'tree', label: 'Tree', icon: '🌳', color: 'rgba(251,191,36,0.1)', accent: 'var(--accent-amber)' },
];

const ALGO_INFO: Record<VisualizerCategory, { title: string; subtitle: string }> = {
  sorting: { title: 'Sorting Algorithms', subtitle: 'See how elements get compared and swapped in real time.' },
  searching: { title: 'Searching Algorithms', subtitle: 'Watch how the algorithm finds a target element.' },
  graph: { title: 'Graph Algorithms', subtitle: 'Explore graph traversal and shortest path algorithms.' },
  tree: { title: 'Tree Algorithms', subtitle: 'Visualize binary tree traversals step by step.' },
};

export default function VisualizerPage() {
  const { activeCategory, setActiveCategory, speed, setSpeed, arraySize, setArraySize } = useAnimationStore();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }} className="mesh-bg">
      <Navbar />

      <div style={{ flex: 1, paddingTop: '80px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 24px' }}>
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '28px' }}>
            <h1 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '6px' }}>
              <span className="gradient-text">Algorithm</span> Visualizer
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              {ALGO_INFO[activeCategory].subtitle}
            </p>
          </motion.div>

          <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
            {/* Left: controls sidebar */}
            <div style={{
              width: '220px', flexShrink: 0,
              display: 'flex', flexDirection: 'column', gap: '12px',
            }}>
              {/* Category selector */}
              <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: '14px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '4px' }}>Category</div>
                {CATEGORIES.map(({ id, label, icon, color, accent }) => (
                  <button key={id} onClick={() => setActiveCategory(id)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '10px',
                      padding: '10px 12px', borderRadius: '9px',
                      border: activeCategory === id ? `1px solid ${accent}40` : '1px solid transparent',
                      background: activeCategory === id ? color : 'transparent',
                      color: activeCategory === id ? accent : 'var(--text-secondary)',
                      cursor: 'pointer', fontWeight: 600, fontSize: '0.875rem',
                      textAlign: 'left', width: '100%', transition: 'all 0.15s',
                    }}>
                    <span>{icon}</span> {label}
                  </button>
                ))}
              </div>

              {/* Speed control */}
              <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: '14px', padding: '16px' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '12px' }}>Speed</div>
                <input type="range" min={50} max={1000} step={50} value={speed}
                  onChange={e => setSpeed(Number(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--accent-violet)' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                  <span>Fast</span><span>{speed}ms</span><span>Slow</span>
                </div>
              </div>

              {/* Array size (only for sorting) */}
              {activeCategory === 'sorting' && (
                <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: '14px', padding: '16px' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '12px' }}>Array Size</div>
                  <input type="range" min={10} max={60} step={5} value={arraySize}
                    onChange={e => setArraySize(Number(e.target.value))}
                    style={{ width: '100%', accentColor: 'var(--accent-violet)' }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                    <span>10</span><span>{arraySize}</span><span>60</span>
                  </div>
                </div>
              )}

              {/* Legend card */}
              <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: '14px', padding: '16px' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '10px' }}>Info</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  {ALGO_INFO[activeCategory].subtitle}
                </div>
              </div>
            </div>

            {/* Right: main visualizer */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}
                style={{
                  background: 'var(--bg-surface)', border: '1px solid var(--border)',
                  borderRadius: '16px', padding: '24px',
                  minHeight: '500px',
                }}
              >
                {activeCategory === 'sorting' && <SortingVisualizer />}
                {activeCategory === 'graph' && <GraphVisualizer />}
                {activeCategory === 'tree' && <TreeVisualizer />}
                {activeCategory === 'searching' && (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '400px', color: 'var(--text-muted)' }}>
                    Use Sorting visualizer to see Binary Search. Select BFS/DFS in Graph for search traversal.
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
