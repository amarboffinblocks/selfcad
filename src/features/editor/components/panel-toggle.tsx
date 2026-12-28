"use client";

import * as React from "react";

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

interface PanelToggleProps extends Omit<React.ComponentProps<"button">, "aria-label"> {
  label: string;
  pressed?: boolean;
}

/** Square icon toggle used in the right panel's tool grids. */
export function PanelToggle({ label, pressed, className, children, ...props }: PanelToggleProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          aria-label={label}
          aria-pressed={pressed}
          className={cn(
            "relative flex h-9 cursor-pointer items-center justify-center rounded-[8px] border transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 [&_svg]:size-[18px]",
            pressed
              ? "border-brand-200 bg-brand-100 text-primary dark:border-brand-800 dark:bg-accent dark:text-accent-foreground"
              : "border-border bg-card text-gray-600 hover:border-brand-200 hover:text-foreground dark:text-muted-foreground",
            className,
          )}
          {...props}
        >
          {children}
        </button>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}
