import { NextResponse } from "next/server";
import { cookies } from "next/headers";

import { verifySessionToken } from "@/server/auth/jwt";
import { SESSION_COOKIE_NAME } from "@/server/auth/session";
import { db } from "@/server/db/memory";

export async function GET() {
  const token = (await cookies()).get(SESSION_COOKIE_NAME)?.value;
  if (!token) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const payload = await verifySessionToken(token);
    const user = db.usersById.get(payload.sub);
    if (!user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        level: user.level,
        avatarUrl: user.avatarUrl,
      },
    });
  } catch {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
}

