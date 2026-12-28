import type { LucideIcon } from "lucide-react";

export interface NavLink {
  label: string;
  href: string;
  hasMenu?: boolean;
  active?: boolean;
}

export interface FeatureCardItem {
  id: string;
  title: string;
  imageSrc?: string;
  illustration: FeatureIllustrationId;
}

export type FeatureIllustrationId =
  | "modeling"
  | "sculpting"
  | "rendering"
  | "parametric"
  | "slicer"
  | "magic-fix"
  | "animation"
  | "ai-mesh";

export interface CopilotCardItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export type ProcessIllustrationId =
  | "idea"
  | "parts"
  | "assemble"
  | "finalize"
  | "print"
  | "hand";

export interface ProcessStep {
  id: string;
  number: string;
  title: string;
  description: string;
  illustration: ProcessIllustrationId;
}

export interface StorageOption {
  id: string;
  title: string;
  description: string;
  cta: string;
  href: string;
  icon: LucideIcon;
}

export interface AudienceBlock {
  id: string;
  title: string;
  description: string;
  primaryCta: string;
  primaryHref: string;
  secondaryCta: string;
  secondaryHref: string;
  imageSrc?: string;
  imageAlt: string;
  imagePosition?: string;
  reverse?: boolean;
}

export interface InsightArticle {
  id: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  imageSrc?: string;
  imageAlt: string;
}

export type TestimonialIconId =
  | "terminal"
  | "flame"
  | "code"
  | "forum"
  | "school"
  | "sparkles"
  | "box"
  | "bolt"
  | "megaphone";

export interface Testimonial {
  kind: "text";
  id: string;
  quote: string;
  name: string;
  role: string;
  icon: TestimonialIconId;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export type CreateMediaKind = "image" | "gif";

export interface CreateProject {
  id: string;
  title: string;
  prompt: string;
  imageSrc: string;
  previewSrc?: string;
  kind: CreateMediaKind;
  /** Optional GLB file: adds a "3D" tab where the model can be rotated. */
  modelSrc?: string;
  /** Optional short MP4/WebM of the design process: adds a "Process" tab. */
  videoSrc?: string;
}

export interface CreateCategory {
  id: string;
  hash: string;
  title: string;
  seoLine: string;
  coverSrc?: string;
  /** Optional short muted loop (MP4/WebM) played on the card while hovered. */
  hoverVideoSrc?: string;
  projects: CreateProject[];
}

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}
