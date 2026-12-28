import type { ReactNode } from "react";
import { ArrowRightIcon, CheckIcon, SparklesIcon } from "lucide-react";

import { cn } from "@/lib/utils";

import type { ProcessIllustrationId } from "../types";
import { MarketingImage } from "./marketing-image";

interface ProcessIllustrationProps {
  id: ProcessIllustrationId;
}

const IMG = "/marketing/process";

/** One product, one journey: an adjustable phone stand from prompt to desk. */
export function ProcessIllustration({ id }: ProcessIllustrationProps) {
  switch (id) {
    case "idea":
      return <IdeaScene />;
    case "parts":
      return (
        <EditorFrame
          label="SelfCAD Editor · Parts"
          src={`${IMG}/stand-parts.webp`}
          alt="Phone stand split into its parts: base plate, hinge pin, support arm and phone cradle"
          tags={["Base", "Hinge", "Arm", "Cradle"]}
        />
      );
    case "assemble":
      return (
        <EditorFrame
          label="SelfCAD Editor · Assembly"
          src={`${IMG}/stand-assembly.webp`}
          alt="Phone stand parts being assembled, the cradle snapping onto the arm"
          tags={["Align", "Snap together"]}
        />
      );
    case "finalize":
      return (
        <EditorFrame
          label="SelfCAD Editor · Final design"
          src={`${IMG}/stand-final.webp`}
          alt="Finished phone stand model with mesh and dimension check"
          note="Ready to print"
        />
      );
    case "print":
      return (
        <PhotoFrame
          src={`${IMG}/stand-printing.webp`}
          alt="3D printer printing the blue phone stand layer by layer"
          note="Printing layer by layer"
        />
      );
    case "hand":
      return (
        <PhotoFrame
          src={`${IMG}/stand-in-use.webp`}
          alt="The finished 3D printed phone stand holding a phone on a desk"
          note="Designed in SelfCAD"
          done
        />
      );
    default: {
      const exhaustive: never = id;
      return exhaustive;
    }
  }
}

const frameClass =
  "relative overflow-hidden rounded-2xl border border-border shadow-[0_1px_2px_rgb(13_60_97/0.05)]";

function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-7 items-center gap-1.5 rounded-full border border-border bg-white/95 px-3 text-xs font-semibold text-brand-900 shadow-sm backdrop-blur-sm",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** A model shown inside a light SelfCAD app-window frame. */
function EditorFrame({
  label,
  src,
  alt,
  tags,
  note,
  className,
}: {
  label: string;
  src: string;
  alt: string;
  tags?: string[];
  note?: string;
  className?: string;
}) {
  return (
    <figure className={cn(frameClass, "flex flex-col bg-white stack:h-full", className)}>
      <div className="flex h-9 shrink-0 items-center gap-2 border-b border-border bg-gray-50/80 px-3">
        <span className="flex gap-1" aria-hidden="true">
          <span className="size-2 rounded-full bg-gray-300" />
          <span className="size-2 rounded-full bg-gray-300" />
          <span className="size-2 rounded-full bg-gray-300" />
        </span>
        <span className="text-[10px] font-semibold tracking-wider text-gray-500 uppercase">{label}</span>
      </div>
      <div className="relative aspect-[16/9] w-full stack:aspect-auto stack:min-h-0 stack:flex-1">
        <MarketingImage src={src} alt={alt} loading="lazy" className="object-cover" />
        {(tags || note) && (
          <figcaption className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
            {tags?.map((tag) => <Chip key={tag}>{tag}</Chip>)}
            {note && (
              <Chip>
                <CheckIcon className="size-3.5 text-success" aria-hidden="true" />
                {note}
              </Chip>
            )}
          </figcaption>
        )}
      </div>
    </figure>
  );
}

/** A real-world photo of the product. */
function PhotoFrame({
  src,
  alt,
  note,
  done = false,
}: {
  src: string;
  alt: string;
  note: string;
  done?: boolean;
}) {
  return (
    <figure className={cn(frameClass, "aspect-[16/9] bg-gray-100 stack:aspect-auto stack:h-full")}>
      <MarketingImage src={src} alt={alt} loading="lazy" className="object-cover" />
      <figcaption className="absolute bottom-3 left-3">
        <Chip>
          {done ? (
            <span className="flex size-4 items-center justify-center rounded-full bg-success text-white">
              <CheckIcon className="size-3" aria-hidden="true" />
            </span>
          ) : (
            <span className="size-2 animate-pulse rounded-full bg-brand-500" aria-hidden="true" />
          )}
          {note}
        </Chip>
      </figcaption>
    </figure>
  );
}

function IdeaScene() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-5 sm:gap-4 stack:h-full">
      <div className="flex flex-col rounded-2xl bg-brand-900 p-5 text-brand-50 sm:col-span-2">
        <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-brand-300 uppercase">
          <SparklesIcon className="size-3.5" aria-hidden="true" />
          Prompt
        </p>
        <p className="mt-3 font-mono text-sm leading-relaxed">
          “Create an adjustable phone stand with a flat base, a hinged arm and a cradle with a front
          lip.”
          <span className="ml-0.5 inline-block h-4 w-1.5 animate-pulse bg-brand-400 align-[-2px]" />
        </p>
        <span className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white sm:mt-auto">
          Generate
          <ArrowRightIcon className="size-3.5" aria-hidden="true" />
        </span>
      </div>
      <EditorFrame
        className="self-start sm:col-span-3 stack:self-stretch"
        label="SelfCAD AI · Generated"
        src={`${IMG}/stand-generated.webp`}
        alt="Adjustable phone stand 3D model generated by SelfCAD AI from the prompt"
      />
    </div>
  );
}
