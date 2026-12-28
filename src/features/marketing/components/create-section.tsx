"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { SparklesIcon } from "lucide-react";

import { CarouselRow } from "@/components/common/carousel-row";
import { trackEvent } from "@/lib/analytics";

import { CREATE_CATEGORIES, DEFAULT_CREATE_CATEGORY_ID } from "../create-categories";
import type { CreateCategory } from "../types";
import { CreateCategoryCard } from "./create-category-card";
import { CreateGalleryPanel } from "./create-gallery-panel";
import { MarketingContainer } from "./marketing-container";
import { SectionHeading } from "./section-heading";

function subscribeToHash(onStoreChange: () => void) {
  window.addEventListener("hashchange", onStoreChange);
  return () => window.removeEventListener("hashchange", onStoreChange);
}

function getHashCategoryId() {
  const hash = window.location.hash.replace("#", "");
  return CREATE_CATEGORIES.find((item) => item.hash === hash)?.id ?? null;
}

/** Idea 1: compact category cards stay on top, the matching panel opens directly below. */
export function CreateSection() {
  const hashCategoryId = useSyncExternalStore(subscribeToHash, getHashCategoryId, () => null);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [projectIndex, setProjectIndex] = useState(0);
  const categoryId = pickedId ?? hashCategoryId ?? DEFAULT_CREATE_CATEGORY_ID;

  const category = useMemo(
    () => CREATE_CATEGORIES.find((item) => item.id === categoryId) ?? CREATE_CATEGORIES[0],
    [categoryId],
  );

  function selectCategory(next: CreateCategory) {
    setPickedId(next.id);
    setProjectIndex(0);
    window.history.replaceState(null, "", `#${next.hash}`);
    trackEvent("create_category_select", {
      category: next.id,
      designs: next.projects.length,
    });
  }

  return (
    <section id="features" className="relative overflow-hidden bg-white py-16 md:py-20 lg:py-24">
      <MarketingContainer className="relative z-10 max-w-[1360px]">
        <SectionHeading
          className="mb-6 md:mb-8"
          badge="Built with SelfCAD AI"
          badgeIcon={<SparklesIcon className="size-3.5" aria-hidden="true" />}
          title="What will you create with SelfCAD?"
          description="Pick a category to see real models made from a single text prompt."
        />

        <CarouselRow
          label="Design categories"
          activeIndex={CREATE_CATEGORIES.findIndex((item) => item.id === category.id)}
        >
          {CREATE_CATEGORIES.map((item) => (
            <CreateCategoryCard
              key={item.id}
              category={item}
              selected={item.id === category.id}
              onSelect={selectCategory}
            />
          ))}
        </CarouselRow>

        <div id="create-gallery" className="mt-6 md:mt-8">
          <CreateGalleryPanel
            key={category.id}
            category={category}
            projectIndex={projectIndex}
            onProjectIndexChange={(index) => {
            setProjectIndex(index);
            trackEvent("create_gallery_view_design", {
              category: category.id,
              project: category.projects[index]?.id,
            });
          }}
          />
        </div>
      </MarketingContainer>
    </section>
  );
}
