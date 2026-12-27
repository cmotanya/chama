import { pinReset, users } from "#/db/schema";
import { randomInt } from "node:crypto";

import { eq } from "drizzle-orm";
import { getDb } from "#/server/db.server";
import { RESET_CODE_TIMER_MS, sha256 } from "../session.server/session.server";

export async function requestCode(input: { phone: string }) {
  if (process.env.NODE_ENV === "production") {
    return {
      ok: false as const,
      message:
        "PIN reset requests aren’t available yet. Please contact support.",
    };
  }

  const db = getDb();

  try {
    const user = await db
      .select({ id: users.id })
      .from(users)
      .where(eq(users.phone, input.phone))
      .limit(1);

    if (user.length === 0) return { ok: true as const };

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
