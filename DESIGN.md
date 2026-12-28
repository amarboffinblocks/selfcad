# SelfCAD — DESIGN.md

The design system for the SelfCAD website redesign (selfcad.com).
Every page we redesign follows this file, so the whole site looks like one product.

> **Rule #1:** The redesign changes only how the site looks. It keeps the same pages, links, buttons, forms, flows and functionality.
> **Rule #2:** Use SelfCAD's own brand colours (below). Don't add colours from other brands.

---

## 1. Brand personality

SelfCAD is a 3D CAD tool for everyone, from beginners and hobbyists to freelancers and businesses. You design, sculpt, slice and render in one place, in the browser or on your desktop.

The site should feel:

| Feel | What it means in the design |
|---|---|
| **Easy and friendly** | Lots of white space, rounded corners, plain-English copy, no clutter |
| **Professional** | Strong type hierarchy, consistent grid, real product screenshots and 3D renders |
| **Creative / 3D** | Soft depth (layered shadows, subtle gradients), 3D model imagery, a touch of motion |
| **Trustworthy** | Clear pricing, honest CTAs, testimonials and logos where they exist |

Visual references for feel (not colours): Notion (clean canvas, one confident accent), Spline / Onshape (3D product marketing).

---

## 2. Colour

### 2.1 Brand colours (taken from the live site)

| Token | Hex | Where it comes from / use |
|---|---|---|
| `--brand-primary` | **`#5FB9DF`** | SelfCAD sky blue. Current "Start Trial" / "Free trial" buttons. Main brand colour |
| `--brand-secondary` | **`#2D9CDB`** | Deeper blue already on the site. Hover, active, links on light tints |
| `--brand-navy` | **`#0D3C61`** | Dark navy already on the site. Dark sections, hero, footer, headings on tints |

### 2.2 Full blue scale (built from the brand colours)

| Token | Hex | Use |
|---|---|---|
| `--blue-50` | `#EFF8FC` | Section tint backgrounds, selected rows |
| `--blue-100` | `#DCF0F9` | Badges, icon chips, hover on light surfaces |
| `--blue-200` | `#B9E2F2` | Borders on tinted cards, dividers in blue areas |
| `--blue-300` | `#8DCFEA` | Illustrations, decorative shapes |
| `--blue-400` | `#5FB9DF` | **Brand primary.** Highlights, icon chips, badges, illustrations, focus ring (not button fills with white text) |
| `--blue-500` | `#2D9CDB` | **Brand secondary.** Button hover, active states |
| `--blue-600` | `#1F86C2` | Pressed state |
| `--blue-700` | `#1777AD` | **Primary button fill** (white text, 4.9:1) and text links on white |
| `--blue-800` | `#135E89` | Text on blue-50 tints |
| `--blue-900` | `#0D3C61` | **Brand navy.** Dark sections, footer |

### 2.3 Neutrals

| Token | Hex | Use |
|---|---|---|
| `--white` | `#FFFFFF` | Page background, cards |
| `--gray-50` | `#F9F9F9` | Alternate section background |
| `--gray-100` | `#F2F2F2` | Section background (current site value) |
| `--gray-200` | `#EDEFF3` | Card borders, input borders, dividers |
| `--gray-300` | `#CCCCCC` | Disabled borders |
| `--gray-400` | `#999999` | Placeholder text, disabled text |
| `--gray-500` | `#757575` | Captions, meta text |
| `--gray-600` | `#5F5F5F` | Secondary body text |
| `--gray-800` | `#343434` | Primary body text and headings (current site value) |
| `--gray-900` | `#1C1F24` | Extra-strong headings (hero) |

### 2.4 Status colours

| Token | Hex | Use |
|---|---|---|
| `--success` | `#22A06B` | Success messages, "included" ticks in pricing |
| `--warning` | `#E8A317` | Warnings |
| `--error` | `#D64545` | Form errors |

### 2.5 Gradients (use sparingly: hero and CTA band only)

```css
--gradient-hero: linear-gradient(135deg, #0D3C61 0%, #135E89 55%, #2D9CDB 100%);
--gradient-soft: linear-gradient(180deg, #EFF8FC 0%, #FFFFFF 100%);
--gradient-cta:  linear-gradient(135deg, #2D9CDB 0%, #5FB9DF 100%);
```

### 2.6 Colour rules

