import { eq } from "drizzle-orm";
import { hashPin } from "./auth.server";
import { users } from "#/db/schema";
import { getDb } from "../db.server";

export async function registerUser(input: {
  name: string;
  phone: string;
  pin: string;
  terms: boolean;
}) {
  const db = getDb();
  const existingUser = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.phone, input.phone))
    .limit(1);

  if (existingUser.length > 0) {
    return {
      ok: false as const,
      message: "An account with this phone number already exists.",
    };
  }

  const pinHash = await hashPin(input.pin);
  try {
    await db
      .insert(users)
      .values({ name: input.name, phone: input.phone, pinHash });
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "23505"
    ) {
      return {
        ok: false as const,
        message: "An account with this phone number already exists.",
      };
    }
    throw error;
  }
  return { ok: true as const };
}
