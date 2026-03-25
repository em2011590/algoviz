'use client';

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { motion } from 'framer-motion';
import { useDispatch } from 'react-redux';
import { completeLesson } from '@/store/slices/progressSlice';
import { LearningPath, LearningPreferences, Lesson } from '@/types';
import { CheckCircle, Circle, Lock, Trophy, Flame, Zap, ChevronRight } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';

const LEARNING_PATHS: LearningPath[] = [
  {
    id: 'beginner',
    title: 'Foundations',
    level: 'Beginner',
    description: 'Start your journey with the most fundamental algorithms and data structures.',
    color: 'from-emerald-500 to-teal-500',
    estimatedHours: 4,
    lessons: [
      { id: 'l1', title: 'What is an Algorithm?', description: 'Understand the concept of algorithms and why they matter in programming.', algorithmId: 'bubble-sort', duration: '15 min', difficulty: 'Beginner' },
      { id: 'l2', title: 'Bubble Sort Deep Dive', description: 'Learn the simplest sorting technique through step-by-step visualization.', algorithmId: 'bubble-sort', duration: '25 min', difficulty: 'Beginner' },
      { id: 'l3', title: 'Binary Search Explained', description: 'Master the divide-and-conquer search strategy for sorted arrays.', algorithmId: 'binary-search', duration: '20 min', difficulty: 'Beginner' },
    ],
  },
  {
    id: 'intermediate',
    title: 'Intermediate Algorithms',
    level: 'Intermediate',
    description: 'Tackle more complex sorting techniques and graph traversal algorithms.',
    color: 'from-violet-500 to-purple-600',
    estimatedHours: 8,
    lessons: [
      { id: 'l4', title: 'Merge Sort: Divide & Conquer', description: 'Understand the power of divide-and-conquer with guaranteed O(n log n) performance.', algorithmId: 'merge-sort', duration: '30 min', difficulty: 'Intermediate' },
      { id: 'l5', title: 'Quick Sort Mastery', description: 'Explore pivot selection and partitioning in the most-used sorting algorithm.', algorithmId: 'quick-sort', duration: '35 min', difficulty: 'Intermediate' },
      { id: 'l6', title: 'Graph Basics & BFS', description: 'Learn graph representation and breadth-first search traversal.', algorithmId: 'bfs', duration: '30 min', difficulty: 'Intermediate' },
      { id: 'l7', title: 'Depth-First Search', description: 'Explore DFS and its applications in cycle detection and path finding.', algorithmId: 'dfs', duration: '25 min', difficulty: 'Intermediate' },
      { id: 'l8', title: 'Binary Search Tree', description: 'Build and search BSTs for efficient ordered data management.', algorithmId: 'bst', duration: '40 min', difficulty: 'Intermediate' },
    ],
  },
  {
    id: 'advanced',
    title: 'Advanced Mastery',
    level: 'Advanced',
    description: 'Master the most powerful and complex algorithms used in real systems.',
    color: 'from-rose-500 to-pink-600',
    estimatedHours: 12,
    lessons: [
      { id: 'l9', title: "Dijkstra's Shortest Path", description: "Apply greedy algorithms to solve weighted shortest-path problems with Dijkstra's.", algorithmId: 'dijkstra', duration: '45 min', difficulty: 'Advanced' },
      { id: 'l10', title: 'Heap Sort & Binary Heaps', description: 'Implement heap sort and understand the power of the heap data structure.', algorithmId: 'heap-sort', duration: '40 min', difficulty: 'Advanced' },
    ],
  },
];

const DEFAULT_PREFS: LearningPreferences = {
  dailyGoalMinutes: 30,
  preferredDifficulty: 'Any',
  focusMode: 'balanced',
  includeQuizzes: true,
  showHints: true,
};

type LessonQuiz = {
  question: string;
  options: string[];
  correctIndex: number;
};