- **One accent per screen.** Blue is the only accent. Everything else is white, grey or navy.
- **Ratio guide:** ~70% white/grey, ~20% navy/dark text, ~10% brand blue.
- **Contrast:** `#5FB9DF` with white text is only ~2.2:1, so it is never a fill for white text. Primary buttons use `--blue-700` (`#1777AD`) with white text (4.9:1). Small text, links and icons on white also use `#1777AD`.
- Never put grey text on blue backgrounds. On blue or navy, use white or `--blue-100`.

---

## 3. Typography

### 3.1 Fonts

| Role | Font | Fallback |
|---|---|---|
| Headings + body | **Inter** (Google Fonts) | `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` |
| Code / shortcuts (docs only) | **JetBrains Mono** | `ui-monospace, monospace` |

Inter replaces the current Roboto, which makes the site look modern right away. Roboto stays in the fallback stack.

```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
```

### 3.2 Type scale (desktop / mobile)

| Token | Size desktop | Size mobile | Weight | Line height | Letter spacing | Use |
|---|---|---|---|---|---|---|
| `display` | 64px | 40px | 800 | 1.05 | -0.03em | Homepage hero only |
| `h1` | 48px | 34px | 700 | 1.1 | -0.025em | Page titles |
| `h2` | 36px | 28px | 700 | 1.2 | -0.02em | Section titles |
| `h3` | 24px | 20px | 600 | 1.3 | -0.01em | Card titles, sub-sections |
| `h4` | 18px | 17px | 600 | 1.4 | 0 | Small headings, nav dropdown titles |
| `body-lg` | 20px | 18px | 400 | 1.6 | 0 | Hero sub-text, section intros |
| `body` | 16px | 16px | 400 | 1.65 | 0 | Default text |
| `body-sm` | 14px | 14px | 400 | 1.55 | 0 | Card descriptions, footer links |
| `caption` | 12px | 12px | 500 | 1.4 | 0.01em | Meta, legal text |
| `eyebrow` | 13px | 12px | 600 | 1.2 | 0.08em, UPPERCASE | Small label above section titles |

### 3.3 Type rules

- Max text width: **65ch** for paragraphs, **20ch** for hero headlines.
- Headings use `--gray-900` or `--gray-800`. Body uses `--gray-600`.
- Each section follows the pattern **eyebrow → h2 → body-lg intro → content**.
- One `h1` per page.

---

## 4. Spacing and layout

### 4.1 Spacing scale (4px base)

| Token | Value |
|---|---|
| `--space-1` | 4px |
| `--space-2` | 8px |
| `--space-3` | 12px |
| `--space-4` | 16px |
| `--space-5` | 20px |
| `--space-6` | 24px |
| `--space-8` | 32px |
| `--space-10` | 40px |
| `--space-12` | 48px |
| `--space-16` | 64px |
| `--space-20` | 80px |
| `--space-24` | 96px |
| `--space-32` | 128px |

### 4.2 Section rhythm

| Context | Vertical padding desktop | Mobile |
|---|---|---|
| Hero | 128px top / 96px bottom | 80px / 64px |
| Standard section | 96px | 64px |
| Compact section (logos, stats) | 48px | 40px |
| Heading → content gap | 48px | 32px |

### 4.3 Grid

- **Container:** max-width `1200px`, side padding `24px` (mobile `20px`).
- **Wide container** (hero visuals, galleries): `1320px`.
- **12-column grid**, gutter `24px` (mobile `16px`).
- Common layouts: 2-col (6/6) split, 3-col cards (4/4/4), 4-col features (3/3/3/3).

### 4.4 Breakpoints

| Name | Min width |
|---|---|
| `sm` | 640px |
| `md` | 768px |
| `lg` | 1024px |
| `xl` | 1280px |

Design mobile-first. Cards stack to 1 column below `md` and 2 columns at `md`.

---

## 5. Shape, depth and borders

### 5.1 Radius

| Token | Value | Use |
|---|---|---|
| `--radius-sm` | 6px | Badges, small inputs |
| `--radius-md` | 10px | Buttons, inputs |
| `--radius-lg` | 16px | Cards |
| `--radius-xl` | 24px | Large feature panels, hero visual frame |
| `--radius-full` | 999px | Pills, avatars, toggle |

### 5.2 Shadows (soft, layered, slightly blue-tinted)

