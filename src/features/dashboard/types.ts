export type LearnLinkIcon = "tutorials" | "video" | "resources";

export interface LearnLink {
  id: string;
  title: string;
  description: string;
  icon: LearnLinkIcon;
  href: string;
  /** Opens in a new tab (e.g. YouTube). */
  external?: boolean;
}

export type ProjectAction = "open" | "rename" | "delete";
