import { ScrollReelTestimonials } from "@/components/ui/scroll-reel-testimonials";

import { TESTIMONIALS } from "../constants";
import { BrandBand } from "./brand-band";
import { MarketingContainer } from "./marketing-container";
import { SectionHeading } from "./section-heading";

const STORIES = TESTIMONIALS.map((item) => ({
  quote: item.quote,
  author: `${item.name}, ${item.role}`,
  image: item.image,
  alt: `Portrait of ${item.name}`,
}));

/** Customer quotes in the scroll-reel carousel. */
export function TestimonialsSection() {
  return (
    <BrandBand id="customer-stories" className="py-16 md:py-20 lg:py-24">
      <MarketingContainer className="relative z-10">
        <SectionHeading
          className="mb-10 md:mb-12"
          badge="Customer stories"
          title="What our users are saying"
          description="Creators, engineers and studios bring their 3D ideas to life with SelfCAD."
        />
        <ScrollReelTestimonials testimonials={STORIES} className="mx-auto" />
      </MarketingContainer>
    </BrandBand>
  );
}
