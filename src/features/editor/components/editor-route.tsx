"use client";

import { useParams } from "@/lib/navigation";

import { EditorShell } from "./editor-shell";

/** Reads the project id from the URL and renders the editor. */
export function EditorRoute() {
  const { projectId } = useParams<{ projectId: string }>();
  return <EditorShell projectId={projectId} />;
}
