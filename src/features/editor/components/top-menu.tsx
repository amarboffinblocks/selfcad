"use client";

import * as React from "react";
import { useSyncExternalStore } from "react";
import { ChevronDownIcon } from "lucide-react";

import { DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

/** Shared look of the top bar's menu buttons (File, Edit, View, Settings). */
export const topMenuTriggerClasses =
  "group flex h-8 cursor-pointer items-center gap-0.5 rounded-[6px] pr-2 pl-2.5 text-sm font-medium text-gray-800 transition-colors outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[state=open]:bg-muted dark:text-foreground";

/** Top bar menu button. The caret turns over while its menu is open. */
export function TopMenuTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuTrigger>) {
  return (
    <DropdownMenuTrigger className={cn(topMenuTriggerClasses, className)} {...props}>
      {children}
      <ChevronDownIcon
        aria-hidden="true"
        className="size-4 text-gray-500 transition-transform duration-200 group-data-[state=open]:rotate-180 motion-reduce:transition-none"
      />
    </DropdownMenuTrigger>
  );
}

const subscribeNoop = () => () => {};

/**
 * Formats a shortcut for the visitor's platform: `["mod", "shift", "G"]` reads
 * "⌘⇧G" on Apple devices and "Ctrl+Shift+G" elsewhere. Server render uses the
 * non-Apple form.
 */
export function useShortcut() {
  const isApple = useSyncExternalStore(
    subscribeNoop,
    () => /Mac|iPhone|iPad/.test(navigator.platform),
    () => false,
  );

  return React.useCallback(
    (...keys: string[]) => {
      const names = keys.map((key) => {
        if (key === "mod") return isApple ? "⌘" : "Ctrl";
        if (key === "shift") return isApple ? "⇧" : "Shift";
        return key;
      });
      return names.join(isApple ? "" : "+");
    },
    [isApple],
  );
}
