import { STORAGE_OPTIONS } from "../constants";
import { BrandBand } from "./brand-band";
import { MarketingContainer } from "./marketing-container";
import { SectionHeading } from "./section-heading";
import { StorageCard } from "./storage-card";

/** Web / PC / Hybrid storage options. */
export function StorageSection() {
  return (
    <BrandBand id="pricing" className="py-16 md:py-20">
      <MarketingContainer className="relative z-10">
        <SectionHeading
          className="mb-8 md:mb-12"
          title="Flexible Storage Options"
        />
        <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-3">
          {STORAGE_OPTIONS.map((option) => (
            <StorageCard key={option.id} option={option} primary={option.id === "web"} />
          ))}
        </div>
      </MarketingContainer>
    </BrandBand>
  );
}
