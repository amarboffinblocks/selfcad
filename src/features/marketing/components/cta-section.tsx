import { Button } from "@/components/ui/button";
import { Link } from "@/lib/navigation";

import { MARKETING_LINKS } from "../constants";
import { MarketingContainer } from "./marketing-container";

/** Final CTA banner that overlaps the footer. */
export function CtaSection() {
  return (
    <section className="relative z-20 -mb-24 overflow-visible pt-12 pb-0 md:-mb-28 md:pt-16">
      <MarketingContainer className="relative z-20">
        <div className="relative overflow-hidden rounded-3xl border border-brand-300/40 bg-gradient-to-r from-brand-800 via-brand-700 to-brand-600 px-5 py-12 text-center shadow-[0_24px_60px_-15px_rgb(23_119_173/0.45)] sm:px-10 sm:py-16 md:rounded-[32px] md:py-20">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden opacity-15">
            <div className="absolute -top-12 -left-12 size-64 rotate-45 rounded-3xl border-[24px] border-white/40" />
            <div className="absolute top-6 left-16 size-48 rotate-45 rounded-2xl bg-white/20" />
            <div className="absolute top-4 -right-16 size-72 rotate-45 rounded-3xl border-[28px] border-white/40" />
          </div>
          <div className="relative z-10 mx-auto max-w-2xl">
            <h2 className="mb-4 text-[1.75rem] leading-tight font-extrabold tracking-tight text-balance text-white sm:mb-5 sm:text-[2rem] md:text-4xl">
              Ready to Start Your Journey?
            </h2>
            <p className="mx-auto mb-7 max-w-xl text-[15px] leading-relaxed text-white/95 sm:mb-9 sm:text-lg">
              Take charge of your 3D design workflow today. Join SelfCAD and begin creating
              professional 3D models in minutes.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" className="w-full rounded-full bg-brand-900 hover:bg-brand-800 sm:w-auto">
                <Link href={MARKETING_LINKS.editor}>Get Started</Link>
              </Button>
              <Button asChild size="lg" variant="secondary" className="w-full rounded-full sm:w-auto">
                <Link href={MARKETING_LINKS.editor}>Launch Editor</Link>
              </Button>
            </div>
          </div>
        </div>
      </MarketingContainer>
    </section>
  );
}
