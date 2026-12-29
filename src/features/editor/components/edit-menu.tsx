"use client";

import {
  GroupIcon,
  ListXIcon,
  MergeIcon,
  SquareDashedMousePointerIcon,
  SquaresUniteIcon,
  SquareXIcon,
  Trash2Icon,
  UngroupIcon,
} from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu";

import { useEditorStore } from "../store/use-editor-store";
import { TopMenuTrigger, useShortcut } from "./top-menu";

/**
 * The editor's Edit menu: selection, delete and combine actions.
 * Every action needs at least one object in the scene, so the items stay
 * disabled until there is one.
 * TODO: wire each item to the 3D engine once it exposes these commands.
 */
export function EditMenu() {
  const shortcut = useShortcut();
  const noObjects = useEditorStore((state) => state.objectCount === 0);

  return (
    <DropdownMenu modal={false}>
      <TopMenuTrigger>Edit</TopMenuTrigger>

      <DropdownMenuContent align="start" className="w-[240px]">
        <DropdownMenuItem disabled={noObjects}>
          <SquareDashedMousePointerIcon />
          Select all
          <DropdownMenuShortcut>{shortcut("mod", "A")}</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem disabled={noObjects}>
          <SquareXIcon />
          Deselect all
          <DropdownMenuShortcut>{shortcut("shift", "A")}</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem disabled={noObjects}>
          <Trash2Icon />
          Delete
          <DropdownMenuShortcut>Del</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem disabled={noObjects} variant="destructive">
          <ListXIcon />
          Delete all
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem disabled={noObjects}>
          <GroupIcon />
          Group
          <DropdownMenuShortcut>{shortcut("mod", "G")}</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem disabled={noObjects}>
          <UngroupIcon />
          Ungroup
          <DropdownMenuShortcut>{shortcut("mod", "shift", "G")}</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem disabled={noObjects}>
          <SquaresUniteIcon />
          Union
          <DropdownMenuShortcut>{shortcut("mod", "U")}</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem disabled={noObjects}>
          <MergeIcon />
          Merge
          <DropdownMenuShortcut>{shortcut("mod", "M")}</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
