import { loginAttempts, users } from "#/db/schema";
import { getDb } from "#/server/db.server";

import { eq, sql } from "drizzle-orm";
import {
  verifyPin,
  scryptAsync,
  LOGIN_WINDOW_MS,
  MAX_LOGIN_ATTEMPTS,
  createSession,
} from "../session.server/session.server";

export async function signinWithPin(input: {
  phone: string;
  pin: string;
  rememberMe: boolean;
}) {
  const db = getDb();
  const now = new Date();
  const attempts = await db
    .select({ lockedUntil: loginAttempts.lockedUntil })
    .from(loginAttempts)
    .where(eq(loginAttempts.phone, input.phone))
    .limit(1);

  if (
    attempts.length > 0 &&
    attempts[0].lockedUntil &&
    attempts[0].lockedUntil > now
  ) {
    return {
      ok: false as const,
      message: "Too many attempts. Please try again in 15 minutes.",
    };
  }

  const user = await db
    .select({ id: users.id, pinHash: users.pinHash })
    .from(users)
    .where(eq(users.phone, input.phone))
    .limit(1);

  const currentUser = user[0];
  const hasUser = user.length > 0;
  const pinMatches = hasUser
    ? await verifyPin(input.pin, currentUser.pinHash)
    : await scryptAsync(input.pin, "chama-login-dummy-salt", 64).then(
        () => false,
      );

  if (!hasUser || !pinMatches) {
    const windowStartedAt = new Date(now.getTime() - LOGIN_WINDOW_MS);
    const lockedUntil = new Date(now.getTime() + LOGIN_WINDOW_MS);
    const isWindowExpired = sql`${loginAttempts.windowStartedAt} <= ${windowStartedAt}`;
    const nextAttempt = sql<number>`
    CASE WHEN ${isWindowExpired} 
    THEN 1 ELSE ${loginAttempts.attempts} + 1 
    END`;

    await db
      .insert(loginAttempts)
      .values({
        phone: input.phone,
        attempts: 1,
        windowStartedAt: now,
        lockedUntil: null,
      })
      .onConflictDoUpdate({
        target: loginAttempts.phone,
        set: {
          attempts: nextAttempt,
          windowStartedAt: sql`
          CASE WHEN ${isWindowExpired} THEN ${now} 
          ELSE ${loginAttempts.windowStartedAt} 
          END`,

          lockedUntil: sql`
          CASE WHEN ${isWindowExpired} THEN NULL
          WHEN ${loginAttempts.attempts} + 1 >= ${MAX_LOGIN_ATTEMPTS} THEN ${lockedUntil} 
          ELSE ${loginAttempts.lockedUntil}
          END`,
        },
      });

    const [updatedAttempt] = await db
      .select({
        lockedUntil: loginAttempts.lockedUntil,
      })
      .from(loginAttempts)
      .where(eq(loginAttempts.phone, input.phone))
      .limit(1);

    return {
      ok: false as const,
      message:
        updatedAttempt.lockedUntil && updatedAttempt.lockedUntil > now
          ? "Too many attempts. Please try again in 15 minutes."
          : "Phone number or PIN is incorrect.",
    };
  }

  await db.delete(loginAttempts).where(eq(loginAttempts.phone, input.phone));
  await createSession(currentUser.id, input.rememberMe);
  return { ok: true as const };
}
