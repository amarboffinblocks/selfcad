import {
  BoxIcon,
  GlobeIcon,
  MonitorIcon,
  PencilIcon,
  PrinterIcon,
  RefreshCwIcon,
  SparklesIcon,
} from "lucide-react";

import { routes } from "@/config/routes";
import { siteConfig } from "@/config/site";

import type {
  AudienceBlock,
  CopilotCardItem,
  FaqItem,
  FeatureCardItem,
  FooterColumn,
  InsightArticle,
  NavLink,
  ProcessStep,
  StorageOption,
  Testimonial,
} from "./types";

export const MARKETING_LINKS = {
  editor: routes.dashboard,
  login: routes.dashboard,
  pricing: "#pricing",
  blog: "#insights",
  features: "#features",
  process: "#product-process",
  faq: "#faq",
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "Products", href: "#features", hasMenu: true },
  { label: "AI 3D Design", href: "#", active: true },
  { label: "Features", href: "#features", hasMenu: true },
  { label: "Pricing", href: MARKETING_LINKS.pricing },
  { label: "Resources", href: "#insights", hasMenu: true },
];

export const FEATURE_ROW_ONE: FeatureCardItem[] = [
  {
    id: "modeling",
    title: "3D Modeling",
    imageSrc: "/marketing/feature-modeling.png",
    illustration: "modeling",
  },
  { id: "sculpting", title: "Sculpting", illustration: "sculpting" },
  { id: "rendering", title: "Rendering", illustration: "rendering" },
  { id: "parametric", title: "Parametric Design", illustration: "parametric" },
];

export const FEATURE_ROW_TWO: FeatureCardItem[] = [
  { id: "slicer", title: "STL Slicer", illustration: "slicer" },
  { id: "magic-fix", title: "Magic Fix", illustration: "magic-fix" },
  { id: "animation", title: "Animation", illustration: "animation" },
  { id: "ai-mesh", title: "AI Mesh Generator", illustration: "ai-mesh" },
];

export const COPILOT_CARDS: CopilotCardItem[] = [
  {
    id: "generation",
    title: "AI Generation",
    description: "Describe your idea and generate a starting point.",
    icon: SparklesIcon,
  },
  {
    id: "editing",
    title: "AI Editing",
    description: "Modify your model using simple natural language instructions.",
    icon: PencilIcon,
  },
  {
    id: "modeling",
    title: "Professional Modeling",
    description: "Take full control with SelfCAD's powerful 3D tools.",
    icon: BoxIcon,
  },
  {
    id: "print",
    title: "3D Print Ready",
    description: "Optimize and prepare your model for 3D printing.",
    icon: PrinterIcon,
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "idea",
    number: "01",
    title: "Product Idea → 3D Model",
    description:
      "Have an idea? Describe it in one sentence. SelfCAD AI turns your prompt into a 3D model you can edit.",
    illustration: "idea",
  },
  {
    id: "parts",
    number: "02",
    title: "Design & Create the Parts",
    description: "Break the product into its parts and shape each one: the base, the hinge, the arm and the cradle.",
    illustration: "parts",
  },
  {
    id: "assemble",
    number: "03",
    title: "Assemble the Product",
    description: "Align the parts and snap them together until they form one complete, working product.",
    illustration: "assemble",
  },
  {
    id: "finalize",
    number: "04",
    title: "Finalize the 3D Model",
    description: "Check the finished design, fix the mesh and confirm the size. The model is ready to print.",
    illustration: "finalize",
  },
  {
    id: "print",
    number: "05",
    title: "3D Print the Product",
    description:
      "Slice the model and send it to your 3D printer. It builds the stand layer by layer.",
    illustration: "print",
  },
  {
    id: "hand",
    number: "06",
    title: "Product in Hand",
    description: "The idea you typed is now a real phone stand on your desk, ready to use every day.",
    illustration: "hand",
  },
];

export const STORAGE_OPTIONS: StorageOption[] = [
  {
    id: "web",
    title: "SelfCAD for Web",
    description: "Work from your browser using any device. No downloads required.",
    cta: "Start Trial",
    href: routes.dashboard,
    icon: GlobeIcon,
  },
  {
    id: "pc",
    title: "SelfCAD for PC",
    description: "Use your own device to work on your projects and store them offline.",
    cta: "Download Now",
    href: siteConfig.links.website,
    icon: MonitorIcon,
  },
  {
    id: "hybrid",
    title: "SelfCAD Hybrid",
    description: "Sync your online and offline projects so you can work anytime & anywhere.",
    cta: "Start Trial",
    href: routes.dashboard,
    icon: RefreshCwIcon,
  },
];

