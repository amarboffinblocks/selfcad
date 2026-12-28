export const siteConfig = {
  name: "SelfCAD",
  title: "SelfCAD — Design anything 3D",
  description:
    "Design anything 3D from start to finish. Sketch, sculpt, render and get your models ready for 3D printing — all in one workspace.",
  links: {
    website: "https://www.selfcad.com",
    // TODO: replace with the real SelfCAD URLs before launch.
    tutorials: "#",
    youtube: "#",
    resources: "#",
    help: "#",
  },
} as const;

export type SiteConfig = typeof siteConfig;