```css
--shadow-xs: 0 1px 2px rgba(13, 60, 97, 0.06);
--shadow-sm: 0 2px 6px rgba(13, 60, 97, 0.06), 0 1px 2px rgba(13, 60, 97, 0.04);
--shadow-md: 0 8px 24px rgba(13, 60, 97, 0.08), 0 2px 6px rgba(13, 60, 97, 0.04);
--shadow-lg: 0 20px 48px rgba(13, 60, 97, 0.12), 0 4px 12px rgba(13, 60, 97, 0.06);
--shadow-brand: 0 8px 24px rgba(95, 185, 223, 0.35);
```

- Cards at rest: `--shadow-xs` + 1px `--gray-200` border.
- Cards on hover: `--shadow-md` + border `--blue-200`. No movement (no translate).
- Primary CTA: soft blue shadow on hover only.
- Product screenshots: `--shadow-lg` + `--radius-xl`.

### 5.3 Borders

- Default: `1px solid var(--gray-200)`.
- On tinted backgrounds: `1px solid var(--blue-200)`.
- Focus ring: `0 0 0 3px rgba(95, 185, 223, 0.45)`.

---

## 6. Components

### 6.1 Buttons

| Variant | Background | Text | Border | Hover | Use |
|---|---|---|---|---|---|
| **Primary** | `#1777AD` | `#FFFFFF` 600 | none | bg `#135E89`, soft blue shadow | Start Trial, Free trial, Sign up, New project |
| **Secondary** | `#FFFFFF` | `#0D3C61` 600 | 1px `--gray-200` | border `#5FB9DF`, bg `--blue-50` | Learn more, Watch video |
| **Ghost** | transparent | `#1777AD` 600 | none | bg `--blue-50` | Tertiary actions, "View all" |
| **On dark** | `#FFFFFF` | `#0D3C61` 600 | none | bg `--blue-50` | CTAs on navy / gradient sections |
| **Outline on dark** | transparent | `#FFFFFF` 600 | 1px `rgba(255,255,255,0.4)` | bg `rgba(255,255,255,0.1)` | Secondary CTA on dark |

**Sizes**

| Size | Height | Padding X | Font |
|---|---|---|---|
| `sm` | 36px | 14px | 14px |
| `md` | 44px | 20px | 15px |
| `lg` | 52px | 28px | 16px |

- Radius `--radius-md`, transition `150ms ease`.
- Icons inside buttons: 18px, 8px gap. An arrow (→) slides 2px right on hover.
- Disabled: `--gray-200` bg, `--gray-400` text, no shadow.
- Keep the existing button labels and links ("Start Trial", "Free trial" and so on).

### 6.2 Navigation bar

- Height **72px** desktop, **64px** mobile. Sticky, white with `backdrop-filter: blur(12px)` at `rgba(255,255,255,0.85)`. A 1px `--gray-200` bottom border appears after scroll.
- Left: SelfCAD logo (existing `logo.svg`), 32px tall.
- Centre: **Products ▾, Pricing, Learn ▾, Support ▾, About Us**: 15px, 500, `--gray-800`. Hover turns `#1777AD`.
- Right: "Log in" (ghost) + **"Start Trial"** (primary, `md`).
- **Mega-menu dropdowns** (white card, `--radius-lg`, `--shadow-lg`, 24px padding):
  - **Products:** Online 3D CAD, Desktop 3D CAD, Slicer, Renderer. Each has a 40px icon chip (`--blue-100` bg, `#1777AD` icon), a title (h4) and a one-line description.
  - **Learn:** Interactive Tutorials, 3D Models, Hot Features, Documentation, Blog, Resources (2 columns).
  - **Support:** Help Center, Request a feature, Report an issue.
- **Mobile:** hamburger opens a full-screen sheet, accordions for dropdown groups and a full-width primary CTA pinned at the bottom.

### 6.3 Cards

**Base card:** white, 1px `--gray-200`, `--radius-lg`, 24–32px padding, `--shadow-xs` that turns into `--shadow-md` on hover (no lift).

