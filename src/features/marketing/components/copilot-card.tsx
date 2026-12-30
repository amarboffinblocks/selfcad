import type { CopilotCardItem } from "../types";
import { CopilotIllustration } from "./copilot-illustration";

interface CopilotCardProps {
  item: CopilotCardItem;
}

/** One AI workflow step: preview art on top, then icon, title and description. */
export function CopilotCard({ item }: CopilotCardProps) {
  const Icon = item.icon;

  return (
    <article className="flex h-full flex-col rounded-[24px] bg-card p-2 shadow-[0_1px_2px_rgb(13_60_97/0.05),0_8px_24px_-14px_rgb(13_60_97/0.16)]">
      <div className="hidden aspect-[8/5] overflow-hidden rounded-[18px] bg-gradient-to-b from-brand-50 to-brand-100/70 px-3 pt-2 sm:block">
        <CopilotIllustration variant={item.id} />
      </div>
      <div className="flex flex-1 flex-col px-3 py-3 sm:px-5 sm:pt-5 sm:pb-5">
        <div className="mb-2 flex items-center gap-2">
          <Icon
            className="size-[18px] shrink-0 text-brand-700"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <h3 className="text-base font-bold tracking-tight text-gray-900 sm:text-lg">
            {item.title}
          </h3>
        </div>
        <p className="text-sm leading-relaxed text-gray-600">
          {item.description}
        </p>
      </div>
    </article>
  );
}
