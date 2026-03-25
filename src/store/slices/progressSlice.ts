import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ProgressState } from '@/types';

const initialState: ProgressState = {
  completedLessons: [],
  totalXP: 0,
  streak: 0,
  badges: [],
};

const progressSlice = createSlice({
  name: 'progress',
  initialState,
  reducers: {
    completeLesson(state, action: PayloadAction<string>) {
      if (!state.completedLessons.includes(action.payload)) {
        state.completedLessons.push(action.payload);
        state.totalXP += 50;
        // Award badges
        if (state.completedLessons.length === 1) state.badges.push('first-step');
        if (state.completedLessons.length === 5) state.badges.push('curious-mind');
        if (state.completedLessons.length === 10) state.badges.push('algorithm-adept');
      }
    },
    addXP(state, action: PayloadAction<number>) {
      state.totalXP += action.payload;
    },
    incrementStreak(state) {
      state.streak += 1;
    },
    resetProgress() {
      return initialState;
    },
  },
});

export const { completeLesson, addXP, incrementStreak, resetProgress } = progressSlice.actions;
export default progressSlice.reducer;
