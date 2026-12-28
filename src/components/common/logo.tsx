import Link from "next/link";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface LogoProps {
  href?: string;
  /** Hide the "SelfCAD" word and show only the mark. */
  markOnly?: boolean;
  className?: string;
}

/**
 * Placeholder brand mark.
 * TODO: replace the inline mark with the official SelfCAD logo (public/logo.svg).
 */
export function Logo({ href = "/", markOnly = false, className }: LogoProps) {
  return (
    <Link
      href={href}
      aria-label={`${siteConfig.name} home`}
      className={cn(
        "inline-flex items-center gap-2 rounded-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
        className,
      )}
    >
      <svg aria-hidden="true" width="28" height="28" viewBox="0 0 28 28" className="shrink-0">
        <path d="M14 2 25 8 14 14 3 8z" className="fill-brand-300" />
        <path d="M3 8v12l11 6V14z" className="fill-brand-500" />
        <path d="M25 8v12l-11 6V14z" className="fill-brand-700" />
      </svg>
      {!markOnly && (
        <span className="text-[19px] font-semibold tracking-tight">
          <span className="text-brand-500">Self</span>
          <span className="text-brand-700 dark:text-brand-400">CAD</span>
        </span>
      )}
    </Link>
  );
}
