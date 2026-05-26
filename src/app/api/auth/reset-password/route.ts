import { NextResponse } from "next/server";
import { z } from "zod";

import { hashPassword } from "@/server/auth/password";
import { db } from "@/server/db/memory";

const schema = z.object({
  token: z.string().min(1),
  password: z.string().min(6).max(200),
});

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid payload" }, { status: 400 });
  }

  const tokenMeta = db.passwordResetTokens.get(parsed.data.token);
  if (!tokenMeta || tokenMeta.expiresAt < Date.now()) {
    return NextResponse.json({ message: "Invalid or expired token" }, { status: 400 });
  }

  const user = db.usersById.get(tokenMeta.userId);
  if (!user) {
    return NextResponse.json({ message: "Invalid token" }, { status: 400 });
  }

  user.passwordHash = hashPassword(parsed.data.password);
  db.usersById.set(user.id, user);
  db.passwordResetTokens.delete(parsed.data.token);

  return NextResponse.json({ ok: true as const });
}

