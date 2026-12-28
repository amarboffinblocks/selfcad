import { routes } from "@/config/routes";
import { formatEditedAt } from "@/lib/format";
import { Link } from "@/lib/navigation";
import type { Project } from "@/types";

import type { ProjectAction } from "../types";
import { ProjectCardMenu } from "./project-card-menu";
import { ProjectThumbnail } from "./project-thumbnail";

interface ProjectCardProps {
  project: Project;
  onAction: (project: Project, action: ProjectAction) => void;
}

export function ProjectCard({ project, onAction }: ProjectCardProps) {
  const href = routes.editor(project.id);

  return (
    <article className="flex flex-col rounded-lg border border-border bg-card transition-[box-shadow,border-color] hover:border-brand-200 hover:shadow-md">
      <Link
        href={href}
        aria-label={`Open project ${project.name}`}
        className="overflow-hidden rounded-t-[15px] border-b border-border outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
      >
        <ProjectThumbnail projectId={project.id} imageUrl={project.thumbnailUrl} />
      </Link>
      <div className="flex items-center justify-between gap-2 py-3 pr-2 pl-4">
        <div className="flex min-w-0 flex-col gap-0.5">
          <Link
            href={href}
            className="truncate text-[15px] font-semibold text-foreground outline-none hover:text-primary focus-visible:underline"
          >
            {project.name}
          </Link>
          <span className="text-[13px] text-muted-foreground">
            <time dateTime={project.updatedAt}>{formatEditedAt(project.updatedAt)}</time>
          </span>
        </div>
        <ProjectCardMenu
          projectName={project.name}
          onAction={(action) => onAction(project, action)}
        />
      </div>
    </article>
  );
}
