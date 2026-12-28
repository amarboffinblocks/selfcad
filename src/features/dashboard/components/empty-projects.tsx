import { GraduationCapIcon, PlusIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

function CubeIllustration() {
  return (
    <svg aria-hidden="true" width="168" height="140" viewBox="0 0 168 140">
      <ellipse cx="84" cy="124" rx="56" ry="8" className="fill-brand-100" />
      <path d="M84 22 134 48 84 74 34 48z" className="fill-brand-200" />
      <path d="M34 48v48l50 26V74z" className="fill-brand-400" />
      <path d="M134 48v48l-50 26V74z" className="fill-brand-500" />
      <path
        d="M84 22 134 48 84 74 34 48zM34 48v48l50 26 50-26V48M84 74v48"
        fill="none"
        className="stroke-brand-700"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="138" cy="24" r="14" className="fill-brand-700" />
      <path d="M138 17v14M131 24h14" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/** Shown when the user has no projects at all. */
export function EmptyProjects({ onNewProject }: { onNewProject: () => void }) {
  return (
    <div className="relative overflow-hidden rounded-[20px] border-[1.5px] border-dashed border-brand-200 bg-card bg-[radial-gradient(#dceef7_1px,transparent_1px)] bg-[size:18px_18px] px-6 pt-16 pb-[72px] text-center dark:bg-[radial-gradient(#26333f_1px,transparent_1px)]">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_45%_55%_at_50%_40%,var(--card)_35%,transparent_100%)]"
      />
      <div className="relative flex flex-col items-center">
        <CubeIllustration />
        <h3 className="mt-7 text-2xl font-bold tracking-[-0.015em]">Create your first 3D design</h3>
        <p className="mt-2.5 max-w-[460px] text-base leading-relaxed text-muted-foreground">
          Your projects will show up here. Start from a blank canvas, or follow a step-by-step
          tutorial inside the editor.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button className="h-12 px-[22px]" onClick={onNewProject}>
            <PlusIcon className="size-[18px]" />
            New project
          </Button>
          <Button asChild variant="secondary" className="h-12 px-[22px]">
            <a href={siteConfig.links.tutorials}>
              <GraduationCapIcon className="size-[18px] text-primary" />
              Explore tutorials
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
