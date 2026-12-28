import { Skeleton } from "@/components/ui/skeleton";

import { EDITOR_LAYOUT } from "../constants";

/** Shown while the editor route resolves. Mirrors the shell's layout. */
export function EditorSkeleton() {
  return (
    <div aria-busy="true" className="flex h-dvh flex-col bg-card">
      <div
        className="flex items-center gap-4 border-b border-border px-4"
        style={{ height: EDITOR_LAYOUT.topBarHeight }}
      >
        <Skeleton className="h-7 w-28" />
        <Skeleton className="mx-auto h-5 w-40" />
        <Skeleton className="h-8 w-32" />
      </div>
      <div
        className="flex items-center gap-2 border-b border-border px-3"
        style={{ height: EDITOR_LAYOUT.ribbonHeight }}
      >
        {Array.from({ length: 12 }, (_, index) => (
          <Skeleton key={index} className="h-[50px] w-14" />
        ))}
      </div>
      <div className="flex-1 bg-[radial-gradient(ellipse_70%_60%_at_50%_45%,var(--viewport-center)_0%,var(--viewport-edge)_100%)]" />
    </div>
  );
}
