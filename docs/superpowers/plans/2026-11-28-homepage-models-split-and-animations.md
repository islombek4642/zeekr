# Homepage & `/models` Split + Kinetic Motion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Separate the full 10-model catalog into a dedicated `/models` route and transform the homepage (`/`) into a lightweight, kinetic flagship showcase with custom GPU-accelerated animations.

**Architecture:** Extract flagship selection into a pure helper (`src/lib/flagship.ts`), build zero-dependency GPU motion primitives (`RevealOnScroll`, `KineticCounter`, `SpotlightCard`) backed by `IntersectionObserver`, `requestAnimationFrame`, and CSS keyframes in `globals.css`, move `ModelShowcase` to `src/app/(public)/models/page.tsx`, and wire `FlagshipShowcase` + `KineticSpecTicker` + animated sections into `src/app/(public)/page.tsx`.

**Tech Stack:** Next.js 15 App Router, React 19, TypeScript, Tailwind CSS v4, Vitest.

**Spec:** `docs/superpowers/specs/2026-11-28-homepage-models-split-and-animations-design.md`

## Global Constraints
- Zero new npm dependencies (`framer-motion` etc. must NOT be added).
- Respect `prefers-reduced-motion` across all CSS keyframes and JS animation hooks.
- Use GPU-accelerated properties only (`transform`, `opacity`, `clip-path`, CSS custom properties).
- Zero hardcoded public data: consume `getCarModels()`, `getInStockVehicles()`, `getSiteSettings()`, `getTechnologies()`.
- All `#models` navigation links (`Header.tsx`, `MobileMenu.tsx`, `HeroSection.tsx`, `models/[slug]/page.tsx`) must point to `/models`.

## Review Focus
- Missing or inactive flagship slugs in DB/JSON: `selectFlagshipModels` must gracefully fill up to 4 active models without duplicates or crashing on `< 4` models.
- Reduced motion enabled: `KineticCounter` must immediately show target value without animation loop, and CSS keyframes must disable cleanly.
- SSR safety in Next.js 15: `RevealOnScroll` / `SpotlightCard` / `HeroSection` must not access `window` or `document` during server render.
- Touch / mobile viewports: 3D spotlight tilt must not get stuck or cause horizontal overflow (`overflow-x-hidden` on animated wrappers).
- Existing tests (`tests/components/home.test.ts`, `tests/components/layout.test.ts`) must remain green alongside new tests.

---

### Task 1: Flagship Selection Helper

**Files:**
- Create: `src/lib/flagship.ts`
- Test: `tests/lib/flagship.test.ts`

**Interfaces:**
- Produces: `FLAGSHIP_SLUGS: readonly string[]`, `selectFlagshipModels<T extends { slug: string; isActive?: boolean }>(models: T[], limit?: number): T[]`

- [ ] **Step 1: Write the failing test**
In `tests/lib/flagship.test.ts`, test:
1. Returns exact 4 flagship models in order (`zeekr-9x`, `zeekr-001`, `zeekr-7x`, `zeekr-007`) when all 10 models are passed.
2. Fills remaining slots from other active models without duplicates if one flagship slug is missing.
3. Handles empty array or `< 4` total models safely without throwing.

- [ ] **Step 2: Run test to verify it fails**
Run: `npx vitest run tests/lib/flagship.test.ts`
Expected: FAIL because `src/lib/flagship.ts` does not exist.

- [ ] **Step 3: Implement minimal helper**
Create `src/lib/flagship.ts` exporting `FLAGSHIP_SLUGS = ['zeekr-9x', 'zeekr-001', 'zeekr-7x', 'zeekr-007']` and `selectFlagshipModels(models, limit = 4)`.

- [ ] **Step 4: Run test to verify it passes**
Run: `npx vitest run tests/lib/flagship.test.ts`
Expected: PASS (3/3 tests).

- [ ] **Step 5: Commit**
`git add src/lib/flagship.ts tests/lib/flagship.test.ts; git commit -m "feat(models): add flagship model selection helper with fallback"`

---

### Task 2: Custom GPU Motion Primitives & CSS Keyframes

**Files:**
- Create: `src/components/ui/MotionPrimitives.tsx`
- Modify: `src/app/globals.css:1-23`
- Test: `tests/components/motion.test.ts`

**Interfaces:**
- Produces: `RevealOnScroll`, `KineticCounter`, `SpotlightCard` in `src/components/ui/MotionPrimitives.tsx`, plus `formatCounterValue(value: number, decimals: number): string`.

