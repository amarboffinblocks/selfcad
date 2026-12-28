"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { routes } from "@/config/routes";
import { useCurrentUser } from "@/hooks/use-current-user";
import { useRouter, useSearchParams } from "@/lib/navigation";
import { projectsService } from "@/services";
import type { Project } from "@/types";

import { useProjects } from "../hooks/use-projects";
import type { ProjectAction } from "../types";
import { DashboardHeader } from "./dashboard-header";

import { DeleteProjectDialog } from "./delete-project-dialog";
import { EmptyProjects } from "./empty-projects";
import { GetStartedPanel } from "./get-started-panel";
import { LearnLinksStrip } from "./learn-links-strip";
import { LoadMore } from "./load-more";
import { NoResults } from "./no-results";
import { ProjectGrid, ProjectGridSkeleton } from "./project-grid";
import { ProjectsToolbar } from "./projects-toolbar";
import { RenameProjectDialog } from "./rename-project-dialog";
import { WelcomeBar } from "./welcome-bar";

export function DashboardView() {
  const router = useRouter();
  const user = useCurrentUser();
  const projects = useProjects();
  const prompt = useSearchParams().get("prompt");

  const [renaming, setRenaming] = useState<Project | null>(null);
  const [deleting, setDeleting] = useState<Project | null>(null);

  const isEmpty = projects.totalAll === 0;

  // TODO (Step 5): open the "New project" dialog instead of jumping straight to the editor.
  function handleNewProject() {
    router.push(routes.editor("new"));
  }

  function handleProjectAction(project: Project, action: ProjectAction) {
    if (action === "open") router.push(routes.editor(project.id));
    if (action === "rename") setRenaming(project);
    if (action === "delete") setDeleting(project);
  }

  async function handleRename(project: Project, name: string) {
    await projectsService.rename(project.id, name);
    await projects.reload();
  }

  async function handleDelete(project: Project) {
    await projectsService.remove(project.id);
    await projects.reload();
  }

  return (
    <>
      <DashboardHeader user={user} />

      <div className="mx-auto flex w-full max-w-[1440px] items-start gap-8 px-5 pt-8 pb-[72px] md:px-8">
        <GetStartedPanel onNewProject={handleNewProject} />

        <main className="flex min-w-0 flex-1 flex-col gap-6 overflow-x-clip [overflow-clip-margin:16px]">
          <WelcomeBar
            user={user}
            projectCount={projects.totalAll}
            onNewProject={handleNewProject}
          />

          {prompt ? (
            <div className="rounded-2xl border border-brand-200 bg-brand-50 px-4 py-3">
              <p className="text-xs font-semibold tracking-wider text-brand-700 uppercase">
                Prompt ready
              </p>
              <p className="mt-1 text-sm leading-relaxed text-gray-700">{prompt}</p>
            </div>
          ) : null}

          <LearnLinksStrip />

          <section aria-label="Your projects" className="flex flex-col gap-5">
            {isEmpty ? (
              <>
                <EmptyProjects onNewProject={handleNewProject} />
              </>
            ) : (
              <>
                <ProjectsToolbar
                  search={projects.search}
                  sort={projects.sort}
                  onSearchChange={projects.setSearch}
                  onSortChange={projects.setSort}
                />

                {projects.status === "loading" && <ProjectGridSkeleton />}

                {projects.status === "error" && (
                  <div className="flex flex-col items-center gap-3 py-12 text-center">
                    <p className="text-muted-foreground">We couldn&apos;t load your projects.</p>
                    <Button variant="secondary" onClick={() => projects.reload()}>
                      Try again
                    </Button>
                  </div>
                )}

                {projects.status === "ready" &&
                  (projects.total === 0 && projects.search ? (
                    <NoResults search={projects.search} onClear={() => projects.setSearch("")} />
                  ) : (
                    <>
                      <ProjectGrid
                        projects={projects.projects}
                        showCreateTile={!projects.search}
                        onCreate={handleNewProject}
                        onAction={handleProjectAction}
                      />
                      {projects.hasMore && (
                        <LoadMore
                          remaining={projects.remaining}
                          isLoading={projects.isLoadingMore}
                          onLoadMore={projects.loadMore}
                        />
                      )}
                    </>
                  ))}
              </>
            )}
          </section>
        </main>
      </div>

      <RenameProjectDialog
        project={renaming}
        onOpenChange={(open) => !open && setRenaming(null)}
        onRename={handleRename}
      />
      <DeleteProjectDialog
        project={deleting}
        onOpenChange={(open) => !open && setDeleting(null)}
        onDelete={handleDelete}
      />
    </>
  );
}