export const AUDIENCE_BLOCKS: AudienceBlock[] = [
  {
    id: "freelance",
    title: "Freelance Designers",
    description:
      "SelfCAD integrates with all industry-standard 3D formats so you can enjoy a flexible & faster workflow, whether you're just starting out or looking to impress existing clients.",
    primaryCta: "Start Trial",
    primaryHref: routes.dashboard,
    secondaryCta: "See Pricing",
    secondaryHref: MARKETING_LINKS.pricing,
    imageSrc: "/marketing/audience-freelance.png",
    imageAlt: "Freelance Designers Workspace",
    imagePosition: "object-center",
  },
  {
    id: "business",
    title: "Businesses",
    description:
      "Trusted by professionals in the animation, game production, design, and manufacturing industry.",
    primaryCta: "Talk to Us",
    primaryHref: siteConfig.links.help,
    secondaryCta: "See Pricing",
    secondaryHref: MARKETING_LINKS.pricing,
    imageSrc: "/marketing/audience-business.png",
    imageAlt: "Businesses 3D Collaboration",
    imagePosition: "object-[center_18%]",
    reverse: true,
  },
];

export const INSIGHTS: InsightArticle[] = [
  {
    id: "design-tech",
    category: "Technology",
    date: "March 20, 2024",
    readTime: "9 min read",
    title: "The Intersection of Design and Technology",
    excerpt:
      "The convergence of design and technology has revolutionized the way we create, communicate, and interact with the world around us.",
    imageSrc: "/marketing/insight-technology.png",
    imageAlt: "The Intersection of Design and Technology",
  },
  {
    id: "designers",
    category: "Designers",
    date: "March 20, 2024",
    readTime: "9 min read",
    title: "10 Inspiring Designers Who Changed the Game",
    excerpt:
      "In the world of design, certain individuals stand out for their revolutionary ideas, groundbreaking creations, and profound influence on the industry.",
    imageSrc: "/marketing/insight-designers.png",
    imageAlt: "10 Inspiring Designers Who Changed the Game",
  },
  {
    id: "teams",
    category: "Teamwork",
    date: "March 20, 2024",
    readTime: "9 min read",
    title: "Nurturing Creativity in Teams: Strategies for Unleashing Innovation",
    excerpt:
      "Creativity lies at the heart of design, problem-solving, and artistic expression. Nurturing creativity is not always easy.",
    imageSrc: "/marketing/insight-teams.png",
    imageAlt: "Nurturing Creativity in Teams",
  },
];

