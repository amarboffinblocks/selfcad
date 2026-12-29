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
      <div className="overflow-hidden rounded-[20px] bg-card p-1.5 shadow-[0_1px_2px_rgb(13_60_97/0.05),0_8px_24px_-14px_rgb(13_60_97/0.16)]">
        {/* Start */}
        <div className="relative isolate overflow-hidden rounded-[15px] bg-brand-50 p-4 dark:bg-accent">
          <CubesIllustration className="pointer-events-none absolute top-4 right-4 -z-10 w-[40px]" />

          <h2 className="text-[16px] leading-6 font-semibold tracking-[-0.01em]">
            Start creating
          </h2>
          <p className="mt-1 max-w-[172px] text-[13px] leading-[1.45] text-muted-foreground">
            Begin a new 3D design from a blank workspace.
          </p>
          <Button
            onClick={onNewProject}
            className="mt-4 h-10 w-full rounded-full text-sm"
          >
            <PlusIcon className="size-4" />
            New project
          </Button>
        </div>

        {/* Learn */}
        <div className="px-1.5 pt-4 pb-1.5">
          <h2 className="px-2 pb-1.5 text-[13px] font-semibold text-foreground">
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
                    className="group flex items-center gap-3 rounded-[12px] p-2 transition-colors outline-none hover:bg-brand-50/60 focus-visible:ring-[3px] focus-visible:ring-ring/50"
                  >
                    <span
                      aria-hidden="true"
                      className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-brand-50 text-brand-700 transition-colors group-hover:bg-white dark:bg-accent dark:text-accent-foreground"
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

/** Small isometric cube for the panel's top corner. */
function CubesIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="28 48 48 54" fill="none" aria-hidden="true" className={className}>
      <g strokeLinejoin="round">
        <path d="M52 50 74 62.5 52 75 30 62.5z" fill="var(--color-brand-300)" />
        <path d="M30 62.5 52 75v25L30 87.5z" fill="var(--color-brand-500)" />
        <path d="M74 62.5 52 75v25l22-12.5z" fill="var(--color-brand-700)" />
      </g>
    </svg>
  );
}
