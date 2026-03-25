'use client';

import { useRef, useEffect, useCallback, useState } from 'react';
import { SortingFrame } from '@/types';
import { getSortGenerator, SortAlgorithm } from '@/lib/algorithms/sorting';
import { useAnimationStore } from '@/store/animationStore';
import { generateRandomArray } from '@/lib/utils';
import { Play, Pause, SkipForward, RefreshCw } from 'lucide-react';

const SORT_ALGOS: { id: SortAlgorithm; label: string }[] = [
  { id: 'bubble', label: 'Bubble Sort' },
  { id: 'merge', label: 'Merge Sort' },
  { id: 'quick', label: 'Quick Sort' },
  { id: 'heap', label: 'Heap Sort' },
];

export function SortingVisualizer() {
  const { speed, arraySize, activeAlgorithm, setActiveAlgorithm } = useAnimationStore();
  const [array, setArray] = useState<number[]>(() => generateRandomArray(arraySize));
  const [frame, setFrame] = useState<SortingFrame | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [done, setDone] = useState(false);
  const genRef = useRef<Generator<SortingFrame> | null>(null);
  const frameRef = useRef<SortingFrame | null>(null);
  const timerId = useRef<ReturnType<typeof setTimeout> | null>(null);

  const resetGen = useCallback((arr: number[]) => {
    if (timerId.current) clearTimeout(timerId.current);
    genRef.current = getSortGenerator(activeAlgorithm as SortAlgorithm, arr);
    setFrame(null);
    setIsPlaying(false);
    setDone(false);
  }, [activeAlgorithm]);

  const generate = useCallback(() => {
    const arr = generateRandomArray(arraySize);
    setArray(arr);
    resetGen(arr);
  }, [arraySize, resetGen]);

  useEffect(() => { generate(); }, [activeAlgorithm]);

  const step = useCallback(() => {
    if (!genRef.current) return false;
    const result = genRef.current.next();
    if (result.done) { setDone(true); setIsPlaying(false); return false; }
    setFrame(result.value);
    frameRef.current = result.value;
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

  const displayArray = frame?.array ?? array;
  const maxVal = Math.max(...displayArray, 1);

  const getBarClass = (i: number) => {
    if (frame?.sorted?.includes(i)) return 'bar-sorted';
    if (frame?.pivot === i) return 'bar-pivot';
    if (frame?.swapped?.includes(i)) return 'bar-swapped';
    if (frame?.comparing?.includes(i)) return 'bar-comparing';
    return 'bar-default';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', height: '100%' }}>
      {/* Algorithm selector */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {SORT_ALGOS.map(({ id, label }) => (
          <button key={id} onClick={() => setActiveAlgorithm(id)}
            style={{
              padding: '7px 16px', borderRadius: '8px', fontSize: '0.82rem', fontWeight: 600,
              border: activeAlgorithm === id ? '1px solid rgba(167,139,250,0.5)' : '1px solid var(--border)',
              background: activeAlgorithm === id ? 'rgba(167,139,250,0.15)' : 'var(--bg-elevated)',
              color: activeAlgorithm === id ? 'var(--accent-violet)' : 'var(--text-secondary)',
              cursor: 'pointer', transition: 'all 0.15s',
            }}>
            {label}
          </button>
        ))}
      </div>

      {/* Bars */}
      <div style={{
        display: 'flex', alignItems: 'flex-end', gap: '2px',
        background: 'var(--bg-overlay)', borderRadius: '12px',
        padding: '16px 12px 12px', height: '260px', overflow: 'hidden',
        border: '1px solid var(--border)',
      }}>
        {displayArray.map((val, i) => (
          <div key={i}
            className={getBarClass(i)}
            style={{
              flex: 1, minWidth: '4px',
              height: `${(val / maxVal) * 100}%`,
              transition: isPlaying ? `height ${speed * 0.4}ms ease` : 'all 0.05s',
              position: 'relative',
            }}
            title={`${val}`}
          />
        ))}
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        {[
          { color: 'linear-gradient(#7c3aed,#a78bfa)', label: 'Default' },
          { color: 'linear-gradient(#f59e0b,#fbbf24)', label: 'Comparing' },
          { color: 'linear-gradient(#ef4444,#fb7185)', label: 'Swapped' },
          { color: 'linear-gradient(#059669,#34d399)', label: 'Sorted' },
          { color: 'linear-gradient(#0891b2,#22d3ee)', label: 'Pivot' },
        ].map(({ color, label }) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{ width: 12, height: 12, borderRadius: 3, background: color }} />
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{label}</span>
          </div>
        ))}
      </div>

      {/* Status */}
      {done && (
        <div style={{ textAlign: 'center', fontSize: '0.9rem', color: 'var(--accent-emerald)', fontWeight: 600 }}>
          ✓ Sorting complete!
        </div>
      )}

      {/* Controls */}
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
        <button onClick={() => setIsPlaying(p => !p)} disabled={done}
          style={{
            display: 'flex', alignItems: 'center', gap: '6px',
            padding: '10px 20px', borderRadius: '10px', fontWeight: 600, fontSize: '0.9rem',
            background: 'linear-gradient(135deg, var(--accent-violet-dark), var(--accent-violet))',
            color: 'white', border: 'none', cursor: done ? 'not-allowed' : 'pointer',
            opacity: done ? 0.5 : 1, boxShadow: '0 0 20px rgba(167,139,250,0.3)',
          }}>
          {isPlaying ? <Pause size={16} /> : <Play size={16} />}
          {isPlaying ? 'Pause' : 'Play'}
        </button>

        <button onClick={step} disabled={isPlaying || done}
          style={{
            display: 'flex', alignItems: 'center', gap: '6px',
            padding: '10px 16px', borderRadius: '10px', fontWeight: 600, fontSize: '0.9rem',
            background: 'var(--bg-elevated)', border: '1px solid var(--border)',
            color: 'var(--text-secondary)', cursor: (isPlaying || done) ? 'not-allowed' : 'pointer',
            opacity: (isPlaying || done) ? 0.5 : 1,
          }}>
          <SkipForward size={15} /> Step
        </button>

        <button onClick={generate}
          style={{
            display: 'flex', alignItems: 'center', gap: '6px',
            padding: '10px 16px', borderRadius: '10px', fontWeight: 600, fontSize: '0.9rem',
            background: 'var(--bg-elevated)', border: '1px solid var(--border)',
            color: 'var(--text-secondary)', cursor: 'pointer',
          }}>
          <RefreshCw size={15} /> New Array
        </button>
      </div>
    </div>
  );
}
