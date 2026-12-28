import type { FeatureIllustrationId } from "../types";

interface FeatureIllustrationProps {
  id: FeatureIllustrationId;
}

/** Branded fallback art for feature cards when a photo is not available. */
export function FeatureIllustration({ id }: FeatureIllustrationProps) {
  switch (id) {
    case "modeling":
      return <CubeArt />;
    case "sculpting":
      return <SculptArt />;
    case "rendering":
      return <RenderArt />;
    case "parametric":
      return <ParametricArt />;
    case "slicer":
      return <SlicerArt />;
    case "magic-fix":
      return <MagicFixArt />;
    case "animation":
      return <AnimationArt />;
    case "ai-mesh":
      return <MeshArt />;
    default: {
      const exhaustive: never = id;
      return exhaustive;
    }
  }
}

function CubeArt() {
  return (
    <svg viewBox="0 0 380 250" className="size-full" aria-hidden="true">
      <rect width="380" height="250" className="fill-brand-900" />
      <path d="M190 48 268 90 190 132 112 90z" className="fill-brand-300" />
      <path d="M112 90v72l78 42V132z" className="fill-brand-500" />
      <path d="M268 90v72l-78 42V132z" className="fill-brand-400" />
    </svg>
  );
}

function SculptArt() {
  return (
    <svg viewBox="0 0 380 250" className="size-full" aria-hidden="true">
      <rect width="380" height="250" className="fill-brand-900" />
      <ellipse cx="190" cy="168" rx="78" ry="16" className="fill-brand-800" />
      <path
        d="M148 86c8-28 76-28 84 0 18 18 22 62 8 86-10 18-28 30-50 34-22-4-40-16-50-34-14-24-10-68 8-86z"
        className="fill-brand-400"
      />
    </svg>
  );
}

function RenderArt() {
  return (
    <svg viewBox="0 0 380 250" className="size-full" aria-hidden="true">
      <rect width="380" height="250" className="fill-brand-800" />
      <circle cx="190" cy="118" r="52" className="fill-brand-300" />
      <circle cx="174" cy="104" r="16" className="fill-white/50" />
      <rect x="86" y="176" width="208" height="10" rx="5" className="fill-brand-500" />
    </svg>
  );
}

function ParametricArt() {
  return (
    <svg viewBox="0 0 380 250" className="size-full" aria-hidden="true">
      <rect width="380" height="250" className="fill-gray-900" />
      <g className="stroke-brand-300" fill="none" strokeWidth="2">
        <path d="M70 170h240M90 70v120M290 70v120" />
        <path d="M90 90h200M90 130h200" />
      </g>
      <circle cx="190" cy="130" r="28" className="fill-brand-500" />
    </svg>
  );
}

function SlicerArt() {
  return (
    <svg viewBox="0 0 380 250" className="size-full" aria-hidden="true">
      <rect width="380" height="250" className="fill-brand-900" />
      <rect x="118" y="46" width="144" height="150" rx="10" className="fill-none stroke-brand-300" strokeWidth="4" />
      <path d="M140 86h100M140 112h100M140 138h100M140 164h100" className="stroke-brand-400" strokeWidth="3" />
    </svg>
  );
}

function MagicFixArt() {
  return (
    <svg viewBox="0 0 380 250" className="size-full" aria-hidden="true">
      <rect width="380" height="250" className="fill-brand-800" />
      <path d="M150 70h80l28 48-68 78-68-78z" className="fill-brand-300" />
      <path d="M214 58 236 80 176 140" className="stroke-white" strokeWidth="6" fill="none" />
    </svg>
  );
}

function AnimationArt() {
  return (
    <svg viewBox="0 0 380 250" className="size-full" aria-hidden="true">
      <rect width="380" height="250" className="fill-gray-900" />
      <circle cx="130" cy="125" r="28" className="fill-brand-400" />
      <circle cx="190" cy="125" r="28" className="fill-brand-500" />
      <circle cx="250" cy="125" r="28" className="fill-brand-300" />
    </svg>
  );
}

function MeshArt() {
  return (
    <svg viewBox="0 0 380 250" className="size-full" aria-hidden="true">
      <rect width="380" height="250" className="fill-brand-900" />
      <g className="stroke-brand-300" fill="none" strokeWidth="1.6">
        <path d="M110 160 150 70 230 70 270 160 190 200z" />
        <path d="M150 70 190 200 230 70M110 160h160" />
      </g>
    </svg>
  );
}
