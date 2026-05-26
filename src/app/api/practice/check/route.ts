import { NextResponse } from "next/server";
import { z } from "zod";

import type {
  PracticeDifficulty,
  PracticeMode,
  PracticeTopic,
} from "@/features/practice/practice-slice";
import { requireUser } from "@/server/auth/require-user";
import { db, newId } from "@/server/db/memory";
import { checkAnswer } from "@/server/practice/checker";

const schema = z.object({
  promptId: z.string().min(1),
  prompt: z.string().min(1),
  mode: z.enum(["vi-en", "en-vi"]) satisfies z.ZodType<PracticeMode>,
  topic: z.enum([
    "daily",
    "business",
    "travel",
    "technology",
    "education",
    "love",
    "weather",
    "interview",
    "ielts",
    "random",
  ]) satisfies z.ZodType<PracticeTopic>,
  difficulty: z.enum(["easy", "medium", "hard"]) satisfies z.ZodType<PracticeDifficulty>,
  answer: z.string().max(5000),
});

export async function POST(req: Request) {
  const user = await requireUser();
  if (!user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid payload" }, { status: 400 });
  }

  const result = checkAnswer(parsed.data);

  db.practiceHistory.unshift({
    id: newId("his"),
    userId: user.id,
    promptId: parsed.data.promptId,
    topic: parsed.data.topic,
    mode: parsed.data.mode,
    difficulty: parsed.data.difficulty,
    overall: result.feedback.overall,
    scoreAvg: Math.round(result.scoreAvg),
    createdAt: new Date().toISOString(),
  });

  // simple leveling: +1 level per 10 practices
  const practices = db.practiceHistory.filter((h) => h.userId === user.id).length;
  user.level = Math.max(1, Math.floor(practices / 10) + 1);
  db.usersById.set(user.id, user);

  return NextResponse.json({ feedback: result.feedback });
}

