"use client";

import {
  BellIcon,
  CopyIcon,
  InfoIcon,
  MaximizeIcon,
  MinimizeIcon,
  MoonIcon,
  Redo2Icon,
  RotateCcwIcon,
  Share2Icon,
  SunIcon,
  Trash2Icon,
  Undo2Icon,
} from "lucide-react";
import { useTheme } from "next-themes";

import { IconButton } from "@/components/common/icon-button";
import { Logo } from "@/components/common/logo";
import { UserMenu } from "@/components/common/user-menu";
import { Button } from "@/components/ui/button";
import { routes } from "@/config/routes";
import { useCurrentUser } from "@/hooks/use-current-user";

import { EDITOR_LAYOUT } from "../constants";
import { useFullscreen } from "../hooks/use-fullscreen";
import { EditMenu } from "./edit-menu";
import { FileMenu } from "./file-menu";
import { SettingsMenu } from "./settings-menu";
import { ViewMenu } from "./view-menu";
import { ProjectTitle } from "./project-title";

const iconButtonClasses =
  "size-9 rounded-[8px] [&_svg:not([class*='size-'])]:size-[19px]";

function Divider() {
  return (
    <span
      aria-hidden="true"
      className="mx-1.5 h-[22px] w-px shrink-0 bg-border"
    />
  );
}

/** Editor header: menus + history actions, project title, and app actions. */
export function EditorTopBar({ projectId }: { projectId: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const { isFullscreen, toggleFullscreen } = useFullscreen();
  const user = useCurrentUser();
  const isDark = resolvedTheme === "dark";

  return (
    <header
      className="grid shrink-0 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 border-b border-border bg-card pr-3 pl-4"
      style={{ height: EDITOR_LAYOUT.topBarHeight }}
    >
      {/* Left: logo, menus, history */}
      <div className="flex items-center">
        <Logo href={routes.dashboard} className="mr-3 [&_span]:text-[17px]" />
        <nav aria-label="Editor menus" className="hidden items-center lg:flex">
          <FileMenu />
          <EditMenu />
          <ViewMenu />
          <SettingsMenu />
        </nav>
        <span className="hidden xl:contents">
          <Divider />
        </span>
        <div className="hidden items-center xl:flex">
          <IconButton
            label="Undo"
            icon={<Undo2Icon />}
            className={iconButtonClasses}
          />
          <IconButton
            label="Redo"
            icon={<Redo2Icon />}
            className={iconButtonClasses}
          />
          <IconButton
            label="Duplicate"
            icon={<CopyIcon />}
            className={iconButtonClasses}
          />
          <IconButton
            label="Delete"
            icon={<Trash2Icon />}
            className={iconButtonClasses}
          />
          <IconButton
            label="Reset"
            icon={<RotateCcwIcon />}
            className={iconButtonClasses}
          />
        </div>
      </div>

      {/* Center: project name + save state */}
      <ProjectTitle projectId={projectId} />

      {/* Right: view + account actions */}
      <div className="flex items-center justify-end gap-0.5">
        <div className="hidden items-center lg:flex">
          <IconButton
            label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            icon={isDark ? <SunIcon /> : <MoonIcon />}
            className={iconButtonClasses}
            onClick={() => setTheme(isDark ? "light" : "dark")}
          />
          <IconButton
            label={isFullscreen ? "Exit full screen" : "Full screen"}
            icon={isFullscreen ? <MinimizeIcon /> : <MaximizeIcon />}
            className={iconButtonClasses}
            onClick={toggleFullscreen}
          />
          <Divider />
          <IconButton
            label="Help"
            icon={<InfoIcon />}
            className={iconButtonClasses}
          />
          <IconButton
            label="Notifications"
            icon={<BellIcon />}
            className={iconButtonClasses}
          />
          <Divider />
        </div>
        <IconButton
          label="Share"
          icon={<Share2Icon />}
          className={`mr-1.5 ${iconButtonClasses}`}
        />
        <Button className="h-[34px] rounded-full px-4 text-[13.5px]">
          Buy Full Version
        </Button>
        <span className="ml-2.5 flex">
          <UserMenu user={user} variant="compact" />
        </span>
      </div>
    </header>
  );
}
