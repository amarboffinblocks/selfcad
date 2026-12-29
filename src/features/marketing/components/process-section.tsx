"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRightIcon, BoxIcon, SparklesIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Link } from "@/lib/navigation";
import { cn } from "@/lib/utils";

import { MARKETING_LINKS, PROCESS_STEPS } from "../constants";
import type { ProcessStep } from "../types";
import { MarketingContainer } from "./marketing-container";
import { MarketingImage } from "./marketing-image";
import { SectionHeading } from "./section-heading";

/**
 * Product journey. On large screens the steps form a timeline on the left and a
 * sticky frame on the right shows the phone stand for whichever step is in the
 * middle of the viewport. On small screens each step shows its own image.
 */
export function ProcessSection() {
  const [active, setActive] = useState(0);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const nodes = stepRefs.current.filter((n): n is HTMLLIElement => n !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      // A thin band across the middle of the viewport picks the current step.
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const goTo = (index: number) =>
    stepRefs.current[index]?.scrollIntoView({ behavior: "smooth", block: "center" });

  const current = PROCESS_STEPS[active];

  return (
    <section id="product-process" className="relative bg-white py-16 md:py-20 lg:py-24">
      <MarketingContainer>
        <SectionHeading
          className="mb-10 md:mb-14"
          badge="From idea to product"
          badgeIcon={<BoxIcon className="size-3.5" aria-hidden="true" />}
          title={
            <>
              From idea to <span className="text-brand-700">product in hand.</span>
            </>
          }
          description="Follow one product, an adjustable phone stand, from a single prompt to a real object. Generate it with AI, design the parts, assemble, print and use it. All in SelfCAD."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Timeline */}
          <ol className="relative lg:col-span-5">
            {PROCESS_STEPS.map((step, index) => (
              <li
                key={step.id}
                ref={(node) => {
                  stepRefs.current[index] = node;
                }}
                data-index={index}
                className="relative pb-12 pl-16 last:pb-0 lg:flex lg:min-h-[min(360px,40svh)] lg:flex-col lg:justify-center lg:pb-0"
              >
                {/* Rail segment from this step's number to the next one */}
                {index < PROCESS_STEPS.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-5 left-5 h-full w-0.5 -translate-x-1/2 rounded-full transition-colors duration-500 lg:top-1/2",
                      index < active ? "bg-brand-100 lg:bg-brand-500" : "bg-brand-100",
                    )}
                  />
                ) : null}
                <StepText step={step} isActive={index === active} onSelect={() => goTo(index)} />
                {/* Small screens: the image sits under its own step */}
                <div className="mt-5 overflow-hidden rounded-2xl bg-[#f5f9fc] lg:hidden">
                  <div className="relative aspect-video">
                    <MarketingImage src={step.imageSrc} alt={step.imageAlt} loading="lazy" className="object-cover" />
                  </div>
                </div>
              </li>
            ))}
          </ol>

          {/* Sticky viewer, large screens only */}
          <div className="hidden lg:col-span-7 lg:block">
            <div className="sticky top-[calc(50svh-min(220px,30svh))]">
              <div className="relative aspect-video w-full overflow-hidden rounded-3xl bg-[#f5f9fc] shadow-[0_1px_2px_rgb(13_60_97/0.05),0_24px_48px_-24px_rgb(13_60_97/0.25)]">
                {PROCESS_STEPS.map((step, index) => (
                  <div
                    key={step.id}
                    aria-hidden={index !== active}
                    className={cn(
                      "absolute inset-0 transition-[opacity,scale] duration-500 ease-out",
                      index === active ? "scale-100 opacity-100" : "scale-[1.02] opacity-0",
                    )}
                  >
                    <MarketingImage
                      src={step.imageSrc}
                      alt={step.imageAlt}
                      loading={index < 2 ? undefined : "lazy"}
                      className="object-cover"
                    />
                  </div>
                ))}

                {/* Step label */}
                <p
                  aria-live="polite"
                  className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-brand-900/90 py-1.5 pr-3.5 pl-1.5 text-xs font-semibold text-white backdrop-blur-sm"
                >
                  <span className="rounded-full bg-white/15 px-2 py-0.5 font-mono text-[11px]">
                    {current.number}/{String(PROCESS_STEPS.length).padStart(2, "0")}
                  </span>
                  {current.title}
                </p>

                {/* Progress */}
                <div className="absolute inset-x-5 bottom-4 flex gap-1.5" aria-hidden="true">
                  {PROCESS_STEPS.map((step, index) => (
                    <span
                      key={step.id}
                      className={cn(
                        "h-1 flex-1 rounded-full transition-colors duration-500",
                        index <= active ? "bg-brand-600" : "bg-brand-900/10",
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex justify-center lg:mt-16">
          <Button asChild size="lg" className="rounded-full">
            <Link href={MARKETING_LINKS.editor}>
              Start Modeling
              <ArrowRightIcon />
            </Link>
          </Button>
        </div>
      </MarketingContainer>
    </section>
  );
}

function StepText({
  step,
  isActive,
  onSelect,
}: {
  step: ProcessStep;
  isActive: boolean;
  onSelect: () => void;
}) {
  return (
    <>
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-0 left-0 z-10 flex size-10 items-center justify-center rounded-full font-mono text-sm font-bold transition-colors duration-300 lg:top-1/2 lg:-translate-y-1/2",
          isActive
            ? "bg-brand-600 text-white ring-4 ring-brand-100"
            : "bg-brand-50 text-brand-700",
        )}
      >
        {step.number}
      </span>
      <h3>
        <button
          type="button"
          onClick={onSelect}
          className={cn(
            "cursor-pointer rounded-md text-left text-lg font-bold tracking-tight transition-colors duration-300 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60 sm:text-xl",
            isActive ? "text-gray-900" : "text-gray-900 lg:text-gray-400",
          )}
        >
          {step.title}
        </button>
      </h3>
      <p
        className={cn(
          "mt-2 max-w-md text-[15px] leading-relaxed transition-colors duration-300 sm:text-base",
          isActive ? "text-gray-600" : "text-gray-600 lg:text-gray-400",
        )}
      >
        {step.description}
      </p>
      {step.prompt ? (
        <p className="mt-4 flex max-w-md gap-2.5 rounded-xl bg-brand-900 px-4 py-3 font-mono text-[13px] leading-relaxed text-white/90">
          <SparklesIcon className="mt-0.5 size-4 shrink-0 text-brand-300" aria-hidden="true" />
          <span>&ldquo;{step.prompt}&rdquo;</span>
        </p>
      ) : null}
    </>
  );
}
