import type * as React from "react";
import type { AnyFieldApi } from "@tanstack/react-form";

import { cn } from "#/lib/utils";

interface NumberFieldProps extends Omit<React.ComponentProps<"input">, "type"> {
  field: AnyFieldApi;
  label: string;
  suffix?: React.ReactNode;
}

const inputClass =
  "h-[45px] w-full rounded-3xl border-[1.5px] border-border px-5 font-medium text-foreground placeholder:text-muted-foreground/50 outline-none transition-all duration-100 ease-in-out focus-visible:border-0 focus-visible:ring-2 focus-visible:ring-ring";

export function NumberField({
  field,
  label,
  className,
  suffix,
  ...props
}: NumberFieldProps) {
  const error =
    field.state.meta.isTouched && !field.state.meta.isValid
      ? field.state.meta.errors.map((item) => item?.message)
      : undefined;

  return (
    <div className="flex flex-col gap-1">
      <label
        htmlFor={field.name}
        className="dark:text-muted-foreground text-foreground font-medium"
      >
        {label}
      </label>

      <div className="relative">
        <input
          {...props}
          id={field.name}
          name={field.name}
          type="number"
          value={field.state.value}
          onChange={(event) => field.handleChange(event.currentTarget.value)}
          onBlur={field.handleBlur}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${field.name}-error` : undefined}
          className={cn(
            inputClass,
            error && "ring-error focus-visible:ring-error",
            className,
          )}
        />
        {suffix && (
          <div className="absolute inset-y-0 right-4 flex items-center">
            {suffix}
          </div>
        )}
      </div>

      {error && (
        <p
          id={`${field.name}-error`}
          className="text-error text-xs font-semibold"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}
