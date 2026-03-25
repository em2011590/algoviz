// ─── Algorithm Types ─────────────────────────────────────────────────────────

export type AlgorithmCategory = 'sorting' | 'searching' | 'graph' | 'tree';

export type Complexity = 'O(1)' | 'O(log n)' | 'O(n)' | 'O(n log n)' | 'O(n²)' | 'O(2^n)' | 'O(V+E)' | 'O(V²)' | 'O(E log V)';

export interface AlgorithmMeta {
  id: string;
  name: string;
  category: AlgorithmCategory;
  timeComplexity: { best: string; average: string; worst: string };
  spaceComplexity: string;
  description: string;
  longDescription: string;
  useCases: string[];
  tags: string[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  pseudocode: string;
  codeTemplate: string;
  prerequisites?: string[];
  commonMistakes?: string[];
  whenToUse?: string[];
  whenNotToUse?: string[];
  deepDiveQuestions?: string[];
}

// ─── Visualizer Types ─────────────────────────────────────────────────────────

export interface SortingFrame {
  array: number[];
  comparing: number[];
  swapped: number[];
  sorted: number[];
  pivot?: number;
}

export interface GraphNode {
  id: string;
  label: string;
  x: number;
  y: number;
}

export interface GraphEdge {
  from: string;
  to: string;
  weight?: number;
}

export interface GraphFrame {
  visited: Set<string>;
  current: string | null;
  queue: string[];
  path: string[];
  distances?: Record<string, number>;
}

export interface TreeNode {
  value: number;
  left: TreeNode | null;
  right: TreeNode | null;
  id: string;
  x?: number;
  y?: number;
}

export interface TreeFrame {
  highlighted: string[];
  visiting: string | null;
  path: string[];
}

export type VisualizerCategory = 'sorting' | 'graph' | 'tree' | 'searching';

// ─── Learning Path Types ──────────────────────────────────────────────────────

export interface Lesson {
  id: string;
  title: string;
  description: string;
  algorithmId: string;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface LearningPath {
  id: string;
  title: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  color: string;
  lessons: Lesson[];
  estimatedHours: number;
}

export interface LearningPreferences {
  dailyGoalMinutes: number;
  preferredDifficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Any';
  focusMode: 'balanced' | 'theory-first' | 'practice-first';
  includeQuizzes: boolean;
  showHints: boolean;
}

// ─── Redux State Types ────────────────────────────────────────────────────────

export interface ProgressState {
  completedLessons: string[];
  totalXP: number;
  streak: number;
  badges: string[];
}

export interface BookmarksState {
  bookmarkedIds: string[];
}

// ─── Zustand Animation Store ──────────────────────────────────────────────────

export interface AnimationState {
  isPlaying: boolean;
  isPaused: boolean;
  speed: number; // ms per frame delay
  currentStep: number;
  totalSteps: number;
  activeAlgorithm: string;
  activeCategory: VisualizerCategory;
  sidebarOpen: boolean;
  arraySize: number;
  setIsPlaying: (v: boolean) => void;
  setIsPaused: (v: boolean) => void;
  setSpeed: (v: number) => void;
  setCurrentStep: (v: number) => void;
  setTotalSteps: (v: number) => void;
  setActiveAlgorithm: (v: string) => void;
  setActiveCategory: (v: VisualizerCategory) => void;
  setSidebarOpen: (v: boolean) => void;
  setArraySize: (v: number) => void;
  reset: () => void;
}
