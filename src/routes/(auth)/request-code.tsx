import { TextField } from "#/components/forms/text-field";
import { Button } from "#/components/ui/button";
import { requestCodeSchema } from "#/lib/validations/auth";
import { requestResetCodeFn } from "#/server/auth.functions";
import { revalidateLogic, useForm } from "@tanstack/react-form";
import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faPhone } from "@fortawesome/free-solid-svg-icons";
import toast from "react-hot-toast";

export const Route = createFileRoute("/(auth)/request-code")({
  component: requestCodePage,
});

function requestCodePage() {
  const router = useRouter();

  const { handleSubmit, Field, Subscribe } = useForm({
    defaultValues: { phone: "" },
    validationLogic: revalidateLogic(),
    validators: { onDynamic: requestCodeSchema },

    onSubmit: async ({ value }) => {
      try {
        const result = await requestResetCodeFn({ data: value });

        if (!result.ok) {
          toast.error(result.message);
          return;
        }
        toast.success("Reset code request received.");
      } catch {
        toast.error("We couldn't send your code. Please try again.");
        return;
      }

      router.invalidate({ sync: true });
      await router.navigate({
        to: "/confirm-code",
        search: { phone: value.phone },
      });
    },

    onSubmitInvalid() {
      document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    },
  });

  return (
    <section className="mx-auto flex min-h-dvh w-full max-w-md flex-col items-center justify-center px-6 pt-20 pb-5">
      <div className="text-center">
        <h1 className="text-[32px] font-semibold tracking-tight">
          Forgot your PIN?
        </h1>
        <p className="text-muted-foreground leading-tight">
          Enter your phone number and we'll text you a code.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          void handleSubmit();
        }}
        className="mt-10 flex w-full flex-1 flex-col px-6"
      >
        <Field name="phone">
          {(field) => (
            <TextField
              field={field}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              label="Phone number"
              placeholder="+254 712 345 678"
              leadingIcon={<FontAwesomeIcon icon={faPhone} />}
            />
          )}
        </Field>

        <div className="mt-auto flex flex-col gap-3 pt-10">
          <Subscribe selector={(s) => s.isSubmitting}>
            {(isSubmitting) => (
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  "Sending code..."
                ) : (
                  <>
                    Send reset code <FontAwesomeIcon icon={faArrowRight} />
                  </>
                )}
              </Button>
            )}
          </Subscribe>

          <p className="text-muted-foreground pt-3 text-center text-sm">
            Remembered your PIN?{" "}
            <Link
              to="/sign-in"
              className="text-foreground text-base font-semibold underline"
            >
              Sign in
            </Link>{" "}
          </p>
        </div>
      </form>
    </section>
  );
}
