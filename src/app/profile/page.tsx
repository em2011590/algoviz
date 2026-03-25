'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useAuth } from '@/context/AuthContext';
import { ALGORITHMS } from '@/lib/algorithmData';
import { motion } from 'framer-motion';
import { CheckCircle2, Flame, Trophy, User2 } from 'lucide-react';

type ProfileSettings = {
  showHints: boolean;
  quizMode: boolean;
  autoPlayVisualizer: boolean;
  preferredCategory: 'all' | 'sorting' | 'searching' | 'graph' | 'tree';
};

const DEFAULT_SETTINGS: ProfileSettings = {
  showHints: true,
  quizMode: true,
  autoPlayVisualizer: false,
  preferredCategory: 'all',
};

export default function ProfilePage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [settings, setSettings] = useState<ProfileSettings>(DEFAULT_SETTINGS);
  const [settingsReady, setSettingsReady] = useState(false);

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const res = await fetch('/api/user/settings');
        const data = await res.json();
        if (res.ok && data.profileSettings) {
          const parsed = JSON.parse(data.profileSettings) as Partial<ProfileSettings>;
          setSettings({ ...DEFAULT_SETTINGS, ...parsed });
        }
        setSettingsReady(true);
      } catch {
        setSettings(DEFAULT_SETTINGS);
        setSettingsReady(true);
      }
    };
    loadSettings();
  }, []);

  useEffect(() => {
    if (!settingsReady) return;
    const saveSettings = async () => {
      await fetch('/api/user/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profileSettings: settings }),
      });
    };
    saveSettings();
  }, [settings, settingsReady]);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login?message=Please login to open your profile');
    }
  }, [loading, user, router]);

  const completedLessons = useMemo(() => {
    if (!user) return [] as string[];
    try {
      return JSON.parse(user.completedLessons || '[]') as string[];
    } catch {
      return [];
    }
  }, [user]);

  const totalLessons = 10;
  const progressPct = Math.round((completedLessons.length / totalLessons) * 100);
  const bookmarkedCount = user?.bookmarks?.length ?? 0;

  const recommended = useMemo(() => {
    const done = new Set(completedLessons);
    return ALGORITHMS.filter((a) => !done.has(a.id))
      .filter((a) => settings.preferredCategory === 'all' || a.category === settings.preferredCategory)
      .slice(0, 3);
  }, [completedLessons, settings.preferredCategory]);

  if (loading || !user) return null;

  return (
    <div className="mesh-bg" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <div style={{ flex: 1, paddingTop: '80px' }}>
        <div style={{ maxWidth: '980px', margin: '0 auto', padding: '32px 24px' }}>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '24px' }}>
            <h1 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.3rem)', fontWeight: 800, marginBottom: '6px' }}>
              My <span className="gradient-text">Profile</span>
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Your learning progress, education stats, and feature settings.
            </p>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px', marginBottom: '22px' }}>
            <StatCard title="User" value={user.name || user.email} icon={<User2 size={18} color="#a78bfa" />} />
            <StatCard title="Completed" value={`${completedLessons.length}/${totalLessons}`} icon={<CheckCircle2 size={18} color="#34d399" />} />
            <StatCard title="Total XP" value={`${user.totalXP}`} icon={<Trophy size={18} color="#fbbf24" />} />
            <StatCard title="Streak" value={`${user.streak} days`} icon={<Flame size={18} color="#fb923c" />} />
          </div>

          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.82rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Education Progress</span>
              <span style={{ color: 'var(--accent-violet)', fontWeight: 700 }}>{progressPct}%</span>
            </div>
            <div style={{ height: '7px', background: 'var(--bg-overlay)', borderRadius: '6px', overflow: 'hidden' }}>
              <div style={{ width: `${progressPct}%`, height: '100%', background: 'linear-gradient(90deg, var(--accent-violet-dark), var(--accent-violet))' }} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '14px' }}>
            <section style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: '14px', padding: '16px' }}>
              <h3 style={{ margin: 0, marginBottom: '10px', fontSize: '0.98rem' }}>Profile & Learning Settings</h3>
              <div style={{ display: 'grid', gap: '10px' }}>
                <ToggleRow
                  label="Show Hints in Learn page"
                  checked={settings.showHints}
                  onChange={(checked) => setSettings((s) => ({ ...s, showHints: checked }))}
                />
                <ToggleRow
                  label="Enable Quiz Mode by default"
                  checked={settings.quizMode}
                  onChange={(checked) => setSettings((s) => ({ ...s, quizMode: checked }))}
                />
                <ToggleRow
                  label="Auto-play visualizer on open"
                  checked={settings.autoPlayVisualizer}
                  onChange={(checked) => setSettings((s) => ({ ...s, autoPlayVisualizer: checked }))}
                />
                <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Preferred Category
                  <select
                    value={settings.preferredCategory}
                    onChange={(e) => setSettings((s) => ({ ...s, preferredCategory: e.target.value as ProfileSettings['preferredCategory'] }))}
                    style={{ background: 'var(--bg-elevated)', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '8px' }}
                  >
                    <option value="all">All</option>
                    <option value="sorting">Sorting</option>
                    <option value="searching">Searching</option>
                    <option value="graph">Graph</option>
                    <option value="tree">Tree</option>
                  </select>
                </label>
              </div>
            </section>

            <section style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: '14px', padding: '16px' }}>
              <h3 style={{ margin: 0, marginBottom: '10px', fontSize: '0.98rem' }}>Recommended Next</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {recommended.length > 0 ? recommended.map((algo) => (
                  <div key={algo.id} style={{ border: '1px solid var(--border)', background: 'var(--bg-elevated)', borderRadius: '8px', padding: '10px' }}>
                    <div style={{ fontSize: '0.88rem', fontWeight: 600 }}>{algo.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'capitalize' }}>{algo.category} - {algo.difficulty}</div>
                  </div>
                )) : (
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>You completed all available recommendations.</div>
                )}
              </div>
              <div style={{ marginTop: '12px', color: 'var(--text-muted)', fontSize: '0.78rem' }}>
                Bookmarks tracked in session: {bookmarkedCount}
              </div>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

function StatCard({ title, value, icon }: { title: string; value: string; icon: React.ReactNode }) {
  return (
    <div style={{
      padding: '14px',
      borderRadius: '12px',
      border: '1px solid var(--border)',
      background: 'var(--bg-surface)',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
    }}>
      {icon}
      <div>
        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{title}</div>
        <div style={{ fontWeight: 700, fontSize: '0.93rem' }}>{value}</div>
      </div>
    </div>
  );
}

function ToggleRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
      <span>{label}</span>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
    </label>
  );
}
