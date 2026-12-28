"use client";

import { ChevronDownIcon } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { SELECTION_TOOLS } from "../constants";
import { useEditorStore } from "../store/use-editor-store";
import type { SelectionToolId } from "../types";

/** First tile in "Selection tools": shows the current tool and opens the list on click. */
export function SelectionToolMenu() {
  const selectionTool = useEditorStore((state) => state.selectionTool);
  const setSelectionTool = useEditorStore((state) => state.setSelectionTool);
  const current = SELECTION_TOOLS.find((tool) => tool.id === selectionTool) ?? SELECTION_TOOLS[0];
  const CurrentIcon = current.icon;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Selection tool: ${current.label}`}
        className="relative flex h-9 cursor-pointer items-center justify-center rounded-[8px] border border-brand-200 bg-brand-100 text-primary transition-colors outline-none hover:border-brand-300 focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[state=open]:border-brand-400 dark:border-brand-800 dark:bg-accent dark:text-accent-foreground"
      >
        <CurrentIcon aria-hidden="true" className="size-[18px]" />
        <ChevronDownIcon
          aria-hidden="true"
          className="absolute right-0.5 bottom-0.5 size-2.5"
          strokeWidth={3}
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-[220px]">
        <DropdownMenuLabel className="text-[11px] font-semibold tracking-[0.08em] text-gray-500 uppercase">
          Selection tool
        </DropdownMenuLabel>
        <DropdownMenuRadioGroup
          value={selectionTool}
          onValueChange={(value) => setSelectionTool(value as SelectionToolId)}
        >
          {SELECTION_TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <DropdownMenuRadioItem key={tool.id} value={tool.id}>
                <Icon aria-hidden="true" />
                <span className="flex-1">{tool.label}</span>
                {tool.shortcut && <DropdownMenuShortcut>{tool.shortcut}</DropdownMenuShortcut>}
              </DropdownMenuRadioItem>
            );
          })}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
