import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Placeholder previews for projects that have no thumbnail yet.
 * A shape is picked from the project id, so each card keeps the same picture.
 */
const shapes: ReactNode[] = [
  // star
  <g key="star">
    <polygon
      points="70,12 82,44 116,45 89,66 99,100 70,80 41,100 51,66 24,45 58,44"
      className="fill-brand-400"
    />
    <polygon
      points="70,12 82,44 116,45 89,66 99,100 70,80"
      className="fill-brand-500"
      opacity="0.55"
    />
  </g>,
  // wireframe box
  <g key="wire" fill="none" className="stroke-brand-300" strokeWidth="1.5" strokeLinejoin="round">
    <path d="M70 14 120 42 70 70 20 42z M20 42v30l50 28 50-28V42 M70 70v30" />
    <path d="M45 28 95 56M95 28 45 56" className="stroke-brand-200" />
  </g>,
  // block
  <g key="block">
    <path d="M70 20 118 44 70 68 22 44z" className="fill-brand-300" />
    <path d="M22 44v32l48 24V68z" className="fill-brand-500" />
    <path d="M118 44v32L70 100V68z" className="fill-brand-400" />
  </g>,
  // gear
  <g key="gear">
    <circle cx="70" cy="58" r="26" className="fill-brand-400" />
    <path
      d="M70 25v66M37 58h66M47 35l46 46M93 35 47 81"
      className="stroke-brand-400"
      strokeWidth="10"
    />
    <circle cx="70" cy="58" r="9" className="fill-[#f3f8fb]" />
  </g>,
  // vase
  <g key="vase">
    <path
      d="M56 16h28l-4 10c14 10 18 30 10 50-4 10-10 18-20 22-10-4-16-12-20-22-8-20-4-40 10-50z"
      className="fill-brand-400"
    />
    <path
      d="M60 40c10 4 18 4 24-2M56 56c12 6 24 6 32-2M58 72c10 6 20 6 28 0"
      fill="none"
      className="stroke-brand-500"
      strokeWidth="3"
      strokeLinecap="round"
    />
  </g>,
  // lamp
  <g key="lamp">
    <path
      d="M42 46q28-36 56 0l-8 8q-20 10-40 0z"
      className="fill-brand-300 stroke-brand-700"
      strokeWidth="1.5"
    />
    <rect x="67" y="54" width="6" height="36" className="fill-brand-700" />
    <ellipse cx="70" cy="94" rx="22" ry="6" className="fill-brand-500" />
  </g>,
  // stand
  <g key="stand">
    <path
      d="M45 96V46a25 25 0 0 1 50 0v50"
      fill="none"
      className="stroke-brand-400"
      strokeWidth="10"
      strokeLinecap="round"
    />
    <path d="M30 96h80" className="stroke-brand-700" strokeWidth="8" strokeLinecap="round" />
  </g>,
  // planter
  <g key="planter">
    <path d="M40 50h60l-8 48H48z" className="fill-brand-400" />
    <rect x="36" y="44" width="68" height="10" rx="3" className="fill-brand-500" />
    <path d="M70 44V24" className="stroke-brand-300" strokeWidth="3" />
    <ellipse cx="60" cy="26" rx="10" ry="5" className="fill-brand-300" />
    <ellipse cx="80" cy="22" rx="10" ry="5" className="fill-brand-300" />
  </g>,
];

function hash(value: string): number {
  let h = 0;
  for (let i = 0; i < value.length; i++) h = (h * 31 + value.charCodeAt(i)) | 0;
  return Math.abs(h);
}

interface ProjectThumbnailProps {
  projectId: string;
  imageUrl: string | null;
  className?: string;
}

export function ProjectThumbnail({ projectId, imageUrl, className }: ProjectThumbnailProps) {
  return (
    <div
      className={cn(
        "flex aspect-[16/10] items-center justify-center bg-[#f3f8fb] bg-[radial-gradient(#c9e6f3_1px,transparent_1px)] bg-[size:16px_16px] dark:bg-muted dark:bg-[radial-gradient(#2e3c49_1px,transparent_1px)]",
        className,
      )}
    >
      {imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element -- plain <img> keeps this portable outside Next.js
        <img src={imageUrl} alt="" className="size-full object-cover" />
      ) : (
        <svg aria-hidden="true" viewBox="0 0 140 110" className="h-[62%] w-auto">
          {shapes[hash(projectId) % shapes.length]}
        </svg>
      )}
    </div>
  );
}