export const TESTIMONIAL_COLUMNS: Testimonial[][] = [
  [
    {
      kind: "text",
      id: "jake",
      quote:
        "SelfCAD makes browser 3D modeling feel effortless. I can create and organize complex CAD assemblies in seconds. It’s the only web tool I trust with client engineering work.",
      name: "Jake Husdon",
      role: "Software Engineer, Notion",
      icon: "terminal",
    },
    {
      kind: "text",
      id: "astro",
      quote:
        "I love how simple the design is. No clutter, just what I need right away. Sharing parametric files with clients is smooth. It’s become part of my daily routine.",
      name: "Astro Sayo",
      role: "Motion Design, Firebase",
      icon: "flame",
    },
    {
      kind: "text",
      id: "marcus",
      quote:
        "SelfCAD let our robotics team go from a rough enclosure sketch to a print-ready assembly in one afternoon. Design reviews finally happen in the browser.",
      name: "Marcus Vance",
      role: "Lead Industrial Designer, Robotics Lab",
      icon: "box",
    },
  ],
  [
    {
      kind: "text",
      id: "sophia",
      quote:
        "We use SelfCAD for early product reviews instead of a heavy desktop stack. Sharing a live model with engineering and marketing now takes minutes.",
      name: "Sophia Martinez",
      role: "CTO, Supabase 3D Systems",
      icon: "bolt",
    },
    {
      kind: "text",
      id: "daniel",
      quote:
        "The support team is seriously amazing. Quick replies and always helpful solutions. They make me feel like a priority. That’s rare with technical CAD products.",
      name: "Daniel Peterson",
      role: "Design Engineer, Notion",
      icon: "forum",
    },
    {
      kind: "text",
      id: "sarah",
      quote:
        "The browser-based modeling engine and built-in STL slicer are absolute game changers. Our design students and staff collaborate anywhere without heavy workstations.",
      name: "Dr. Sarah Lin",
      role: "CAD Program Director, Horizon Arts",
      icon: "school",
    },
  ],
  [
    {
      kind: "text",
      id: "david",
      quote:
        "Accessing my files anywhere is a game-changer. Laptop, phone, or tablet; it just syncs. No delays, no complicated steps. Feels like my 3D assets are always with me.",
      name: "David Kingston",
      role: "Software Engineer, VS Code",
      icon: "code",
    },
    {
      kind: "text",
      id: "chloe",
      quote:
        "I can open a client model, mark the changes, and send a clean view without installing anything. That speed matters when campaign assets need to move fast.",
      name: "Chloe Simmons",
      role: "Marketer, Loom",
      icon: "megaphone",
    },
    {
      kind: "text",
      id: "julian",
      quote:
        "From AI-assisted generative shapes to watertight mesh repair with Magic Fix, SelfCAD saved our studio hundreds of hours preparing assets for rapid prototyping.",
      name: "Julian Thorne",
      role: "Founder, Studio Formfactor",
      icon: "sparkles",
    },
  ],
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "browser",
    question: "Can I run SelfCAD directly in my web browser without installing anything?",
    answer:
      "Yes! SelfCAD runs entirely in modern web browsers (Chrome, Edge, Firefox, Safari) using WebGL technology. You can also download our PC/Mac offline standalone version if you prefer working without an active internet connection.",
  },
  {
    id: "formats",
    question: "What file formats does SelfCAD support for 3D modeling and printing?",
    answer:
      "SelfCAD supports importing and exporting all major industry 3D formats including STL, OBJ, STEP, IGES, DAE, 3DS, PLY, and SVG, making it seamlessly compatible with any standard desktop 3D printer and slicing software.",
  },
  {
    id: "slicer",
    question: "How does the built-in 3D Slicer work for 3D printing?",
    answer:
      "Our integrated FDM/SLA slicer lets you slice models directly inside your workspace without third-party tools. Select your printer profile, preview nozzle toolpaths and support structures layer-by-layer, and download production-ready G-Code in one click.",
  },
  {
    id: "beginners",
    question: "Is SelfCAD suitable for complete beginners with interactive tutorials?",
    answer:
      "Yes! SelfCAD includes interactive step-by-step in-app tutorials that highlight every tool and parameter directly on your screen. Beginners can follow guided builds and master 3D modeling fundamentals within hours.",
  },
  {
    id: "plans",
    question: "What is the difference between Free and Pro accounts?",
    answer:
      "Free accounts include standard 3D sketching, basic mesh sculpting, and community cloud storage. Pro accounts unlock generative AI tools, boolean modifiers, Magic Fix mesh repair, photorealistic rendering, and unlimited export capabilities.",
  },
  {
    id: "cancel",
    question: "Can I cancel or switch my subscription at any time?",
    answer:
      "Yes. You can upgrade, downgrade, or cancel your subscription at any time directly through your account dashboard with zero cancellation fees or lock-in penalties.",
  },
  {
    id: "ai-printable",
    question: "Can SelfCAD AI make 3D printable models?",
    answer:
      "Yes. SelfCAD AI text to 3D turns a prompt into an editable model. You can refine the geometry in the same workspace, then slice and prepare it for 3D printing.",
  },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Products",
    links: [
      { label: "Online 3D CAD", href: "#" },
      { label: "Desktop 3D CAD", href: "#" },
      { label: "3D Slicer", href: "#" },
      { label: "Renderer", href: "#" },
    ],
  },
  {
    title: "Pricing",
    links: [
      { label: "Free Student Tier", href: "#" },
      { label: "Pro Monthly", href: "#" },
      { label: "Enterprise", href: "#" },
    ],
  },
  {
    title: "Learn",
    links: [
      { label: "Interactive Tutorials", href: siteConfig.links.tutorials },
      { label: "3D Model Library", href: "#" },
      { label: "Documentation", href: siteConfig.links.resources },
      { label: "Blog", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
    ],
  },
];