| Card type | Structure |
|---|---|
| **Feature card** | 48px icon chip (`--blue-100` / `#1777AD`) → h3 → body-sm → optional ghost link |
| **Tutorial card** | 16:10 thumbnail (radius 12px, zoom 1.04 on hover) → difficulty badge → h4 title → meta (duration, level) |
| **Product card** (Online / Desktop / Slicer / Renderer) | Product screenshot → eyebrow → h3 → 3 bullet ticks → secondary button |
| **Storage option card** (Web / PC / Hybrid) | Large icon → h3 → short description → "Best for…" line. Highlighted option gets a 2px `#5FB9DF` border + `--blue-50` bg |
| **Audience card** (Freelance designers / Businesses) | Image or illustration on top, title, 2–3 benefit bullets, CTA |
| **Testimonial card** | Quote (body-lg) → avatar 40px + name + role |

### 6.4 Pricing cards

- 3–4 columns. Equal height, `--radius-xl`, 32px padding.
- Plan name (h4, eyebrow style) → price (48px / 800, period in body-sm `--gray-500`) → one-line description → primary/secondary button → divider → feature list with `--success` ticks.
- **Recommended plan:** 2px `#5FB9DF` border, "Most popular" pill at top (`#5FB9DF` bg, white 12px 600), slight scale `1.03`, `--shadow-lg`.
- Monthly / yearly toggle: pill switch, active segment `#5FB9DF`, with a "Save X%" badge in `--success`.
- Keep the existing plans, prices and checkout links exactly as they are.

### 6.5 Badges and pills

- Height 24px, padding 0 10px, `--radius-full`, 12px 600.
- Default: `--blue-100` bg / `--blue-800` text. Success: `#E3F5EC` / `#167A50`. Neutral: `--gray-100` / `--gray-600`.

### 6.6 Forms

- Input height 44px, radius `--radius-md`, 1px `--gray-200` border, 14px 16px padding, 15px text.
- Hover: border `--gray-300`. Focus: border `#5FB9DF` + focus ring.
- Label: 14px 500 `--gray-800`, 6px above the input. Helper text: 13px `--gray-500`.
- Error: border `--error`, 13px error text below.
- Newsletter (footer): inline input + primary button joined, stacking on mobile.

### 6.7 Sections (reusable blocks)

| Block | Layout |
|---|---|
| **Hero** | Option A (light): `--gradient-soft` bg, centred headline + sub-text + 2 CTAs, large product screenshot in a framed window below. Option B (dark): `--gradient-hero` bg, white text, left copy / right 3D visual |
| **Logo strip** | "Trusted by…" caption + grayscale logos, opacity 0.6 → 1 on hover |
| **Feature split** | 6/6 grid, image one side and copy the other, alternating left/right per row |
| **Feature grid** | Eyebrow + h2 centred, then 3- or 4-col feature cards |
| **Stats band** | 3–4 big numbers (48px / 800 / `--blue-900`) with captions |
| **CTA band** | Full-width, `--gradient-cta` or navy, `--radius-xl` inset panel, h2 white + primary "on dark" button. Used for "Start designing with SelfCAD today" |
| **Footer** | Navy `#0D3C61` bg. Logo + one-line tagline + newsletter on the left. Columns for Products / Pricing / Learn / Support / About Us. Bottom bar with © year, Terms & Conditions, Privacy Policy and social icons. Text `rgba(255,255,255,0.7)`, hover white |

---

## 7. Icons and imagery

- **Icons:** one outline set only, **Lucide** (or Phosphor). 1.75px stroke, 20px default, 24px in feature chips.
- **Product screenshots:** always inside a browser/app frame with `--radius-xl` and `--shadow-lg`. Use real SelfCAD UI.
- **3D renders:** soft studio lighting, white or light-blue backdrops, so they sit on the palette.
- **Backgrounds:** a subtle dot grid or isometric grid pattern (`--blue-200` at 30% opacity) can sit behind hero and feature sections to suggest a CAD workspace.
- **Images:** `loading="lazy"`, WebP/AVIF, fixed aspect ratios to avoid layout shift.

---

## 8. Motion

| Token | Value | Use |
|---|---|---|
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Most transitions |
| `--duration-fast` | 150ms | Hover, colour changes |
| `--duration-base` | 250ms | Dropdowns, cards lifting |
| `--duration-slow` | 500ms | Section fade-ins |

- Sections fade up 16px when they scroll into view (once only).
- Dropdowns fade + slide down 8px.
- Respect `prefers-reduced-motion`: turn off transforms and keep only opacity.

---

## 9. Accessibility checklist

