import { Button } from "@/components/ui/button";
import { Link } from "@/lib/navigation";

import type { StorageOption } from "../types";

interface StorageCardProps {
  option: StorageOption;
  /** The recommended option gets the filled button; the others get outline. */
  primary?: boolean;
}

/** Storage / product option card used on the brand band. */
export function StorageCard({ option, primary = false }: StorageCardProps) {
  const Icon = option.icon;

  return (
    <article className="flex h-full flex-col justify-between rounded-2xl border border-brand-100 bg-card p-6 text-center shadow-[0_1px_2px_rgb(13_60_97/0.04),0_12px_32px_-16px_rgb(13_60_97/0.18)] md:p-7">
      <div>
        <span className="mx-auto mb-5 flex size-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 md:mb-6 md:size-16">
          <Icon className="size-7 md:size-8" aria-hidden="true" />
        </span>
        <h3 className="mb-3 text-lg font-bold text-gray-900 md:text-xl">{option.title}</h3>
        <p className="mb-6 text-sm leading-relaxed text-gray-600 md:mb-8 md:text-base">{option.description}</p>
      </div>
      <Button asChild variant={primary ? "default" : "outline"} className="w-full rounded-full">
        <Link href={option.href}>{option.cta}</Link>
      </Button>
    </article>
  );
}
