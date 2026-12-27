import { createServerFn } from "@tanstack/react-start";

import {
  confirmCodeSchema,
  loginSchema,
  requestCodeSchema,
  resetPinSchema,
  signupSchema,
} from "#/lib/validations/auth";

import { getCurrentUser as getCurrentUserFromSession } from "./auth-server/session.server/server.current-user";

import { getCookie, setCookie } from "@tanstack/react-start/server";
import { requestSignupCode } from "./auth-server/sign-up.server/server.signup-codes";
import { confirmCode } from "./auth-server/reset.server/server.confirm-code";
import { requestCode } from "./auth-server/reset.server/server.request-code";
import { resetPin } from "./auth-server/reset.server/server.reset-pin";
import { signupUser } from "./auth-server/sign-up.server/server.sign-up";
import { logoutUser } from "./auth-server/signout.server/server.signout";
import { signinWithPin } from "./auth-server/sign-in.server/server.sign-in";

const WELCOME_COOKIE = "chama_welcome";
const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

export const signinFn = createServerFn({ method: "POST" })
  .validator(loginSchema)
  .handler(async ({ data }) => signinWithPin(data));

export const signupFn = createServerFn({ method: "POST" })
  .validator(signupSchema)
  .handler(async ({ data }) => signupUser(data));

export const requestSignupCodeFn = createServerFn({ method: "POST" })
  .validator(signupSchema.pick({ name: true, phone: true }))
  .handler(async ({ data }) => requestSignupCode(data));

export const currentUserFn = createServerFn({ method: "GET" }).handler(
  async () => getCurrentUserFromSession(),
);

export const signoutFn = createServerFn({ method: "POST" }).handler(async () =>
  logoutUser(),
);

export const requestResetCodeFn = createServerFn({ method: "POST" })
  .validator(requestCodeSchema)
  .handler(async ({ data }) => requestCode(data));

export const confirmResetCodeFn = createServerFn({ method: "POST" })
  .validator(confirmCodeSchema)
  .handler(async ({ data }) => confirmCode(data));

export const resetPinFn = createServerFn({ method: "POST" })
  .validator(resetPinSchema)
  .handler(async ({ data }) => resetPin(data));

export const welcomeFn = createServerFn({ method: "POST" }).handler(
  async () => {
    setCookie(WELCOME_COOKIE, "1", {
      path: "/",
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: ONE_YEAR_SECONDS,
    });
    return { ok: true };
  },
);

export const getRedirectFn = createServerFn({ method: "GET" }).handler(
  async () => {
    const seen = getCookie(WELCOME_COOKIE);
    return seen === "1" ? ("/sign-in" as const) : ("/welcome" as const);
  },
);
