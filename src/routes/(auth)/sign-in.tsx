import { useState } from "react";
import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import ThemeToggle from "#/components/theme/theme-toggle";
import { TextField } from "#/components/forms/text-field";
import { Button } from "#/components/ui/button";
import { Checkbox } from "#/components/ui/checkbox";
import { loginSchema } from "#/lib/validations/auth";
import { revalidateLogic, useForm } from "@tanstack/react-form";
import { cn } from "cn";
import { signinFn } from "#/server/auth.functions";
import toast from "react-hot-toast";
import {
  faArrowRight,
  faEye,
  faEyeSlash,
  faFingerprint,
  faLock,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export const Route = createFileRoute("/(auth)/sign-in")({
  component: signInPage,
});

function signInPage() {
  const [showPin, setShowPin] = useState(false);
  const router = useRouter();

  const defaultUser = { phone: "", pin: "", rememberMe: false };

  const { handleSubmit, Field, Subscribe } = useForm({
    defaultValues: defaultUser,
    validationLogic: revalidateLogic(),
    validators: { onDynamic: loginSchema },

    onSubmit: async ({ value }) => {
      try {
        const result = await signinFn({ data: value });

        if (!result.ok) {
          toast.error(result.message);
          return;
        }

        router.invalidate({ sync: true });
        await router.navigate({ to: "/dashboard" });
      } catch {
        toast.error("We couldn’t sign you in. Please try again.");
      }
    },

    onSubmitInvalid() {
      toast.error("Enter a valid phone number and 4-digit PIN.");

      const invalidInput = document.querySelector(
        '[aria-invalid="true"]',
      ) as HTMLInputElement;

      invalidInput.focus();
    },
  });

  return (
    <section className="bg-background text-foreground relative mx-auto flex min-h-dvh w-full max-w-md flex-col items-center justify-center px-6 pt-20 pb-5">
      <header className="text-center">
        <h1 className="text-[32px] leading-tight font-semibold tracking-tight">
          Welcome back
        </h1>
        <p className="text-muted-foreground">Sign in to see your chama.</p>
      </header>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          void handleSubmit();
        }}
        className="mt-10 flex w-full flex-1 flex-col px-6"
      >
        <div className="flex flex-col gap-5">
          {/* phone filed */}
          <Field
            name="phone"
            children={(field) => (
              <TextField
                field={field}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                label="Phone number"
                placeholder="712 345 678"
                leadingIcon={<FontAwesomeIcon icon={faPhone} />}
              />
            )}
          />

          {/* PIN field */}
          <div className="flex flex-col gap-3">
            <Field
              name="pin"
              children={(field) => (
                <TextField
                  field={field}
                  type={showPin ? "text" : "password"}
                  inputMode="numeric"
                  autoComplete="current-password"
                  maxLength={4}
                  label="PIN"
                  placeholder={showPin ? "0000" : "••••"}
                  className="tracking-[0.4em]"
                  leadingIcon={<FontAwesomeIcon icon={faLock} />}
                  suffix={
                    <button
                      type="button"
                      onClick={() => setShowPin((value) => !value)}
                      aria-label={showPin ? "Hide PIN" : "Show PIN"}
                      className="text-muted-foreground focus-visible:ring-ring flex size-11 cursor-pointer items-center justify-center rounded-full outline-none focus-visible:ring-2"
                    >
                      {showPin ? (
                        <FontAwesomeIcon icon={faEyeSlash} />
                      ) : (
                        <FontAwesomeIcon icon={faEye} />
                      )}
                    </button>
                  }
                />
              )}
            />

            <div className="mt-3 flex items-center justify-between gap-3">
              <Field
                name="rememberMe"
                children={(field) => (
                  <label
                    htmlFor="rememberMe"
                    className={cn(
                      "dark:text-muted-foreground text-foreground flex cursor-pointer items-center gap-2 text-sm",

                      field.state.value ? "font-semibold" : "font-normal",
                    )}
                  >
                    <Checkbox
                      id="rememberMe"
                      name="rememberMe"
                      checked={field.state.value}
                      onCheckedChange={(checked) =>
                        field.handleChange(checked === true)
                      }
                    />
                    Remember me
                  </label>
                )}
              />

              <Link
                to="/request-code"
                className="dark:text-muted-foreground text-foreground text-sm font-medium"
              >
                Forgot PIN?
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-auto flex flex-col gap-3 pt-10">
          <Subscribe selector={(state) => [state.isSubmitting]}>
            {([isSubmitting]) => (
              <Button type="submit" disabled={isSubmitting} variant={"outline"}>
                {isSubmitting ? (
                  "Signing in..."
                ) : (
                  <>
                    Sign in <FontAwesomeIcon icon={faArrowRight} />
                  </>
                )}
              </Button>
            )}
          </Subscribe>

          <Subscribe selector={(state) => [state.isSubmitting]}>
            {([isSubmitting]) => (
              <Button type="button" disabled={isSubmitting}>
                Use fingerprint instead <FontAwesomeIcon icon={faFingerprint} />
              </Button>
            )}
          </Subscribe>

          <p className="text-muted-foreground pt-3 text-center text-sm">
            Don't have an account?{" "}
            <Link to="/sign-up" className="text-foreground font-bold">
              Sign up{" "}
            </Link>
          </p>
        </div>
      </form>

      <ThemeToggle className="absolute right-0 bottom-2" />
    </section>
  );
}
