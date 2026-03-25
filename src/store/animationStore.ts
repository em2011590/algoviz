import { create } from 'zustand';
import { AnimationState, VisualizerCategory } from '@/types';

export const useAnimationStore = create<AnimationState>((set) => ({
  isPlaying: false,
  isPaused: false,
  speed: 300,
  currentStep: 0,
  totalSteps: 0,
  activeAlgorithm: 'bubble',
  activeCategory: 'sorting',
  sidebarOpen: true,
  arraySize: 20,

  setIsPlaying: (v) => set({ isPlaying: v }),
  setIsPaused: (v) => set({ isPaused: v }),
  setSpeed: (v) => set({ speed: v }),
  setCurrentStep: (v) => set({ currentStep: v }),
  setTotalSteps: (v) => set({ totalSteps: v }),
  setActiveAlgorithm: (v) => set({ activeAlgorithm: v }),
  setActiveCategory: (v: VisualizerCategory) => set({ activeCategory: v }),
  setSidebarOpen: (v) => set({ sidebarOpen: v }),
  setArraySize: (v) => set({ arraySize: v }),
  reset: () => set({ isPlaying: false, isPaused: false, currentStep: 0, totalSteps: 0 }),
}));
