import crypto from "crypto";

export type DbUser = {
  id: string;
  email: string;
  username: string;
  passwordHash: string;
  level: number;
  avatarUrl?: string | null;
  createdAt: string;
};

export type DbPracticeHistoryItem = {
  id: string;
  userId: string;
  promptId: string;
  topic: string;
  mode: string;
  difficulty: string;
  overall: "correct" | "partial" | "incorrect";
  scoreAvg: number;
  createdAt: string;
};

export type DbFavoriteItem = {
  id: string;
  userId: string;
  promptId: string;
  prompt: string;
  yourAnswer: string;
  betterAnswer: string;
  naturalAnswer: string;
  createdAt: string;
};

type MemoryDb = {
  usersById: Map<string, DbUser>;
  userIdByEmail: Map<string, string>;
  practiceHistory: DbPracticeHistoryItem[];
  favorites: DbFavoriteItem[];
  passwordResetTokens: Map<
    string,
    { userId: string; expiresAt: number; createdAt: string }
  >;
};

declare global {
  var __VIETOLAN_DB__: MemoryDb | undefined;
}

function createDb(): MemoryDb {
  return {
    usersById: new Map(),
    userIdByEmail: new Map(),
    practiceHistory: [],
    favorites: [],
    passwordResetTokens: new Map(),
  };
}

export const db: MemoryDb = globalThis.__VIETOLAN_DB__ ?? createDb();
globalThis.__VIETOLAN_DB__ = db;

export function newId(prefix: string) {
  return `${prefix}_${crypto.randomBytes(10).toString("hex")}`;
}
