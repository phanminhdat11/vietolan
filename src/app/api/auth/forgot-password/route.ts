import { NextResponse } from "next/server";
import { z } from "zod";

import { db, newId } from "@/server/db/memory";

const schema = z.object({ email: z.string().email() });

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid payload" }, { status: 400 });
  }

  const email = parsed.data.email.toLowerCase();
  const userId = db.userIdByEmail.get(email);

  // Always return ok to avoid user enumeration.
  if (!userId) {
    return NextResponse.json({ ok: true as const });
  }

  const token = newId("rst");
  db.passwordResetTokens.set(token, {
    userId,
    createdAt: new Date().toISOString(),
    expiresAt: Date.now() + 1000 * 60 * 30,
  });

  // In production you'd email a link: /reset-password?token=...
  return NextResponse.json({
    ok: true as const,
    token: process.env.NODE_ENV === "production" ? undefined : token,
  });
}

