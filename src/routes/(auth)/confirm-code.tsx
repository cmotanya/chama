import { useState } from "react";
import { TextField } from "#/components/forms/text-field";
import { Button } from "#/components/ui/button";
import { confirmCodeInputSchema } from "#/lib/validations/auth";
import {
  confirmResetCodeFn,
  requestResetCodeFn,
} from "#/server/auth.functions";
import { revalidateLogic, useForm } from "@tanstack/react-form";
import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faKey } from "@fortawesome/free-solid-svg-icons";
import toast from "react-hot-toast";

export const Route = createFileRoute("/(auth)/confirm-code")({
  validateSearch: (search: Record<string, unknown>) => ({
    phone: typeof search.phone === "string" ? search.phone : "",
  }),
  component: confirmCodePage,
});

function confirmCodePage() {
  const [isResending, setIsResending] = useState(false);
  const router = useRouter();
  const { phone } = Route.useSearch();

  const resendCode = async () => {
    if (!phone) {
      toast.error("Missing phone number. Please request a new code.");
      await router.navigate({ to: "/request-code" });
      return;
    }

    setIsResending(true);
    try {
      const result = await requestResetCodeFn({ data: { phone } });
      if (!result.ok) {
        toast.error(result.message);
        return;
      }

      toast.success("Reset code request received.");
    } catch {
      toast.error("We couldn't resend your code. Please try again.");
    } finally {
      setIsResending(false);
    }
  };

  const { handleSubmit, Field, Subscribe } = useForm({
    defaultValues: { code: "" },
    validationLogic: revalidateLogic(),
    validators: { onDynamic: confirmCodeInputSchema },

    onSubmit: async ({ value }) => {
      if (!phone) {
        toast.error("Missing phone number. Please request a new code.");
        await router.navigate({ to: "/request-code" });
        return;
      }

      try {
        const result = await confirmResetCodeFn({
          data: { phone, code: value.code },
        });

        if (!result.ok) {
          toast.error(result.message);
          return;
        }

        toast.success("Code verified. Set your new PIN.");
        router.invalidate();
        await router.navigate({ to: "/reset-pin", search: { phone } });
      } catch {
        toast.error("We couldn't verify that code. Please try again.");
      }
    },

    onSubmitInvalid() {
      toast.error("Enter the 6-digit reset code.");
      document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    },
  });
  return (
    <section className="mx-auto flex min-h-dvh w-full max-w-md flex-col items-center justify-center px-6 pt-20 pb-5">
      <div>
        <h1 className="text-[32px] leading-tight font-semibold tracking-tight">
          Enter Reset Code
        </h1>
        <p className="">Enter the 6-digit reset code to continue.</p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          handleSubmit();
        }}
        className="mt-10 flex w-full flex-1 flex-col px-6"
      >
        <Field name="code">
          {(field) => (
            <TextField
              field={field}
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              label="6-digit code"
              placeholder="000000"
              leadingIcon={<FontAwesomeIcon icon={faKey} />}
            />
          )}
        </Field>

        <div className="mt-auto flex flex-col gap-3 pt-10">
          <Subscribe selector={(s) => s.isSubmitting}>
            {(isSubmitting) => (
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  "Confirming code..."
                ) : (
                  <>
                    Confirm code <FontAwesomeIcon icon={faArrowRight} />
                  </>
                )}
              </Button>
            )}
          </Subscribe>

          <Button
            type="button"
            variant={"outline"}
            onClick={() => void resendCode()}
          >
            {isResending ? "Requesting another code..." : "Resend code"}
          </Button>

          <p className="text-muted-foreground pt-3 text-center text-sm">
            Wrong phone number?{" "}
            <Link
              to="/request-code"
              className="text-foreground self-end text-sm font-semibold underline"
            >
              Change number
            </Link>
          </p>
        </div>
      </form>
    </section>
  );
}
