import { Suspense } from "react";
import type { Metadata } from "next";

import { EditorRoute, EditorSkeleton } from "@/features/editor";

export const metadata: Metadata = {
  title: "Editor",
};

export default function EditorPage() {
  return (
    <Suspense fallback={<EditorSkeleton />}>
      <EditorRoute />
    </Suspense>
  );
}
