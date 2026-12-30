import { Button } from "@/components/ui/button";
import { Link } from "@/lib/navigation";

import type { StorageOption } from "../types";
import { StorageIllustration } from "./storage-illustration";

interface StorageCardProps {
  option: StorageOption;
  /** The recommended option gets the filled button; the others get outline. */
  primary?: boolean;
}

/** Storage / product option card used on the brand band. */
export function StorageCard({ option, primary = false }: StorageCardProps) {
  const Icon = option.icon;

  return (
    <article className="flex h-full flex-col rounded-[24px] bg-card p-2 shadow-[0_1px_2px_rgb(13_60_97/0.05),0_8px_24px_-14px_rgb(13_60_97/0.16)]">
      <div className="relative aspect-[16/9] overflow-hidden rounded-[18px] bg-gradient-to-b from-brand-50 to-brand-100/70 px-6 pt-5">
        <StorageIllustration variant={option.id} />
      </div>
      <div className="flex flex-1 flex-col px-4 pt-6 pb-4 sm:px-6 sm:pt-7 sm:pb-6">
        <div className="mb-2.5 flex items-center gap-2.5">
          <Icon
            className="size-5 text-brand-700"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <h3 className="text-xl font-bold tracking-tight text-gray-900 lg:text-2xl">
            {option.title}
          </h3>
        </div>
        <p className="mb-7 max-w-sm text-[15px] leading-relaxed text-gray-600 lg:text-base">
          {option.description}
        </p>
        <Button
          asChild
          size="lg"
          variant={primary ? "default" : "outline"}
          className="mt-auto w-full rounded-full sm:w-fit"
        >
          <Link href={option.href}>{option.cta}</Link>
        </Button>
      </div>
    </article>
  );
}
