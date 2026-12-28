import { cn } from "@/lib/utils";

import type { ProcessStep } from "../types";
import { ProcessIllustration } from "./process-illustration";

interface ProcessStepCardProps {
  step: ProcessStep;
  index: number;
}

/** One product-process step. Stacks as a sticky deck on large, tall screens only. */
export function ProcessStepCard({ step, index }: ProcessStepCardProps) {
  return (
    <article
      className={cn(
        "flex flex-col overflow-hidden rounded-2xl border border-border bg-white p-5 sm:rounded-3xl sm:p-7 lg:p-8",
        // Stack as a deck only where there is room: wide and tall screens.
        "stack:sticky stack:h-[min(540px,calc(100svh-206px))] stack:shadow-[0_-10px_24px_-18px_rgb(13_60_97/0.28)]",
      )}
      style={{ top: 112 + index * 14, zIndex: 10 + index }}
    >
      <div className="mb-3 flex items-center gap-3">
        <span className="rounded-md border border-brand-200 bg-brand-50 px-2.5 py-0.5 font-mono text-xs font-bold text-brand-700">
          {step.number}
        </span>
        <h3 className="text-base font-bold tracking-tight text-gray-900 sm:text-lg">{step.title}</h3>
      </div>
      <p className="mb-5 text-sm leading-relaxed text-gray-600">{step.description}</p>
      <div className="stack:min-h-0 stack:flex-1">
        <ProcessIllustration id={step.illustration} />
      </div>
    </article>
  );
}
