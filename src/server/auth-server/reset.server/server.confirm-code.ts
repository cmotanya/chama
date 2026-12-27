import { pinReset } from "#/db/schema";
import { eq, sql } from "drizzle-orm";
import { getDb } from "../../db.server";
import { RESET_CODE_TIMER_MS, sha256 } from "../session.server/session.server";
import { timingSafeEqual } from "node:crypto";

const MAX_RESET_ATTEMPTS = 5;

function isEqualHex(actualHex: string, expectedHex: string): boolean {
  const actual = Buffer.from(actualHex, "hex");
  const expected = Buffer.from(expectedHex, "hex");

  if (actual.length === 0 || actual.length !== expected.length) {
    return false;
  }
  return timingSafeEqual(actual, expected);
}

export async function confirmCode(input: { phone: string; code: string }) {
  const db = getDb();
  const invalid = {
    ok: false as const,
    message: "Code is invalid or has expired.",
  };

  try {
    const [code] = await db
      .select()
      .from(pinReset)
      .where(eq(pinReset.phone, input.phone))
      .limit(1);

    if (
      !code ||
      !code.codeHash ||
      code.expiresAt < new Date() ||
      code.attempts >= MAX_RESET_ATTEMPTS
    ) {
      return invalid;
    }

    const matches = isEqualHex(sha256(input.code), code.codeHash);

    if (!matches) {
      await db
        .update(pinReset)
        .set({ attempts: sql`${pinReset.attempts} + 1` })
        .where(eq(pinReset.phone, input.phone));
      return invalid;
    }

    await db
      .update(pinReset)
      .set({
        codeHash: null,
        expiresAt: new Date(Date.now() + RESET_CODE_TIMER_MS),
      })
      .where(eq(pinReset.phone, input.phone));

    return { ok: true as const };
  } catch {
    return {
      ok: false as const,
      message: "We couldn't verify your code. Please try again.",
    };
  }
}
