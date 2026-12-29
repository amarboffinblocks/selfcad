"use client";

import {
  CameraIcon,
  LayoutGridIcon,
  SlidersHorizontalIcon,
  SunMediumIcon,
} from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

import { TopMenuTrigger } from "./top-menu";

/**
 * The editor's Settings menu. Each item opens its own settings dialog.
 * TODO: build the Preferences, Workspace, Environment and Camera dialogs.
 */
export function SettingsMenu() {
  return (
    <DropdownMenu modal={false}>
      <TopMenuTrigger>Settings</TopMenuTrigger>

      <DropdownMenuContent align="start" className="w-[200px]">
        <DropdownMenuItem>
          <SlidersHorizontalIcon />
          Preferences
        </DropdownMenuItem>
        <DropdownMenuItem>
          <LayoutGridIcon />
          Workspace
        </DropdownMenuItem>
        <DropdownMenuItem>
          <SunMediumIcon />
          Environment
        </DropdownMenuItem>
        <DropdownMenuItem>
          <CameraIcon />
          Camera
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
