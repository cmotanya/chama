import { useState } from "react";
import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  LockKeyhole,
  Phone,
  UserRound,
} from "lucide-react";

import { TextField } from "#/components/forms/text-field";
import { Button } from "#/components/ui/button";
import { Checkbox } from "#/components/ui/checkbox";
import { revalidateLogic, useForm } from "@tanstack/react-form";
import { signupSchema } from "#/lib/validations/auth";
// import { requestInviteFn, signupFn } from "#/server/auth.functions";
import toast from "react-hot-toast";

export const Route = createFileRoute("/(auth)/sign-up")({
  component: SignUpPage,
});

function SignUpPage() {
  const [step, setStep] = useState<1 | 2>(1);
  const [isRequesting, setIsRequesting] = useState(false);
  const [showPin, setShowPin] = useState(false);
  const router = useRouter();

  const initialValues = {
    name: "",
    phone: "",
    inviteCode: "",
    pin: "",
    terms: false,
  };

  const { handleSubmit, Field, Subscribe, validateField, getFieldMeta, state } =
    useForm({
      defaultValues: initialValues,
      validationLogic: revalidateLogic(),
      // validators: { onDynamic: signupSchema },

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
        const invalidInput = document.querySelector<HTMLInputElement>(
          '[aria-invalid="true"]',
        );
        invalidInput?.focus();
      },
    });

  const handleRequestCode = async () => {
    await Promise.all([
      validateField("name", "change"),
      validateField("phone", "change"),
    ]);

    const nameErrors = getFieldMeta("name")?.errors.length ?? 0;
    const phoneErrors = getFieldMeta("phone")?.errors.length ?? 0;

    if (
      nameErrors > 0 ||
      phoneErrors > 0 ||
      !state.values.name.trim() ||
      !state.values.phone.trim()
    ) {
      toast.error("Enter your full name and phone number.");
      return;
    }

    setIsRequesting(true);
    try {
      const result = await requestInviteFn({
        data: {
          name: state.values.name,
          phone: state.values.phone,
        },
      });

      if (!result.ok) {
        toast.error(result.message);
        return;
      }

      toast.success(
        "Request sent! You will receive your 6-digit code shortly.",
      );
      setStep(2);
    } catch {
      toast.error("Unable to submit your request right now. Please try again.");
    } finally {
      setIsRequesting(false);
    }
  };

  return (
    <section className="bg-background text-foreground relative mx-auto flex min-h-dvh w-full flex-col items-center pt-16">
      <header className="px-6 text-center">
        {/* Step indicator */}
        <div className="mb-4 flex items-center justify-center gap-2">
          <span
            className={`h-1.5 w-8 rounded-full transition-colors ${
              step >= 1 ? "bg-primary" : "bg-border"
            }`}
          />
          <span
            className={`h-1.5 w-8 rounded-full transition-colors ${
              step >= 2 ? "bg-primary" : "bg-border"
            }`}
          />
        </div>

        <h1 className="text-[32px] leading-tight font-semibold tracking-tight">
          {step === 1 ? "Request access" : "Verify & create account"}
        </h1>
        <p className="text-muted-foreground mt-1">
          {step === 1
            ? "Enter your name and phone number to request a setup code."
            : "Enter the 6-digit code sent to you and choose your 4-digit PIN."}
        </p>
      </header>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();

          if (step === 1) {
            void handleRequestCode();
            return;
          }

          void handleSubmit();
        }}
        className="mt-10 flex w-full max-w-md flex-1 flex-col px-10"
      >
        <div className="flex flex-col gap-5">
          {step === 1 ? (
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
                    placeholder="712 345 678"
                    leadingIcon={<Phone size={18} />}
                  />
                )}
              />

              <p className="text-muted-foreground text-xs">
                Already have a 6-digit code?{" "}
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="text-foreground font-semibold underline underline-offset-2"
                >
                  Enter it here
                </button>
              </p>
            </>
          ) : (
            <>
              {/* Summary badge (strictly green --success for confirmation) */}
              <div className="flex items-center justify-between rounded-xl bg-[var(--success-surface)] px-4 py-3 text-sm text-[var(--success)]">
                <div className="flex items-center gap-2 font-medium">
                  <CheckCircle2 size={18} />
                  <span>
                    {state.values.name || "Applicant"} · {state.values.phone}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs font-semibold underline underline-offset-2"
                >
                  Edit
                </button>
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
                    label="6-digit code"
                    placeholder="123456"
                    leadingIcon={<KeyRound size={18} />}
                  />
                )}
              />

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
                          checked={field.state.value}
                          aria-invalid={error ? true : undefined}
                          aria-describedby={error ? "terms-error" : undefined}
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
            <Button type="submit" disabled={isRequesting}>
              {isRequesting ? (
                "Sending request…"
              ) : (
                <>
                  Request code <ArrowRight />
                </>
              )}
            </Button>
          ) : (
            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep(1)}
                className="px-4"
                aria-label="Back to request details"
              >
                <ArrowLeft size={18} />
              </Button>

              <Subscribe selector={(s) => [s.isSubmitting]}>
                {([isSubmitting]) => (
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1"
                  >
                    {isSubmitting ? (
                      "Creating account…"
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
