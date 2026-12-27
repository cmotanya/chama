import { eq } from "drizzle-orm";
import { users } from "#/db/schema";
import { getDb } from "#/server/db.server";
import { claimSignupCode, releaseSignupCode } from "./server.signup-codes";
import { hashPin } from "../session.server/session.server";

export async function signupUser(input: {
  name: string;
  phone: string;
  pin: string;
  inviteCode: string;
  terms: boolean;
}) {
  const db = getDb();
  const formatCode = input.inviteCode.trim();
  const formatName = input.name.trim();
  const formatPhone = input.phone.trim();

  const existingUser = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.phone, input.phone))
    .limit(1);

  if (existingUser.length > 0) {
    return {
      ok: false as const,
      reason: "exists" as const,
      message: "An account with this phone number already exists.",
    };
  }

  const claim = await claimSignupCode({ code: formatCode, phone: formatPhone });

  if (!claim.ok) {
    return {
      ok: false as const,
      reason: claim.reason,
      message: claim.message,
    };
  }

  try {
    const pinHash = await hashPin(input.pin);

    const [created] = await db
      .insert(users)
      .values({ name: formatName, phone: input.phone, pinHash })
      .returning({ id: users.id });

    return { ok: true as const, userId: created.id };
  } catch (error) {
    await releaseSignupCode(formatCode);

    const { code, cause } = error as {
      code?: string;
      cause?: { code?: string };
    };

    if (code === "23505" || cause?.code === "23505") {
      return {
        ok: false as const,
        reason: "exists" as const,
        message: "An account with this phone number already exists.",
      };
    }

    throw error;
  }
}
