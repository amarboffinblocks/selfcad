import type { FeatureCardItem } from "../types";
import { FeatureIllustration } from "./feature-illustration";
import { MarketingImage } from "./marketing-image";

interface FeatureCardProps {
  item: FeatureCardItem;
  hidden?: boolean;
}

/** Image card used in the tools marquee. */
export function FeatureCard({ item, hidden }: FeatureCardProps) {
  return (
    <article
      aria-hidden={hidden || undefined}
      inert={hidden || undefined}
      className="relative h-[148px] w-[220px] shrink-0 overflow-hidden rounded-2xl bg-brand-900 shadow-sm sm:h-[168px] sm:w-[252px] md:h-[180px] md:w-[272px] lg:h-[196px] lg:w-[300px] xl:h-[208px] xl:w-[320px]"
    >
      {item.imageSrc ? (
        <MarketingImage src={item.imageSrc} alt={item.title} />
      ) : (
        <FeatureIllustration id={item.illustration} />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-900/80 via-brand-900/20 to-transparent" />
      <h3 className="absolute bottom-3 left-3 text-base font-bold tracking-tight text-white sm:bottom-4 sm:left-4 sm:text-lg lg:text-xl">
        {item.title}
      </h3>
    </article>
  );
}
