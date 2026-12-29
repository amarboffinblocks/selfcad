"use client";

import * as React from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface CarouselRowProps {
  /** One child per slide. */
  children: React.ReactNode;
  /** Accessible name for the carousel region. */
  label: string;
  /** Slide to keep in view (e.g. the selected item). */
  activeIndex?: number;
  /** Arrow button size. */
  size?: "sm" | "md";
  /** Tailwind gap between slides, as a padding/margin pair. */
  gap?: "sm" | "md";
  className?: string;
}

const gaps = {
  sm: { container: "-ml-2", slide: "pl-2" },
  md: { container: "-ml-3", slide: "pl-3" },
} as const;

const FADE = "24px";
/** Edge opacity where more slides continue: a light hint, never a white wash. */
const EDGE = "rgb(0 0 0 / 0.45)";

/**
 * Horizontal carousel with mouse drag, touch swipe, momentum and arrow buttons.
 * Arrows and edge fades only appear when there is more to scroll that way,
 * so the row looks like a plain list when everything fits.
 */
export function CarouselRow({
  children,
  label,
  activeIndex,
  size = "md",
  gap = "md",
  className,
}: CarouselRowProps) {
  const [viewportRef, api] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    dragFree: true,
    skipSnaps: true,
  });
  const [canPrev, setCanPrev] = React.useState(false);
  const [canNext, setCanNext] = React.useState(false);
  const slides = React.Children.toArray(children);

  React.useEffect(() => {
    if (!api) return;
    const update = () => {
      setCanPrev(api.canScrollPrev());
      setCanNext(api.canScrollNext());
    };
    update();
    api.on("select", update).on("scroll", update).on("reInit", update).on("resize", update);
    return () => {
      api.off("select", update).off("scroll", update).off("reInit", update).off("resize", update);
    };
  }, [api]);

  const scrollToSlide = React.useCallback(
    (index: number) => {
      if (!api || api.slidesInView().includes(index)) return;
      const snap = api.internalEngine().slideRegistry.findIndex((group) => group.includes(index));
      if (snap >= 0) api.scrollTo(snap);
    },
    [api],
  );

  // Keep the active slide visible, e.g. after picking it from somewhere else.
  React.useEffect(() => {
    if (activeIndex !== undefined) scrollToSlide(activeIndex);
  }, [activeIndex, scrollToSlide]);

  // Keyboard focus moves the browser's own scroll position, which fights Embla's
  // transform. Reset it and let Embla bring the focused slide into view instead.
  // Mouse clicks are skipped: scrolling on mousedown would move the slide out from
  // under the pointer and the click would never land.
  function onFocusCapture(event: React.FocusEvent<HTMLDivElement>) {
    const target = event.target as HTMLElement;
    if (!target.matches(":focus-visible")) return;
    const viewport = event.currentTarget;
    requestAnimationFrame(() => {
      viewport.scrollLeft = 0;
    });
    const slide = target.closest<HTMLElement>("[data-carousel-slide]");
    if (slide) scrollToSlide(Number(slide.dataset.carouselSlide));
  }

  const mask = `linear-gradient(to right, ${canPrev ? EDGE : "#000"}, #000 ${FADE}, #000 calc(100% - ${FADE}), ${canNext ? EDGE : "#000"})`;

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label} className="relative">
      <div
        ref={viewportRef}
        onFocusCapture={onFocusCapture}
        className={cn("-my-3 overflow-hidden py-3", className)}
        style={{ maskImage: mask, WebkitMaskImage: mask }}
      >
        <div className={cn("flex touch-pan-y touch-pinch-zoom", gaps[gap].container)}>
          {slides.map((slide, index) => (
            <div
              key={index}
              data-carousel-slide={index}
              role="group"
              aria-roledescription="slide"
              className={cn("min-w-0 shrink-0 grow-0", gaps[gap].slide)}
            >
              {slide}
            </div>
          ))}
        </div>
      </div>

      <CarouselArrow direction="prev" size={size} visible={canPrev} onClick={() => api?.scrollPrev()} />
      <CarouselArrow direction="next" size={size} visible={canNext} onClick={() => api?.scrollNext()} />
    </div>
  );
}

function CarouselArrow({
  direction,
  size,
  visible,
  onClick,
}: {
  direction: "prev" | "next";
  size: "sm" | "md";
  visible: boolean;
  onClick: () => void;
}) {
  const Icon = direction === "prev" ? ChevronLeftIcon : ChevronRightIcon;
  return (
    <button
      type="button"
      onClick={onClick}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      aria-label={direction === "prev" ? "Scroll left" : "Scroll right"}
      className={cn(
        "absolute top-1/2 z-10 flex -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-black/5 bg-white text-brand-900 shadow-[0_1px_4px_rgb(13_60_97/0.12)] transition-[opacity,transform,color] duration-200 outline-none hover:scale-105 hover:text-brand-700 focus-visible:ring-[3px] focus-visible:ring-ring/60",
        size === "md" ? "size-10 [&_svg]:size-5" : "size-7 [&_svg]:size-4",
        direction === "prev" ? (size === "md" ? "-left-2" : "-left-1") : size === "md" ? "-right-2" : "-right-1",
        visible ? "opacity-100" : "pointer-events-none opacity-0",
      )}
    >
      <Icon aria-hidden="true" />
    </button>
  );
}
