'use client';

import dynamic from 'next/dynamic';
import { useState, useCallback } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ALGORITHMS } from '@/lib/algorithmData';
import { motion } from 'framer-motion';
import { Play, Copy, Check, RefreshCw, ChevronDown } from 'lucide-react';

const MonacoEditor = dynamic(() => import('@monaco-editor/react'), { ssr: false });

const TEMPLATES = ALGORITHMS.map(a => ({ id: a.id, label: a.name, code: a.codeTemplate }));

export default function PlaygroundPage() {
  const [selectedTemplate, setSelectedTemplate] = useState(TEMPLATES[0].id);
  const [code, setCode] = useState(TEMPLATES[0].code);
  const [output, setOutput] = useState<string[]>([]);
  const [running, setRunning] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const loadTemplate = (id: string) => {
    const tmpl = TEMPLATES.find(t => t.id === id);
    if (tmpl) { setSelectedTemplate(id); setCode(tmpl.code); setOutput([]); }
    setShowDropdown(false);
  };

  const runCode = useCallback(() => {
    setRunning(true);
    setOutput([]);
    const logs: string[] = [];
    const origLog = console.log;
    // Safely intercept console.log
    const safeLog = (...args: unknown[]) => {
      logs.push(args.map(a => {
        if (typeof a === 'object') { try { return JSON.stringify(a, null, 2); } catch { return String(a); } }
        return String(a);
      }).join(' '));
    };
    console.log = safeLog;
    try {
      // eslint-disable-next-line no-new-func
      new Function(code)();
    } catch (err: unknown) {
      logs.push(`❌ Error: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      console.log = origLog;
      setOutput(logs);
      setRunning(false);
    }
  }, [code]);

  const copyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const currentTemplate = TEMPLATES.find(t => t.id === selectedTemplate);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }} className="mesh-bg">
      <Navbar />
      <div style={{ flex: 1, paddingTop: '80px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 24px' }}>
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '24px' }}>
            <h1 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '6px' }}>
              Code <span className="gradient-text">Playground</span>
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Write and run JavaScript algorithms instantly. Load templates or write your own.
            </p>
          </motion.div>

          {/* Toolbar */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px', flexWrap: 'wrap',
          }}>
            {/* Template selector */}
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setShowDropdown(d => !d)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  padding: '9px 14px', borderRadius: '9px',
                  background: 'var(--bg-surface)', border: '1px solid var(--border)',
                  color: 'var(--text-primary)', cursor: 'pointer', fontWeight: 500, fontSize: '0.875rem',
                  fontFamily: 'var(--font-sans)',
                }}
              >
                📦 {currentTemplate?.label}
                <ChevronDown size={14} style={{ color: 'var(--text-muted)' }} />
              </button>
              {showDropdown && (
                <div style={{
                  position: 'absolute', top: '110%', left: 0, zIndex: 50,
                  background: 'var(--bg-elevated)', border: '1px solid var(--border)',
                  borderRadius: '10px', minWidth: '220px', overflow: 'hidden',
                  boxShadow: '0 16px 40px rgba(0,0,0,0.4)',
                }}>
                  {TEMPLATES.map(t => (
                    <button key={t.id} onClick={() => loadTemplate(t.id)}
                      style={{
                        display: 'block', width: '100%', textAlign: 'left',
                        padding: '10px 14px', fontSize: '0.85rem', fontWeight: 500,
                        color: selectedTemplate === t.id ? 'var(--accent-violet)' : 'var(--text-secondary)',
                        background: selectedTemplate === t.id ? 'rgba(167,139,250,0.08)' : 'transparent',
                        border: 'none', cursor: 'pointer', fontFamily: 'var(--font-sans)',
                        transition: 'all 0.1s',
                      }}>
                      {t.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Run button */}
            <button
              onClick={runCode}
              disabled={running}
              style={{
                display: 'flex', alignItems: 'center', gap: '7px',
                padding: '9px 20px', borderRadius: '9px', fontWeight: 700, fontSize: '0.9rem',
                background: 'linear-gradient(135deg, #059669, #34d399)',
                color: 'white', border: 'none', cursor: 'pointer',
                boxShadow: '0 0 20px rgba(52,211,153,0.3)',
                opacity: running ? 0.7 : 1,
              }}
            >
              <Play size={15} fill="white" /> {running ? 'Running...' : 'Run Code'}
            </button>

            {/* Copy */}
            <button onClick={copyCode}
              style={{
                display: 'flex', alignItems: 'center', gap: '6px',
                padding: '9px 14px', borderRadius: '9px', fontSize: '0.875rem', fontWeight: 500,
                background: 'var(--bg-elevated)', border: '1px solid var(--border)',
                color: copied ? 'var(--accent-emerald)' : 'var(--text-secondary)', cursor: 'pointer',
              }}>
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? 'Copied!' : 'Copy'}
            </button>

            {/* Reset */}
            <button onClick={() => loadTemplate(selectedTemplate)}
              style={{
                display: 'flex', alignItems: 'center', gap: '6px',
                padding: '9px 14px', borderRadius: '9px', fontSize: '0.875rem', fontWeight: 500,
                background: 'var(--bg-elevated)', border: '1px solid var(--border)',
                color: 'var(--text-secondary)', cursor: 'pointer',
              }}>
              <RefreshCw size={14} /> Reset
            </button>
          </div>

          {/* Editor + Output */}
          <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
            {/* Editor */}
            <div style={{
              flex: 2, minWidth: '320px',
              background: 'var(--bg-surface)', border: '1px solid var(--border)',
              borderRadius: '14px', overflow: 'hidden',
            }}>
              <div style={{
                padding: '10px 16px', borderBottom: '1px solid var(--border)',
                display: 'flex', alignItems: 'center', gap: '8px',
                background: 'var(--bg-elevated)',
              }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#ef4444' }} />
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#f59e0b' }} />
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#10b981' }} />
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginLeft: '8px', fontFamily: 'var(--font-mono)' }}>
                  algorithm.js
                </span>
              </div>
              <MonacoEditor
                height="460px"
                language="javascript"
                theme="vs-dark"
                value={code}
                onChange={(v) => setCode(v ?? '')}
                options={{
                  fontSize: 13,
                  minimap: { enabled: false },
                  fontFamily: 'JetBrains Mono, Fira Code, monospace',
                  lineHeight: 22,
                  padding: { top: 16, bottom: 16 },
                  scrollBeyondLastLine: false,
                  smoothScrolling: true,
                  cursorSmoothCaretAnimation: 'on',
                  wordWrap: 'on',
                }}
              />
            </div>

            {/* Output */}
            <div style={{
              flex: 1, minWidth: '260px',
              background: 'var(--bg-surface)', border: '1px solid var(--border)',
              borderRadius: '14px', overflow: 'hidden',
            }}>
              <div style={{
                padding: '10px 16px', borderBottom: '1px solid var(--border)',
                display: 'flex', alignItems: 'center', gap: '8px',
                background: 'var(--bg-elevated)',
              }}>
                <div style={{
                  width: 7, height: 7, borderRadius: '50%',
                  background: output.length ? '#34d399' : '#484f58',
                }} />
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                  Output
                </span>
              </div>
              <div style={{ padding: '16px', minHeight: '200px', fontFamily: 'var(--font-mono)', fontSize: '0.82rem', lineHeight: 1.7 }}>
                {output.length === 0 ? (
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                    Press <span style={{ color: 'var(--accent-emerald)', fontWeight: 600 }}>Run Code</span> to see output here.
                  </div>
                ) : (
                  output.map((line, i) => (
                    <div key={i} style={{
                      color: line.startsWith('❌') ? 'var(--accent-rose)' : 'var(--accent-emerald)',
                      marginBottom: '4px',
                    }}>
                      {line}
                    </div>
                  ))
                )}
              </div>

              {/* Algorithm info panel */}
              {currentTemplate && (
                <div style={{ borderTop: '1px solid var(--border)', padding: '16px' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' }}>
                    About this algorithm
                  </div>
                  {(() => {
                    const meta = ALGORITHMS.find(a => a.id === currentTemplate.id);
                    if (!meta) return null;
                    return (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                          ⏱ Avg: <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-violet)' }}>{meta.timeComplexity.average}</span>
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                          💾 Space: <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)' }}>{meta.spaceComplexity}</span>
                        </div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.5, marginTop: '4px' }}>
                          {meta.description}
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
