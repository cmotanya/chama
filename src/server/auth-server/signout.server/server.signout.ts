import { deleteCookie, getCookie } from "@tanstack/react-start/server";
import { getDb } from "../../db.server";
import { SESSION_COOKIE } from "../session.server/session.server";
import { createHash } from "node:crypto";
import { authSessions } from "#/db/schema";
import { eq } from "drizzle-orm";

export async function logoutUser() {
  const token = getCookie(SESSION_COOKIE);
  if (token) {
    const tokenHash = createHash("sha256").update(token).digest("hex");
    await getDb()
      .delete(authSessions)
      .where(eq(authSessions.tokenHash, tokenHash));
  }
  deleteCookie(SESSION_COOKIE, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });
  return { ok: true as const };
}
