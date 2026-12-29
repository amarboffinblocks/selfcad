"use client";

import { ChevronDownIcon, TimerIcon } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

import { useEditorStore } from "../store/use-editor-store";

const INTERVALS = [1, 5, 10, 15];

/** Menu beside the save state: turn auto save on or off and choose how often it runs. */
export function SaveOptionsMenu() {
  const autoSave = useEditorStore((state) => state.autoSave);
  const minutes = useEditorStore((state) => state.autoSaveMinutes);
  const setAutoSave = useEditorStore((state) => state.setAutoSave);
  const setMinutes = useEditorStore((state) => state.setAutoSaveMinutes);

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        aria-label="Save options"
        className="group grid size-8 cursor-pointer place-items-center rounded-[8px] text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[state=open]:bg-muted data-[state=open]:text-foreground"
      >
        <ChevronDownIcon
          aria-hidden="true"
          className="size-4 transition-transform duration-200 group-data-[state=open]:rotate-180 motion-reduce:transition-none"
        />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="center" className="w-[232px]">
        {/* A switch-style row: the menu stays open so the change is visible. */}
        <DropdownMenuItem
          role="menuitemcheckbox"
          aria-checked={autoSave}
          onSelect={(event) => {
            event.preventDefault();
            setAutoSave(!autoSave);
          }}
        >
          Auto save
          <span
            aria-hidden="true"
            className={cn(
              "ml-auto flex h-5 w-9 items-center rounded-full p-0.5 transition-colors",
              autoSave
                ? "bg-primary"
                : "bg-gray-300 dark:bg-muted-foreground/40",
            )}
          >
            <span
              className={cn(
                "size-4 rounded-full bg-white shadow-sm transition-transform duration-200 motion-reduce:transition-none",
                autoSave && "translate-x-4",
              )}
            />
          </span>
        </DropdownMenuItem>

        <DropdownMenuSub>
          <DropdownMenuSubTrigger disabled={!autoSave}>
            <TimerIcon />
            Adjust time
            <span className="ml-auto text-xs text-muted-foreground">
              {minutes} min
            </span>
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent className="w-[180px]">
            <DropdownMenuRadioGroup
              value={String(minutes)}
              onValueChange={(value) => setMinutes(Number(value))}
            >
              {INTERVALS.map((option) => (
                <DropdownMenuRadioItem key={option} value={String(option)}>
                  Every {option} {option === 1 ? "minute" : "minutes"}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
