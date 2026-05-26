import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type FavoriteItem = {
  id: string;
  promptId: string;
  prompt: string;
  yourAnswer: string;
  betterAnswer: string;
  naturalAnswer: string;
  createdAt: string;
};

type FavoritesState = {
  items: FavoriteItem[];
};

const initialState: FavoritesState = {
  items: [],
};

const slice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    favoritesSet(state, action: PayloadAction<FavoriteItem[]>) {
      state.items = action.payload;
    },
    favoriteAdded(state, action: PayloadAction<FavoriteItem>) {
      state.items.unshift(action.payload);
    },
  },
});

export const { favoritesSet, favoriteAdded } = slice.actions;
export const favoritesReducer = slice.reducer;

