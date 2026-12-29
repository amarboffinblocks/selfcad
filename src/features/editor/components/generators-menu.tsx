"use client";

import * as React from "react";
import {
  BoltIcon,
  CogIcon,
  PentagonIcon,
  SquircleIcon,
  TypeIcon,
  type LucideProps,
} from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { GENERATOR_OPTIONS } from "../constants";
import type { GeneratorId } from "../types";

/** Lucide has no coil spring, so this one is drawn in the same outline style. */
function SpringIcon(props: LucideProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M7 3h10" />
      <path d="M17 3c0 2-10 2-10 4.5S17 10 17 12s-10 2.5-10 4.5S17 19 17 21H7" />
    </svg>
  );
}

const icons: Record<GeneratorId, React.ComponentType<LucideProps>> = {
  shape: PentagonIcon,
  "superelliptic-tube": SquircleIcon,
  "screw-nut": BoltIcon,
  spiral: SpringIcon,
  gear: CogIcon,
  text: TypeIcon,
};

/**
 * Parametric generators, opened from the ribbon's Generators button.
 * Shortcuts are key sequences: press G, then the key.
 * TODO: open each generator's settings panel once it exists.
 */
export function GeneratorsMenu({ trigger }: { trigger: React.ReactElement }) {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>{trigger}</DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        aria-label="Generators"
        className="w-[248px]"
      >
        {GENERATOR_OPTIONS.map((generator) => {
          const Icon = icons[generator.id];
          return (
            <DropdownMenuItem
              key={generator.id}
              className="h-11 gap-3 rounded-[10px] px-1.5 data-[highlighted]:bg-brand-50 dark:data-[highlighted]:bg-accent"
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-[8px] bg-brand-50 text-brand-700 dark:bg-accent dark:text-accent-foreground">
                <Icon
                  aria-hidden="true"
                  className="size-[18px] text-current"
                  strokeWidth={1.75}
                />
              </span>
              <span className="flex-1 truncate text-[13.5px] font-medium">
                {generator.label}
              </span>
              <DropdownMenuShortcut>G {generator.key}</DropdownMenuShortcut>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
