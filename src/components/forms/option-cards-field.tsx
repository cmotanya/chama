import type { AnyFieldApi } from "@tanstack/react-form";

import { Label } from "#/components/ui/label";
import { RadioGroup, RadioGroupItem } from "#/components/ui/radio-group";
import { cn } from "#/lib/utils";

export interface CardOption {
  id: string;
  label: string;
  desc?: string;
}

interface OptionCardsFieldProps {
  field: AnyFieldApi;
  label: string;
  options: readonly CardOption[];
  className?: string;
}

export function OptionCardsField({
  field,
  label,
  options,
  className,
}: OptionCardsFieldProps) {
  const error =
    field.state.meta.isTouched && !field.state.meta.isValid
      ? field.state.meta.errors.map((item) => item?.message)
      : undefined;

  return (
    <fieldset
      className={cn(
        "border-border bg-card w-full space-y-2 rounded-3xl border px-5 pb-5",
        className,
      )}
    >
      <legend className="p-1 font-semibold uppercase">{label}</legend>
      <RadioGroup
        name={field.name}
        value={String(field.state.value ?? "")}
        onValueChange={(value) => field.handleChange(value)}
        onBlur={field.handleBlur}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${field.name}-error` : undefined}
        className="gap-3"
      >
        {options.map((option) => {
          const selected = field.state.value === option.id;
          const inputId = `${field.name}-${option.id}`;

          return (
            <div key={option.id} className="relative">
              <RadioGroupItem
                id={inputId}
                value={option.id}
                className="data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground absolute top-1/2 right-4 z-10 size-6 -translate-y-1/2"
              />
              <Label
                htmlFor={inputId}
                className={cn(
                  "flex min-h-16 cursor-pointer items-center justify-between gap-4 rounded-3xl border py-5 pr-12 pl-3.5 text-left transition-colors",
                  selected
                    ? "ring-primary bg-secondary ring-2"
                    : "border-border bg-background hover:bg-secondary/60",
                )}
              >
                <span className="min-w-0 font-normal">
                  <span className="block leading-5 font-semibold">
                    {option.label}
                  </span>
                  {option.desc && (
                    <span className="text-muted-foreground mt-1 block text-xs leading-4 font-medium">
                      {option.desc}
                    </span>
                  )}
                </span>
              </Label>
            </div>
          );
        })}
      </RadioGroup>
      {error && (
        <p
          id={`${field.name}-error`}
          className="text-error font-semibold"
          role="alert"
        >
          {error}
        </p>
      )}
    </fieldset>
  );
}
