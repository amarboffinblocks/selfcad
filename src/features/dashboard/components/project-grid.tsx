import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

import type { ProjectAction } from "../types";
import { CreateProjectTile } from "./create-project-tile";
import { ProjectCard } from "./project-card";

const gridClasses = "grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-5";

interface ProjectGridProps {
  projects: Project[];
  showCreateTile: boolean;
  onCreate: () => void;
  onAction: (project: Project, action: ProjectAction) => void;
}

export function ProjectGrid({ projects, showCreateTile, onCreate, onAction }: ProjectGridProps) {
  return (
    <ul className={gridClasses} aria-label="Projects">
      {projects.map((project) => (
        <li key={project.id}>
          <ProjectCard project={project} onAction={onAction} />
        </li>
      ))}
      {showCreateTile && (
        <li className="flex [&>*]:flex-1">
          <CreateProjectTile onClick={onCreate} />
        </li>
      )}
    </ul>
  );
}

export function ProjectGridSkeleton({
  count = 8,
  className,
}: {
  count?: number;
  className?: string;
}) {
  return (
    <div className={cn(gridClasses, className)} aria-busy="true" aria-label="Loading projects">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="overflow-hidden rounded-lg border border-border bg-card">
          <Skeleton className="aspect-[16/10] rounded-none" />
          <div className="flex flex-col gap-2 p-4">
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-3 w-1/3" />
          </div>
        </div>
      ))}
    </div>
  );
}
