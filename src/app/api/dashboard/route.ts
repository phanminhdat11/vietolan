import { NextResponse } from "next/server";

import { requireUser } from "@/server/auth/require-user";
import { db } from "@/server/db/memory";

function dateKey(iso: string) {
  return iso.slice(0, 10);
}

export async function GET() {
  const user = await requireUser();
  if (!user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  const history = db.practiceHistory.filter((h) => h.userId === user.id);
  const totalPractices = history.length;
  const recent = history.slice(0, 30);

  const accuracy =
    recent.length === 0
      ? 0
      : Math.round(
          recent.reduce((sum, h) => sum + (h.scoreAvg >= 85 ? 1 : 0), 0) /
            recent.length *
            100,
        );

  const byTopic = new Map<string, { count: number; correct: number }>();
  for (const h of recent) {
    const cur = byTopic.get(h.topic) ?? { count: 0, correct: 0 };
    cur.count += 1;
    cur.correct += h.scoreAvg >= 85 ? 1 : 0;
    byTopic.set(h.topic, cur);
  }

  const weakTopics = Array.from(byTopic.entries())
    .map(([topic, s]) => ({
      topic,
      accuracy: s.count ? Math.round((s.correct / s.count) * 100) : 0,
    }))
    .sort((a, b) => a.accuracy - b.accuracy)
    .slice(0, 4);

  const recommended = weakTopics[0]
    ? { topic: weakTopics[0].topic, difficulty: "easy" }
    : { topic: "daily", difficulty: "easy" };

  // streak: consecutive days with any practice
  const days = new Set(history.map((h) => dateKey(h.createdAt)));
  let today = new Date();
  let streak = 0;
  for (;;) {
    const key = today.toISOString().slice(0, 10);
    if (!days.has(key)) break;
    streak += 1;
    today = new Date(today.getTime() - 24 * 60 * 60 * 1000);
  }

  return NextResponse.json({
    todayStreak: streak,
    totalPractices,
    accuracy,
    weakTopics,
    recommended,
  });
}

