"use client";

import { useState } from "react";
import { CircleHelpIcon, PlusIcon } from "lucide-react";

import { cn } from "@/lib/utils";

import { FAQ_ITEMS } from "../constants";
import { MarketingContainer } from "./marketing-container";
import { SectionHeading } from "./section-heading";

/** Accordion FAQ. First item starts open, matching the HTML mock. */
export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section id="faq" className="relative overflow-hidden bg-white py-16 md:py-20 lg:py-24">
      <MarketingContainer className="relative z-10">
        <SectionHeading
          className="mb-8 md:mb-12"
          badge="FAQ & support"
          badgeIcon={<CircleHelpIcon className="size-3.5" aria-hidden="true" />}
          title="Frequently asked questions"
          description="Here are answers to the most commonly asked questions about SelfCAD, browser performance, 3D printing, and file formats."
        />

        <div className="mx-auto max-w-4xl space-y-3">
          {FAQ_ITEMS.map((item) => {
            const open = openId === item.id;
            return (
              <div
                key={item.id}
                className="rounded-2xl bg-[#f5f9fc]"
              >
                <h3 className="text-base leading-snug font-bold tracking-tight text-gray-900 md:text-lg">
                  <button
                    type="button"
                    id={`faq-q-${item.id}`}
                    aria-expanded={open}
                    aria-controls={`faq-a-${item.id}`}
                    onClick={() => setOpenId(open ? null : item.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl p-4 text-left outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60 sm:px-6 sm:py-5"
                  >
                    {item.question}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "flex size-8 shrink-0 items-center justify-center rounded-full transition-[transform,background-color,color] duration-300",
                        open
                          ? "rotate-45 bg-brand-600 text-white"
                          : "bg-white text-brand-700",
                      )}
                    >
                      <PlusIcon className="size-4" />
                    </span>
                  </button>
                </h3>
                {/* Grid-rows trick animates height without measuring the answer. */}
                <div
                  id={`faq-a-${item.id}`}
                  role="region"
                  aria-labelledby={`faq-q-${item.id}`}
                  className={cn(
                    "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
                    open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="overflow-hidden" inert={!open}>
                    <p className="px-4 pb-4 text-sm leading-relaxed text-gray-600 sm:px-6 sm:pb-6 md:text-base">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </MarketingContainer>
    </section>
  );
}
