import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function sleep(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

export function generateRandomArray(size: number, min = 5, max = 100): number[] {
  return Array.from({ length: size }, () => Math.floor(Math.random() * (max - min + 1)) + min);
}

export function formatComplexity(str: string): string {
  return str;
}

export const COMPLEXITY_COLORS: Record<string, string> = {
  'O(1)': '#10b981',
  'O(log n)': '#06b6d4',
  'O(n)': '#f59e0b',
  'O(n log n)': '#f97316',
  'O(n²)': '#ef4444',
  'O(2^n)': '#8b5cf6',
  'O(V+E)': '#06b6d4',
  'O(E log V)': '#f59e0b',
  'O(V²)': '#ef4444',
};

export const DIFFICULTY_COLORS: Record<string, string> = {
  'Beginner': 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  'Intermediate': 'text-amber-400 bg-amber-400/10 border-amber-400/20',
  'Advanced': 'text-rose-400 bg-rose-400/10 border-rose-400/20',
};

export const CATEGORY_ICONS: Record<string, string> = {
  sorting: '⚡',
  searching: '🔍',
  graph: '🕸️',
  tree: '🌳',
};

export const CATEGORY_COLORS: Record<string, string> = {
  sorting: 'from-violet-500 to-purple-600',
  searching: 'from-cyan-500 to-blue-600',
  graph: 'from-emerald-500 to-teal-600',
  tree: 'from-amber-500 to-orange-600',
};
