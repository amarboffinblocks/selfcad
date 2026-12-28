"use client";

import {
  BoxIcon,
  MinusIcon,
  PanelRightCloseIcon,
  PlusIcon,
  SettingsIcon,
  SquareDashedIcon,
  SquareDashedMousePointerIcon,
  BlendIcon,
} from "lucide-react";

import { IconButton } from "@/components/common/icon-button";
import { cn } from "@/lib/utils";

import { DISPLAY_MODES, SELECTION_MODES } from "../constants";
import { useEditorStore } from "../store/use-editor-store";
import { PanelSection } from "./panel-section";
import { PanelToggle } from "./panel-toggle";
import { SelectionToolMenu } from "./selection-tool-menu";

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[13px] font-semibold text-gray-800 dark:text-foreground">{children}</span>
  );
}

/** Top of the right panel: selection mode, selection tools and display options. */
export function SelectionSection() {
  const selectionMode = useEditorStore((state) => state.selectionMode);
  const setSelectionMode = useEditorStore((state) => state.setSelectionMode);
  const displayMode = useEditorStore((state) => state.displayMode);
  const setDisplayMode = useEditorStore((state) => state.setDisplayMode);
  const setPanelOpen = useEditorStore((state) => state.setPanelOpen);

  return (
    <PanelSection
      title="Selection"
      className="border-b border-border"
      actions={
        <>
          <IconButton
            label="Selection settings"
            icon={<SettingsIcon />}
            size="icon-sm"
            className="[&_svg:not([class*='size-'])]:size-[18px]"
          />
          <span aria-hidden="true" className="mx-1 h-[18px] w-px bg-border" />
          <IconButton
            label="Hide panel"
            icon={<PanelRightCloseIcon />}
            size="icon-sm"
            className="[&_svg:not([class*='size-'])]:size-[18px]"
            onClick={() => setPanelOpen(false)}
          />
        </>
      }
    >
      {/* Face / Edge / Vertex */}
      <div
        role="radiogroup"
        aria-label="Selection mode"
        className="flex gap-1 rounded-[10px] bg-muted p-1"
      >
        {SELECTION_MODES.map((mode) => {
          const Icon = mode.icon;
          const checked = selectionMode === mode.id;
          return (
            <button
              key={mode.id}
              type="button"
              role="radio"
              aria-checked={checked}
              onClick={() => setSelectionMode(mode.id)}
              className={cn(
                "flex flex-1 cursor-pointer flex-col items-center gap-0.5 rounded-[8px] px-1 py-2 transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
                checked
                  ? "bg-card text-foreground shadow-[0_1px_2px_rgb(13_60_97/0.12)]"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Icon aria-hidden="true" className="size-[18px]" strokeWidth={1.75} />
              <span className="text-xs font-semibold">{mode.label}</span>
              <span className="text-[11px] text-gray-500">0/0</span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-2">
        <FieldLabel>Selection tools</FieldLabel>
        <div className="grid grid-cols-4 gap-1.5">
          <SelectionToolMenu />
          <PanelToggle label="Box select" pressed={false}>
            <SquareDashedMousePointerIcon />
          </PanelToggle>
          <PanelToggle label="Select object" pressed={false}>
            <BoxIcon />
          </PanelToggle>
          <PanelToggle label="Select all" pressed={false}>
            <SquareDashedIcon />
          </PanelToggle>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <FieldLabel>Display</FieldLabel>
        <div role="radiogroup" aria-label="Display mode" className="grid grid-cols-6 gap-1.5">
          {DISPLAY_MODES.map((mode) => {
            const Icon = mode.icon;
            return (
              <PanelToggle
                key={mode.id}
                label={mode.label}
                pressed={displayMode === mode.id}
                onClick={() => setDisplayMode(mode.id)}
              >
                <Icon />
              </PanelToggle>
            );
          })}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <PanelToggle label="Color" className="w-9">
          <span
            aria-hidden="true"
            className="size-[18px] rounded-full bg-gray-900 ring-1 ring-border dark:bg-foreground"
          />
        </PanelToggle>
        <PanelToggle label="Texture" pressed={false} className="w-9">
          <BlendIcon />
        </PanelToggle>
        <div className="flex h-9 flex-1 items-center overflow-hidden rounded-[8px] border border-input">
          <button
            type="button"
            aria-label="Decrease"
            className="grid h-full w-8 cursor-pointer place-items-center text-gray-600 hover:bg-muted"
          >
            <MinusIcon aria-hidden="true" className="size-4" />
          </button>
          <input
            aria-label="Value"
            defaultValue="0"
            inputMode="numeric"
            className="h-full min-w-0 flex-1 border-x border-border bg-transparent text-center text-[13.5px] font-semibold outline-none focus:bg-accent"
          />
          <button
            type="button"
            aria-label="Increase"
            className="grid h-full w-8 cursor-pointer place-items-center text-gray-600 hover:bg-muted"
          >
            <PlusIcon aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>
    </PanelSection>
  );
}
