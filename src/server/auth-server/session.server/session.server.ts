import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { getDb } from "../../db.server";
import { authSessions } from "#/db/schema";
import { setCookie } from "@tanstack/react-start/server";
import { cleanupExpiredAuthRecords } from "../cleanup.server/cleanup.server";

export const scryptAsync = promisify(scrypt);
export const SESSION_COOKIE = "chama_session";
export const SHORT_SESSION_SECONDS = 60 * 60 * 24;
export const LONG_SESSION_SECONDS = 60 * 60 * 24 * 14;
export const LOGIN_WINDOW_MS = 15 * 60 * 1000;
export const MAX_LOGIN_ATTEMPTS = 5;

export const RESET_CODE_TIMER_MS = 10 * 60 * 1000;
export const RESET_REQUEST_TIMER_MS = 60 * 1000;

export const sha256 = (v: string) =>
  createHash("sha256").update(v).digest("hex");

export async function hashPin(pin: string) {
  const salt = randomBytes(16).toString("hex");
  const derivedKey = (await scryptAsync(pin, salt, 64)) as Buffer;
  return `scrypt:${salt}:${derivedKey.toString("hex")}`;
}

export async function verifyPin(pin: string, storedHash: string) {
  const [algorithm, salt, hash] = storedHash.split(":");
  if (algorithm !== "scrypt" || !salt || !hash) return false;

  const expected = Buffer.from(hash, "hex");
  const actual = (await scryptAsync(pin, salt, expected.length)) as Buffer;
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

export async function createSession(userId: number, rememberMe: boolean) {
  const token = randomBytes(32).toString("base64url");
  const tokenHash = createHash("sha256").update(token).digest("hex");
  const maxAge = rememberMe ? LONG_SESSION_SECONDS : SHORT_SESSION_SECONDS;
  const expiresAt = new Date(Date.now() + maxAge * 1000);

  const db = getDb();
  const now = new Date();

  try {
    await cleanupExpiredAuthRecords(db, now);
  } catch (err) {
    console.error("Auth cleanup failed:", err);
  }

  await getDb().insert(authSessions).values({ tokenHash, userId, expiresAt });
  setCookie(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge,
  });
}
