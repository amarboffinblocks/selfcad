"use client";

import * as React from "react";
import { ChevronDownIcon } from "lucide-react";

import { cn } from "@/lib/utils";

import type { RibbonTool } from "../types";

interface RibbonButtonProps extends React.ComponentProps<"button"> {
  tool: RibbonTool;
  active?: boolean;
}

/** One icon + label button on the ribbon. Tools with a menu show a small caret. */
export function RibbonButton({ tool, active = false, className, ...props }: RibbonButtonProps) {
  const Icon = tool.icon;
  const highlighted = active || tool.featured;

  return (
    <button
      type="button"
      aria-haspopup={tool.hasMenu ? "menu" : undefined}
      aria-pressed={tool.hasMenu ? undefined : active}
      className={cn(
        "group flex h-[62px] min-w-[60px] shrink-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-[10px] px-1.5 transition-colors outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[state=open]:bg-muted",
        highlighted ? "text-primary" : "text-gray-800 dark:text-foreground",
        className,
      )}
      {...props}
    >
      <span
        className={cn(
          "relative grid h-7 w-8 place-items-center rounded-[8px] transition-colors",
          highlighted && "bg-brand-100 dark:bg-accent",
        )}
      >
        <Icon aria-hidden="true" className="size-[21px]" strokeWidth={1.75} />
        {tool.hasMenu && (
          <ChevronDownIcon
            aria-hidden="true"
            className="absolute -right-1.5 -bottom-1 size-3 text-gray-400"
            strokeWidth={2.5}
          />
        )}
      </span>
      <span className="text-[11.5px] leading-none font-medium whitespace-nowrap">{tool.label}</span>
    </button>
  );
}
