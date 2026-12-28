import { MessageSquareIcon } from "lucide-react";

import { TESTIMONIAL_COLUMNS } from "../constants";
import type { Testimonial } from "../types";
import { BrandBand } from "./brand-band";
import { MarketingContainer } from "./marketing-container";
import { SectionHeading } from "./section-heading";
import { TestimonialCard } from "./testimonial-card";

const COLUMN_ANIMATION = [
  "animate-scroll-up-1",
  "animate-scroll-down",
  "animate-scroll-up-2",
] as const;

function TestimonialStack({
  column,
  stackId,
  hidden,
}: {
  column: Testimonial[];
  stackId: string;
  hidden?: boolean;
}) {
  return (
    <div className="flex flex-col gap-5 pb-5" aria-hidden={hidden || undefined} inert={hidden || undefined}>
      {column.map((item) => (
        <TestimonialCard key={`${item.id}-${stackId}`} item={item} />
      ))}
    </div>
  );
}

const COLUMN_VISIBILITY = ["", "hidden md:block", "hidden lg:block"] as const;

function TestimonialColumn({
  column,
  animationClass,
  visibilityClass,
}: {
  column: Testimonial[];
  animationClass: string;
  visibilityClass: string;
}) {
  return (
    <div className={`marquee-col h-full min-h-0 overflow-clip ${visibilityClass}`}>
      <div className={`flex flex-col will-change-transform ${animationClass}`}>
        {/* Two copies per half keep the loop taller than the viewport. */}
        <TestimonialStack column={column} stackId="a" />
        <TestimonialStack column={column} stackId="b" hidden />
        <TestimonialStack column={column} stackId="c" hidden />
        <TestimonialStack column={column} stackId="d" hidden />
      </div>
    </div>
  );
}

/** Three-column vertical testimonial marquee. */
export function TestimonialsSection() {
  return (
    <BrandBand className="py-16 md:py-20 lg:py-24">
      <MarketingContainer className="relative z-10">
        <SectionHeading
          className="mb-8 md:mb-12"
          tone="onBrand"
          badge="Customer stories"
          badgeIcon={<MessageSquareIcon className="size-3.5" aria-hidden="true" />}
          title="What our users are saying"
          description="See how creators, engineers, and studios around the world bring their 3D ideas to life with SelfCAD."
        />

        <div className="testimonial-marquee relative h-[min(640px,78svh)] overflow-clip sm:h-[min(680px,80svh)] lg:h-[min(720px,82svh)]">
          <div className="grid h-full grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
            {TESTIMONIAL_COLUMNS.map((column, columnIndex) => (
              <TestimonialColumn
                key={columnIndex}
                column={column}
                animationClass={COLUMN_ANIMATION[columnIndex] ?? "animate-scroll-up-1"}
                visibilityClass={COLUMN_VISIBILITY[columnIndex] ?? ""}
              />
            ))}
          </div>
        </div>
      </MarketingContainer>
    </BrandBand>
  );
}
