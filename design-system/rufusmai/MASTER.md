# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/rufusmai/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** rufusmai
**Category:** Developer portfolio: client work (consulting) and a product lab, no client acquisition

## Source of truth: `@rufusmai/design-system`

The brand and its tokens live in the shared package
[`@rufusmai/design-system`](https://github.com/rufusmai/rufusmai-design-system) (private, GitHub
Packages). Read these before changing anything visual:

| What                                                 | Where (in `node_modules/@rufusmai/design-system/`) |
| ---------------------------------------------------- | -------------------------------------------------- |
| Brand book: voice, colour, type, space, motion, logo | `system/README.md`                                 |
| Every token with a usage note                        | `system/tokens.json`                               |
| Component guidelines (Button, Card, ProjectCard, …)  | `system/components/<Component>/README.md`          |
| Logo files                                           | `brand/logos/export/`                              |

Change a token, the brand book or a logo in the design system repository, release a new version and
move this site to it. Never fork a value here.

## How the site uses it

- **Colours, radii, shadows, easing:** `src/app/globals.css` imports
  `@rufusmai/design-system/tailwind.css`, which sets the `:root` variables and the utilities on top of
  them (`bg-primary`, `text-muted-foreground`, `rounded-3xl`, `shadow-card`, `ease-out-expo`). Use
  those token classes in components, never raw hex.
- **Generated images and metadata** (`opengraph-image.tsx`, `apple-icon.tsx`, the theme colour), where
  CSS variables don't reach, read colours with `color()` from `src/lib/tokens.ts`.
- **Logo:** `src/components/site/Logo.tsx` renders the path data in `logoPaths.ts`. That file and the
  favicons (`src/app/icon.svg`, `src/app/favicon.ico`) are copied from the package by
  `yarn design-system:sync`; `yarn design-system:check` fails when they are out of date.
- **Light only:** the site never sets `.dark`, so the package's dark theme stays off.

## What stays in the site for now

The package doesn't carry these yet; they live here and follow the brand book:

- **Fonts:** Bricolage Grotesque, Instrument Serif and Geist through `next/font/google` in
  `src/app/[locale]/layout.tsx`, exposed as `--font-heading`, `--font-serif`, `--font-sans` and
  `--font-caption` (condensed Bricolage, `wdth` 80). Generated OG images load the same fonts in
  `src/lib/ogFonts.ts`.
- **Fluid type scale and animations:** the `@theme` block in `src/app/globals.css` (`text-display`,
  `text-h2`, `text-h3`, `text-lead`, `text-caption`; `animate-float`, `animate-pulse-dot`,
  `animate-pollen`).
- **Components:** the site keeps its own shadcn and site components and follows the guidelines in
  `system/components`.
- **Images:** project screenshots, client logos and the portrait in `src/assets`. They are content of
  this site; the design system copies them for its previews.
- **Motion:** [`motion`](https://motion.dev) (`motion/react`), `MotionConfig reducedMotion="user"` at
  the root. No WebGL / three.js.

## Page pattern

- Keep the narrative readable without any scroll-driven effect; DOM order is the reading order.
- A mini CTA at the end of each chapter and a final contact CTA.
- **Home order:** hero → contact card → labs → consulting → experience → contact CTA.

## Pre-Delivery Checklist

- [ ] No raw hex in components; token classes only
- [ ] No emojis used as icons; icons from lucide or `brandIcons.tsx`
- [ ] `cursor-pointer` on all clickable elements
- [ ] Hover states with smooth transitions (150–300ms)
- [ ] Text contrast 4.5:1 minimum; never `brand-wing` as text
- [ ] Focus states visible for keyboard navigation
- [ ] `prefers-reduced-motion` respected
- [ ] Responsive: 375px, 768px, 1024px, 1440px
- [ ] No content hidden behind the fixed header
- [ ] No horizontal scroll on mobile
- [ ] `yarn design-system:check` passes
