import { NextResponse } from "next/server";
import { z } from "zod";

import type {
  PracticeDifficulty,
  PracticeMode,
  PracticeTopic,
} from "@/features/practice/practice-slice";
import { requireUser } from "@/server/auth/require-user";
import { newId } from "@/server/db/memory";
import { generatePromptText } from "@/server/practice/prompt-bank";

const schema = z.object({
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

  const generated = generatePromptText(parsed.data);
  return NextResponse.json({
    id: newId("prm"),
    mode: parsed.data.mode,
    topic: parsed.data.topic,
    difficulty: parsed.data.difficulty,
    prompt: generated.prompt,
    createdAt: new Date().toISOString(),
  });
}

