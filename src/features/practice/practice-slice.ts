import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type PracticeMode = "vi-en" | "en-vi";
export type PracticeTopic =
  | "daily"
  | "business"
  | "travel"
  | "technology"
  | "education"
  | "love"
  | "weather"
  | "interview"
  | "ielts"
  | "random";
export type PracticeDifficulty = "easy" | "medium" | "hard";

export type PracticePrompt = {
  id: string;
  mode: PracticeMode;
  topic: PracticeTopic;
  difficulty: PracticeDifficulty;
  prompt: string;
  createdAt: string;
};

export type PracticeScore = {
  grammar: number;
  vocabulary: number;
  naturalness: number;
  fluency: number;
};

export type PracticeFeedback = {
  overall: "correct" | "partial" | "incorrect";
  score: PracticeScore;
  issues: Array<{ kind: string; message: string }>;
  betterAnswer: string;
  naturalAnswer: string;
};

type PracticeState = {
  mode: PracticeMode;
  topic: PracticeTopic;
  difficulty: PracticeDifficulty;
  currentPrompt: PracticePrompt | null;
  lastFeedback: PracticeFeedback | null;
};

const initialState: PracticeState = {
  mode: "vi-en",
  topic: "daily",
  difficulty: "easy",
  currentPrompt: null,
  lastFeedback: null,
};

const slice = createSlice({
  name: "practice",
  initialState,
  reducers: {
    practiceSettingsUpdated(
      state,
      action: PayloadAction<{
        mode: PracticeMode;
        topic: PracticeTopic;
        difficulty: PracticeDifficulty;
      }>,
    ) {
      state.mode = action.payload.mode;
      state.topic = action.payload.topic;
      state.difficulty = action.payload.difficulty;
    },
    practicePromptSet(state, action: PayloadAction<PracticePrompt | null>) {
      state.currentPrompt = action.payload;
      state.lastFeedback = null;
    },
    practiceFeedbackSet(state, action: PayloadAction<PracticeFeedback | null>) {
      state.lastFeedback = action.payload;
    },
  },
});

export const { practiceSettingsUpdated, practicePromptSet, practiceFeedbackSet } =
  slice.actions;
export const practiceReducer = slice.reducer;

