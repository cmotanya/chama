import { cn } from "#/lib/utils";
import { Slot } from "radix-ui";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

const buttonVariants = cva(
  "inline-flex shrink-0 touch-manipulation cursor-pointer select-none items-center justify-center gap-2 rounded-3xl border-[1.5px] border-transparent font-semibold whitespace-nowrap transition-all duration-150 ease-in-out outline-none active:scale-[0.96] focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:active:scale-100 disabled:opacity-50 aria-invalid:border-error aria-invalid:ring-error/20 dark:aria-invalid:ring-error/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-primary/90 active:bg-primary/80",
        error:
          "bg-error-surface text-error hover:bg-error-surface/90 active:bg-error-surface/70 focus-visible:ring-error/30 dark:focus-visible:ring-error/50",
        outline:
          "border-border bg-card text-foreground hover:bg-muted active:bg-secondary/70",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80 active:bg-secondary/60",
        ghost:
          "border-transparent hover:bg-muted hover:text-foreground active:bg-secondary/70",
        link: "border-transparent text-foreground underline decoration-primary/70 underline-offset-4 hover:text-primary hover:decoration-primary active:opacity-70",
      },
      size: {
        default: "h-[45px] lg:h-[40px] px-6 text-base has-[>svg]:px-5",
        xs: "h-8 gap-1 rounded-xl px-3 text-xs has-[>svg]:px-2 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-11 gap-1.5 rounded-2xl px-5 text-sm has-[>svg]:px-4",
        lg: "h-14 px-7 text-base has-[>svg]:px-6",
        icon: "size-[52px]",
        "icon-xs": "size-8 rounded-xl [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-11 rounded-2xl",
        "icon-lg": "size-14",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
