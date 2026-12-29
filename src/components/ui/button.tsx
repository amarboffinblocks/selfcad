import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md text-sm font-semibold whitespace-nowrap transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        /** Primary action: one per view or card. */
        default: "bg-primary text-primary-foreground hover:bg-primary-hover",
        /** Secondary action beside a primary one. */
        outline:
          "border border-brand-200 bg-transparent text-brand-800 hover:border-brand-300 hover:bg-brand-50",
        /** Primary action on a dark or brand-coloured surface. */
        inverse: "bg-white text-brand-800 hover:bg-brand-50",
        /** Secondary action on a dark or brand-coloured surface. */
        "outline-inverse": "border border-white/40 bg-transparent text-white hover:border-white/70 hover:bg-white/10",
        secondary:
          "border border-input bg-secondary text-secondary-foreground hover:border-brand-400 hover:bg-accent",
        soft: "bg-brand-100 text-brand-800 hover:bg-brand-200",
        ghost: "text-foreground hover:bg-muted",
        "ghost-primary": "text-primary hover:bg-accent",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        link: "h-auto px-0 text-primary underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 px-3 text-[13px]",
        default: "h-11 px-5 text-[15px]",
        lg: "h-12 px-6 text-[15px] sm:h-[52px] sm:px-7 sm:text-base",
        icon: "size-10",
        "icon-sm": "size-8",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    /** Render the child element (e.g. a Link) with button styles. */
    asChild?: boolean;
  };

function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants, type ButtonProps };
