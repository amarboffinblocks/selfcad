import { COPILOT_CARDS } from "../constants";
import { BrandBand } from "./brand-band";
import { CopilotCard } from "./copilot-card";
import { MarketingContainer } from "./marketing-container";
import { SectionHeading } from "./section-heading";

/** Brand band with four AI / modeling capability cards. */
export function CopilotSection() {
  return (
    <BrandBand className="py-16 md:py-20">
      <MarketingContainer className="relative z-10">
        <SectionHeading
          className="mb-8 md:mb-12"
          tone="onBrand"
          badge="One workspace, endless possibilities."
          title="Your AI co-pilot for 3D design"
          description="Everything you need to create, edit, and bring your ideas to life. Powered by AI. Built for creators, designers, engineers and makers."
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">
          {COPILOT_CARDS.map((item) => (
            <CopilotCard key={item.id} item={item} />
          ))}
        </div>
      </MarketingContainer>
    </BrandBand>
  );
}
