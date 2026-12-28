import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { SectionBadge } from "./section-badge";

interface SectionHeadingProps {
  badge?: ReactNode;
  badgeIcon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  tone?: "light" | "onBrand";
  className?: string;
}

/** Reusable eyebrow + title + intro used by landing sections. */
export function SectionHeading({
  badge,
  badgeIcon,
  title,
  description,
  align = "center",
  tone = "light",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        align === "left" && "text-left",
        className,
      )}
    >
      {badge && (
        <SectionBadge icon={badgeIcon} tone={tone} className="mb-3 sm:mb-4">
          {badge}
        </SectionBadge>
      )}
      <h2
        className={cn(
          "text-[1.75rem] leading-[1.2] font-extrabold tracking-tight text-balance sm:text-[2rem] md:text-4xl",
          tone === "light" ? "text-gray-900" : "text-white",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-3 text-[15px] leading-relaxed sm:mt-4 sm:text-base md:text-lg",
            tone === "light" ? "text-gray-600" : "text-white/90",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
