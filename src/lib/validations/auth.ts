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

const inviteCodeSchema = z
  .string()
  .trim()
  .regex(/^\d{6}$/, "Enter the 6-digit invite code");

const pinSchema = z.string().regex(/^\d{4}$/, "Enter your 4-digit PIN.");

export const chamaType = [
  "merry-go-round",
  "table-banking",
  "investment",
  "welfare",
];

export const chamaFrequency = ["daily", "weekly", "bi-weekly", "monthly"];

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
  inviteCode: inviteCodeSchema,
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

export const onboardingSchema = z.object({
  name: z.string().trim().min(3, "Enter a chama name"),
  type: z.enum(chamaType),
  amount: z
    .string()
    .trim()
    .refine((val) => !Number.isNaN(Number(val)) && Number(val) >= 100, {
      message: "Minimum contribution is KES 100",
    }),
  frequency: z.enum(chamaFrequency),
  memberCount: z
    .string()
    .trim()
    .refine(
      (val) =>
        Number.isInteger(Number(val)) && Number(val) >= 2 && Number(val) <= 200,
      { message: "Enter between 2 and 200 members" },
    ),
  startDate: z.string().min(1, "Choose a start date"),
});

export type LoginFormErrors = Partial<Record<"phone" | "pin", string>>;
export type SignupFormErrors = Partial<
  Record<"name" | "phone" | "pin" | "terms" | "inviteCode", string>
>;
export type RequestCodeErrors = Partial<Record<"phone", string>>;
export type ConfirmCodeErrors = Partial<Record<"code", string>>;
export type ResetPinErrors = Partial<Record<"pin", string>>;
export type OnboardingErrors = Partial<
  Record<
    "name" | "type" | "amount" | "frequency" | "memberCount" | "startDate",
    string
  >
>;
