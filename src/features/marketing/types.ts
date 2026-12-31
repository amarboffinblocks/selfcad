import type { LucideIcon } from "lucide-react";

/** One entry in a header dropdown (a nav section or the account menu). */
export interface NavMenuItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export interface NavLink {
  label: string;
  href: string;
  /** Sub-pages shown in a dropdown on desktop and an expandable group on mobile. */
  items?: NavMenuItem[];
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

export interface ProcessStep {
  id: string;
  number: string;
  title: string;
  description: string;
  /** Phone-stand render for this step */
  imageSrc: string;
  imageAlt: string;
  /** Optional prompt shown with the first step */
  prompt?: string;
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

/** Blog categories, matching the ones set up in the blog admin. */
export type BlogCategory =
  | "Webinars"
  | "SelfCAD"
  | "News"
  | "Discover SelfCAD"
  | "Knowledge base"
  | "Inspiration"
  | "General"
  | "Testing";

export interface InsightArticle {
  id: string;
  category: BlogCategory;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  imageSrc?: string;
  imageAlt: string;
}

/** One customer quote with a portrait. */
export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  /** Portrait URL (placeholder stock photo until real customer photos arrive) */
  image: string;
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
