import { NextResponse } from "next/server";
import { z } from "zod";

import { signSessionToken } from "@/server/auth/jwt";
import { verifyPassword } from "@/server/auth/password";
import { SESSION_COOKIE_NAME, sessionCookieOptions } from "@/server/auth/session";
import { db } from "@/server/db/memory";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid payload" }, { status: 400 });
  }

  const email = parsed.data.email.toLowerCase();
  const userId = db.userIdByEmail.get(email);
  if (!userId) {
    return NextResponse.json({ message: "Invalid email or password" }, { status: 401 });
  }

  const user = db.usersById.get(userId);
  if (!user || !verifyPassword(parsed.data.password, user.passwordHash)) {
    return NextResponse.json({ message: "Invalid email or password" }, { status: 401 });
  }

  const token = await signSessionToken({
    sub: user.id,
    email: user.email,
    username: user.username,
  });

  const res = NextResponse.json({
    user: { id: user.id, email: user.email, username: user.username, level: user.level, avatarUrl: user.avatarUrl },
  });
  res.cookies.set(SESSION_COOKIE_NAME, token, sessionCookieOptions());
  return res;
}

