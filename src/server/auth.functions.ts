import { createServerFn } from "@tanstack/react-start";

import {
  confirmCodeSchema,
  loginSchema,
  requestCodeSchema,
  resetPinSchema,
  signupSchema,
} from "#/lib/validations/auth";

import { getCurrentUser as getCurrentUserFromSession } from "./auth-server/auth.server.get-current-user";
import { registerUser } from "./auth-server/auth.server.register-user";
import { logoutUser } from "./auth-server/auth.server.signout";
import { loginWithPin } from "./auth-server/auth.server.sign-in";
import { requestCode } from "./auth-server/auth.server.request-code";
import { confirmCode } from "./auth-server/auth.server.confirm-code";
import { resetPin } from "./auth-server/auth.server.reset-pin";

export const loginFn = createServerFn({ method: "POST" })
  .validator(loginSchema)
  .handler(async ({ data }) => loginWithPin(data));

export const signupFn = createServerFn({ method: "POST" })
  .validator(signupSchema)
  .handler(async ({ data }) => registerUser(data));

export const currentUserFn = createServerFn({ method: "GET" }).handler(
  async () => getCurrentUserFromSession(),
);

export const logoutFn = createServerFn({ method: "POST" }).handler(async () =>
  logoutUser(),
);

export const requestCodeFn = createServerFn({ method: "POST" })
  .validator(requestCodeSchema)
  .handler(async ({ data }) => requestCode(data));

export const confirmCodeFn = createServerFn({ method: "POST" })
  .validator(confirmCodeSchema)
  .handler(async ({ data }) => confirmCode(data));

export const resetPinFn = createServerFn({ method: "POST" })
  .validator(resetPinSchema)
  .handler(async ({ data }) => resetPin(data));

export const signoutFn = createServerFn({ method: "POST" }).handler(async () =>
  logoutUser(),
);
