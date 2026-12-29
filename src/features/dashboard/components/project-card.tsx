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
    <article className="flex flex-col rounded-[18px] bg-card p-1.5 shadow-[0_1px_2px_rgb(13_60_97/0.05),0_8px_24px_-14px_rgb(13_60_97/0.16)] transition-shadow duration-200 hover:shadow-[0_2px_4px_rgb(13_60_97/0.06),0_16px_32px_-16px_rgb(13_60_97/0.24)]">
      <Link
        href={href}
        aria-label={`Open project ${project.name}`}
        className="overflow-hidden rounded-[13px] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
      >
        <ProjectThumbnail projectId={project.id} imageUrl={project.thumbnailUrl} />
      </Link>
      <div className="flex items-center justify-between gap-2 pt-2.5 pr-1 pb-1.5 pl-2.5">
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
