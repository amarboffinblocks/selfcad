"use client";

import * as React from "react";

import { Button, type ButtonProps } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

type IconButtonProps = Omit<ButtonProps, "children" | "aria-label"> & {
  /** Accessible name, also shown as the tooltip. */
  label: string;
  icon: React.ReactNode;
  tooltipSide?: React.ComponentProps<typeof TooltipContent>["side"];
  /** Set false to skip the tooltip (e.g. when the label is visible nearby). */
  showTooltip?: boolean;
};

/** Square icon-only button with a tooltip. Used across the dashboard and editor. */
export function IconButton({
  label,
  icon,
  tooltipSide = "bottom",
  showTooltip = true,
  variant = "ghost",
  size = "icon",
  className,
  ...props
}: IconButtonProps) {
  const button = (
    <Button
      aria-label={label}
      variant={variant}
      size={size}
      className={cn(
        "text-muted-foreground hover:text-foreground [&_svg:not([class*='size-'])]:size-5",
        className,
      )}
      {...props}
    >
      {icon}
    </Button>
  );

  if (!showTooltip) return button;

  return (
    <Tooltip>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      <TooltipContent side={tooltipSide}>{label}</TooltipContent>
    </Tooltip>
  );
}
