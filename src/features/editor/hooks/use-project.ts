"use client";

import { useEffect, useState } from "react";

import { projectsService } from "@/services";
import type { Project } from "@/types";

const NEW_PROJECT_ID = "new";

interface ProjectResult {
  id: string;
  project: Project | null;
}

/** Loads the project shown in the editor. `"new"` is a fresh, unsaved project. */
export function useProject(projectId: string) {
  const [result, setResult] = useState<ProjectResult | null>(null);

  useEffect(() => {
    if (projectId === NEW_PROJECT_ID) return;
    let cancelled = false;
    projectsService
      .get(projectId)
      .then((project) => {
        if (!cancelled) setResult({ id: projectId, project });
      })
      .catch(() => {
        if (!cancelled) setResult({ id: projectId, project: null });
      });
    return () => {
      cancelled = true;
    };
  }, [projectId]);

  if (projectId === NEW_PROJECT_ID) return { name: "Untitled", isLoading: false };

  const isLoading = result?.id !== projectId;
  return {
    name: isLoading ? null : (result.project?.name ?? "Untitled"),
    isLoading,
  };
}
