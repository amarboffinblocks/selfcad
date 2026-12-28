import { ArrowRightIcon } from "lucide-react";

import type { CopilotCardItem } from "../types";

interface CopilotCardProps {
  item: CopilotCardItem;
}

/** White capability card used on the brand-blue co-pilot section. */
export function CopilotCard({ item }: CopilotCardProps) {
  const Icon = item.icon;

  return (
    <article className="flex h-full flex-col justify-between rounded-2xl bg-card p-5 shadow-lg sm:p-6">
      <div>
        <span className="mb-5 flex size-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 sm:mb-6 sm:size-12">
          <Icon className="size-6" aria-hidden="true" />
        </span>
        <h3 className="mb-2 text-base font-bold text-gray-900 sm:text-lg">{item.title}</h3>
        <p className="text-sm leading-relaxed text-gray-600">{item.description}</p>
      </div>
      <ArrowRightIcon className="mt-6 size-5 text-brand-700 sm:mt-8" aria-hidden="true" />
    </article>
  );
}
