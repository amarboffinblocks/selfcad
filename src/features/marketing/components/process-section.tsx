import { ArrowRightIcon, BoxIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Link } from "@/lib/navigation";

import { MARKETING_LINKS, PROCESS_STEPS } from "../constants";
import { MarketingContainer } from "./marketing-container";
import { ProcessStepCard } from "./process-step-card";
import { SectionBadge } from "./section-badge";

/** Sticky left copy + stacking process cards. */
export function ProcessSection() {
  return (
    <section id="product-process" className="relative bg-white py-16 md:py-20 lg:py-24">
      <MarketingContainer>
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-5 self-start sm:space-y-6 lg:col-span-5 stack:sticky stack:top-28">
            <SectionBadge icon={<BoxIcon className="size-3.5" aria-hidden="true" />}>
              From idea to product
            </SectionBadge>
            <h2 className="text-[1.75rem] leading-[1.15] font-extrabold tracking-tight text-balance text-gray-900 sm:text-[2rem] md:text-4xl">
              From idea to <br />
              <span className="text-brand-700">product in hand.</span>
            </h2>
            <p className="text-[15px] leading-relaxed text-gray-600 sm:text-base md:text-lg">
              Follow one product, an adjustable phone stand, from a single prompt to a real object.
              Generate it with AI, design the parts, assemble, print, and use it. All in SelfCAD.
            </p>
            <Button asChild className="rounded-full">
              <Link href={MARKETING_LINKS.editor}>
                Start Modeling
                <ArrowRightIcon />
              </Link>
            </Button>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-7 lg:gap-6 stack:gap-10 stack:pb-10">
            {PROCESS_STEPS.map((step, index) => (
              <ProcessStepCard key={step.id} step={step} index={index} />
            ))}
          </div>
        </div>
      </MarketingContainer>
    </section>
  );
}