- [ ] **Step 1: Write the failing test**
In `tests/components/motion.test.ts`, test:
1. `formatCounterValue(2.84, 2)` returns `'2.84'` and `formatCounterValue(870, 0)` returns `'870'`.
2. `src/app/globals.css` defines `@keyframes zeekr-ticker`, `@keyframes zeekr-hero-reveal`, and `@media (prefers-reduced-motion: reduce)`.
3. `src/components/ui/MotionPrimitives.tsx` exports `RevealOnScroll`, `KineticCounter`, and `SpotlightCard`.

- [ ] **Step 2: Run test to verify it fails**
Run: `npx vitest run tests/components/motion.test.ts`
Expected: FAIL because `MotionPrimitives.tsx` and CSS keyframes do not exist yet.

- [ ] **Step 3: Implement CSS keyframes and MotionPrimitives**
- Update `src/app/globals.css` with `@keyframes zeekr-ticker`, `@keyframes zeekr-hero-reveal`, `@keyframes zeekr-border-beam`, `.animate-zeekr-ticker`, `.animate-zeekr-hero-reveal`, and `@media (prefers-reduced-motion: reduce)` overrides.
- Create `src/components/ui/MotionPrimitives.tsx` (`'use client'`) with:
  - `RevealOnScroll`: `IntersectionObserver` (`once: true`), GPU `translateY` + `opacity` transition, configurable `delayMs`.
  - `KineticCounter`: `requestAnimationFrame` ease-out cubic count-up on viewport entry, immediate target value when `prefers-reduced-motion: reduce` matches.
  - `SpotlightCard`: tracks pointer `--mouse-x` / `--mouse-y` relative to card bounds on fine pointers (`matchMedia('(pointer: fine)')`) with radial spotlight overlay and subtle border highlight.

- [ ] **Step 4: Run test to verify it passes**
Run: `npx vitest run tests/components/motion.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**
`git add src/components/ui/MotionPrimitives.tsx src/app/globals.css tests/components/motion.test.ts; git commit -m "feat(ui): add zero-dependency GPU motion primitives and reduced-motion keyframes"`

---

### Task 3: Dedicated `/models` Page & Navigation Migration

**Files:**
- Create: `src/app/(public)/models/page.tsx`
- Modify: `src/components/layout/Header.tsx:30-35`
- Modify: `src/components/layout/MobileMenu.tsx:28-34`
- Modify: `src/components/home/HeroSection.tsx:104-110`
- Modify: `src/app/(public)/models/[slug]/page.tsx:58-65`
- Test: `tests/components/navigation-models.test.ts`

**Interfaces:**
- Consumes: `getCarModels()`, `getSiteSettings()`, `ModelShowcase`.

- [ ] **Step 1: Write the failing test**
In `tests/components/navigation-models.test.ts`, assert:
1. `src/app/(public)/models/page.tsx` exists, sets `dynamic = 'force-dynamic'`, and renders `ModelShowcase`.
2. `Header.tsx`, `MobileMenu.tsx`, `HeroSection.tsx`, and `models/[slug]/page.tsx` link to `"/models"` and contain zero `"#models"` / `"/#models"` links.

- [ ] **Step 2: Run test to verify it fails**
Run: `npx vitest run tests/components/navigation-models.test.ts`
Expected: FAIL because `/models/page.tsx` does not exist and `#models` links are still present.

- [ ] **Step 3: Create `/models` page and update all links**
- Create `src/app/(public)/models/page.tsx` (`export const dynamic = 'force-dynamic'`) fetching `getCarModels()` and `getSiteSettings()` in `Promise.all`, rendering an editorial page header + `<ModelShowcase models={models} rate={settings.usd_to_uzs_rate} />`.
- Update `href="/#models"` / `href="#models"` to `href="/models"` in `Header.tsx`, `MobileMenu.tsx`, `HeroSection.tsx`, and `models/[slug]/page.tsx`.

