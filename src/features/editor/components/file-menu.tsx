"use client";

import { useEffect, useState } from "react";
import {
  FileInputIcon,
  FileOutputIcon,
  FilePlus2Icon,
  FolderOpenIcon,
  HistoryIcon,
  LibraryIcon,
  PackagePlusIcon,
  SaveIcon,
} from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu";
import { routes } from "@/config/routes";
import { Link, useRouter } from "@/lib/navigation";
import { projectsService } from "@/services";

import { useEditorStore } from "../store/use-editor-store";
import { TopMenuTrigger, useShortcut } from "./top-menu";

/** The editor's File menu: projects, objects and import/export. */
export function FileMenu() {
  const router = useRouter();
  const shortcut = useShortcut();
  const hasObjects = useEditorStore((state) => state.objectCount > 0);
  const [projectCount, setProjectCount] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    projectsService
      .count()
      .then((count) => active && setProjectCount(count))
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <DropdownMenu modal={false}>
      <TopMenuTrigger>File</TopMenuTrigger>

      <DropdownMenuContent align="start" className="w-[240px]">
        <DropdownMenuItem onSelect={() => router.push(routes.editor("new"))}>
          <FilePlus2Icon />
          New project
          <DropdownMenuShortcut>{shortcut("mod", "N")}</DropdownMenuShortcut>
        </DropdownMenuItem>
        {/* TODO: open the "Save as" dialog once projects can be saved from the editor. */}
        <DropdownMenuItem>
          <SaveIcon />
          Save project as
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href={routes.dashboard}>
            <FolderOpenIcon />
            My projects
            {projectCount !== null && (
              <DropdownMenuShortcut className="tabular-nums">{projectCount}</DropdownMenuShortcut>
            )}
          </Link>
        </DropdownMenuItem>
        {/* TODO: open the project history panel. */}
        <DropdownMenuItem>
          <HistoryIcon />
          Project history
          <DropdownMenuShortcut>{shortcut("mod", "H")}</DropdownMenuShortcut>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        {/* Saving objects needs something in the scene to save. */}
        <DropdownMenuItem disabled={!hasObjects}>
          <PackagePlusIcon />
          Save objects
        </DropdownMenuItem>
        <DropdownMenuItem>
          <LibraryIcon />
          Objects library
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem>
          <FileInputIcon />
          Import
          <DropdownMenuShortcut>{shortcut("mod", "I")}</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem disabled={!hasObjects}>
          <FileOutputIcon />
          Export
          <DropdownMenuShortcut>{shortcut("mod", "E")}</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
