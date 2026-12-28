import {
  BoltIcon,
  BoxIcon,
  CodeIcon,
  FlameIcon,
  GraduationCapIcon,
  MegaphoneIcon,
  MessageSquareIcon,
  SparklesIcon,
  TerminalIcon,
  type LucideIcon,
} from "lucide-react";

import type { Testimonial, TestimonialIconId } from "../types";

const ICONS: Record<TestimonialIconId, LucideIcon> = {
  terminal: TerminalIcon,
  flame: FlameIcon,
  code: CodeIcon,
  forum: MessageSquareIcon,
  school: GraduationCapIcon,
  sparkles: SparklesIcon,
  box: BoxIcon,
  bolt: BoltIcon,
  megaphone: MegaphoneIcon,
};

interface TestimonialCardProps {
  item: Testimonial;
}

/** Quote card used in the reviews marquee. */
export function TestimonialCard({ item }: TestimonialCardProps) {
  const Icon = ICONS[item.icon];

  return (
    <article className="flex flex-col rounded-2xl border border-white/10 bg-white px-5 py-4 shadow-[0_10px_30px_-18px_rgb(13_60_97/0.45)] sm:px-6 sm:py-5">
      <p className="mb-4 text-sm leading-6 text-gray-700 sm:text-[15px]">“{item.quote}”</p>
      <div className="mt-auto flex items-center gap-3 border-t border-gray-200 pt-3.5">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-700 text-white">
          <Icon className="size-4" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h4 className="truncate text-sm font-semibold tracking-tight text-gray-900">{item.name}</h4>
          <p className="truncate text-xs text-gray-500">{item.role}</p>
        </div>
      </div>
    </article>
  );
}
