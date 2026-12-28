import { LayoutGridIcon } from "lucide-react";

import { FEATURE_ROW_ONE, FEATURE_ROW_TWO } from "../constants";
import type { FeatureCardItem } from "../types";
import { FeatureCard } from "./feature-card";
import { MarketingContainer } from "./marketing-container";
import { SectionHeading } from "./section-heading";

/** Two infinite rows of tool cards. */
export function FeatureMarqueeSection() {
  return (
    <section id="features" className="relative overflow-hidden bg-white py-16 md:py-20 lg:py-24">
      <MarketingContainer className="relative z-10 mb-8 text-center md:mb-12">
        <SectionHeading
          badge="Comprehensive 3D suite"
          badgeIcon={<LayoutGridIcon className="size-3.5" aria-hidden="true" />}
          title="All the artistic & technical tools you need in one place"
          description="Seamlessly transition between modeling, sculpting, and preparation for 3D printing without leaving the platform."
        />
      </MarketingContainer>

      <div className="feature-marquee relative w-full overflow-hidden py-3 md:py-4">
        <div className="space-y-4 md:space-y-5">
          <MarqueeRow items={FEATURE_ROW_ONE} animationClass="animate-marquee-left" />
          <MarqueeRow items={FEATURE_ROW_TWO} animationClass="animate-marquee-right" />
        </div>
      </div>
    </section>
  );
}

function MarqueeRow({
  items,
  animationClass,
}: {
  items: FeatureCardItem[];
  animationClass: string;
}) {
  // Three copies per half keep the loop wider than large screens.
  const strip = [...items, ...items, ...items];
  const loop = [...strip, ...strip];

  return (
    <div className="marquee-row relative z-10 flex w-full overflow-hidden">
      <div className={`feature-marquee-track flex w-max shrink-0 items-center ${animationClass}`}>
        {loop.map((item, index) => (
          <FeatureCard
            key={`${item.id}-${index}`}
            item={item}
            hidden={index >= items.length}
          />
        ))}
      </div>
    </div>
  );
}
