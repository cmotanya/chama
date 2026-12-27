import { useState } from "react";
import { TextField } from "#/components/forms/text-field";
import { Button } from "#/components/ui/button";
import { resetPinSchema } from "#/lib/validations/auth";
import { resetPinFn } from "#/server/auth.functions";
import { revalidateLogic, useForm } from "@tanstack/react-form";
import {
  createFileRoute,
  Link,
  redirect,
  useRouter,
} from "@tanstack/react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faEye,
  faEyeSlash,
  faLock,
} from "@fortawesome/free-solid-svg-icons";
import toast from "react-hot-toast";

export const Route = createFileRoute("/(auth)/reset-pin")({
  validateSearch: (search: Record<string, unknown>) => ({
    phone: typeof search.phone === "string" ? search.phone : "",
  }),
  beforeLoad: ({ search }) => {
    if (!search.phone) {
      throw redirect({ to: "/request-code" });
    }
  },
  component: resetPin,
});

function resetPin() {
  const [showPin, setShowPin] = useState(false);
  const router = useRouter();
  const { phone } = Route.useSearch();

  const { handleSubmit, Field, Subscribe } = useForm({
    defaultValues: { phone, pin: "" },
    validationLogic: revalidateLogic(),
    validators: { onDynamic: resetPinSchema },

    onSubmit: async ({ value }) => {
      try {
        const result = await resetPinFn({ data: value });
        if (!result.ok) {
          toast.error(result.message);
          return;
        }

        toast.success("PIN updated. Log in with your new PIN.");
        await router.invalidate();
        await router.navigate({ to: "/sign-in" });
      } catch {
        toast.error("We couldn't reset your PIN. Please try again.");
      }
    },

    onSubmitInvalid() {
      toast.error("Enter a 4-digit pin.");
      document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    },
  });

  return (
    <section className="mx-auto flex min-h-dvh w-full max-w-md flex-col items-center justify-center px-6 pt-20 pb-5">
      <div>
        <h1 className="text-[32px] leading-tight font-semibold tracking-tight">
          Set new PIN
        </h1>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          void handleSubmit();
        }}
        className="mt-10 flex w-full flex-1 flex-col px-6"
      >
        <Field name="pin">
          {(field) => (
            <TextField
              field={field}
              type={showPin ? "text" : "password"}
              inputMode="numeric"
              autoComplete="new-password"
              maxLength={4}
              label="New 4-digit PIN"
              placeholder={showPin ? "0000" : "••••"}
              className="pr-14 tracking-[0.4em]"
              leadingIcon={<FontAwesomeIcon icon={faLock} />}
              suffix={
                <button
                  type="button"
                  onClick={() => setShowPin((value) => !value)}
                  aria-label={showPin ? "Hide PIN" : "Show PIN"}
                  className="text-muted-foreground focus-visible:ring-ring flex size-11 cursor-pointer items-center justify-center rounded-full outline-none focus-visible:ring-2"
                >
                  <FontAwesomeIcon icon={showPin ? faEyeSlash : faEye} />
                </button>
              }
            />
          )}
        </Field>

        <div className="mt-auto flex flex-col gap-3 pt-10">
          <Subscribe selector={(s) => s.isSubmitting}>
            {(isSubmitting) => (
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  "Setting PIN..."
                ) : (
                  <>
                    Set new PIN <FontAwesomeIcon icon={faArrowRight} />
                  </>
                )}
              </Button>
            )}
          </Subscribe>
        </div>

        <p className="text-muted-foreground pt-3 text-center text-sm">
          Remembered your PIN?{" "}
          <Link
            to="/sign-in"
            className="text-foreground text-base font-semibold underline"
          >
            Back to login
          </Link>
        </p>
      </form>
    </section>
  );
}
