import type * as React from "react";
import { cn } from "#/lib/utils";
import type { AnyFieldApi } from "@tanstack/react-form";

interface FieldProps extends React.ComponentProps<"input"> {
  label: string;
  field: AnyFieldApi;
  suffix?: React.ReactNode;
}

const inputClass =
  "h-[45px] w-full rounded-3xl border-[1.5px] border-border px-5 font-medium text-foreground placeholder:text-muted-foreground/50 outline-none transition-all duration-100 ease-in-out focus-visible:border-0 focus-visible:ring-2 focus-visible:ring-ring";

export function TextField({
  field,
  label,
  className,
  suffix,
  ...props
}: FieldProps) {
  const error =
    field.state.meta.isTouched && !field.state.meta.isValid
      ? field.state.meta.errors.map((err) => err?.message)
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
          id={field.name}
          name={field.name}
          value={field.state.value}
          onChange={(e) => field.handleChange(e.target.value)}
          onBlur={field.handleBlur}
          aria-invalid={error ? true : undefined}
          aria-describedby={
            error && field.name ? `${field.name}-error` : undefined
          }
          className={cn(
            inputClass,
            error && "border-error focus-visible:border-error",
            className,
          )}
          {...props}
        />
        {suffix && (
          <div className="absolute inset-y-0 right-4 flex items-center">
            {suffix}
          </div>
        )}
      </div>
      {error && (
        <p className="text-error text-xs font-semibold" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
