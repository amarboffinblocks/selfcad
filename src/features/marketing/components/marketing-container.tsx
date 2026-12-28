import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface MarketingContainerProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "header" | "footer" | "nav";
}

/** Shared page width for every marketing section. */
export function MarketingContainer({
  children,
  className,
  as: Comp = "div",
}: MarketingContainerProps) {
  return (
    <Comp className={cn("mx-auto w-full max-w-[1200px] px-5 sm:px-6 lg:px-8", className)}>
      {children}
    </Comp>
  );
}
