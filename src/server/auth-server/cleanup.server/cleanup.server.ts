import {
  authSessions,
  pinReset,
  signupCodeFailures,
  signupUserCodes,
} from "#/db/schema";
import { getDb } from "#/server/db.server";
import { and, isNotNull, lt, or } from "drizzle-orm";

const RETENTION_MS = 24 * 60 * 60 * 1000;

export async function cleanupExpiredAuthRecords(
  db: ReturnType<typeof getDb> = getDb(),
  now: Date = new Date(),
) {
  const cutoff = new Date(now.getTime() - RETENTION_MS);

  await Promise.all([
    // used or expired signup codes
    db
      .delete(signupUserCodes)
      .where(
        and(
          lt(signupUserCodes.createdAt, cutoff),
          or(
            isNotNull(signupUserCodes.usedAt),
            lt(signupUserCodes.expiresAt, now),
          ),
        ),
      ),

    //   signup codes failure
    db
      .delete(signupCodeFailures)
      .where(lt(signupCodeFailures.createdAt, cutoff)),

    //   expired PIN reset codes
    db
      .delete(pinReset)
      .where(and(lt(pinReset.createdAt, cutoff), lt(pinReset.expiresAt, now))),

    //   expired sessions
    db.delete(authSessions).where(lt(authSessions.expiresAt, cutoff)),
  ]);
}
