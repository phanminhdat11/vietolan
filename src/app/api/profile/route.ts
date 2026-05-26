import { NextResponse } from "next/server";

import { requireUser } from "@/server/auth/require-user";
import { db } from "@/server/db/memory";

function dateKey(d: Date) {
  return d.toISOString().slice(0, 10);
}

export async function GET() {
  const user = await requireUser();
  if (!user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  const favorites = db.favorites.filter((f) => f.userId === user.id);
  const history = db.practiceHistory.filter((h) => h.userId === user.id);

  const byDay = new Map<string, { count: number; correct: number }>();
  for (const h of history) {
    const key = h.createdAt.slice(0, 10);
    const cur = byDay.get(key) ?? { count: 0, correct: 0 };
    cur.count += 1;
    cur.correct += h.scoreAvg >= 85 ? 1 : 0;
    byDay.set(key, cur);
  }

  const days: Array<{ date: string; practices: number; accuracy: number }> = [];
  for (let i = 13; i >= 0; i -= 1) {
    const d = new Date(Date.now() - i * 24 * 60 * 60 * 1000);
    const key = dateKey(d);
    const s = byDay.get(key);
    days.push({
      date: key,
      practices: s?.count ?? 0,
      accuracy: s?.count ? Math.round((s.correct / s.count) * 100) : 0,
    });
  }

  return NextResponse.json({
    favoriteCount: favorites.length,
    totalPractices: history.length,
    level: user.level,
    history: days,
  });
}

