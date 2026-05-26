import { cookies } from "next/headers";

import { verifySessionToken } from "@/server/auth/jwt";
import { SESSION_COOKIE_NAME } from "@/server/auth/session";
import { db } from "@/server/db/memory";

export async function requireUser() {
  const token = (await cookies()).get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  try {
    const payload = await verifySessionToken(token);
    const user = db.usersById.get(payload.sub);
    return user ?? null;
  } catch {
    return null;
  }
}

