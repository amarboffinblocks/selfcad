import { PlusIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { User } from "@/types";

interface WelcomeBarProps {
  user: User | null;
  /** Total projects; null while loading. */
  projectCount: number | null;
  onNewProject: () => void;
}

/** Page header: "Projects" title, count and a short welcome line. */
export function WelcomeBar({ user, projectCount, onNewProject }: WelcomeBarProps) {
  const firstName = user?.name.split(" ")[0];
  const isEmpty = projectCount === 0;

  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex min-w-0 flex-col gap-1">
        <div className="flex items-center gap-2.5">
          <h1 id="projects-title" className="text-2xl leading-8 font-semibold tracking-[-0.02em]">
            Projects
          </h1>
          {projectCount !== null && (
            <span className="inline-flex h-6 items-center rounded-full bg-brand-100 px-2.5 text-xs font-semibold text-brand-800 dark:bg-accent dark:text-accent-foreground">
              {projectCount}
            </span>
          )}
        </div>

        {firstName && projectCount !== null ? (
          <p className="text-sm text-muted-foreground">
            {isEmpty
              ? `Welcome to SelfCAD, ${firstName}. Create your first design to get started.`
              : `Welcome back, ${firstName}. Pick up where you left off, or start something new.`}
          </p>
        ) : (
          <Skeleton className="mt-1 h-4 w-80 max-w-full" />
        )}
      </div>

      {!isEmpty && (
        // The left panel holds "New project" on desktop; show it here on smaller screens.
        <Button className="h-10 px-4 text-sm lg:hidden" onClick={onNewProject}>
          <PlusIcon className="size-4" />
          New project
        </Button>
      )}
    </header>
  );
}
