"use client";

import {
  EyeClosedIcon,
  EyeIcon,
  EyeOffIcon,
  FocusIcon,
  ImageIcon,
  ListTreeIcon,
  LockIcon,
} from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu";

import { useEditorStore } from "../store/use-editor-store";
import { TopMenuTrigger } from "./top-menu";

/**
 * The editor's View menu: what is visible in the scene.
 * Shortcuts are key sequences (press V, then H), the same on every platform.
 * TODO: wire each item to the 3D engine once it exposes these commands.
 */
export function ViewMenu() {
  const noObjects = useEditorStore((state) => state.objectCount === 0);

  return (
    <DropdownMenu modal={false}>
      <TopMenuTrigger>View</TopMenuTrigger>

      <DropdownMenuContent align="start" className="w-[232px]">
        <DropdownMenuItem disabled={noObjects}>
          <EyeOffIcon />
          Hide
          <DropdownMenuShortcut>V H</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem disabled={noObjects}>
          <EyeIcon />
          Show all
          <DropdownMenuShortcut>V S A</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem disabled={noObjects}>
          <EyeClosedIcon />
          Hide all
          <DropdownMenuShortcut>V H A</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem disabled={noObjects}>
          <LockIcon />
          Lock
        </DropdownMenuItem>
        <DropdownMenuItem disabled={noObjects}>
          <FocusIcon />
          Isolate
          <DropdownMenuShortcut>V I</DropdownMenuShortcut>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem>
          <ImageIcon />
          Reference image
        </DropdownMenuItem>
        <DropdownMenuItem>
          <ListTreeIcon />
          Scene tree
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
