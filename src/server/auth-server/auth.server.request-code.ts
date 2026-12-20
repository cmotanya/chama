import { pinReset, users } from "#/db/schema";
import { randomInt } from "node:crypto";
import {
  RESET_CODE_TIMER_MS,
  RESET_REQUEST_TIMER_MS,
  sha256,
} from "./auth.server";
import { getDb } from "../db.server";
import { eq } from "drizzle-orm";

export async function requestCode(input: { phone: string }) {
  const db = getDb();
  const isProd = process.env.NODE_ENV === "production";

  try {
    const user = await db
      .select({ id: users.id })
      .from(users)
      .where(eq(users.phone, input.phone))
      .limit(1);

    if (user.length === 0) return { ok: true as const };

    const existingUser = await db
      .select({ createdAt: pinReset.createdAt })
      .from(pinReset)
      .where(eq(pinReset.phone, input.phone))
      .limit(1);

    if (
      isProd &&
      existingUser.length > 0 &&
      Date.now() - existingUser[0].createdAt.getTime() < RESET_REQUEST_TIMER_MS
    ) {
      return { ok: true as const };
    }

    const code = String(randomInt(0, 1_000_000)).padStart(6, "0");
    const now = new Date();
    const values = {
      phone: input.phone,
      codeHash: sha256(code),
      expiresAt: new Date(now.getTime() + RESET_CODE_TIMER_MS),
      createdAt: now,
      attempts: 0,
    };

    await db
      .insert(pinReset)
      .values(values)
      .onConflictDoUpdate({ target: pinReset.phone, set: values });

    if (isProd) {
      await db.delete(pinReset).where(eq(pinReset.phone, input.phone));
      return {
        ok: false as const,
        message:
          "PIN reset requests aren't available yet. Please contact support.",
      };
    }

    const maskedPhone = `${input.phone.slice(0, 4)}${"*".repeat(
      Math.max(0, input.phone.length - 6),
    )}${input.phone.slice(-2)}`;

    console.info(`[pin-reset] DEV code for ${maskedPhone}: ${code}`);

    return { ok: true as const };
  } catch {
    return {
      ok: false,
      message: "We couldn't process your reset request. Please try again.",
    };
  }
}
