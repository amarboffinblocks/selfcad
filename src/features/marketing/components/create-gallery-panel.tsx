"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRightIcon,
  BoxIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CopyIcon,
  ExpandIcon,
  ImageIcon,
  PlayIcon,
  XIcon,
} from "lucide-react";

import { CarouselRow } from "@/components/common/carousel-row";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { routes } from "@/config/routes";
import { trackEvent } from "@/lib/analytics";
import { Link } from "@/lib/navigation";
import { cn } from "@/lib/utils";

import type { CreateCategory, CreateProject } from "../types";
import { MarketingImage } from "./marketing-image";
import { ModelPreview } from "./model-preview";

type ViewMode = "image" | "3d" | "video";

interface CreateGalleryPanelProps {
  category: CreateCategory;
  projectIndex: number;
  onProjectIndexChange: (index: number) => void;
}

/** Inline gallery: large preview, prompt, thumbnails, and try-this-prompt CTA. */
export function CreateGalleryPanel({
  category,
  projectIndex,
  onProjectIndexChange,
}: CreateGalleryPanelProps) {
  const project = category.projects[projectIndex];
  const total = category.projects.length;
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [view, setView] = useState<{ projectId: string; mode: ViewMode } | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  // ← / → browse while focus is inside the panel or the lightbox is open.
  useEffect(() => {
    if (total < 2) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      const inPanel = panelRef.current?.contains(document.activeElement) ?? false;
      if (!inPanel && !lightboxOpen) return;
      event.preventDefault();
      const delta = event.key === "ArrowRight" ? 1 : -1;
      onProjectIndexChange((projectIndex + delta + total) % total);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, onProjectIndexChange, projectIndex, total]);

  // Warm the cache for the neighbours so browsing feels instant.
  useEffect(() => {
    if (total < 2) return;
    for (const offset of [1, -1]) {
      const neighbour = category.projects[(projectIndex + offset + total) % total];
      const image = new Image();
      image.src = mediaSource(neighbour);
    }
  }, [category.projects, projectIndex, total]);

  if (!project) return <ComingSoonPanel category={category} />;

  const mediaSrc = mediaSource(project);
  const promptHref = routes.aiWithPrompt(project.prompt, {
    category: category.id,
    project: project.id,
  });

  const copied = copiedId === project.id;
  const modes: ViewMode[] = [
    "image",
    ...(project.modelSrc ? (["3d"] as const) : []),
    ...(project.videoSrc ? (["video"] as const) : []),
  ];
  const mode: ViewMode =
    view?.projectId === project.id && modes.includes(view.mode) ? view.mode : "image";
  const track = { category: category.id, project: project.id };

  function changeMode(next: ViewMode) {
    setView({ projectId: project.id, mode: next });
    trackEvent("create_gallery_view_mode", { ...track, mode: next });
  }

  function go(delta: number) {
    onProjectIndexChange((projectIndex + delta + total) % total);
  }

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(project.prompt);
      setCopiedId(project.id);
      trackEvent("create_gallery_copy_prompt", track);
      window.setTimeout(() => setCopiedId((id) => (id === project.id ? null : id)), 1800);
    } catch {
      // Clipboard can be blocked (insecure context, permissions) — nothing else to do.
    }
  }

  return (
    <>
      <div
        ref={panelRef}
        className="min-w-0 overflow-hidden rounded-3xl border border-border bg-white shadow-[0_1px_2px_rgb(13_60_97/0.04),0_12px_40px_-12px_rgb(13_60_97/0.12)]"
      >
        <div className="grid min-w-0 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          {/* Media */}
          <div
            className="group/media relative aspect-[16/10] min-w-0 overflow-hidden bg-white"
            onTouchStart={(event) => {
              if (mode === "3d") return;
              touchStartX.current = event.changedTouches[0]?.clientX ?? null;
            }}
            onTouchEnd={(event) => {
              const start = touchStartX.current;
              const end = event.changedTouches[0]?.clientX;
              touchStartX.current = null;
              if (start == null || end == null || Math.abs(end - start) < 40) return;
              go(end < start ? 1 : -1);
            }}
          >
            {mode === "image" && (
              <button
                type="button"
                onClick={() => {
                  setLightboxOpen(true);
                  trackEvent("create_gallery_open_large", track);
                }}
                aria-label={`View ${project.title} full size`}
                className="absolute inset-0 cursor-zoom-in outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60 focus-visible:ring-inset"
              >
                <MarketingImage
                  key={project.id}
                  src={mediaSrc}
                  alt={project.prompt}
                  loading="eager"
                  className="animate-gallery-in object-contain"
                />
              </button>
            )}
            {mode === "3d" && project.modelSrc && (
              <ModelPreview
                key={project.id}
                src={project.modelSrc}
                alt={project.prompt}
                poster={project.imageSrc}
              />
            )}
            {mode === "video" && project.videoSrc && (
              <video
                key={project.id}
                src={project.videoSrc}
                poster={project.imageSrc}
                aria-label={`How ${project.title} was made in SelfCAD`}
                className="absolute inset-0 size-full bg-white object-contain"
                autoPlay
                muted
                loop
                playsInline
                controls
                preload="metadata"
              />
            )}

            <p className="pointer-events-none absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-brand-900/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
              {category.title}
              <span aria-hidden="true" className="text-white/50">
                ·
              </span>
              <span className="tabular-nums">
                {projectIndex + 1} / {total}
              </span>
            </p>

            {modes.length > 1 && (
              <div
                role="tablist"
                aria-label="Preview type"
                className="absolute top-3.5 right-3.5 z-10 inline-flex gap-0.5 rounded-full border border-black/5 bg-white/95 p-1 shadow-[0_4px_14px_rgb(13_60_97/0.14)] backdrop-blur-sm"
              >
                {modes.map((item) => {
                  const Icon = VIEW_MODES[item].icon;
                  const active = item === mode;
                  return (
                    <button
                      key={item}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => changeMode(item)}
                      className={cn(
                        "inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
                        active ? "bg-brand-700 text-white" : "text-brand-900 hover:bg-brand-50",
                      )}
                    >
                      <Icon className="size-3.5" aria-hidden="true" />
                      {VIEW_MODES[item].label}
                    </button>
                  );
                })}
              </div>
            )}

            <span
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute right-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-900 opacity-0 shadow-sm transition-opacity group-hover/media:opacity-100",
                modes.length > 1 ? "bottom-4" : "top-4",
                mode !== "image" && "hidden",
              )}
            >
              <ExpandIcon className="size-3.5" />
              View larger
            </span>

            {total > 1 && (
              <>
                <GalleryArrow direction="prev" onClick={() => go(-1)} />
                <GalleryArrow direction="next" onClick={() => go(1)} />
              </>
            )}
          </div>

          {/* Details */}
          <div className="flex min-w-0 flex-col gap-5 border-t border-border p-5 sm:p-7 xl:overflow-y-auto xl:border-t-0 xl:border-l xl:[contain:size]">
            <div>
              <p className="text-[11px] font-semibold tracking-wider text-brand-700 uppercase">
                {category.title}
              </p>
              <h3
                key={project.id}
                className="mt-1.5 animate-gallery-in text-xl font-extrabold tracking-tight text-gray-900 sm:text-2xl"
              >
                {project.title}
              </h3>
            </div>

            <figure className="rounded-2xl border border-brand-100 bg-brand-50 p-4">
              <div className="flex items-center justify-between gap-3">
                <figcaption className="text-[11px] font-semibold tracking-wider text-brand-700 uppercase">
                  Prompt used
                </figcaption>
                <button
                  type="button"
                  onClick={copyPrompt}
                  className="-my-1.5 -mr-1.5 inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-2.5 text-xs font-semibold text-brand-700 transition-colors outline-none hover:bg-white focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                  {copied ? (
                    <CheckIcon className="size-3.5" aria-hidden="true" />
                  ) : (
                    <CopyIcon className="size-3.5" aria-hidden="true" />
                  )}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
              <blockquote className="mt-2 text-[15px] leading-relaxed text-gray-800">
                “{project.prompt}”
              </blockquote>
              <span role="status" className="sr-only">
                {copied ? "Prompt copied to clipboard" : ""}
              </span>
            </figure>

            <div className="flex flex-col gap-2.5 sm:flex-row">
              <Button asChild className="group rounded-full px-6">
                <Link
                  href={promptHref}
                  onClick={() => trackEvent("create_gallery_try_prompt", track)}
                >
                  Try this prompt
                  <ArrowRightIcon className="transition-transform group-hover:translate-x-0.5" />
                </Link>
              </Button>
              <Button asChild variant="secondary" className="rounded-full px-6">
                <Link href={routes.dashboard}>Start free</Link>
              </Button>
            </div>

            <div className="mt-auto border-t border-border pt-5">
              <div className="mb-3 flex items-baseline justify-between gap-3">
                <p className="text-sm font-semibold text-gray-900">
                  All designs
                  <span className="ml-1.5 font-medium text-gray-500 tabular-nums">{total}</span>
                </p>
                <p className="hidden text-xs text-gray-500 sm:block">
                  Use <Key>←</Key> <Key>→</Key> to browse
                </p>
              </div>

              <CarouselRow label="Designs in this category" activeIndex={projectIndex} size="sm" gap="sm">
                {category.projects.map((item, index) => {
                  const active = index === projectIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onProjectIndexChange(index)}
                      aria-label={item.title}
                      aria-current={active ? "true" : undefined}
                      className={cn(
                        "relative block aspect-[16/10] w-[96px] cursor-pointer overflow-hidden rounded-[10px] border bg-white transition outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
                        active
                          ? "border-brand-700 ring-2 ring-brand-700/25"
                          : "border-border opacity-75 hover:border-brand-300 hover:opacity-100",
                      )}
                    >
                      <MarketingImage src={item.imageSrc} alt="" loading="lazy" className="object-contain" />
                    </button>
                  );
                })}
              </CarouselRow>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent showCloseButton={false} className="max-w-5xl bg-card p-0">
          <DialogTitle className="sr-only">{project.title}</DialogTitle>
          <DialogDescription className="sr-only">{project.prompt}</DialogDescription>
          <div className="relative aspect-[16/10] bg-white">
            <MarketingImage
              key={project.id}
              src={mediaSrc}
              alt={project.prompt}
              loading="eager"
              className="animate-gallery-in object-contain"
            />
            {total > 1 && (
              <>
                <GalleryArrow direction="prev" onClick={() => go(-1)} />
                <GalleryArrow direction="next" onClick={() => go(1)} />
              </>
            )}
            <DialogClose
              aria-label="Close preview"
              className="absolute top-4 right-4 inline-flex size-10 cursor-pointer items-center justify-center rounded-full bg-white/95 text-brand-900 shadow-md transition-colors outline-none hover:bg-white focus-visible:ring-[3px] focus-visible:ring-ring/60"
            >
              <XIcon className="size-5" />
            </DialogClose>
          </div>
          <div className="flex items-center justify-between gap-4 border-t border-border px-5 py-3.5">
            <p className="truncate font-semibold text-gray-900">{project.title}</p>
            <p className="shrink-0 text-sm text-gray-500 tabular-nums">
              {projectIndex + 1} / {total}
            </p>
          </div>
        </DialogContent>
      </Dialog>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(galleryJsonLd(category)) }}
      />
    </>
  );
}

