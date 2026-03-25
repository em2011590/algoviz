'use client';

import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ParticlesBg } from '@/components/home/ParticlesBg';
import { motion, Variants } from 'framer-motion';
import { Zap, Search, BookOpen, Code2, ArrowRight, ChevronRight, Star, Activity } from 'lucide-react';

const FEATURES = [
  {
    icon: '⚡',
    color: 'var(--accent-violet)',
    bg: 'rgba(167,139,250,0.08)',
    border: 'rgba(167,139,250,0.15)',
    title: 'Live Visualizer',
    desc: 'Watch sorting, graph, and tree algorithms execute in real-time with step-by-step controls.',
    href: '/visualizer',
  },
  {
    icon: '🔍',
    color: 'var(--accent-cyan)',
    bg: 'rgba(34,211,238,0.08)',
    border: 'rgba(34,211,238,0.15)',
    title: 'Algorithm Explorer',
    desc: 'Deep-search any algorithm. Get complexity analysis, pseudocode, and real-world use cases.',
    href: '/explorer',
  },
  {
    icon: '💻',
    color: 'var(--accent-emerald)',
    bg: 'rgba(52,211,153,0.08)',
    border: 'rgba(52,211,153,0.15)',
    title: 'Code Playground',
    desc: 'Write and run JavaScript code in a Monaco editor with prebuilt algorithm templates.',
    href: '/playground',
  },
  {
    icon: '📚',
    color: 'var(--accent-amber)',
    bg: 'rgba(251,191,36,0.08)',
    border: 'rgba(251,191,36,0.15)',
    title: 'Learning Paths',
    desc: 'Structured Beginner → Advanced roadmaps with progress tracking and achievement badges.',
    href: '/learn',
  },
];

const ALGORITHM_CATEGORIES = [
  { icon: '⚡', title: 'Sorting', count: 4, color: 'from-violet-500 to-purple-600', examples: ['Bubble', 'Merge', 'Quick', 'Heap'], href: '/visualizer?cat=sorting' },
  { icon: '🔍', title: 'Searching', count: 2, color: 'from-cyan-500 to-blue-600', examples: ['Binary Search', 'Linear Search'], href: '/visualizer?cat=searching' },
  { icon: '🕸️', title: 'Graph', count: 3, color: 'from-emerald-500 to-teal-600', examples: ['BFS', 'DFS', "Dijkstra"], href: '/visualizer?cat=graph' },
  { icon: '🌳', title: 'Trees', count: 2, color: 'from-amber-500 to-orange-600', examples: ['BST', 'Traversals'], href: '/visualizer?cat=tree' },
];

const STATS = [
  { value: '9+', label: 'Algorithms' },
  { value: '4', label: 'Categories' },
  { value: '3D', label: 'Visualization' },
  { value: '∞', label: 'Animations' },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' } }),
};

