import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { User } from "@/types/auth";

type AuthState = {
  user: User | null;
};

const initialState: AuthState = {
  user: null,
};

const slice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    authHydrated(state, action: PayloadAction<{ user: User | null }>) {
      state.user = action.payload.user;
    },
    authLoggedOut(state) {
      state.user = null;
    },
  },
});

export const { authHydrated, authLoggedOut } = slice.actions;
export const authReducer = slice.reducer;

