"use client";

import { BoxIcon, Maximize2Icon, SearchIcon, SettingsIcon } from "lucide-react";

import { IconButton } from "@/components/common/icon-button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { OBJECT_SORT_OPTIONS } from "../constants";
import { useEditorStore } from "../store/use-editor-store";
import { PanelSection } from "./panel-section";

const smallIcon = "[&_svg:not([class*='size-'])]:size-[18px]";

/** Bottom of the right panel: the scene's object list. */
export function ObjectsSection() {
  const objectCount = useEditorStore((state) => state.objectCount);

  return (
    <PanelSection
      className="min-h-0 flex-1"
      title={
        <>
          Objects
          <span className="inline-flex h-5 items-center rounded-full bg-muted px-2 text-[11px] tracking-normal">
            {objectCount} / {objectCount}
          </span>
        </>
      }
      actions={
        <>
          <IconButton
            label="Search objects"
            icon={<SearchIcon />}
            size="icon-sm"
            className={smallIcon}
          />
          <IconButton
            label="Object settings"
            icon={<SettingsIcon />}
            size="icon-sm"
            className={smallIcon}
          />
          <IconButton
            label="Expand list"
            icon={<Maximize2Icon />}
            size="icon-sm"
            className={smallIcon}
          />
        </>
      }
    >
      <div className="flex items-center gap-2">
        <span id="objects-sort" className="text-[13px] text-muted-foreground">
          Sort by
        </span>
        <Select defaultValue={OBJECT_SORT_OPTIONS[0].value}>
          <SelectTrigger aria-labelledby="objects-sort" className="h-[34px] flex-1 text-[13px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {OBJECT_SORT_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {objectCount === 0 && (
        <div className="flex flex-1 flex-col items-center justify-center gap-2 px-3 text-center">
          <span
            aria-hidden="true"
            className="mb-1 grid size-12 place-items-center rounded-full bg-accent text-primary dark:text-accent-foreground"
          >
            <BoxIcon className="size-6" strokeWidth={1.75} />
          </span>
          <p className="text-sm font-semibold">No objects to display</p>
          <p className="text-[12.5px] leading-normal text-muted-foreground">
            Add a shape from <strong className="font-semibold text-foreground">3D Shapes</strong> or
            use <strong className="font-semibold text-primary">AI modeling</strong> to start.
          </p>
        </div>
      )}
    </PanelSection>
  );
}
