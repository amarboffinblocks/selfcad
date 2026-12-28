import { Button } from "@/components/ui/button";
import { Link } from "@/lib/navigation";
import { cn } from "@/lib/utils";

import type { AudienceBlock } from "../types";
import { MarketingImage } from "./marketing-image";

interface AudienceSplitProps {
  block: AudienceBlock;
}

/** Alternating copy + image row for audience sections. */
export function AudienceSplit({ block }: AudienceSplitProps) {
  return (
    <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
      <div className={cn("max-w-lg", block.reverse && "md:order-2")}>
        <h3 className="mb-3 text-[1.625rem] leading-tight font-extrabold tracking-tight text-gray-900 sm:mb-4 sm:text-3xl">
          {block.title}
        </h3>
        <p className="mb-6 text-[15px] leading-relaxed text-gray-600 sm:text-base">{block.description}</p>
        <div className="flex flex-wrap items-center gap-3">
          <Button asChild className="rounded-full px-6">
            <Link href={block.primaryHref}>{block.primaryCta}</Link>
          </Button>
          <Button asChild variant="secondary" className="rounded-full px-6">
            <Link href={block.secondaryHref}>{block.secondaryCta}</Link>
          </Button>
        </div>
      </div>
      <div
        className={cn(
          "overflow-hidden rounded-2xl border border-border bg-white shadow-sm sm:rounded-3xl",
          block.reverse && "md:order-1",
        )}
      >
        <div className="aspect-[16/10]">
          <MarketingImage
            src={block.imageSrc}
            alt={block.imageAlt}
            className={block.imagePosition}
          />
        </div>
      </div>
    </div>
  );
}
