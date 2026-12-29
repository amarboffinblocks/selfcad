import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface BrandBandProps {
  id?: string;
  className?: string;
  children: ReactNode;
}

/** Shared light-blue band for the co-pilot, storage and testimonials sections. */
export function BrandBand({ id, className, children }: BrandBandProps) {
  return (
    <section id={id} className={cn("relative overflow-hidden bg-brand-50", className)}>
      {/* Same light wash as the hero: a soft blue glow from the top over a pale
          blue base, with hairline edges so the band separates from white sections. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 border-t border-brand-100 bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,rgb(141_207_234/0.35),transparent_65%),linear-gradient(180deg,#e8f4fa_0%,#f3f9fc_60%,#ffffff_100%)]"
      />
      {children}
    </section>
  );
}
