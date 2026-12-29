import { ArrowRightIcon } from "lucide-react";

import type { CopilotCardItem } from "../types";

interface CopilotCardProps {
  item: CopilotCardItem;
}

/** White capability card used on the brand-blue co-pilot section. */
export function CopilotCard({ item }: CopilotCardProps) {
  const Icon = item.icon;

  return (
    <article className="flex h-full gap-4 rounded-2xl bg-card p-4 shadow-[0_1px_2px_rgb(13_60_97/0.04),0_12px_32px_-16px_rgb(13_60_97/0.18)] transition-shadow duration-300 hover:shadow-[0_2px_4px_rgb(13_60_97/0.05),0_20px_40px_-18px_rgb(13_60_97/0.25)] sm:flex-col sm:justify-between sm:gap-0 sm:p-6">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 sm:hidden">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <div>
        <span className="mb-6 hidden size-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 sm:flex">
          <Icon className="size-6" aria-hidden="true" />
        </span>
        <h3 className="mb-1 text-base font-bold text-gray-900 sm:mb-2 sm:text-lg">{item.title}</h3>
        <p className="text-sm leading-relaxed text-gray-600">{item.description}</p>
      </div>
      <ArrowRightIcon className="mt-8 hidden size-5 text-brand-700 sm:block" aria-hidden="true" />
    </article>
  );
}
