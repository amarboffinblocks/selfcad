import { Skeleton } from "@/components/ui/skeleton";

import { ProjectGridSkeleton } from "./project-grid";

/** Shown while the dashboard (and its URL params) load. */
export function DashboardSkeleton() {
  return (
    <div aria-busy="true">
      <div className="h-16 border-b border-border bg-card" />
      <div className="mx-auto flex max-w-[1440px] gap-8 px-5 pt-8 md:px-8">
        <div
          aria-hidden="true"
          className="hidden h-[330px] w-[272px] shrink-0 rounded-[20px] border border-border bg-card lg:block"
        />
        <div className="flex min-w-0 flex-1 flex-col gap-8">
          <div className="flex flex-col gap-3">
            <Skeleton className="h-9 w-72" />
            <Skeleton className="h-5 w-96 max-w-full" />
          </div>
          <ProjectGridSkeleton />
        </div>
      </div>
    </div>
  );
}
