import {
  ArrowUpRightIcon,
  BookOpenIcon,
  ChevronRightIcon,
  GraduationCapIcon,
  MonitorPlayIcon,
  PlusIcon,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { HEADER_HEIGHT, LEARN_LINKS } from "../constants";
import type { LearnLinkIcon } from "../types";

const learnIcons: Record<LearnLinkIcon, LucideIcon> = {
  tutorials: GraduationCapIcon,
  video: MonitorPlayIcon,
  resources: BookOpenIcon,
};

/** Offset of the sticky panel: header height + the page's top padding. */
const STICKY_TOP = HEADER_HEIGHT + 32;

/** Left column of the dashboard: start a project + learning resources. Desktop only. */
export function GetStartedPanel({ onNewProject }: { onNewProject: () => void }) {
  return (
    <aside
      aria-label="Get started"
      className="sticky hidden w-[272px] shrink-0 self-start lg:block"
      style={{ top: STICKY_TOP }}
    >
      <div className="overflow-hidden rounded-[16px] border border-border bg-card shadow-xs">
        {/* Start */}
        <div className="relative isolate overflow-hidden p-5">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[linear-gradient(165deg,var(--color-brand-50)_0%,var(--color-brand-50)_35%,transparent_100%)] dark:bg-[linear-gradient(165deg,var(--accent),transparent)]"
          />
          <CubesIllustration className="pointer-events-none absolute -top-1 -right-2 -z-10 w-[118px]" />

          <span className="inline-flex h-6 items-center gap-1.5 rounded-full border border-brand-200 bg-card/80 px-2.5 text-[11px] font-semibold tracking-wide text-brand-700 uppercase dark:border-border dark:text-accent-foreground">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-brand-400" />
            Quick start
          </span>
          <h2 className="mt-3 text-[17px] leading-6 font-semibold tracking-[-0.01em]">
            Start creating
          </h2>
          <p className="mt-1 max-w-[172px] text-[13px] leading-[1.45] text-muted-foreground">
            Begin a new 3D design from a blank workspace.
          </p>
          <Button
            onClick={onNewProject}
            className="mt-4 h-10 w-full text-sm shadow-[0_1px_2px_rgb(13_60_97/0.18),0_4px_12px_-2px_rgb(23_119_173/0.35)]"
          >
            <PlusIcon className="size-4" />
            New project
          </Button>
        </div>

        {/* Learn */}
        <div className="border-t border-border px-3 pt-4 pb-3">
          <h2 className="px-2 pb-2 text-[11px] font-semibold tracking-[0.06em] text-muted-foreground uppercase">
            Learn SelfCAD
          </h2>
          <ul className="flex flex-col gap-0.5">
            {LEARN_LINKS.map((link) => {
              const Icon = learnIcons[link.icon];
              const Trailing = link.external ? ArrowUpRightIcon : ChevronRightIcon;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noreferrer" : undefined}
                    className="group flex items-center gap-3 rounded-[12px] p-2 transition-colors outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50"
                  >
                    <span
                      aria-hidden="true"
                      className="grid size-9 shrink-0 place-items-center rounded-[10px] border border-brand-100 bg-brand-50 text-brand-700 transition-colors group-hover:border-brand-200 group-hover:bg-brand-100 dark:border-border dark:bg-accent dark:text-accent-foreground"
                    >
                      <Icon className="size-[18px]" />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="truncate text-[13.5px] leading-5 font-medium text-foreground">
                        {link.title}
                      </span>
                      <span className="truncate text-[12px] leading-4 text-muted-foreground">
                        {link.description}
                      </span>
                    </span>
                    <Trailing
                      aria-hidden="true"
                      className="size-4 shrink-0 text-gray-300 transition-colors group-hover:text-brand-700 group-focus-visible:text-brand-700"
                    />
                    {link.external && <span className="sr-only">(opens in a new tab)</span>}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </aside>
  );
}

/** Decorative isometric cubes for the panel's top corner. */
function CubesIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 110" fill="none" aria-hidden="true" className={className}>
      {/* wireframe cube */}
      <g stroke="var(--color-brand-300)" strokeWidth="1" strokeLinejoin="round" opacity="0.7">
        <path d="M74 8 104 25v34L74 76 44 59V25z" strokeDasharray="3 3" />
        <path d="M44 25l30 17 30-17M74 42v34" strokeDasharray="3 3" />
      </g>
      {/* solid cube */}
      <g strokeLinejoin="round">
        <path d="M52 50 74 62.5 52 75 30 62.5z" fill="var(--color-brand-200)" />
        <path d="M30 62.5 52 75v25L30 87.5z" fill="var(--color-brand-400)" />
        <path d="M74 62.5 52 75v25l22-12.5z" fill="var(--color-brand-500)" />
      </g>
      {/* vertex dots */}
      <g fill="var(--color-brand-500)">
        <circle cx="74" cy="8" r="2" />
        <circle cx="104" cy="25" r="2" />
        <circle cx="104" cy="59" r="2" />
      </g>
    </svg>
  );
}
