import { and, eq, gt, isNull, sql } from "drizzle-orm";
import { pinReset } from "#/db/schema";
import { getDb } from "#/server/db.server";
import { hashPin } from "../session.server/session.server";
import { cleanupExpiredAuthRecords } from "../cleanup.server/cleanup.server";

export type ResetPinResult = { ok: true } | { ok: false; message: string };

export async function resetPin(input: {
  phone: string;
  pin: string;
}): Promise<ResetPinResult> {
  const db = getDb();
  const now = new Date();
  const normalizedPhone = input.phone.trim();

  try {
    await cleanupExpiredAuthRecords(db, now);
  } catch (err) {
    console.error("Auth cleanup failed:", err);
  }

  try {
    const verifiedReset = await db
      .select({ phone: pinReset.phone })
      .from(pinReset)
      .where(
        and(
          eq(pinReset.phone, normalizedPhone),
          isNull(pinReset.codeHash),
          gt(pinReset.expiresAt, now),
        ),
      )
      .limit(1);

    if (verifiedReset.length === 0) {
      return {
        ok: false,
        message:
          "Your reset code has expired. Request a new code and try again.",
      };
    }

    const pinHash = await hashPin(input.pin);
    const result = await db.execute<{ id: number }>(sql`
      WITH consumed_reset AS (
        DELETE FROM pin_reset
        WHERE phone = ${normalizedPhone}
          AND code_hash IS NULL
          AND expires_at > ${now}
        RETURNING phone
      ), updated_user AS (
        UPDATE users
        SET pin_hash = ${pinHash}
        WHERE phone = ${normalizedPhone}
          AND EXISTS (SELECT 1 FROM consumed_reset)
        RETURNING id
      ), deleted_sessions AS (
        DELETE FROM auth_sessions
        WHERE user_id IN (SELECT id FROM updated_user)
      ), deleted_login_attempts AS (
        DELETE FROM login_attempts
        WHERE phone = ${normalizedPhone}
          AND EXISTS (SELECT 1 FROM updated_user)
      )
      SELECT id FROM updated_user
    `);

    if (result.rows.length === 0) {
      return {
        ok: false,
        message:
          "Your reset code has expired. Request a new code and try again.",
      };
    }

    return { ok: true };
  } catch (error) {
    console.error("[pin-reset] Failed to update PIN", { error });
    return {
      ok: false,
      message: "Could not reset your PIN. Please try again.",
    };
  }
}