const LESSON_QUIZZES: Record<string, LessonQuiz> = {
  l1: {
    question: 'What is an algorithm?',
    options: [
      'A random guess to solve a problem',
      'A step-by-step procedure to solve a problem',
      'Only a programming language feature',
      'A type of database',
    ],
    correctIndex: 1,
  },
  l2: {
    question: 'Bubble Sort compares which elements each step?',
    options: [
      'First and last elements only',
      'Random two elements',
      'Adjacent elements',
      'Only even-indexed elements',
    ],
    correctIndex: 2,
  },
  l3: {
    question: 'Binary Search requires the array to be:',
    options: ['Reversed', 'Sorted', 'Unique', 'Two-dimensional'],
    correctIndex: 1,
  },
  l4: {
    question: 'Merge Sort strategy is:',
    options: ['Greedy', 'Dynamic programming', 'Divide and conquer', 'Backtracking'],
    correctIndex: 2,
  },
  l5: {
    question: 'Quick Sort performance depends strongly on:',
    options: ['Pivot selection', 'Array color', 'RAM size only', 'Compiler name'],
    correctIndex: 0,
  },
  l6: {
    question: 'BFS primarily uses which data structure?',
    options: ['Stack', 'Queue', 'Heap', 'Hash set'],
    correctIndex: 1,
  },
  l7: {
    question: 'DFS commonly uses:',
    options: ['Queue only', 'Stack or recursion', 'Linked list only', 'Binary heap'],
    correctIndex: 1,
  },
  l8: {
    question: 'In BST, left subtree values are typically:',
    options: ['Greater than root', 'Equal to root only', 'Less than root', 'Unordered'],
    correctIndex: 2,
  },
  l9: {
    question: "Dijkstra's algorithm works correctly when edge weights are:",
    options: ['Negative only', 'Non-negative', 'All equal to zero', 'Strings'],
    correctIndex: 1,
  },
  l10: {
    question: 'Heap Sort first builds:',
    options: ['A hash table', 'A max heap', 'A linked list', 'A binary search tree'],
    correctIndex: 1,
  },
};

function parseMinutes(duration: string): number {
  const n = Number.parseInt(duration, 10);
  return Number.isFinite(n) ? n : 0;
}

function LessonCard({ lesson, completed, locked, onComplete }: {
  lesson: Lesson;
  completed: boolean;
  locked: boolean;
  onComplete: () => void;
}) {
  return (
    <div style={{
      display: 'flex', alignItems: 'flex-start', gap: '14px',
      padding: '16px', borderRadius: '10px',
      background: completed ? 'rgba(52,211,153,0.05)' : locked ? 'rgba(255,255,255,0.02)' : 'var(--bg-elevated)',
      border: `1px solid ${completed ? 'rgba(52,211,153,0.2)' : locked ? 'var(--border)' : 'var(--border-strong)'}`,
      opacity: locked ? 0.5 : 1,
      transition: 'all 0.2s',
    }}>
      <div style={{ marginTop: '1px', flexShrink: 0 }}>
        {completed ? <CheckCircle size={18} color="#34d399" fill="rgba(52,211,153,0.2)" />
          : locked ? <Lock size={18} color="var(--text-muted)" />
          : <Circle size={18} color="var(--text-muted)" />}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px', flexWrap: 'wrap' }}>
          <span style={{ fontWeight: 600, fontSize: '0.9rem', color: completed ? 'var(--accent-emerald)' : 'var(--text-primary)' }}>
            {lesson.title}
          </span>
          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{lesson.duration}</span>
          {completed && <span style={{ fontSize: '0.7rem', color: 'var(--accent-emerald)', fontWeight: 600 }}>+50 XP</span>}
        </div>
        <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{lesson.description}</p>
      </div>
      {!locked && !completed && (
        <button onClick={onComplete}
          style={{
            display: 'flex', alignItems: 'center', gap: '5px',
            padding: '7px 14px', borderRadius: '8px', fontSize: '0.78rem', fontWeight: 600,
            background: 'linear-gradient(135deg, var(--accent-violet-dark), var(--accent-violet))',
            color: 'white', border: 'none', cursor: 'pointer', flexShrink: 0,
            boxShadow: '0 0 14px rgba(167,139,250,0.25)',
          }}>
          Complete <ChevronRight size={12} />
        </button>
      )}
    </div>
  );
}

