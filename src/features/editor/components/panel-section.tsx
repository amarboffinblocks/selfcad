import * as React from "react";

import { cn } from "@/lib/utils";

interface PanelSectionProps {
  title: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}

/** A titled block of the right panel. Every section shares this header style. */
export function PanelSection({ title, actions, className, children }: PanelSectionProps) {
  return (
    <section className={cn("flex flex-col gap-3.5 p-4", className)}>
      <div className="flex h-8 items-center justify-between">
        <h2 className="flex items-center gap-2 text-xs font-semibold tracking-[0.08em] text-muted-foreground uppercase">
          {title}
        </h2>
        {actions && <div className="flex items-center">{actions}</div>}
      </div>
      {children}
    </section>
  );
}