export default function HomePage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }} className="mesh-bg">
      <Navbar />

      {/* ── Hero Section ──────────────────────────────────────────────── */}
      <section style={{
        position: 'relative', overflow: 'hidden',
        paddingTop: '140px', paddingBottom: '100px',
        textAlign: 'center', minHeight: '90vh',
        display: 'flex', alignItems: 'center',
      }}>
        <div className="grid-bg" style={{ position: 'absolute', inset: 0, opacity: 0.5 }} />
        <ParticlesBg height={700} />

        <div style={{ position: 'relative', zIndex: 1, maxWidth: '900px', margin: '0 auto', padding: '0 24px' }}>
          {/* Badge */}
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '6px 16px', borderRadius: '100px',
              background: 'rgba(167,139,250,0.08)',
              border: '1px solid rgba(167,139,250,0.2)',
              fontSize: '0.8rem', fontWeight: 500,
              color: 'var(--accent-violet)',
              marginBottom: '32px',
            }}>
              <Activity size={13} />
              Interactive Algorithm Learning Platform
            </div>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.5 }}
            style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', fontWeight: 900, lineHeight: 1.1, letterSpacing: '-0.04em', marginBottom: '24px' }}
          >
            Understand Algorithms<br />
            <span className="gradient-text">Like Never Before</span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.5 }}
            style={{ fontSize: 'clamp(1rem, 2vw, 1.2rem)', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 40px', lineHeight: 1.6 }}
          >
            Master sorting, searching, graph, and tree algorithms through
            stunning real-time visualizations, interactive simulations, and step-by-step execution.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.5 }}
            style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}
          >
            <Link href="/visualizer" style={{ textDecoration: 'none' }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '13px 28px', borderRadius: '12px',
                background: 'linear-gradient(135deg, var(--accent-violet-dark), var(--accent-violet))',
                color: 'white', fontWeight: 600, fontSize: '0.95rem',
                boxShadow: '0 0 32px rgba(167,139,250,0.35)',
                cursor: 'pointer', transition: 'all 0.2s',
              }}>
                <Zap size={17} fill="white" />
                Start Visualizing
                <ArrowRight size={16} />
              </div>
            </Link>
            <Link href="/explorer" style={{ textDecoration: 'none' }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '13px 28px', borderRadius: '12px',
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border-strong)',
                color: 'var(--text-primary)', fontWeight: 600, fontSize: '0.95rem',
                cursor: 'pointer', transition: 'all 0.2s',
              }}>
                <Search size={16} />
                Explore Algorithms
              </div>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.5 }}
            style={{ display: 'flex', gap: '40px', justifyContent: 'center', marginTop: '60px', flexWrap: 'wrap' }}
          >
            {STATS.map(({ value, label }) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.04em' }} className="gradient-text">{value}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Features Section ──────────────────────────────────────────── */}
      <section style={{ padding: '80px 24px', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '56px' }}
        >
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '12px' }}>
            Everything you need to<br />
            <span className="gradient-text">master algorithms</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', maxWidth: '500px', margin: '0 auto' }}>
            Four powerful tools working together to accelerate your algorithmic thinking.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
          {FEATURES.map(({ icon, color, bg, border, title, desc, href }, i) => (
            <motion.div key={title} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <Link href={href} style={{ textDecoration: 'none' }}>
                <div className="card" style={{
                  padding: '28px', cursor: 'pointer',
                  transition: 'all 0.25s', display: 'flex', flexDirection: 'column', gap: '16px',
                }}>
                  <div style={{
                    width: 52, height: 52, borderRadius: '14px',
                    background: bg, border: `1px solid ${border}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.5rem',
                  }}>
                    {icon}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '6px' }}>{title}</h3>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{desc}</p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.82rem', fontWeight: 600, color }}>
                    Explore <ChevronRight size={13} />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Algorithm Categories ─────────────────────────────────────── */}
      <section style={{ padding: '40px 24px 80px', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '48px' }}
        >
          <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '10px' }}>
            Algorithm <span className="gradient-text">Categories</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Pick a category to start visualizing</p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
          {ALGORITHM_CATEGORIES.map(({ icon, title, count, color, examples, href }, i) => (
            <motion.div key={title} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <Link href={href} style={{ textDecoration: 'none' }}>
                <div style={{
                  borderRadius: '16px', padding: '24px',
                  background: `linear-gradient(135deg, var(--bg-elevated), var(--bg-overlay))`,
                  border: '1px solid var(--border)',
                  cursor: 'pointer',
                  transition: 'all 0.25s',
                  position: 'relative', overflow: 'hidden',
                }}>
                  {/* Gradient accent */}
                  <div style={{
                    position: 'absolute', top: 0, right: 0,
                    width: '80px', height: '80px',
                    borderRadius: '50%',
                    background: `linear-gradient(135deg, ${color.includes('violet') ? 'rgba(167,139,250,0.15)' : color.includes('cyan') ? 'rgba(34,211,238,0.15)' : color.includes('emerald') ? 'rgba(52,211,153,0.15)' : 'rgba(251,191,36,0.15)'}, transparent)`,
                    filter: 'blur(20px)',
                  }} />

                  <div style={{ fontSize: '2rem', marginBottom: '12px' }}>{icon}</div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '4px' }}>{title}</h3>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '14px' }}>{count} algorithms</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {examples.map(ex => (
                      <span key={ex} style={{
                        fontSize: '0.72rem', padding: '3px 8px', borderRadius: '5px',
                        background: 'var(--bg-overlay)', color: 'var(--text-secondary)',
                        border: '1px solid var(--border)',
                      }}>{ex}</span>
                    ))}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── CTA Banner ──────────────────────────────────────────────── */}
      <section style={{ padding: '0 24px 80px', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{
            borderRadius: '20px', padding: '56px 48px',
            background: 'linear-gradient(135deg, rgba(124,58,237,0.2) 0%, rgba(34,211,238,0.1) 50%, rgba(52,211,153,0.1) 100%)',
            border: '1px solid rgba(167,139,250,0.2)',
            textAlign: 'center', position: 'relative', overflow: 'hidden',
          }}
        >
          <div style={{ position: 'absolute', inset: 0 }} className="grid-bg" />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '16px' }}>
              Ready to<span className="gradient-text"> visualize algorithms</span>?
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', maxWidth: '500px', margin: '0 auto 32px' }}>
              Dive into interactive simulations and build your algorithmic intuition today.
            </p>
            <Link href="/visualizer" style={{ textDecoration: 'none' }}>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                padding: '14px 32px', borderRadius: '12px',
                background: 'linear-gradient(135deg, var(--accent-violet-dark), var(--accent-violet))',
                color: 'white', fontWeight: 700, fontSize: '1rem',
                boxShadow: '0 0 40px rgba(167,139,250,0.4)',
                cursor: 'pointer',
              }}>
                <Zap size={18} fill="white" />
                Launch Visualizer
              </div>
            </Link>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
