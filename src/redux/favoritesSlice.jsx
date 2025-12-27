import { createSlice } from '@reduxjs/toolkit';

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: [],
  reducers: {
    toggleFavorite: (state, action) => {
      const item = action.payload;
      const itemId = item.id || item.event_id;
      const exists = state.find(fav => (fav.id === itemId || fav.event_id === itemId));
      if (exists) {
        return state.filter(fav => (fav.id !== itemId && fav.event_id !== itemId));
      }
      state.push({ ...item, id: itemId });
    },
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
