import { NextResponse } from "next/server";
import { z } from "zod";

import { signSessionToken } from "@/server/auth/jwt";
import { hashPassword } from "@/server/auth/password";
import { SESSION_COOKIE_NAME, sessionCookieOptions } from "@/server/auth/session";
import { db, newId } from "@/server/db/memory";

const schema = z.object({
  username: z.string().min(2).max(24),
  email: z.string().email(),
  password: z.string().min(6).max(200),
});

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Invalid payload" },
      { status: 400 },
    );
  }

  const email = parsed.data.email.toLowerCase();
  if (db.userIdByEmail.has(email)) {
    return NextResponse.json({ message: "Email already in use" }, { status: 409 });
  }

  const userId = newId("usr");
  const user = {
    id: userId,
    email,
    username: parsed.data.username,
    passwordHash: hashPassword(parsed.data.password),
    avatarUrl: null,
    level: 1,
    createdAt: new Date().toISOString(),
  };

  db.usersById.set(userId, user);
  db.userIdByEmail.set(email, userId);

  const token = await signSessionToken({
    sub: userId,
    email: user.email,
    username: user.username,
  });

  const res = NextResponse.json({
    user: { id: user.id, email: user.email, username: user.username, level: user.level, avatarUrl: user.avatarUrl },
  });
  res.cookies.set(SESSION_COOKIE_NAME, token, sessionCookieOptions());
  return res;
}

