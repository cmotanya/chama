import { and, eq, gt, isNull } from "drizzle-orm";
import { authSessions, loginAttempts, pinReset, users } from "#/db/schema";
import { getDb } from "../db.server";
import { hashPin } from "./auth.server";

export type ResetPinResult = { ok: true } | { ok: false; message: string };

export async function resetPin(input: {
  phone: string;
  pin: string;
}): Promise<ResetPinResult> {
  const db = getDb();
  const normalizedPhone = input.phone.trim();

  try {
    const verifiedResets = await db
      .delete(pinReset)
      .where(
        and(
          eq(pinReset.phone, normalizedPhone),
          isNull(pinReset.codeHash),
          gt(pinReset.expiresAt, new Date()),
        ),
      )
      .returning({ phone: pinReset.phone });

    if (verifiedResets.length === 0) {
      return {
        ok: false,
        message: "Your reset code has expired. Request a new code and try again.",
      };
    }

    const user = await db
      .select({ id: users.id })
      .from(users)
      .where(eq(users.phone, normalizedPhone))
      .limit(1);

    if (user.length === 0) {
      return {
        ok: false,
        message: "Could not reset your PIN. Please try again.",
      };
    }

    const pinHash = await hashPin(input.pin);

    const userId = user[0].id;

    await db.batch([
      db.update(users).set({ pinHash }).where(eq(users.id, userId)),
      db.delete(authSessions).where(eq(authSessions.userId, userId)),
      db.delete(loginAttempts).where(eq(loginAttempts.phone, normalizedPhone)),
    ]);

    return { ok: true };
  } catch (error) {
    console.error("[pin-reset] Failed to update PIN", { error });
    return {
      ok: false,
      message: "Could not reset your PIN. Please try again.",
    };
  }
}