- Body text contrast ≥ 4.5:1. `#5FB9DF` is never used for small text on white.
- Visible focus ring on every interactive element.
- Tap targets ≥ 44×44px.
- Every image has `alt`. Decorative images use `alt=""`.
- Dropdown menus open with the keyboard (Enter / Space / Esc) and use correct `aria-expanded`.
- Heading levels in order (h1 → h2 → h3).

---

## 10. CSS variables (copy-paste)

```css
:root {
  /* Brand */
  --brand-primary: #5FB9DF;
  --brand-secondary: #2D9CDB;
  --brand-navy: #0D3C61;

  /* Blue scale */
  --blue-50: #EFF8FC;
  --blue-100: #DCF0F9;
  --blue-200: #B9E2F2;
  --blue-300: #8DCFEA;
  --blue-400: #5FB9DF;
  --blue-500: #2D9CDB;
  --blue-600: #1F86C2;
  --blue-700: #1777AD;
  --blue-800: #135E89;
  --blue-900: #0D3C61;

  /* Neutrals */
  --white: #FFFFFF;
  --gray-50: #F9F9F9;
  --gray-100: #F2F2F2;
  --gray-200: #EDEFF3;
  --gray-300: #CCCCCC;
  --gray-400: #999999;
  --gray-500: #757575;
  --gray-600: #5F5F5F;
  --gray-800: #343434;
  --gray-900: #1C1F24;

  /* Status */
  --success: #22A06B;
  --warning: #E8A317;
  --error: #D64545;

  /* Gradients */
  --gradient-hero: linear-gradient(135deg, #0D3C61 0%, #135E89 55%, #2D9CDB 100%);
  --gradient-soft: linear-gradient(180deg, #EFF8FC 0%, #FFFFFF 100%);
  --gradient-cta: linear-gradient(135deg, #2D9CDB 0%, #5FB9DF 100%);

  /* Type */
  --font-sans: "Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;

  /* Radius */
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 16px;
  --radius-xl: 24px;
  --radius-full: 999px;

  /* Shadows */
  --shadow-xs: 0 1px 2px rgba(13, 60, 97, 0.06);
  --shadow-sm: 0 2px 6px rgba(13, 60, 97, 0.06), 0 1px 2px rgba(13, 60, 97, 0.04);
  --shadow-md: 0 8px 24px rgba(13, 60, 97, 0.08), 0 2px 6px rgba(13, 60, 97, 0.04);
  --shadow-lg: 0 20px 48px rgba(13, 60, 97, 0.12), 0 4px 12px rgba(13, 60, 97, 0.06);
  --shadow-brand: 0 8px 24px rgba(95, 185, 223, 0.35);
  --focus-ring: 0 0 0 3px rgba(95, 185, 223, 0.45);

  /* Motion */
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --duration-fast: 150ms;
  --duration-base: 250ms;
  --duration-slow: 500ms;

  /* Layout */
  --container: 1200px;
  --container-wide: 1320px;
}
```

---

## 11. Page tracker

Pages are redesigned one at a time from screenshots. Tick each one off as it's approved.

| # | Page | Status |
|---|---|---|
| 1 | Homepage | ⬜ Pending |
| 2 | Pricing | ⬜ Pending |
| 3 | Online 3D CAD (product) | ⬜ Pending |
| 4 | Desktop 3D CAD (product) | ⬜ Pending |
| 5 | Slicer | ⬜ Pending |
| 6 | Renderer | ⬜ Pending |
| 7 | Interactive Tutorials | ⬜ Pending |
| 8 | 3D Models | ⬜ Pending |
| 9 | Hot Features | ⬜ Pending |
| 10 | Blog | ⬜ Pending |
| 11 | Resources | ⬜ Pending |
| 12 | Help Center / Support | ⬜ Pending |
| 13 | About Us | ⬜ Pending |
| 14 | Sign up / Log in | ⬜ Pending |

---

## 12. Do's and don'ts

**Do**
- Reuse these tokens. Never hard-code a new colour or size.
- Keep every existing link, label, form field and flow working the same.
- Use real product UI and 3D renders as the hero of each section.
- Leave generous white space between sections.

**Don't**
- Add a second accent colour (purple, orange…).
- Use `#5FB9DF` for small body text or links on white.
- Mix icon styles (outline + filled).
- Use more than 2 CTAs in one block.
- Centre-align long paragraphs (more than 2 lines).
