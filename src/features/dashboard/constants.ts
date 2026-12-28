import { siteConfig } from "@/config/site";
import type { ProjectSort } from "@/types";

import type { LearnLink } from "./types";

export const SORT_OPTIONS: ReadonlyArray<{ value: ProjectSort; label: string }> = [
  { value: "recent", label: "Recently edited" },
  { value: "name", label: "Name" },
];

export const DEFAULT_SORT: ProjectSort = "recent";

/** URL query keys used by the dashboard (shareable, survives refresh). */
export const QUERY_KEYS = {
  search: "q",
  sort: "sort",
} as const;

/** Height of the sticky dashboard header, used to offset sticky elements. */
export const HEADER_HEIGHT = 64;

export const LEARN_LINKS: LearnLink[] = [
  {
    id: "tutorials",
    title: "Interactive tutorials",
    description: "Step by step in the editor",
    icon: "tutorials",
    href: siteConfig.links.tutorials,
  },
  {
    id: "youtube",
    title: "3D Modeling 101",
    description: "Video course on YouTube",
    icon: "video",
    href: siteConfig.links.youtube,
    external: true,
  },
  {
    id: "resources",
    title: "More resources",
    description: "Guides and documentation",
    icon: "resources",
    href: siteConfig.links.resources,
  },
];
