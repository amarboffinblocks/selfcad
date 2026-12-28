"use client";

import { useState } from "react";
import { CheckIcon } from "lucide-react";

import { cn } from "@/lib/utils";

import type { CreateCategory } from "../types";
import { MarketingImage } from "./marketing-image";

interface CreateCategoryCardProps {
  category: CreateCategory;
  selected: boolean;
  onSelect: (category: CreateCategory) => void;
}

/** Full-bleed category tile with title overlay. Hover can play the category GIF. */
export function CreateCategoryCard({ category, selected, onSelect }: CreateCategoryCardProps) {
  const [hovered, setHovered] = useState(false);
  const count = category.projects.length;
  const preview = category.projects[0];
  const hoverSrc =
    hovered && preview?.kind === "gif" && preview.previewSrc ? preview.previewSrc : category.coverSrc;
  const comingSoon = count === 0;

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
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className={cn(
        "group relative block h-[200px] w-[160px] overflow-hidden rounded-2xl text-left shadow-sm transition duration-300 outline-none select-none sm:h-[232px] sm:w-[186px]",
        selected
          ? "shadow-[0_10px_24px_-10px_rgb(23_119_173/0.6)]"
          : "hover:-translate-y-1 hover:shadow-md",
      )}
    >
      <MarketingImage
        src={hoverSrc}
        alt=""
        loading="eager"
        className={cn(
          "transition duration-700 group-hover:scale-105 group-focus-visible:scale-105",
          comingSoon && "saturate-[0.55] group-hover:saturate-100",
        )}
      />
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
      <div className="absolute inset-0 bg-gradient-to-t from-brand-900/95 via-brand-900/35 via-55% to-transparent" />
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
