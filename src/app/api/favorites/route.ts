import { NextResponse } from "next/server";
import { z } from "zod";

import { requireUser } from "@/server/auth/require-user";
import { db, newId } from "@/server/db/memory";

export async function GET() {
  const user = await requireUser();
  if (!user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  const items = db.favorites.filter((f) => f.userId === user.id);
  return NextResponse.json({
    items: items.map((item) => ({
      id: item.id,
      promptId: item.promptId,
      prompt: item.prompt,
      yourAnswer: item.yourAnswer,
      betterAnswer: item.betterAnswer,
      naturalAnswer: item.naturalAnswer,
      createdAt: item.createdAt,
    })),
  });
}

const schema = z.object({
  promptId: z.string().min(1),
  prompt: z.string().min(1),
  yourAnswer: z.string().min(1),
  betterAnswer: z.string().min(1),
  naturalAnswer: z.string().min(1),
});

export async function POST(req: Request) {
  const user = await requireUser();
  if (!user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid payload" }, { status: 400 });
  }

  const item = {
    id: newId("fav"),
    userId: user.id,
    createdAt: new Date().toISOString(),
    ...parsed.data,
  };
  db.favorites.unshift(item);

  return NextResponse.json({
    id: item.id,
    promptId: item.promptId,
    prompt: item.prompt,
    yourAnswer: item.yourAnswer,
    betterAnswer: item.betterAnswer,
    naturalAnswer: item.naturalAnswer,
    createdAt: item.createdAt,
  });
}
