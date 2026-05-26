import { configureStore } from "@reduxjs/toolkit";

import { authReducer } from "@/features/auth/auth-slice";
import { favoritesReducer } from "@/features/favorites/favorites-slice";
import { practiceReducer } from "@/features/practice/practice-slice";
import { api } from "@/services/api/api";

export const store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer,
    auth: authReducer,
    practice: practiceReducer,
    favorites: favoritesReducer,
  },
  middleware: (getDefault) => getDefault().concat(api.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

