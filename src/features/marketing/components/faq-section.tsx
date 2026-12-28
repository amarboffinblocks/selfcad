"use client";

import { useState } from "react";
import { CircleHelpIcon } from "lucide-react";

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

        <div className="mx-auto max-w-4xl space-y-4">
          {FAQ_ITEMS.map((item) => {
            const open = openId === item.id;
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-transparent bg-gray-50 p-4 transition-colors hover:border-border sm:p-6"
              >
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenId(open ? null : item.id)}
                  className="flex w-full items-center justify-between text-left"
                >
                  <h3 className="pr-4 text-base leading-snug font-bold tracking-tight text-gray-900 md:text-lg">
                    {item.question}
                  </h3>
                  <span className="flex size-7 shrink-0 items-center justify-center text-2xl leading-none font-light text-gray-800">
                    {open ? "—" : "+"}
                  </span>
                </button>
                <p
                  className={cn(
                    "pt-2 text-sm leading-relaxed text-gray-600 md:text-base",
                    !open && "hidden",
                  )}
                >
                  {item.answer}
                </p>
              </div>
            );
          })}
        </div>
      </MarketingContainer>
    </section>
  );
}
