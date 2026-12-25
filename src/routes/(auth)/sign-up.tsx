import { useState } from "react";
import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  KeyRound,
  LockKeyhole,
  Phone,
  UserRound,
} from "lucide-react";

// import ThemeToggle from "#/components/theme/theme-toggle";
import { TextField } from "#/components/forms/text-field";
import { Button } from "#/components/ui/button";
import { Checkbox } from "#/components/ui/checkbox";
import { revalidateLogic, useForm } from "@tanstack/react-form";
import { signupSchema } from "#/lib/validations/auth";
import { signupFn } from "#/server/auth.functions";
import toast from "react-hot-toast";
import { cn } from "#/lib/utils";

export const Route = createFileRoute("/(auth)/sign-up")({
  component: signUpPage,
});

function signUpPage() {
  const [step, setStep] = useState<1 | 2>(1);
  const [showPin, setShowPin] = useState(false);
  const router = useRouter();

  const stepOneSchema = signupSchema.pick({ name: true, phone: true });

  const focusFirstInvalidField = () => {
    requestAnimationFrame(() => {
      document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    });
  };

  const defaultUser = {
    name: "",
    phone: "",
    pin: "",
    inviteCode: "",
    terms: false,
  };

  const {
    handleSubmit,
    Field,
    Subscribe,
    validateField,
    state,
    getFieldValue,
    setFieldMeta,
  } = useForm({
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

        toast.success("Account created. Let’s set up your chama.");

        router.invalidate({ sync: true });
        await router.navigate({ to: "/onboarding" });
      } catch {
        toast.error(
          "We couldn’t create your account. Please try again.",
        );
      }
    },

    onSubmitInvalid({ value }) {
      if (!stepOneSchema.safeParse(value).success) {
        setStep(1);
        toast.error("Check your name and phone number to continue.");
        focusFirstInvalidField();
        return;
      }

      toast.error(
        "Complete the required fields and accept the Terms and Privacy Policy.",
      );
      focusFirstInvalidField();
    },
  });

  const handleNextStep = async () => {
    const result = stepOneSchema.safeParse({
      name: getFieldValue("name"),
      phone: getFieldValue("phone"),
    });

    if (!result.success) {
      await Promise.all([
        validateField("name", "submit"),
        validateField("phone", "submit"),
      ]);
      setFieldMeta("name", (meta) => ({ ...meta, isTouched: true }));
      setFieldMeta("phone", (meta) => ({ ...meta, isTouched: true }));

      focusFirstInvalidField();
      toast.error("Check your name and phone number to continue.");
      return;
    }

    setStep(2);
  };

  return (
    <section className="bg-background text-foreground relative mx-auto flex min-h-dvh w-full flex-col items-center pt-16">
      <header className="px-5 text-center">
        <div className="mb-4 flex items-center justify-center gap-2">
          <span
            className={cn(
              "h-1.5 w-8 rounded-full transition-all",
              step >= 1 ? "bg-primary" : "bg-border",
            )}
          />
          <span
            className={cn(
              "h-1.5 w-8 rounded-full transition-all",
              step >= 2 ? "bg-primary" : "bg-border",
            )}
          />
        </div>

        <h1 className="text-[32px] leading-tight font-semibold tracking-tight">
          {step === 1 ? "Your details" : "Secure your account"}
        </h1>
        <p className="text-muted-foreground">
          {step === 1
            ? "Add your name and phone number to get started."
            : "Set a 4-digit PIN, enter your invite code, and accept the terms."}
        </p>
      </header>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();

          if (step === 1) {
            void handleNextStep();
            return;
          }

          void handleSubmit();
        }}
        className="mt-10 flex w-full max-w-md flex-1 flex-col px-10"
      >
        <div className="flex flex-col gap-5">
          {step === 1 && (
            <>
              <Field
                name="name"
                children={(field) => (
                  <TextField
                    field={field}
                    type="text"
                    autoComplete="name"
                    label="Full name"
                    placeholder="Wanjiru Kamau"
                    leadingIcon={<UserRound size={18} />}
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
                    leadingIcon={<Phone size={18} />}
                  />
                )}
              />

            </>
          )}

          {step === 2 && (
            <>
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
                      leadingIcon={<LockKeyhole size={18} />}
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
                name="inviteCode"
                children={(field) => (
                  <TextField
                    field={field}
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    label="6-digit invite code"
                    placeholder="000000"
                    leadingIcon={<KeyRound size={18} />}
                  />
                )}
              />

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
                          aria-invalid={error ? true : undefined}
                          aria-describedby={
                            error ? "terms-error" : undefined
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
                          id="terms-error"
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
            </>
          )}
        </div>

        <div className="mt-auto flex flex-col gap-3 pt-10">
          {step === 1 ? (
            <Button type="button" onClick={() => void handleNextStep()}>
              Continue to PIN setup <ArrowRight />
            </Button>
          ) : (
            <div className="flex flex-col gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep(1)}
              >
                <ArrowLeft />
                Back to details
              </Button>
              <Subscribe selector={() => [state.isSubmitting]}>
                {([isSubmitting]) => (
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? (
                      "Creating your account…"
                    ) : (
                      <>
                        Create account <ArrowRight />
                      </>
                    )}
                  </Button>
                )}
              </Subscribe>
            </div>
          )}

          <p className="text-muted-foreground pt-3 text-center text-sm">
            Already have an account?{" "}
            <Link to="/sign-in" className="text-foreground font-bold">
              Sign in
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
