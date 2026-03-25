'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Code2, Home, Search, BookOpen, PlayCircle, User, LogOut, Key } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const NAV_LINKS = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/visualizer', label: 'Visualizer', icon: PlayCircle },
  { href: '/explorer', label: 'Explorer', icon: Search },
  { href: '/data-structures', label: 'Data Structures', icon: BookOpen },
  { href: '/roadmap', label: 'Roadmap', icon: BookOpen },
  { href: '/playground', label: 'Playground', icon: Code2 },
  { href: '/learn', label: 'Learn', icon: BookOpen },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      style={{
        height: '64px',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        background: scrolled ? 'rgba(10, 10, 12, 0.85)' : 'transparent',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
      }}
      className="flex items-center"
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group decoration-transparent">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[var(--accent-violet)] to-[var(--accent-cyan)] flex items-center justify-center shadow-[0_0_20px_rgba(167,139,250,0.3)] group-hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] transition-all">
            <Code2 size={20} color="white" strokeWidth={2.5} />
          </div>
          <span className="text-xl font-black tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent group-hover:to-white transition-all">
            ALGO<span className="text-[var(--accent-violet)]">VIZ</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1 bg-[var(--bg-elevated)]/40 p-1 rounded-full border border-[var(--border)]/50">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold transition-all decoration-transparent ${
                  isActive
                    ? 'bg-white text-black shadow-lg shadow-white/10'
                    : 'text-[var(--text-muted)] hover:text-white hover:bg-white/5'
                }`}
              >
                <link.icon size={14} strokeWidth={2.5} />
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Auth / User Section */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-4">
              <Link href="/profile" className="flex flex-col items-end decoration-transparent hover:opacity-85 transition-opacity">
                <span className="text-xs font-bold text-white leading-none mb-1">{user.name}</span>
                <span className="text-[10px] text-[var(--accent-cyan)] font-black uppercase tracking-widest">{user.totalXP} XP</span>
              </Link>
              <button
                onClick={logout}
                className="w-10 h-10 rounded-full border border-[var(--border)] bg-[var(--bg-surface)] flex items-center justify-center hover:border-red-500/50 hover:bg-red-500/5 transition-all group"
              >
                <LogOut size={16} className="text-[var(--text-muted)] group-hover:text-red-500 transition-all" />
              </button>
            </div>
          ) : (
            <>
              <Link
                href="/login"
                className="text-xs font-bold text-[var(--text-muted)] hover:text-white transition-all decoration-transparent px-4 py-2"
              >
                Log In
              </Link>
              <Link
                href="/signup"
                className="text-xs font-bold bg-white text-black px-6 py-2.5 rounded-full hover:bg-[var(--accent-cyan)] transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)] decoration-transparent"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden w-10 h-10 rounded-full bg-[var(--bg-surface)] border border-[var(--border)] flex items-center justify-center text-white"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-16 left-0 right-0 p-4 z-50 md:hidden"
          >
            <div className="glass p-6 rounded-2xl flex flex-col gap-4 border border-[var(--border)]">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 text-sm font-bold text-[var(--text-muted)] hover:text-white p-3 rounded-xl hover:bg-white/5 decoration-transparent"
                >
                  <link.icon size={18} />
                  {link.label}
                </Link>
              ))}
              <div className="h-px bg-[var(--border)] my-2" />
              {user ? (
                <>
                  <Link
                    href="/profile"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 decoration-transparent"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[var(--accent-violet)] flex items-center justify-center">
                      <User size={20} color="white" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white">{user.name}</div>
                      <div className="text-xs text-[var(--accent-cyan)] font-black uppercase tracking-widest">{user.totalXP} XP</div>
                    </div>
                  </Link>
                  <button
                    onClick={() => { logout(); setIsOpen(false); }}
                    className="flex items-center gap-3 text-sm font-bold text-red-400 p-3 rounded-xl hover:bg-red-500/5 transition-all"
                  >
                    <LogOut size={18} />
                    Log Out
                  </button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    href="/login"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-center gap-2 p-3 rounded-xl border border-[var(--border)] text-sm font-bold text-white decoration-transparent"
                  >
                    <Key size={16} /> Log In
                  </Link>
                  <Link
                    href="/signup"
                    onClick={() => setIsOpen(false)}
                    className="p-3 rounded-xl bg-white text-black text-sm font-extrabold text-center shadow-lg decoration-transparent"
                  >
                    Join
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
