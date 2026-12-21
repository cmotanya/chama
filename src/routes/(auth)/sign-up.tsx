import { useState } from "react";
import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { ArrowRight, Eye, EyeOff } from "lucide-react";

// import ThemeToggle from "#/components/theme/theme-toggle";
import { TextField } from "#/components/forms/text-field";
import { Button } from "#/components/ui/button";
import { Checkbox } from "#/components/ui/checkbox";
import { revalidateLogic, useForm } from "@tanstack/react-form";
import { signupSchema } from "#/lib/validations/auth";
import { signupFn } from "#/server/auth.functions";
import toast from "react-hot-toast";

export const Route = createFileRoute("/(auth)/sign-up")({
  component: signUpPage,
});

function signUpPage() {
  const [showPin, setShowPin] = useState(false);
  const router = useRouter();

  const defaultUser = { name: "", phone: "", pin: "", terms: false };

  const { handleSubmit, Field, Subscribe } = useForm({
    defaultValues: defaultUser,
    validationLogic: revalidateLogic(),
    validators: { onDynamic: signupSchema },

    onSubmit: async ({ value }) => {
      try {
        const result = await signupFn({ data: value });

        if (!result.ok) {
          toast.error(result.message);
          return;
        }

        toast.success("Account created successfully!");

        router.invalidate({ sync: true });
        await router.navigate({ to: "/onboarding" });
      } catch {
        toast.error(
          "Unable to create your account right now. Please try again.",
        );
      }
    },

    onSubmitInvalid() {
      toast.error("Please check the highlighted fields.");

      const invalidInput = document.querySelector(
        '[aria-invalid="true"]',
      ) as HTMLInputElement;

      invalidInput.focus();
    },
  });

  return (
    <section className="bg-background text-foreground relative mx-auto flex min-h-dvh w-full flex-col items-center pt-16">
      <header className="text-center">
        <h1 className="text-[32px] leading-tight font-semibold tracking-tight">
          Create account
        </h1>
        <p className="text-muted-foreground">
          Set up and manage your chama in one place.
        </p>
      </header>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          handleSubmit();
        }}
        className="mt-10 flex w-full max-w-md flex-1 flex-col px-10"
      >
        <div className="flex flex-col gap-5">
          <Field
            name="name"
            children={(field) => (
              <TextField
                field={field}
                type="text"
                autoComplete="name"
                label="Full name"
                placeholder="Wanjiru Kamau"
              />
            )}
          />

          <Field
            name="phone"
            children={(field) => (
              <TextField
                field={field}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                label="Phone number"
                placeholder="+254 712 345 678"
              />
            )}
          />

          <div className="flex flex-col gap-3">
            <Field
              name="pin"
              children={(field) => (
                <TextField
                  field={field}
                  type={showPin ? "text" : "password"}
                  inputMode="numeric"
                  autoComplete="new-password"
                  maxLength={4}
                  label="Create a 4-digit PIN"
                  placeholder={showPin ? "0000" : "••••"}
                  className="pr-14"
                  suffix={
                    <button
                      type="button"
                      onClick={() => setShowPin((value) => !value)}
                      aria-label={showPin ? "Hide PIN" : "Show PIN"}
                      className="text-muted-foreground focus-visible:ring-ring flex size-11 cursor-pointer items-center justify-center rounded-full outline-none focus-visible:ring-2"
                    >
                      {showPin ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  }
                />
              )}
            />
          </div>

          <Field
            name="terms"
            children={(field) => {
              const error =
                field.state.meta.isTouched && !field.state.meta.isValid
                  ? field.state.meta.errors.map((err) => err?.message)
                  : undefined;

              return (
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="terms"
                    className="text-muted-foreground flex cursor-pointer items-center gap-3 text-sm"
                  >
                    <Checkbox
                      id="terms"
                      name="terms"
                      aria-invalid={field.state.value ? true : undefined}
                      aria-describedby={
                        field.state.value ? "terms-error" : undefined
                      }
                      onCheckedChange={(checked) => {
                        field.handleChange(checked === true);
                        field.handleBlur();
                      }}
                    />
                    <span className="text-sm">
                      I agree to the{" "}
                      <span className="text-foreground font-semibold">
                        Terms
                      </span>{" "}
                      and{" "}
                      <span className="text-foreground font-semibold">
                        Privacy Policy
                      </span>
                    </span>
                  </label>

                  {error && (
                    <p
                      className="text-error text-xs font-semibold"
                      role="alert"
                    >
                      {error}
                    </p>
                  )}
                </div>
              );
            }}
          />
        </div>

        <div className="mt-auto flex flex-col gap-3 pt-10">
          <Subscribe selector={(state) => [state.isSubmitting]}>
            {([isSubmitting]) => (
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  "Creating account…"
                ) : (
                  <>
                    Continue <ArrowRight />
                  </>
                )}
              </Button>
            )}
          </Subscribe>

          <p className="text-muted-foreground pt-3 text-center text-sm">
            Already have an account?{" "}
            <Link to="/sign-in" className="text-foreground font-bold">
              Log in
            </Link>
          </p>
        </div>
      </form>

      <footer
        aria-label="Policies and support"
        className="text-muted-foreground mx-auto mt-8 flex w-[60%] items-center justify-around gap-6 p-1.5 font-semibold"
      >
        <span className="text-xs">Privacy</span>
        <span className="text-xs">Terms</span>
        <span className="text-xs">Help</span>
      </footer>
    </section>
  );
}
