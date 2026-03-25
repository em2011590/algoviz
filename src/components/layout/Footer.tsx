'use client';

import Link from 'next/link';
import { Zap, Github, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: '40px 24px',
      marginTop: 'auto',
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: '24px', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: 'linear-gradient(135deg, var(--accent-violet-dark), var(--accent-violet))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Zap size={16} color="white" fill="white" />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>
              <span className="gradient-text">Algo</span><span style={{ color: 'var(--text-primary)' }}>Viz</span>
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Learn algorithms visually</div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
          {[
            { href: '/visualizer', label: 'Visualizer' },
            { href: '/explorer', label: 'Explorer' },
            { href: '/data-structures', label: 'Data Structures' },
            { href: '/roadmap', label: 'Roadmap' },
            { href: '/playground', label: 'Playground' },
            { href: '/learn', label: 'Learn' },
          ].map(({ href, label }) => (
            <Link key={href} href={href} style={{
              textDecoration: 'none',
              color: 'var(--text-muted)',
              fontSize: '0.875rem',
              transition: 'color 0.2s',
            }}>
              {label}
            </Link>
          ))}
        </div>

        <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
          © {new Date().getFullYear()} AlgoViz. Built with Next.js & Three.js
        </div>
      </div>
    </footer>
  );
}
