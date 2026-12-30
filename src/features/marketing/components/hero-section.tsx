import { cloneElement, type ReactElement, type ReactNode } from "react";
import {
  ArrowRightIcon,
  ArrowUpIcon,
  BoxIcon,
  CheckCircle2Icon,
  LockIcon,
  SparklesIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Link } from "@/lib/navigation";

import { MARKETING_LINKS } from "../constants";
import { MarketingContainer } from "./marketing-container";
import { MarketingImage } from "./marketing-image";

const checklist = [
  "Model generated",
  "Geometry optimized",
  "Ready for 3D printing",
];

/** Landing hero: headline, CTAs, workspace preview and floating capability cards. */
export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-brand-50 pt-[104px] pb-12 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_50%_-10%,rgb(95_185_223/0.28),transparent_58%),radial-gradient(ellipse_50%_40%_at_12%_28%,rgb(45_156_219/0.18),transparent_55%),radial-gradient(ellipse_45%_40%_at_90%_18%,rgb(23_119_173/0.16),transparent_50%),linear-gradient(180deg,#dcf0f9_0%,#eff8fc_45%,#f8fbfe_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white to-transparent"
      />

      <MarketingContainer className="relative z-10 text-center">
        <h1 className="mx-auto max-w-4xl text-[2.5rem] leading-[1.08] font-extrabold tracking-tight text-balance text-gray-900 sm:text-5xl md:text-6xl xl:text-[64px]">
          From idea to 3D.
          <br />
          <span className="bg-gradient-to-r from-brand-900 via-brand-700 to-brand-500 bg-clip-text text-transparent">
            Powered by AI.
          </span>
        </h1>

        <p className="mx-auto mt-4 mb-7 max-w-2xl text-base leading-relaxed text-pretty text-gray-600 sm:mt-5 sm:mb-8 sm:text-lg">
          Turn your ideas into editable 3D models with AI text to 3D. Design,
          edit and refine with powerful modeling tools, and get your creations
          ready for 3D printing, all in one workspace.
        </p>

        <div className="mb-10 flex flex-col items-center justify-center gap-2.5 sm:mb-14 sm:flex-row sm:gap-4">
          <Button asChild size="lg" className="w-full rounded-full sm:w-auto">
            <Link href={MARKETING_LINKS.editor}>
              Start Creating with AI
              <ArrowRightIcon className="size-5" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="w-full rounded-full sm:w-auto"
          >
            <Link href={MARKETING_LINKS.editor}>Launch Editor</Link>
          </Button>
        </div>

        <div className="relative mx-auto mt-2 flex max-w-5xl flex-col px-0 sm:px-6 md:block xl:px-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 inset-y-6 rounded-full bg-gradient-to-tr from-brand-500/20 via-brand-400/15 to-transparent blur-[80px]"
          />

          {/* The story around the preview: type a prompt, get a model, keep editing. */}
          <OverlayCard
            className="order-2 mx-3 -mt-8 sm:mx-8 md:top-12 md:left-10 md:mx-0 md:mt-0 md:w-[248px] xl:top-14 xl:-left-12"
            icon={<SparklesIcon />}
            label="Create from Text"
          >
            <p className="flex-1 text-[13px] leading-snug text-balance text-gray-800">
              Create a modern lamp with a curved base
            </p>
            <span
              aria-hidden="true"
              className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white"
            >
              <ArrowUpIcon className="size-3.5" strokeWidth={2.25} />
            </span>
          </OverlayCard>

          <OverlayCard
            className="order-3 mx-3 mt-3 sm:mx-8 md:right-10 md:bottom-16 md:mx-0 md:mt-0 md:w-[232px] xl:-right-12 xl:bottom-20"
            icon={<BoxIcon />}
            label="Edit with AI"
          >
            <p className="text-[13px] leading-snug text-gray-600">
              Modify, resize, and refine using simple commands.
            </p>
          </OverlayCard>

          {/* Result strip on the bottom edge of the preview. */}
          <div className="relative z-30 order-4 mx-3 mt-3 flex flex-col items-start gap-2.5 md:flex-row md:items-center md:justify-center rounded-[16px] bg-white px-4 py-3 shadow-[0_1px_2px_rgb(13_60_97/0.06),0_12px_32px_-12px_rgb(13_60_97/0.28)] sm:mx-8 md:absolute md:-bottom-5 md:left-1/2 md:mx-0 md:mt-0 md:gap-1 md:rounded-full md:p-1.5 md:pr-4 md:-translate-x-1/2">
            <span
              aria-hidden="true"
              className="mr-2 hidden size-7 items-center justify-center rounded-full bg-brand-50 text-brand-600 md:flex"
            >
              <SparklesIcon className="size-3.5" />
            </span>
            {checklist.map((item, index) => (
              <span
                key={item}
                className="flex items-center gap-1.5 text-[13px] font-medium whitespace-nowrap text-gray-800"
              >
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className="mx-2 hidden h-3.5 w-px bg-gray-200 md:block"
                  />
                )}
                <CheckCircle2Icon
                  className="size-4 shrink-0 text-brand-600"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                {item}
              </span>
            ))}
          </div>

          {/* Product shot framed as a browser window. */}
          <div className="relative z-20 order-1 overflow-hidden rounded-[14px] bg-white shadow-[0_1px_2px_rgb(13_60_97/0.06),0_30px_80px_-20px_rgb(23_119_173/0.30)] sm:rounded-[18px]">
            <div className="flex h-8 items-center gap-3 bg-[#eef4f8] px-3.5 sm:h-10 sm:px-4">
              <div aria-hidden="true" className="flex w-12 gap-1.5">
                <span className="size-2.5 rounded-full bg-[#ff6159]/80" />
                <span className="size-2.5 rounded-full bg-[#ffbd2e]/80" />
                <span className="size-2.5 rounded-full bg-[#28c941]/80" />
              </div>
              <div className="mx-auto flex h-5 w-full max-w-[280px] items-center justify-center gap-1.5 rounded-full bg-white text-[11px] text-gray-400 sm:h-6 sm:text-xs">
                <LockIcon className="size-3" aria-hidden="true" />
                selfcad.com
              </div>
              <div aria-hidden="true" className="w-12" />
            </div>
            <MarketingImage
              src="/marketing/hero-workspace.png"
              alt="SelfCAD AI 3D Design Workspace"
              className="block h-auto w-full"
            />
          </div>
        </div>
      </MarketingContainer>
    </section>
  );
}

/**
 * Overlay card on the hero preview: a small labelled header and a soft tray
 * below it, so the prompt and the edit read as two parts of the same AI input.
 * On phones the cards stack under the preview; from md up they float on it.
 */
function OverlayCard({
  icon,
  label,
  children,
  className,
}: {
  icon: ReactElement<{ className?: string; strokeWidth?: number }>;
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative z-30 flex flex-col gap-2 rounded-[16px] bg-white p-2.5 text-left shadow-[0_1px_2px_rgb(13_60_97/0.06),0_12px_32px_-12px_rgb(13_60_97/0.28)] md:absolute ${className ?? ""}`}
    >
      <p className="flex items-center gap-1.5 px-1 text-xs font-semibold text-gray-500">
        {cloneElement(icon, {
          className: "size-3.5 text-brand-600",
          strokeWidth: 2,
        })}
        {label}
      </p>
      <div className="flex items-center gap-3 rounded-[11px] bg-brand-50/80 py-2 pr-2 pl-3">
        {children}
      </div>
    </div>
  );
}
