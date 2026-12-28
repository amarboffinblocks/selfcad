import { AUDIENCE_BLOCKS } from "../constants";
import { AudienceSplit } from "./audience-split";
import { MarketingContainer } from "./marketing-container";

/** Freelance and business audience rows. */
export function AudienceSection() {
  return (
    <section className="bg-white py-16 md:py-20">
      <MarketingContainer className="space-y-12 md:space-y-16">
        {AUDIENCE_BLOCKS.map((block) => (
          <AudienceSplit key={block.id} block={block} />
        ))}
      </MarketingContainer>
    </section>
  );
}
