import { ArrowRightIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Link } from "@/lib/navigation";

import { INSIGHTS, MARKETING_LINKS } from "../constants";
import { InsightCard } from "./insight-card";
import { MarketingContainer } from "./marketing-container";
import { SectionHeading } from "./section-heading";

/** Latest blog articles: a three-column grid on large screens, a swipeable row below. */
export function InsightsSection() {
  return (
    <section id="insights" className="bg-white py-16 md:py-20 lg:py-24">
      <MarketingContainer>
        <div className="mb-8 flex flex-col justify-between gap-5 md:mb-12 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            title="Our latest insights"
            description="Tips, stories and ideas from the world of 3D design and printing."
          />
          <Button asChild variant="outline" className="w-fit shrink-0 rounded-full">
            <Link href={MARKETING_LINKS.blog}>
              View all articles
              <ArrowRightIcon />
            </Link>
          </Button>
        </div>

        <ul className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-8 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden">
          {INSIGHTS.map((article) => (
            <li key={article.id} className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-auto">
              <InsightCard article={article} href={MARKETING_LINKS.blog} />
            </li>
          ))}
        </ul>
      </MarketingContainer>
    </section>
  );
}