- [ ] **Step 4: Run test to verify it passes**
Run: `npx vitest run tests/components/navigation-models.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**
`git add "src/app/(public)/models/page.tsx" "src/app/(public)/models/[slug]/page.tsx" src/components/layout/Header.tsx src/components/layout/MobileMenu.tsx src/components/home/HeroSection.tsx tests/components/navigation-models.test.ts; git commit -m "feat(models): create dedicated /models catalog page and update navigation links"`

---

### Task 4: Homepage Kinetic Hero, Spec Ticker & 4-Flagship Showcase

**Files:**
- Create: `src/components/home/KineticSpecTicker.tsx`
- Create: `src/components/home/FlagshipShowcase.tsx`
- Modify: `src/components/home/HeroSection.tsx:1-156`
- Modify: `src/app/(public)/page.tsx:1-31`
- Test: `tests/components/flagship-showcase.test.ts`

**Interfaces:**
- Consumes: `selectFlagshipModels` (`src/lib/flagship.ts`), `RevealOnScroll`, `KineticCounter`, `SpotlightCard` (`src/components/ui/MotionPrimitives.tsx`), `CarImage`.

- [ ] **Step 1: Write the failing test**
In `tests/components/flagship-showcase.test.ts`, assert:
1. `src/app/(public)/page.tsx` uses `FlagshipShowcase` and `KineticSpecTicker` instead of `ModelShowcase`.
2. `FlagshipShowcase.tsx` uses `selectFlagshipModels`, `SpotlightCard`, `RevealOnScroll`, and links to `/models` (*"Barcha {totalCount} ta modelni ko'rish"*).
3. `KineticSpecTicker.tsx` uses `.animate-zeekr-ticker` and renders engineering specs.

- [ ] **Step 2: Run test to verify it fails**
Run: `npx vitest run tests/components/flagship-showcase.test.ts`
Expected: FAIL because `FlagshipShowcase.tsx` and `KineticSpecTicker.tsx` do not exist.

- [ ] **Step 3: Implement KineticSpecTicker, FlagshipShowcase, Hero animations & HomePage**
- Update `HeroSection.tsx`: add throttled `requestAnimationFrame` scroll-parallax on the background video layer (disabled under `prefers-reduced-motion`), `.animate-zeekr-hero-reveal` on heading/CTA, and `KineticCounter` on the 3 key specs (`2.84 s`, `870 km`, `800V`).
- Create `src/components/home/KineticSpecTicker.tsx` with seamless duplicated marquee items and pause-on-hover.
- Create `src/components/home/FlagshipShowcase.tsx` displaying 4 flagship models (`selectFlagshipModels(models, 4)`) in a clean 2x2 editorial grid of `SpotlightCard` + `RevealOnScroll` stagger cards with live USD/UZS pricing, telemetry strip, and CTA button to `/models`.
- Update `src/app/(public)/page.tsx` to render `HeroSection` → `KineticSpecTicker` → `FlagshipShowcase` → `InStockCarousel` → `TechnologySection` → `ShowroomSection` → `QuickBookingSection`.

- [ ] **Step 4: Run test to verify it passes**
Run: `npx vitest run tests/components/flagship-showcase.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**
`git add src/components/home/HeroSection.tsx src/components/home/KineticSpecTicker.tsx src/components/home/FlagshipShowcase.tsx "src/app/(public)/page.tsx" tests/components/flagship-showcase.test.ts; git commit -m "feat(home): add kinetic hero parallax, spec ticker, and 4-model flagship showcase"`

---

### Task 5: Home Section Motion Polish & Full Verification

**Files:**
- Modify: `src/components/home/TechnologySection.tsx:1-57`
- Modify: `src/components/home/InStockCarousel.tsx:30-126`
- Modify: `src/components/home/ShowroomSection.tsx:16-141`
- Modify: `src/components/home/QuickBookingSection.tsx:52-75`

- [ ] **Step 1: Wrap remaining homepage sections with subtle GPU reveal & spotlight polish**
- `TechnologySection.tsx`: wrap cards with `RevealOnScroll` (staggered `delayMs={i * 90}`) and `SpotlightCard` with subtle border-beam hover glow.
- `InStockCarousel.tsx`, `ShowroomSection.tsx`, `QuickBookingSection.tsx`: wrap section headers/grids with `RevealOnScroll` (`once: true`) for cohesive scroll rhythm.

- [ ] **Step 2: Run full test suite, TypeScript check, and production build**
Run: `npm test; npx tsc --noEmit; npm run build`
Expected: All Vitest tests pass, `tsc --noEmit` exits 0, `next build` exits 0 with `/models` listed in routes.

- [ ] **Step 3: Commit**
`git add src/components/home/TechnologySection.tsx src/components/home/InStockCarousel.tsx src/components/home/ShowroomSection.tsx src/components/home/QuickBookingSection.tsx; git commit -m "feat(home): add staggered scroll reveals and spotlight polish across homepage sections"`

