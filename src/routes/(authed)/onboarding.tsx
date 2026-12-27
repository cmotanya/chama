import { NumberField } from "#/components/forms/number-field";
import { OptionCardsField } from "#/components/forms/option-cards-field";
import { TextField } from "#/components/forms/text-field";
import ThemeToggle from "#/components/theme/theme-toggle";
import { Button } from "#/components/ui/button";
import { chama_types } from "#/data/chama-options";
import { onboardingSchema } from "#/lib/validations/auth";
import { revalidateLogic, useForm } from "@tanstack/react-form";
import { createFileRoute } from "@tanstack/react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";

export const Route = createFileRoute("/(authed)/onboarding")({
  component: OnboardingPage,
});

function OnboardingPage() {
  const [step, steStep] = useState(0);
  const totalSteps = 3;

  const initialValues = {
    name: "",
    type: "merry-go-round",
    amount: "1000",
    frequency: "monthly",
    memberCount: "10",
    startDate: new Date().toISOString().split("T")[0],
  };

  const { handleSubmit, Field, Subscribe, validateField, getFieldMeta, state } =
    useForm({
      defaultValues: initialValues,
      validationLogic: revalidateLogic(),
      validators: { onDynamic: onboardingSchema },

      onSubmit: ({ value }) => {
        console.log(value);
      },

      onSubmitInvalid() {
        // toast.error("Please check the highlighted fields.");

        const invalidInput = document.querySelector(
          '[aria-invalid="true"]',
        ) as HTMLInputElement;

        invalidInput.focus();
      },
    });

  const handleNextStep = async () => {
    if (step === 0) {
      await validateField("amount", "change");
      const error = getFieldMeta("name")?.errors.length;

      if (error) return;
    }

    if (step === 1) {
      await validateField("amount", "change");
      const amountVal = Number(state.values.amount);
      if (Number.isNaN(amountVal) || amountVal < 100) return;
    }
    steStep((prev) => Math.min(prev + 1, totalSteps - 1));
  };

  return (
    <section className="bg-background text-foreground relative mx-auto flex min-h-full w-full max-w-md flex-col items-center justify-center px-6 pt-20 pb-5">
      Step {step + 1} of {totalSteps}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          handleSubmit();
        }}
        className="mt-10 flex w-full flex-1 flex-col"
      >
        <div className="flex flex-col gap-3">
          {step === 0 && (
            <div className="space-y-8">
              <div className="px-6">
                <Field
                  name="name"
                  children={(field) => (
                    <TextField
                      field={field}
                      type="text"
                      autoComplete="name"
                      label="Chama name"
                      placeholder="Wanjiru Kamau"
                    />
                  )}
                />
              </div>

              <Field
                name="type"
                children={(field) => (
                  <OptionCardsField
                    field={field}
                    label="Group type"
                    options={chama_types}
                    className="px-6"
                  />
                )}
              />
            </div>
          )}

          {step === 1 && (
            <Field
              name="amount"
              children={(field) => (
                <NumberField
                  field={field}
                  label="Contribution amount (KES)
                "
                  min={100}
                  step={50}
                  placeholder="1000"
                />
              )}
            />
          )}
        </div>

        <div className="mx-5 mt-auto flex flex-col gap-3">
          {step < totalSteps - 1 && (
            <Button type="button" onClick={() => handleNextStep()}>
              Continue <FontAwesomeIcon icon={faArrowRight} />
            </Button>
          )}
        </div>
      </form>
      {/* <ThemeToggle /> */}
    </section>
  );
}
