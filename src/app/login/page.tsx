'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

function LoginContent() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, user } = useAuth();
  const successMsg = searchParams.get('message');

  // Redirect if already logged in
  useEffect(() => {
    if (user) router.push('/visualizer');
  }, [user, router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await login(email, password);
      router.push('/visualizer');
    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mesh-bg flex flex-col min-h-screen">
      <Navbar />
      <div className="flex-1 flex items-center justify-center p-6 pt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-8 rounded-2xl w-full max-w-md border border-[var(--border)] shadow-2xl"
        >
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-extrabold mb-2 bg-gradient-to-r from-[var(--accent-violet)] to-[var(--accent-cyan)] bg-clip-text text-transparent">
              Welcome Back
            </h1>
            <p className="text-[var(--text-secondary)] text-sm">
              Log in to access your dashboard and saved algorithms.
            </p>
          </div>

          {successMsg && (
            <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 p-3 rounded-lg mb-6 text-sm text-center">
              {successMsg}
            </div>
          )}

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-3 rounded-lg mb-6 text-sm text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1.5 ml-1">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoFocus
                className="w-full bg-[var(--bg-surface)] border border-[var(--border)] rounded-xl py-3 px-4 text-sm focus:border-[var(--accent-violet)] outline-none transition-all placeholder:text-[var(--text-muted)]"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <div className="flex justify-between items-center mb-1.5 ml-1">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Password
                </label>
                <Link href="#" className="text-xs text-[var(--accent-violet)] hover:underline">
                  Forgot?
                </Link>
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[var(--bg-surface)] border border-[var(--border)] rounded-xl py-3 px-4 text-sm focus:border-[var(--accent-violet)] outline-none transition-all"
                placeholder="••••••••"
              />
            </div>

            <button
              disabled={loading}
              className="w-full bg-gradient-to-r from-[var(--accent-violet)] to-[var(--accent-violet-dark)] text-white font-bold py-3.5 rounded-xl mt-4 shadow-[0_0_20px_rgba(167,139,250,0.3)] hover:shadow-cyan-500/20 transition-all active:scale-[0.98] disabled:opacity-70"
            >
              {loading ? 'Logging In...' : 'Log In'}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-[var(--text-muted)]">
            New to AlgoViz?{' '}
            <Link href="/signup" className="text-[var(--accent-violet)] hover:underline font-semibold">
              Create Account
            </Link>
          </p>
        </motion.div>
      </div>
      <Footer />
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen mesh-bg flex items-center justify-center text-white">Loading...</div>}>
      <LoginContent />
    </Suspense>
  );
}