function ComingSoonPanel({ category }: { category: CreateCategory }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-white shadow-[0_1px_2px_rgb(13_60_97/0.04),0_12px_40px_-12px_rgb(13_60_97/0.12)]">
      <div className="grid xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="relative aspect-[16/10] bg-brand-50">
          <MarketingImage src={category.coverSrc} alt="" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-900/50 to-transparent" />
        </div>
        <div className="flex flex-col justify-center gap-3 border-t border-border p-6 sm:p-8 xl:border-t-0 xl:border-l">
          <span className="w-fit rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-[11px] font-semibold tracking-wider text-brand-700 uppercase">
            Coming soon
          </span>
          <h3 className="text-xl font-extrabold tracking-tight text-gray-900 sm:text-2xl">
            {category.title}
          </h3>
          <p className="text-[15px] leading-relaxed text-gray-600">{category.seoLine}</p>
          <p className="text-sm text-gray-500">
            Real SelfCAD projects for this category will appear here as soon as they are added.
            You can already try it yourself.
          </p>
          <Button asChild className="mt-2 w-fit rounded-full px-6">
            <Link href={routes.dashboard}>Start free</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

function GalleryArrow({ direction, onClick }: { direction: "prev" | "next"; onClick: () => void }) {
  const Icon = direction === "prev" ? ChevronLeftIcon : ChevronRightIcon;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "prev" ? "Previous design" : "Next design"}
      className={cn(
        "absolute top-1/2 z-10 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-black/5 bg-white/95 text-brand-900 shadow-[0_4px_14px_rgb(13_60_97/0.18)] transition outline-none hover:scale-105 hover:bg-white hover:text-brand-700 focus-visible:ring-[3px] focus-visible:ring-ring/60",
        direction === "prev" ? "left-4" : "right-4",
      )}
    >
      <Icon className="size-5" aria-hidden="true" />
    </button>
  );
}

