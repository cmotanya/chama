import { signupCodeFailures, signupUserCodes, users } from "#/db/schema";
import { randomInt } from "node:crypto";
import { getDb } from "../../db.server";
import { and, count, eq, gt, isNotNull, isNull, or, lt } from "drizzle-orm";
import { cleanupExpiredAuthRecords } from "../cleanup.server/cleanup.server";

const WINDOWS_MS = 15 * 60 * 1000;
const MAX_FAILURE = 5;

export type claimResult =
  { ok: true } | { ok: false; reason: "invalid" | "limited"; message: string };

export async function requestSignupCode(input: {
  name: string;
  phone: string;
}) {
  const db = getDb();
  const now = new Date();
  const name = input.name.trim();
  const phone = input.phone.trim();

  try {
    await cleanupExpiredAuthRecords(db, now);
  } catch (err) {
    console.error("Auth cleanup failed:", err);
  }

  // check if user phone number is already registered
  const existingUser = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.phone, phone))
    .limit(1);

  if (existingUser.length > 0) {
    return {
      ok: false as const,
      reason: "exists" as const,
      message: "An account with this phone number already exists.",
    };
  }

  const [recent] = await db
    .select({ total: count() })
    .from(signupUserCodes)
    .where(gt(signupUserCodes.createdAt, new Date(now.getTime() - WINDOWS_MS)));

  if (recent.total >= MAX_FAILURE)
    return {
      ok: false as const,
      reason: "limited" as const,
      message: "Too many requests. Try again in 15 minutes.",
    };

  const newCode = {
    code: randomInt(0, 1_000_000).toString().padStart(6, "0"),
    name,
    createdAt: now,
    expiresAt: new Date(now.getTime() + 30 * 60 * 1000),
    usedAt: null,
  };

  await db
    .insert(signupUserCodes)
    .values({ ...newCode, phone })
    .onConflictDoUpdate({
      target: signupUserCodes.phone,
      set: newCode,
      setWhere: or(
        lt(signupUserCodes.expiresAt, now),
        isNotNull(signupUserCodes.usedAt),
      ),
    });

  return { ok: true as const };
}

export async function claimSignupCode(input: {
  code: string;
  phone: string;
}): Promise<claimResult> {
  const db = getDb();
  const formatCode = input.code.trim();
  const formatPhone = input.phone.trim();

  const [failures] = await db
    .select({ total: count() })
    .from(signupCodeFailures)
    .where(gt(signupCodeFailures.createdAt, new Date(Date.now() - WINDOWS_MS)));

  if (failures.total >= MAX_FAILURE) {
    return {
      ok: false,
      reason: "limited",
      message: "Too many attempts. Try again in 15 minutes.",
    };
  }

  //   two people cannot claim the same code
  const claimed = await db
    .update(signupUserCodes)
    .set({ usedAt: new Date() })
    .where(
      and(
        eq(signupUserCodes.code, formatCode),
        eq(signupUserCodes.phone, formatPhone),
        isNull(signupUserCodes.usedAt),
        gt(signupUserCodes.expiresAt, new Date()),
      ),
    )
    .returning({ code: signupUserCodes.code });

  if (claimed.length > 0) return { ok: true };

  await db.insert(signupCodeFailures).values({});

  return {
    ok: false,
    reason: "invalid",
    message: "The invite code is invalid or has expired",
  };
}

export async function releaseSignupCode(code: string): Promise<void> {
  const db = getDb();
  const formatCode = code.trim();

  await db
    .update(signupUserCodes)
    .set({ usedAt: null })
    .where(eq(signupUserCodes.code, formatCode));
}
