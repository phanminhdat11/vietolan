import { api } from "@/services/api/api";
import type {
  PracticeDifficulty,
  PracticeFeedback,
  PracticeMode,
  PracticePrompt,
  PracticeTopic,
} from "@/features/practice/practice-slice";
import type { FavoriteItem } from "@/features/favorites/favorites-slice";

export type GeneratePromptRequest = {
  mode: PracticeMode;
  topic: PracticeTopic;
  difficulty: PracticeDifficulty;
};

export type CheckAnswerRequest = {
  promptId: string;
  prompt: string;
  mode: PracticeMode;
  topic: PracticeTopic;
  difficulty: PracticeDifficulty;
  answer: string;
};

export type CheckAnswerResponse = {
  feedback: PracticeFeedback;
};

export const practiceApi = api.injectEndpoints({
  endpoints: (build) => ({
    generatePrompt: build.mutation<PracticePrompt, GeneratePromptRequest>({
      query: (body) => ({ url: "/api/practice/generate", method: "POST", data: body }),
      invalidatesTags: ["Practice"],
    }),
    checkAnswer: build.mutation<CheckAnswerResponse, CheckAnswerRequest>({
      query: (body) => ({ url: "/api/practice/check", method: "POST", data: body }),
      invalidatesTags: ["Practice", "Dashboard", "Profile"],
    }),
    favorites: build.query<{ items: FavoriteItem[] }, void>({
      query: () => ({ url: "/api/favorites", method: "GET" }),
      providesTags: ["Favorites"],
    }),
    favoriteAdd: build.mutation<FavoriteItem, Omit<FavoriteItem, "id" | "createdAt">>({
      query: (body) => ({ url: "/api/favorites", method: "POST", data: body }),
      invalidatesTags: ["Favorites", "Profile"],
    }),
    dashboard: build.query<
      {
        todayStreak: number;
        totalPractices: number;
        accuracy: number;
        weakTopics: Array<{ topic: string; accuracy: number }>;
        recommended: { topic: string; difficulty: string };
      },
      void
    >({
      query: () => ({ url: "/api/dashboard", method: "GET" }),
      providesTags: ["Dashboard"],
    }),
    profile: build.query<
      {
        favoriteCount: number;
        totalPractices: number;
        level: number;
        history: Array<{ date: string; practices: number; accuracy: number }>;
      },
      void
    >({
      query: () => ({ url: "/api/profile", method: "GET" }),
      providesTags: ["Profile"],
    }),
  }),
});

export const {
  useGeneratePromptMutation,
  useCheckAnswerMutation,
  useFavoritesQuery,
  useFavoriteAddMutation,
  useDashboardQuery,
  useProfileQuery,
} = practiceApi;

