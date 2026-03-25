'use client';

import { useCallback, useRef, useState, useEffect } from 'react';
import { TreeFrame } from '@/types';
import {
  buildBST, layoutTree, flattenTree, getTreeEdges, DEFAULT_BST_VALUES,
  inorderGenerator, preorderGenerator,
} from '@/lib/algorithms/tree';
import { Play, Pause, SkipForward, RefreshCw } from 'lucide-react';

const TREE_ALGOS = [
  { id: 'inorder', label: 'Inorder' },
  { id: 'preorder', label: 'Preorder' },
];

export function TreeVisualizer() {
  const [algo, setAlgo] = useState('inorder');
  const [frame, setFrame] = useState<TreeFrame | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [done, setDone] = useState(false);
  const [speed, setSpeed] = useState(500);
  const genRef = useRef<Generator<TreeFrame> | null>(null);
  const timerId = useRef<ReturnType<typeof setTimeout> | null>(null);

  const root = buildBST(DEFAULT_BST_VALUES);
  layoutTree(root, 0, { value: 0 }, 56);
  const allNodes = flattenTree(root);
  const allEdges = getTreeEdges(root);

  // Find bounding box for viewport
  const xs = allNodes.map(n => n.x!);
  const ys = allNodes.map(n => n.y!);
  const minX = Math.min(...xs) - 35;
  const maxX = Math.max(...xs) + 35;
  const minY = Math.min(...ys) - 30;
  const maxY = Math.max(...ys) + 35;
  const W = maxX - minX;
  const H = maxY - minY;

  const reset = useCallback(() => {
    if (timerId.current) clearTimeout(timerId.current);
    const gen = algo === 'inorder' ? inorderGenerator(root) : preorderGenerator(root);
    genRef.current = gen;
    setFrame(null);
    setIsPlaying(false);
    setDone(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [algo]);

  useEffect(() => { reset(); }, [algo]);

  const step = useCallback(() => {
    if (!genRef.current) return false;
    const result = genRef.current.next();
    if (result.done) { setDone(true); setIsPlaying(false); return false; }
    setFrame(result.value);
    return true;
  }, []);

  useEffect(() => {
    if (!isPlaying) { if (timerId.current) clearTimeout(timerId.current); return; }
    const tick = () => {
      const cont = step();
      if (cont) timerId.current = setTimeout(tick, speed);
      else setIsPlaying(false);
    };
    timerId.current = setTimeout(tick, speed);
    return () => { if (timerId.current) clearTimeout(timerId.current); };
  }, [isPlaying, speed, step]);

  const getNodeStyle = (nodeId: string) => {
    if (!frame) return { fill: 'rgba(167,139,250,0.12)', stroke: '#a78bfa40', text: '#a78bfa' };
    if (frame.visiting === nodeId) return { fill: 'rgba(34,211,238,0.3)', stroke: '#22d3ee', text: '#22d3ee' };
    if (frame.highlighted.includes(nodeId)) return { fill: 'rgba(52,211,153,0.2)', stroke: '#34d399', text: '#34d399' };
    return { fill: 'rgba(167,139,250,0.06)', stroke: 'rgba(167,139,250,0.2)', text: 'var(--text-muted)' };
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Algo selector */}
      <div style={{ display: 'flex', gap: '8px' }}>
        {TREE_ALGOS.map(({ id, label }) => (
          <button key={id} onClick={() => setAlgo(id)}
            style={{
              padding: '7px 16px', borderRadius: '8px', fontSize: '0.82rem', fontWeight: 600,
              border: algo === id ? '1px solid rgba(251,191,36,0.5)' : '1px solid var(--border)',
              background: algo === id ? 'rgba(251,191,36,0.1)' : 'var(--bg-elevated)',
              color: algo === id ? 'var(--accent-amber)' : 'var(--text-secondary)',
              cursor: 'pointer', transition: 'all 0.15s',
            }}>
            {label}
          </button>
        ))}
      </div>

      {/* SVG tree */}
      <div style={{ background: 'var(--bg-overlay)', borderRadius: '12px', border: '1px solid var(--border)', overflow: 'hidden' }}>
        <svg viewBox={`${minX} ${minY} ${W} ${H}`} style={{ width: '100%', display: 'block', maxHeight: '300px' }}>
          {/* Edges */}
          {allEdges.map(({ from, to }) => (
            <line
              key={`${from.id}-${to.id}`}
              x1={from.x} y1={from.y} x2={to.x} y2={to.y}
              stroke="rgba(167,139,250,0.2)" strokeWidth={1.5}
            />
          ))}

          {/* Nodes */}
          {allNodes.map(node => {
            const { fill, stroke, text } = getNodeStyle(node.id);
            return (
              <g key={node.id}>
                <circle
                  cx={node.x} cy={node.y} r={20}
                  fill={fill} stroke={stroke} strokeWidth={2}
                  style={{
                    transition: 'all 0.35s',
                    filter: frame?.visiting === node.id ? `drop-shadow(0 0 8px ${stroke})` : 'none',
                  }}
                />
                <text x={node.x} y={node.y} textAnchor="middle" dominantBaseline="middle"
                  fontSize="11" fontWeight="700" fill={text} fontFamily="var(--font-mono)">
                  {node.value}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Order display */}
      {frame && frame.path.length > 0 && (
        <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
          Order: <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-amber)' }}>
            {frame.path.map(id => allNodes.find(n => n.id === id)?.value).join(' → ')}
          </span>
        </div>
      )}
      {done && <div style={{ fontSize: '0.9rem', color: 'var(--accent-emerald)', fontWeight: 600 }}>✓ Traversal complete!</div>}

      {/* Controls */}
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
        <button onClick={() => setIsPlaying(p => !p)} disabled={done}
          style={{
            display: 'flex', alignItems: 'center', gap: '6px',
            padding: '10px 20px', borderRadius: '10px', fontWeight: 600, fontSize: '0.9rem',
            background: 'linear-gradient(135deg, #b45309, #fbbf24)',
            color: 'white', border: 'none', cursor: done ? 'not-allowed' : 'pointer', opacity: done ? 0.5 : 1,
          }}>
          {isPlaying ? <Pause size={15} /> : <Play size={15} />} {isPlaying ? 'Pause' : 'Play'}
        </button>
        <button onClick={step} disabled={isPlaying || done}
          style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '10px 16px', borderRadius: '10px', fontWeight: 600, fontSize: '0.9rem', background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text-secondary)', cursor: 'pointer' }}>
          <SkipForward size={14} /> Step
        </button>
        <button onClick={reset}
          style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '10px 16px', borderRadius: '10px', fontWeight: 600, fontSize: '0.9rem', background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text-secondary)', cursor: 'pointer' }}>
          <RefreshCw size={14} /> Reset
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginLeft: 'auto' }}>
          <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Speed</label>
          <input type="range" min={100} max={1500} step={100} value={speed}
            onChange={e => setSpeed(Number(e.target.value))}
            style={{ width: '100px', accentColor: 'var(--accent-amber)' }} />
        </div>
      </div>
    </div>
  );
}
