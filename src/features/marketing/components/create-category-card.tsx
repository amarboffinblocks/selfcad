"use client";

import { useEffect, useState } from "react";
import { CheckIcon } from "lucide-react";

import { cn } from "@/lib/utils";

import type { CreateCategory } from "../types";
import { MarketingImage } from "./marketing-image";

interface CreateCategoryCardProps {
  category: CreateCategory;
  selected: boolean;
  onSelect: (category: CreateCategory) => void;
}

const PREVIEW_LIMIT = 5;

/**
 * Full-bleed category tile. On hover it previews the real designs of the category,
 * cross-fading through them (animated loops for Moving Parts).
 */
export function CreateCategoryCard({ category, selected, onSelect }: CreateCategoryCardProps) {
  const [hovered, setHovered] = useState(false);
  // Preview images mount on first hover only, so cards cost nothing until used.
  const [primed, setPrimed] = useState(false);
  const [slide, setSlide] = useState(0);
  const count = category.projects.length;
  const comingSoon = count === 0;
  const previews = category.projects.slice(0, PREVIEW_LIMIT);
  const animated = previews[0]?.kind === "gif";
  const showPreview = hovered && previews.length > 0;

  useEffect(() => {
    if (!hovered || previews.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(
      () => setSlide((current) => (current + 1) % previews.length),
      animated ? 2600 : 1400,
    );
    return () => window.clearInterval(timer);
  }, [animated, hovered, previews.length]);

  function startPreview() {
    setHovered(true);
    setPrimed(true);
  }

  function stopPreview() {
    setHovered(false);
    setSlide(0);
  }

  return (
    <a
      href={`#${category.hash}`}
      id={category.hash}
      draggable={false}
      aria-current={selected ? "true" : undefined}
      aria-label={
        comingSoon
          ? `${category.title}, coming soon`
          : `${category.title}, ${count} ${count === 1 ? "design" : "designs"}`
      }
      onClick={(event) => {
        event.preventDefault();
        onSelect(category);
      }}
      onMouseEnter={startPreview}
      onMouseLeave={stopPreview}
      onFocus={startPreview}
      onBlur={stopPreview}
      className={cn(
        "group relative block h-[200px] w-[160px] overflow-hidden rounded-2xl text-left shadow-sm transition duration-300 outline-none select-none sm:h-[232px] sm:w-[186px]",
        selected
          ? "shadow-[0_10px_24px_-10px_rgb(23_119_173/0.6)]"
          : "hover:-translate-y-1 hover:shadow-md",
      )}
    >
      <MarketingImage
        src={category.coverSrc}
        alt=""
        loading="eager"
        className={cn(
          "transition duration-700 group-hover:scale-105 group-focus-visible:scale-105",
          comingSoon && "saturate-[0.55] group-hover:saturate-100",
        )}
      />

      {primed && previews.length > 0 && (
        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-0 bg-white transition-opacity duration-300",
            showPreview ? "opacity-100" : "opacity-0",
          )}
        >
          {previews.map((project, index) => (
            <MarketingImage
              key={project.id}
              src={project.previewSrc ?? project.imageSrc}
              alt=""
              loading="eager"
              className={cn(
                "absolute inset-x-0 top-0 h-[68%] object-contain px-1.5 pt-6 transition-opacity duration-500",
                index === slide ? "opacity-100" : "opacity-0",
              )}
            />
          ))}
        </div>
      )}

      {category.hoverVideoSrc && hovered && (
        <video
          src={category.hoverVideoSrc}
          aria-hidden="true"
          className="absolute inset-0 size-full scale-105 object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
        />
      )}
      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-t from-brand-900/95 to-transparent",
          showPreview ? "via-brand-900/80 via-30%" : "via-brand-900/35 via-55%",
        )}
      />

      {showPreview && previews.length > 1 && (
        <div
          aria-hidden="true"
          className={cn("absolute top-2.5 right-2.5 z-10 flex gap-1", selected ? "left-9" : "left-2.5")}
        >
          {previews.map((project, index) => (
            <span
              key={project.id}
              className={cn(
                "h-[3px] flex-1 rounded-full transition-colors duration-300",
                index === slide ? "bg-brand-700" : "bg-brand-900/15",
              )}
            />
          ))}
        </div>
      )}
      {/* Selected / keyboard-focus outline, drawn inside so the carousel edge never clips it. */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 z-10 rounded-2xl ring-inset transition-shadow",
          selected ? "ring-[3px] ring-brand-400" : "ring-0",
          "group-focus-visible:ring-[3px] group-focus-visible:ring-white",
        )}
      />
      {selected ? (
        <span
          aria-hidden="true"
          className="absolute top-2.5 left-2.5 grid size-5 place-items-center rounded-full bg-brand-700 text-white shadow-sm"
        >
          <CheckIcon className="size-3" strokeWidth={3} />
        </span>
      ) : null}
      <div className="absolute inset-x-0 bottom-0 p-3">
        <p className="line-clamp-2 text-[13.5px] leading-snug font-bold tracking-tight text-white [text-shadow:0_1px_2px_rgb(0_0_0/0.35)]">
          {category.title}
        </p>
        {comingSoon ? (
          <span className="mt-1.5 inline-flex h-5 items-center rounded-full border border-white/25 bg-white/15 px-2 text-[10px] font-semibold tracking-[0.06em] text-white uppercase backdrop-blur-sm">
            Coming soon
          </span>
        ) : (
          <p className="mt-1 text-[11.5px] font-medium text-white/80">
            {count} {count === 1 ? "design" : "designs"}
          </p>
        )}
      </div>
    </a>
  );
}
