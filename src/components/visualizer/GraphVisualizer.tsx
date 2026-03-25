'use client';

import { useCallback, useRef, useState, useEffect } from 'react';
import { GraphFrame, GraphNode, GraphEdge } from '@/types';
import { getGraphGenerator, GraphAlgorithm, DEFAULT_GRAPH_NODES, DEFAULT_GRAPH_EDGES } from '@/lib/algorithms/graph';
import { Play, Pause, SkipForward, RefreshCw } from 'lucide-react';

const GRAPH_ALGOS: { id: GraphAlgorithm; label: string }[] = [
  { id: 'bfs', label: 'BFS' },
  { id: 'dfs', label: 'DFS' },
  { id: 'dijkstra', label: "Dijkstra" },
];

export function GraphVisualizer() {
  const [algo, setAlgo] = useState<GraphAlgorithm>('bfs');
  const [frame, setFrame] = useState<GraphFrame | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [done, setDone] = useState(false);
  const [speed, setSpeed] = useState(600);
  const genRef = useRef<Generator<GraphFrame> | null>(null);
  const timerId = useRef<ReturnType<typeof setTimeout> | null>(null);
  const nodes = DEFAULT_GRAPH_NODES;
  const edges = DEFAULT_GRAPH_EDGES;

  const reset = useCallback(() => {
    if (timerId.current) clearTimeout(timerId.current);
    genRef.current = getGraphGenerator(algo, nodes, edges, 'A');
    setFrame(null);
    setIsPlaying(false);
    setDone(false);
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

  const getNodeColor = (nodeId: string) => {
    if (!frame) return { fill: 'rgba(167,139,250,0.2)', stroke: '#a78bfa', text: '#a78bfa' };
    if (frame.current === nodeId) return { fill: 'rgba(34,211,238,0.35)', stroke: '#22d3ee', text: '#22d3ee' };
    if (frame.path.includes(nodeId)) return { fill: 'rgba(52,211,153,0.25)', stroke: '#34d399', text: '#34d399' };
    if (frame.visited.has(nodeId)) return { fill: 'rgba(167,139,250,0.2)', stroke: '#a78bfa', text: '#a78bfa' };
    return { fill: 'rgba(255,255,255,0.04)', stroke: 'rgba(255,255,255,0.15)', text: 'var(--text-secondary)' };
  };

  // Scale nodes to fit
  const W = 580, H = 380;
  const scaleX = (x: number) => (x / 600) * W;
  const scaleY = (y: number) => (y / 420) * H;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Algo selector */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {GRAPH_ALGOS.map(({ id, label }) => (
          <button key={id} onClick={() => setAlgo(id)}
            style={{
              padding: '7px 16px', borderRadius: '8px', fontSize: '0.82rem', fontWeight: 600,
              border: algo === id ? '1px solid rgba(34,211,238,0.5)' : '1px solid var(--border)',
              background: algo === id ? 'rgba(34,211,238,0.1)' : 'var(--bg-elevated)',
              color: algo === id ? 'var(--accent-cyan)' : 'var(--text-secondary)',
              cursor: 'pointer', transition: 'all 0.15s',
            }}>
            {label}
          </button>
        ))}
      </div>

      {/* SVG graph */}
      <div style={{
        background: 'var(--bg-overlay)', borderRadius: '12px',
        border: '1px solid var(--border)', overflow: 'hidden',
      }}>
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', display: 'block' }}>
          {/* Edges */}
          {edges.map(({ from, to, weight }) => {
            const fromNode = nodes.find(n => n.id === from)!;
            const toNode = nodes.find(n => n.id === to)!;
            const isActive = frame && (
              (frame.current === from && frame.queue.includes(to)) ||
              (frame.current === to && frame.queue.includes(from))
            );
            return (
              <g key={`${from}-${to}`}>
                <line
                  x1={scaleX(fromNode.x)} y1={scaleY(fromNode.y)}
                  x2={scaleX(toNode.x)} y2={scaleY(toNode.y)}
                  stroke={isActive ? '#22d3ee' : 'rgba(255,255,255,0.1)'}
                  strokeWidth={isActive ? 2 : 1}
                  style={{ transition: 'stroke 0.3s' }}
                />
                {weight && (
                  <text
                    x={(scaleX(fromNode.x) + scaleX(toNode.x)) / 2}
                    y={(scaleY(fromNode.y) + scaleY(toNode.y)) / 2 - 6}
                    fontSize="10" fill="var(--text-muted)" textAnchor="middle"
                    fontFamily="var(--font-mono)"
                  >
                    {weight}
                  </text>
                )}
              </g>
            );
          })}

          {/* Nodes */}
          {nodes.map((node) => {
            const { fill, stroke, text } = getNodeColor(node.id);
            const dist = frame?.distances?.[node.id];
            return (
              <g key={node.id}>
                <circle
                  cx={scaleX(node.x)} cy={scaleY(node.y)} r={22}
                  fill={fill} stroke={stroke} strokeWidth={2}
                  style={{ transition: 'all 0.3s', filter: frame?.current === node.id ? `drop-shadow(0 0 8px ${stroke})` : 'none' }}
                />
                <text x={scaleX(node.x)} y={scaleY(node.y) + 1} textAnchor="middle"
                  dominantBaseline="middle" fontSize="13" fontWeight="700"
                  fill={text} fontFamily="var(--font-sans)">
                  {node.label}
                </text>
                {dist !== undefined && dist !== Infinity && (
                  <text x={scaleX(node.x)} y={scaleY(node.y) + 30} textAnchor="middle"
                    fontSize="10" fill="#fbbf24" fontFamily="var(--font-mono)">
                    {dist}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        {[
          { color: '#22d3ee', label: 'Current' },
          { color: '#34d399', label: 'Visited' },
          { color: 'rgba(255,255,255,0.15)', label: 'Unvisited' },
        ].map(({ color, label }) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: color, border: `2px solid ${color}` }} />
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{label}</span>
          </div>
        ))}
      </div>

      {/* Status */}
      {frame && (
        <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <span>Queue: <span style={{ color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)' }}>[{frame.queue.join(', ')}]</span></span>
          <span>Path: <span style={{ color: 'var(--accent-emerald)', fontFamily: 'var(--font-mono)' }}>[{frame.path.join(' → ')}]</span></span>
        </div>
      )}
      {done && <div style={{ fontSize: '0.9rem', color: 'var(--accent-emerald)', fontWeight: 600 }}>✓ Traversal complete!</div>}

      {/* Controls */}
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
        <button onClick={() => setIsPlaying(p => !p)} disabled={done}
          style={{
            display: 'flex', alignItems: 'center', gap: '6px',
            padding: '10px 20px', borderRadius: '10px', fontWeight: 600, fontSize: '0.9rem',
            background: 'linear-gradient(135deg, #0891b2, #22d3ee)',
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
          <input type="range" min={100} max={1200} step={100} value={speed}
            onChange={e => setSpeed(Number(e.target.value))}
            style={{ width: '100px', accentColor: 'var(--accent-cyan)' }} />
        </div>
      </div>
    </div>
  );
}
