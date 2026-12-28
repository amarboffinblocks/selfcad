import type { ReactNode } from "react";
import {
  ArrowRightIcon,
  BoxIcon,
  CheckCircle2Icon,
  PrinterIcon,
  SparklesIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Link } from "@/lib/navigation";

import { MARKETING_LINKS } from "../constants";
import { MarketingContainer } from "./marketing-container";
import { MarketingImage } from "./marketing-image";
import { SectionBadge } from "./section-badge";

const checklist = ["Model generated", "Geometry optimized", "Ready for 3D printing"];

/** Landing hero: headline, CTAs, workspace preview and floating capability cards. */
export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-brand-50 pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_50%_-10%,rgb(95_185_223/0.28),transparent_58%),radial-gradient(ellipse_50%_40%_at_12%_28%,rgb(45_156_219/0.18),transparent_55%),radial-gradient(ellipse_45%_40%_at_90%_18%,rgb(23_119_173/0.16),transparent_50%),linear-gradient(180deg,#dcf0f9_0%,#eff8fc_45%,#f8fbfe_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white to-transparent"
      />

      <MarketingContainer className="relative z-10 text-center">
        <SectionBadge icon={<SparklesIcon className="size-3.5" aria-hidden="true" />} className="mb-6 bg-white/95">
          AI-powered 3D design
        </SectionBadge>

        <h1 className="mx-auto max-w-4xl text-[2.25rem] leading-[1.12] font-extrabold tracking-tight text-balance text-gray-900 sm:text-5xl md:text-6xl xl:text-[64px]">
          From idea to 3D.
          <br />
          <span className="bg-gradient-to-r from-brand-900 via-brand-700 to-brand-500 bg-clip-text text-transparent">
            Powered by AI.
          </span>
        </h1>

        <p className="mx-auto mt-4 mb-7 max-w-2xl text-[15px] leading-relaxed text-gray-600 sm:mt-5 sm:mb-8 sm:text-lg">
          Turn your ideas into editable 3D models with AI text to 3D. Design, edit and refine with
          powerful modeling tools, and get your creations ready for 3D printing, all in one workspace.
        </p>

        <div className="mb-12 flex flex-col items-center justify-center gap-3 sm:mb-14 sm:flex-row sm:gap-4">
          <Button asChild size="lg" className="w-full rounded-full sm:w-auto">
            <Link href={MARKETING_LINKS.editor}>
              Start Creating with AI
              <ArrowRightIcon className="size-5" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="secondary" className="w-full rounded-full sm:w-auto">
            <Link href={MARKETING_LINKS.editor}>Launch Editor</Link>
          </Button>
        </div>

        <div className="relative mx-auto mt-2 max-w-5xl px-0 sm:px-6 xl:px-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 inset-y-6 rounded-full bg-gradient-to-tr from-brand-500/20 via-brand-400/15 to-transparent blur-[80px]"
          />

          <FloatingCard className="-top-10 -left-4 hidden max-w-xs xl:flex">
            <IconChip>
              <SparklesIcon className="size-5" />
            </IconChip>
            <div>
              <p className="text-sm font-bold text-gray-900">Create from Text</p>
              <p className="mt-0.5 text-xs text-gray-500 italic">“Create a modern lamp with a curved base”</p>
            </div>
          </FloatingCard>

          <FloatingCard className="-top-8 -right-4 hidden items-center xl:flex">
            <IconChip>
              <SparklesIcon className="size-5" />
            </IconChip>
            <div>
              <p className="text-sm font-bold text-gray-900">AI is working...</p>
              <p className="text-xs text-gray-500">Turning your idea into 3D</p>
            </div>
          </FloatingCard>

          <FloatingCard className="top-24 -left-8 hidden min-w-[210px] flex-col gap-2.5 xl:flex">
            {checklist.map((item) => (
              <div key={item} className="flex items-center gap-2.5 text-xs font-semibold text-gray-800">
                <CheckCircle2Icon className="size-4 text-brand-700" aria-hidden="true" />
                {item}
              </div>
            ))}
          </FloatingCard>

          <FloatingCard className="bottom-24 -left-6 hidden max-w-xs xl:flex">
            <IconChip>
              <BoxIcon className="size-5" />
            </IconChip>
            <div>
              <p className="text-sm font-bold text-gray-900">Edit with AI</p>
              <p className="mt-0.5 text-xs text-gray-500">Modify, resize, and refine using simple commands.</p>
            </div>
          </FloatingCard>

          <FloatingCard className="top-40 -right-16 hidden max-w-xs items-center xl:flex">
            <IconChip>
              <PrinterIcon className="size-5" />
            </IconChip>
            <div>
              <p className="text-sm font-bold text-gray-900">3D Print Ready</p>
              <p className="mt-0.5 text-xs leading-snug text-gray-500">
                Check, fix & optimize for instant 3D printing.
              </p>
            </div>
          </FloatingCard>

          <div className="absolute -right-10 -bottom-6 z-30 hidden rounded-2xl border-2 border-brand-200 bg-white p-3 shadow-lg xl:block">
            <div className="mb-2.5 h-24 w-36 overflow-hidden rounded-xl bg-brand-900">
              <MarketingImage src="/marketing/hero-preview.png" alt="AI Generated 3D Architectural Model" />
            </div>
            <p className="flex items-center justify-center gap-1.5 text-xs font-bold text-brand-700">
              <SparklesIcon className="size-3.5" aria-hidden="true" />
              AI Generated
            </p>
          </div>

          <div className="relative z-20 overflow-hidden rounded-2xl border border-brand-200 bg-white/95 p-2 shadow-[0_25px_70px_-15px_rgb(23_119_173/0.18)] sm:rounded-3xl sm:p-4 lg:p-5">
            <MarketingImage
              src="/marketing/hero-workspace.png"
              alt="SelfCAD AI 3D Design Workspace"
              className="h-auto w-full rounded-2xl object-cover"
            />
          </div>
        </div>
      </MarketingContainer>
    </section>
  );
}

function FloatingCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`absolute z-30 items-start gap-3 rounded-2xl border border-border bg-white/95 p-4 text-left shadow-lg backdrop-blur-md ${className ?? ""}`}
    >
      {children}
    </div>
  );
}

function IconChip({ children }: { children: ReactNode }) {
  return (
    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-brand-100 bg-brand-50 text-brand-700">
      {children}
    </span>
  );
}
