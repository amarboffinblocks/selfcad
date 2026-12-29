import { Button } from "@/components/ui/button";
import { Link } from "@/lib/navigation";

import { MARKETING_LINKS } from "../constants";
import { CtaBackdrop } from "./cta-backdrop";
import { MarketingContainer } from "./marketing-container";

/** Final CTA banner that overlaps the footer. */
export function CtaSection() {
  return (
    <section className="relative z-20 -mb-24 overflow-visible pt-12 pb-0 md:-mb-28 md:pt-16">
      <MarketingContainer className="relative z-20">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-brand-700 px-5 py-12 text-center shadow-[0_24px_48px_-24px_rgb(10_17_32/0.45)] sm:px-10 sm:py-16 md:rounded-[32px] md:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_0%,rgb(141_207_234/0.28),transparent_70%)]"
          />
          <CtaBackdrop />
          <div className="relative z-10 mx-auto max-w-2xl">
            <h2 className="mb-4 text-[1.75rem] leading-tight font-extrabold tracking-tight text-balance text-white sm:mb-5 sm:text-[2rem] md:text-4xl">
              Ready to start your journey?
            </h2>
            <p className="mx-auto mb-7 max-w-xl text-[15px] leading-relaxed text-white/95 sm:mb-9 sm:text-lg">
              Take charge of your 3D design workflow today. Join SelfCAD and begin creating
              professional 3D models in minutes.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" variant="secondary" className="w-full rounded-full border-transparent text-brand-800 sm:w-auto">
                <Link href={MARKETING_LINKS.editor}>Get started free</Link>
              </Button>
              <Button asChild size="lg" variant="ghost" className="w-full rounded-full text-white ring-1 ring-white/40 ring-inset hover:bg-white/10 hover:text-white sm:w-auto">
                <Link href={MARKETING_LINKS.pricing}>See pricing</Link>
              </Button>
            </div>
          </div>
        </div>
      </MarketingContainer>
    </section>
  );
}