export default function LearnPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { user, loading, refreshUser } = useAuth();
  const [prefs, setPrefs] = useState<LearningPreferences>(DEFAULT_PREFS);
  const [localCompletedLessons, setLocalCompletedLessons] = useState<string[]>([]);
  const [activeTestLessonId, setActiveTestLessonId] = useState<string | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [testError, setTestError] = useState('');

  useEffect(() => {
    const raw = localStorage.getItem('learning_prefs_v1');
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw) as Partial<LearningPreferences>;
      setPrefs({ ...DEFAULT_PREFS, ...parsed });
    } catch {
      setPrefs(DEFAULT_PREFS);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('learning_prefs_v1', JSON.stringify(prefs));
  }, [prefs]);

  useEffect(() => {
    if (!user) return;
    try {
      setLocalCompletedLessons(JSON.parse(user.completedLessons || '[]'));
    } catch {
      setLocalCompletedLessons([]);
    }
  }, [user]);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login?message=Please login to access learning paths');
    }
  }, [loading, user, router]);

  const completedLessons = localCompletedLessons;
  const totalLessons = LEARNING_PATHS.flatMap(p => p.lessons).length;
  const progressPct = Math.round((completedLessons.length / totalLessons) * 100);
  const completedTodayMinutes = useMemo(() => {
    const completedSet = new Set(completedLessons);
    return LEARNING_PATHS.flatMap((p) => p.lessons)
      .filter((lesson) => completedSet.has(lesson.id))
      .reduce((sum, lesson) => sum + parseMinutes(lesson.duration), 0);
  }, [completedLessons]);

  if (loading || !user) return null;

  const handleCompleteLesson = async (lessonId: string) => {
    setLocalCompletedLessons((prev) => (prev.includes(lessonId) ? prev : [...prev, lessonId]));
    dispatch(completeLesson(lessonId));
    try {
      await fetch('/api/user/complete-lesson', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lessonId }),
      });
      await refreshUser();
    } catch {
      // Keep optimistic completion state if network fails
    }
  };

  const openTestForLesson = (lessonId: string) => {
    setActiveTestLessonId(lessonId);
    setSelectedAnswer(null);
    setTestError('');
  };

  const closeTest = () => {
    setActiveTestLessonId(null);
    setSelectedAnswer(null);
    setTestError('');
  };

  const submitTest = () => {
    if (!activeTestLessonId) return;
    const quiz = LESSON_QUIZZES[activeTestLessonId];
    if (!quiz) {
      void handleCompleteLesson(activeTestLessonId);
      closeTest();
      return;
    }
    if (selectedAnswer === null) {
      setTestError('Please choose an answer first.');
      return;
    }
    if (selectedAnswer !== quiz.correctIndex) {
      setTestError('Not correct yet. Review and try again.');
      return;
    }
    void handleCompleteLesson(activeTestLessonId);
    closeTest();
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }} className="mesh-bg">
      <Navbar />
      <div style={{ flex: 1, paddingTop: '80px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '32px 24px' }}>
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '32px' }}>
            <h1 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '6px' }}>
              Learning <span className="gradient-text">Paths</span>
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Follow structured roadmaps from Beginner to Advanced. Earn XP and unlock badges.
            </p>
          </motion.div>

          {/* Stats bar */}
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            style={{
              display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
              gap: '12px', marginBottom: '32px',
            }}>
            {[
              { icon: <Zap size={18} color="#a78bfa" />, label: 'Total XP', value: `${user.totalXP} XP`, accent: '#a78bfa', bg: 'rgba(167,139,250,0.08)' },
              { icon: <CheckCircle size={18} color="#34d399" />, label: 'Completed', value: `${completedLessons.length}/${totalLessons}`, accent: '#34d399', bg: 'rgba(52,211,153,0.08)' },
              { icon: <Flame size={18} color="#fb923c" />, label: 'Streak', value: `${user.streak} days`, accent: '#fb923c', bg: 'rgba(251,146,60,0.08)' },
              { icon: <Trophy size={18} color="#fbbf24" />, label: 'Awarded', value: `0`, accent: '#fbbf24', bg: 'rgba(251,191,36,0.08)' },
            ].map(({ icon, label, value, accent, bg }) => (
              <div key={label} style={{
                padding: '16px', borderRadius: '12px',
                background: bg, border: `1px solid ${accent}25`,
                display: 'flex', alignItems: 'center', gap: '12px',
              }}>
                {icon}
                <div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{label}</div>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem', color: accent }}>{value}</div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Learning settings */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            style={{
              marginBottom: '24px',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border)',
              borderRadius: '14px',
              padding: '16px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap', marginBottom: '12px' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>Learning Settings</div>
              <div style={{ fontSize: '0.78rem', color: completedTodayMinutes >= prefs.dailyGoalMinutes ? 'var(--accent-emerald)' : 'var(--text-muted)' }}>
                Daily Goal: {completedTodayMinutes}/{prefs.dailyGoalMinutes} min
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px' }}>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Daily Goal (minutes)
                <input
                  type="number"
                  min={10}
                  max={180}
                  step={5}
                  value={prefs.dailyGoalMinutes}
                  onChange={(e) => setPrefs((p) => ({ ...p, dailyGoalMinutes: Number(e.target.value) || 30 }))}
                  style={{ background: 'var(--bg-elevated)', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '8px' }}
                />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Preferred Difficulty
                <select
                  value={prefs.preferredDifficulty}
                  onChange={(e) => setPrefs((p) => ({ ...p, preferredDifficulty: e.target.value as LearningPreferences['preferredDifficulty'] }))}
                  style={{ background: 'var(--bg-elevated)', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '8px' }}
                >
                  <option value="Any">Any</option>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Focus Mode
                <select
                  value={prefs.focusMode}
                  onChange={(e) => setPrefs((p) => ({ ...p, focusMode: e.target.value as LearningPreferences['focusMode'] }))}
                  style={{ background: 'var(--bg-elevated)', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '8px', padding: '8px' }}
                >
                  <option value="balanced">Balanced</option>
                  <option value="theory-first">Theory First</option>
                  <option value="practice-first">Practice First</option>
                </select>
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <input
                  type="checkbox"
                  checked={prefs.includeQuizzes}
                  onChange={(e) => setPrefs((p) => ({ ...p, includeQuizzes: e.target.checked }))}
                />
                Include quiz checks
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <input
                  type="checkbox"
                  checked={prefs.showHints}
                  onChange={(e) => setPrefs((p) => ({ ...p, showHints: e.target.checked }))}
                />
                Show learning hints
              </label>
            </div>
          </motion.div>

          {/* Overall progress */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
            style={{ marginBottom: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '6px' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Overall Progress</span>
              <span style={{ fontWeight: 700, color: 'var(--accent-violet)' }}>{progressPct}%</span>
            </div>
            <div style={{ height: '6px', background: 'var(--bg-overlay)', borderRadius: '3px', overflow: 'hidden' }}>
              <motion.div
                initial={{ width: 0 }} animate={{ width: `${progressPct}%` }} transition={{ duration: 0.8, ease: 'easeOut' }}
                style={{ height: '100%', background: 'linear-gradient(90deg, var(--accent-violet-dark), var(--accent-violet))', borderRadius: '3px' }}
              />
            </div>
          </motion.div>

          {/* Learning paths */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {LEARNING_PATHS.map((path, pi) => {
              const pathLessons = path.lessons
                .filter((lesson) => prefs.preferredDifficulty === 'Any' || lesson.difficulty === prefs.preferredDifficulty)
                .sort((a, b) => {
                  if (prefs.focusMode === 'practice-first') return parseMinutes(a.duration) - parseMinutes(b.duration);
                  if (prefs.focusMode === 'theory-first') return parseMinutes(b.duration) - parseMinutes(a.duration);
                  return 0;
                });

              if (pathLessons.length === 0) {
                return null;
              }
              const completedCount = pathLessons.filter(l => completedLessons.includes(l.id)).length;
              const pathPct = Math.round((completedCount / pathLessons.length) * 100);

              return (
                <motion.div key={path.id}
                  initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + pi * 0.08 }}
                  style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: '16px', overflow: 'hidden' }}
                >
                  {/* Path header */}
                  <div style={{ padding: '24px', borderBottom: '1px solid var(--border)', position: 'relative', overflow: 'hidden' }}>
                    <div style={{
                      position: 'absolute', inset: 0,
                      background: `linear-gradient(135deg, ${path.color.includes('emerald') ? 'rgba(52,211,153,0.06)' : path.color.includes('violet') ? 'rgba(167,139,250,0.06)' : 'rgba(251,113,133,0.06)'}, transparent)`,
                    }} />
                    <div style={{ position: 'relative', zIndex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap', marginBottom: '8px' }}>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <h2 style={{ fontSize: '1.1rem', fontWeight: 800 }}>{path.title}</h2>
                            <span style={{
                              fontSize: '0.7rem', padding: '2px 8px', borderRadius: '5px', fontWeight: 600,
                              background: path.level === 'Beginner' ? 'rgba(52,211,153,0.1)' : path.level === 'Intermediate' ? 'rgba(167,139,250,0.1)' : 'rgba(251,113,133,0.1)',
                              color: path.level === 'Beginner' ? '#34d399' : path.level === 'Intermediate' ? '#a78bfa' : '#fb7185',
                              border: `1px solid ${path.level === 'Beginner' ? 'rgba(52,211,153,0.2)' : path.level === 'Intermediate' ? 'rgba(167,139,250,0.2)' : 'rgba(251,113,133,0.2)'}`,
                            }}>{path.level}</span>
                          </div>
                          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>{path.description}</p>
                        </div>
                        <div style={{ textAlign: 'right', flexShrink: 0 }}>
                          <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)' }}>{pathPct}%</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{completedCount}/{pathLessons.length} lessons</div>
                        </div>
                      </div>
                      {/* Progress bar */}
                      <div style={{ height: '4px', background: 'var(--bg-overlay)', borderRadius: '2px', overflow: 'hidden', marginTop: '12px' }}>
                        <motion.div
                          initial={{ width: 0 }} animate={{ width: `${pathPct}%` }}
                          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 + pi * 0.1 }}
                          style={{ height: '100%', background: `linear-gradient(90deg, ${path.color.replace('from-', '').replace('to-', '').split(' ').map(c => `var(--tw-${c})` ).join(', ')})`, borderRadius: '2px',
                            backgroundImage: path.level === 'Beginner' ? 'linear-gradient(90deg, #059669, #34d399)' : path.level === 'Intermediate' ? 'linear-gradient(90deg, #7c3aed, #a78bfa)' : 'linear-gradient(90deg, #e11d48, #fb7185)',
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Lessons */}
                  <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {prefs.showHints && (
                      <div style={{
                        padding: '10px 12px',
                        borderRadius: '8px',
                        background: 'rgba(34,211,238,0.08)',
                        border: '1px solid rgba(34,211,238,0.2)',
                        color: 'var(--accent-cyan)',
                        fontSize: '0.8rem',
                      }}>
                        Study hint: open the visualizer after each lesson and run at least 10 steps to build intuition.
                      </div>
                    )}
                    {prefs.includeQuizzes && (
                      <div style={{
                        padding: '10px 12px',
                        borderRadius: '8px',
                        background: 'rgba(167,139,250,0.08)',
                        border: '1px solid rgba(167,139,250,0.2)',
                        color: 'var(--accent-violet)',
                        fontSize: '0.8rem',
                      }}>
                        Quiz mode: after finishing this path, explain one algorithm from memory before moving on.
                      </div>
                    )}
                    {pathLessons.map((lesson, li) => {
                      const isCompleted = completedLessons.includes(lesson.id);
                      const isLocked = li > 0 && !completedLessons.includes(pathLessons[li - 1].id);
                      return (
                        <LessonCard
                          key={lesson.id}
                          lesson={lesson}
                          completed={isCompleted}
                          locked={isLocked}
                          onComplete={() => openTestForLesson(lesson.id)}
                        />
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
      {activeTestLessonId && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.55)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '16px',
          zIndex: 50,
        }}>
          <div style={{
            width: '100%',
            maxWidth: '520px',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border)',
            borderRadius: '14px',
            padding: '18px',
          }}>
            <h3 style={{ margin: 0, marginBottom: '10px', fontSize: '1rem' }}>Lesson Check</h3>
            <p style={{ margin: 0, marginBottom: '14px', color: 'var(--text-secondary)', fontSize: '0.86rem' }}>
              Pass this quick test to complete the lesson and unlock the next one.
            </p>
            {(() => {
              const quiz = LESSON_QUIZZES[activeTestLessonId];
              if (!quiz) {
                return (
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.86rem', marginBottom: '12px' }}>
                    No quiz configured for this lesson. Click Finish to mark complete.
                  </div>
                );
              }
              return (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.9rem' }}>{quiz.question}</div>
                  {quiz.options.map((option, idx) => (
                    <label key={option} style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px 10px',
                      borderRadius: '8px',
                      border: '1px solid var(--border)',
                      background: selectedAnswer === idx ? 'rgba(167,139,250,0.12)' : 'var(--bg-elevated)',
                      cursor: 'pointer',
                    }}>
                      <input
                        type="radio"
                        name="lesson-quiz"
                        checked={selectedAnswer === idx}
                        onChange={() => setSelectedAnswer(idx)}
                      />
                      <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>{option}</span>
                    </label>
                  ))}
                </div>
              );
            })()}
            {testError && (
              <div style={{
                marginTop: '10px',
                padding: '8px 10px',
                borderRadius: '8px',
                background: 'rgba(239,68,68,0.12)',
                border: '1px solid rgba(239,68,68,0.28)',
                color: '#f87171',
                fontSize: '0.82rem',
              }}>
                {testError}
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '14px' }}>
              <button
                onClick={closeTest}
                style={{
                  padding: '8px 12px',
                  borderRadius: '8px',
                  border: '1px solid var(--border)',
                  background: 'var(--bg-elevated)',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
              <button
                onClick={submitTest}
                style={{
                  padding: '8px 12px',
                  borderRadius: '8px',
                  border: 'none',
                  background: 'linear-gradient(135deg, var(--accent-violet-dark), var(--accent-violet))',
                  color: '#fff',
                  cursor: 'pointer',
                  fontWeight: 600,
                }}
              >
                Finish Test
              </button>
            </div>
          </div>
        </div>
      )}
      <Footer />
    </div>
  );
}
