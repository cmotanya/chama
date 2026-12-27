import { createHash } from "node:crypto";
import { getDb } from "../../db.server";
import { authSessions, users } from "#/db/schema";
import { eq, and, gt } from "drizzle-orm";
import { getCookie } from "@tanstack/react-start/server";
import { SESSION_COOKIE } from "./session.server";

export async function getCurrentUser() {
  const token = getCookie(SESSION_COOKIE);
  if (!token) return null;

  const tokenHash = createHash("sha256").update(token).digest("hex");
  const [session] = await getDb()
    .select({
      id: users.id,
      name: users.name,
      phone: users.phone,
    })
    .from(authSessions)
    .innerJoin(users, eq(authSessions.userId, users.id))
    .where(
      and(
        eq(authSessions.tokenHash, tokenHash),
        gt(authSessions.expiresAt, new Date()),
      ),
    )
    .limit(1);

  return session;
}
