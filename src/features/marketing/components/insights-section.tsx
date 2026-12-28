"use client";

import { useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Link } from "@/lib/navigation";
import { cn } from "@/lib/utils";

import { INSIGHTS, MARKETING_LINKS } from "../constants";
import { InsightCard } from "./insight-card";
import { MarketingContainer } from "./marketing-container";

/** Latest insights with previous / next controls. */
export function InsightsSection() {
  const [index, setIndex] = useState(0);
  const visible = [0, 1, 2].map((offset) => INSIGHTS[(index + offset) % INSIGHTS.length]);

  return (
    <section id="insights" className="bg-white py-16 md:py-20">
      <MarketingContainer>
        <div className="mb-8 flex flex-col justify-between gap-5 md:mb-12 md:flex-row md:items-end">
          <h2 className="text-[1.75rem] leading-[1.2] font-extrabold tracking-tight text-gray-900 sm:text-[2rem] md:text-4xl">
            Our Latest Insights
          </h2>
          <Button asChild className="rounded-full">
            <Link href={MARKETING_LINKS.blog}>
              Learn More
              <ArrowRightIcon />
            </Link>
          </Button>
        </div>

        <div className="mb-8 grid grid-cols-1 gap-5 md:mb-12 lg:grid-cols-3 lg:gap-6">
          {visible.map((article) => (
            <InsightCard key={`${article.id}-${index}`} article={article} />
          ))}
        </div>

        <div className="flex items-center justify-between pt-4">
          <div className="flex items-center gap-2">
            {INSIGHTS.map((article, dotIndex) => (
              <button
                key={article.id}
                type="button"
                aria-label={`Show insight ${dotIndex + 1}`}
                onClick={() => setIndex(dotIndex)}
                className={cn(
                  "h-2 rounded-full transition-all",
                  dotIndex === index ? "w-6 bg-gray-900" : "w-2 bg-gray-400",
                )}
              />
            ))}
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() => setIndex((value) => (value - 1 + INSIGHTS.length) % INSIGHTS.length)}
              className="flex size-10 items-center justify-center rounded-full border border-brand-700 text-brand-700 transition-colors hover:bg-brand-700 hover:text-white"
            >
              <ArrowLeftIcon className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => setIndex((value) => (value + 1) % INSIGHTS.length)}
              className="flex size-10 items-center justify-center rounded-full border border-brand-700 text-brand-700 transition-colors hover:bg-brand-700 hover:text-white"
            >
              <ArrowRightIcon className="size-4" />
            </button>
          </div>
        </div>
      </MarketingContainer>
    </section>
  );
}