function Key({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="inline-flex h-5 min-w-5 items-center justify-center rounded border border-b-2 border-border bg-white px-1 font-sans text-[11px] font-semibold text-gray-600">
      {children}
    </kbd>
  );
}

const VIEW_MODES: Record<ViewMode, { label: string; icon: typeof ImageIcon }> = {
  image: { label: "Image", icon: ImageIcon },
  "3d": { label: "3D", icon: BoxIcon },
  video: { label: "Process", icon: PlayIcon },
};

/** Category gallery for search and AI answer engines: description plus every design. */
function galleryJsonLd(category: CreateCategory) {
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: `${category.title} made with SelfCAD AI`,
    description: category.seoLine,
    associatedMedia: category.projects.map((item) => ({
      "@type": "ImageObject",
      name: item.title,
      caption: item.prompt,
      description: item.prompt,
      contentUrl: item.imageSrc,
      ...(item.modelSrc && {
        subjectOf: {
          "@type": "3DModel",
          name: item.title,
          description: item.prompt,
          encoding: { "@type": "MediaObject", contentUrl: item.modelSrc, encodingFormat: "model/gltf-binary" },
        },
      }),
    })),
  };
}

function mediaSource(project: CreateProject) {
  switch (project.kind) {
    case "gif":
      return project.previewSrc ?? project.imageSrc;
    case "image":
      return project.imageSrc;
    default: {
      const exhaustive: never = project.kind;
      return exhaustive;
    }
  }
}
