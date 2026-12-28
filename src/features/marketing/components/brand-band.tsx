import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface BrandBandProps {
  id?: string;
  className?: string;
  children: ReactNode;
}

/** Shared navy band for co-pilot, storage, and testimonials. */
export function BrandBand({ id, className, children }: BrandBandProps) {
  return (
    <section id={id} className={cn("relative overflow-hidden bg-brand-900 text-white", className)}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_50%_at_50%_-15%,rgb(45_156_219/0.32),transparent_58%),radial-gradient(ellipse_40%_35%_at_100%_100%,rgb(19_94_137/0.4),transparent_55%)]"
      />
      {children}
    </section>
  );
}
