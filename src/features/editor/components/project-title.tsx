"use client";

import { CloudCheckIcon, CloudIcon, LoaderCircleIcon } from "lucide-react";

import { Skeleton } from "@/components/ui/skeleton";

import { useProject } from "../hooks/use-project";
import { useEditorStore } from "../store/use-editor-store";
import type { SaveStatus } from "../types";
import { SaveOptionsMenu } from "./save-options-menu";

const saveStates: Record<
  SaveStatus,
  { label: string; icon: typeof CloudIcon; className: string }
> = {
  saved: {
    label: "All changes saved",
    icon: CloudCheckIcon,
    className: "text-success",
  },
  saving: {
    label: "Saving…",
    icon: LoaderCircleIcon,
    className: "animate-spin text-primary",
  },
  unsaved: {
    label: "Unsaved changes",
    icon: CloudIcon,
    className: "text-warning",
  },
};

/** Project name, save state and the save options menu. */
export function ProjectTitle({ projectId }: { projectId: string }) {
  const { name } = useProject(projectId);
  const saveStatus = useEditorStore((state) => state.saveStatus);
  const save = saveStates[saveStatus];
  const SaveIcon = save.icon;

  return (
    <div className="flex min-w-0 items-center gap-2.5 justify-self-center whitespace-nowrap">
      {name === null ? (
        <Skeleton className="h-5 w-28" />
      ) : (
        <h1 className="max-w-[220px] truncate text-sm font-semibold">{name}</h1>
      )}
      <span
        aria-hidden="true"
        className="hidden h-4 w-px bg-input min-[1360px]:block"
      />
      <span
        role="status"
        className="hidden items-center gap-1.5 text-[13px] text-muted-foreground min-[1360px]:flex"
      >
        <SaveIcon aria-hidden="true" className={`size-4 ${save.className}`} />
        {save.label}
      </span>
      <SaveOptionsMenu />
    </div>
  );
}
