import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { BookmarksState } from '@/types';

const initialState: BookmarksState = {
  bookmarkedIds: [],
};

const bookmarksSlice = createSlice({
  name: 'bookmarks',
  initialState,
  reducers: {
    setBookmarks(state, action: PayloadAction<string[]>) {
      state.bookmarkedIds = action.payload;
    },
    toggleBookmark(state, action: PayloadAction<string>) {
      const idx = state.bookmarkedIds.indexOf(action.payload);
      if (idx === -1) state.bookmarkedIds.push(action.payload);
      else state.bookmarkedIds.splice(idx, 1);
    },
    clearBookmarks() {
      return initialState;
    },
  },
});

export const { setBookmarks, toggleBookmark, clearBookmarks } = bookmarksSlice.actions;
export default bookmarksSlice.reducer;
