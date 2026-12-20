import { z } from "zod";

export const phoneSchema = z
  .string()
  .trim()
  .min(1, "Enter your phone number")
  .transform((v) => v.replace(/[\s-]/g, ""))
  .transform((v) => {
    if (v.startsWith("+254")) return v;
    if (v.startsWith("254")) return `+${v}`;
    if (v.startsWith("0")) return `+254${v.slice(1)}`;
    return `+254${v}`;
  })
  .pipe(
    z.string().regex(/^\+254[17]\d{8}$/, "Enter a valid Kenyan phone number"),
  );

const pinSchema = z.string().regex(/^\d{4}$/, "Enter your 4-digit PIN.");

export const loginSchema = z.object({
  phone: phoneSchema,
  pin: pinSchema,
  rememberMe: z.boolean(),
});

export const signupSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your full name.")
    .max(80, "Your name must be 80 characters or fewer."),
  phone: phoneSchema,
  pin: pinSchema,
  terms: z.boolean().refine((accepted) => accepted, {
    message: "You must agree to the Terms and Privacy Policy.",
  }),
});

export const requestCodeSchema = z.object({
  phone: phoneSchema,
});

export const confirmCodeInputSchema = z.object({
  code: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "Enter the 6-digit verification code."),
});

export const confirmCodeSchema = confirmCodeInputSchema.extend({
  phone: phoneSchema,
});

export const resetPinSchema = z.object({
  pin: pinSchema,
  phone: phoneSchema,
});

export type LoginFormErrors = Partial<Record<"phone" | "pin", string>>;
export type SignupFormErrors = Partial<
  Record<"name" | "phone" | "pin" | "terms", string>
>;
export type RequestCodeErrors = Partial<Record<"phone", string>>;
export type ConfirmCodeErrors = Partial<Record<"code", string>>;
export type ResetPinErrors = Partial<Record<"pin", string>>;
