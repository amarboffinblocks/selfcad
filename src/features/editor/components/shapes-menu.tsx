"use client";

import * as React from "react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Kbd, KbdGroup } from "@/components/ui/kbd";

import { SHAPE_OPTIONS } from "../constants";
import type { ShapeOption } from "../types";
import { ShapeIcon } from "./shape-icons";

const GROUPS: { id: ShapeOption["group"]; label: string }[] = [
  { id: "basic", label: "Basic shapes" },
  { id: "more", label: "More shapes" },
];

/**
 * Shape picker opened from the ribbon's 3D Shapes button: a grid of tiles,
 * everyday shapes first. The footer shows the hovered shape's shortcut
 * (press P, then the key) so the tiles stay clean.
 * TODO: add the picked shape to the scene once the 3D engine is connected.
 */
export function ShapesMenu({ trigger }: { trigger: React.ReactElement }) {
  const [hovered, setHovered] = React.useState<ShapeOption | null>(null);

  return (
    <DropdownMenu
      modal={false}
      onOpenChange={(open) => !open && setHovered(null)}
    >
      <DropdownMenuTrigger asChild>{trigger}</DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        aria-label="3D shapes"
        className="w-[320px] p-0"
      >
        <div className="flex flex-col gap-3 p-2">
          {GROUPS.map((group) => (
            <DropdownMenuGroup key={group.id}>
              <DropdownMenuLabel className="px-1.5 pt-1 pb-1.5 text-xs font-medium tracking-normal text-muted-foreground normal-case">
                {group.label}
              </DropdownMenuLabel>
              <div className="grid grid-cols-3 gap-1">
                {SHAPE_OPTIONS.filter((shape) => shape.group === group.id).map(
                  (shape) => (
                    <DropdownMenuItem
                      key={shape.id}
                      onFocus={() => setHovered(shape)}
                      onPointerEnter={() => setHovered(shape)}
                      className="h-[72px] flex-col justify-center gap-2 rounded-[10px] px-1 text-center data-[highlighted]:bg-brand-50 dark:data-[highlighted]:bg-accent"
                    >
                      <ShapeIcon
                        shape={shape.id}
                        className="size-6 text-brand-700 dark:text-accent-foreground"
                        strokeWidth={1.6}
                      />
                      <span className="w-full truncate text-xs font-medium">
                        {shape.label}
                      </span>
                    </DropdownMenuItem>
                  ),
                )}
              </div>
            </DropdownMenuGroup>
          ))}
        </div>

        <div className="flex h-10 items-center justify-between gap-3 rounded-b-[inherit] bg-muted/60 px-3.5 text-xs text-muted-foreground">
          {hovered ? (
            <>
              <span className="font-medium text-foreground">
                Add {hovered.label.toLowerCase()}
              </span>
              <KbdGroup>
                <Kbd>P</Kbd>
                <span aria-hidden="true">then</span>
                <Kbd>{hovered.key}</Kbd>
              </KbdGroup>
            </>
          ) : (
            <span>Pick a shape to add it to the scene</span>
          )}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
