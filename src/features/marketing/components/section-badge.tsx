import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface SectionBadgeProps {
  children: ReactNode;
  icon?: ReactNode;
  tone?: "light" | "onBrand";
  className?: string;
}

/** Small uppercase pill used above section titles. */
export function SectionBadge({ children, icon, tone = "light", className }: SectionBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wider uppercase shadow-xs",
        tone === "light" && "border border-brand-200 bg-brand-50 text-brand-700",
        tone === "onBrand" && "border border-white/30 bg-white/20 text-white",
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}
