# NOMA TRAVEL — Frontend UI/UX Specifications

**Version:** 1.0  
**Date:** May 2026  
**Stack:** Next.js 14 (App Router) · TypeScript · Tailwind CSS 3.4 · Framer Motion 11 · Radix UI (shadcn/ui)  
**Primary viewport reference:** 1440px desktop (design review capture width)

This document describes the complete frontend UI/UX system for NOMA TRAVEL as implemented in the codebase. It is intended for design review, UX audit, and consistency enforcement.

---

## Table of Contents

1. [Product & Brand Context](#1-product--brand-context)
2. [Information Architecture](#2-information-architecture)
3. [Homepage Structure (Top to Bottom)](#3-homepage-structure-top-to-bottom)
4. [Design System](#4-design-system)
5. [Component Library & Patterns](#5-component-library--patterns)
6. [Typography](#6-typography)
7. [Layout & Spacing](#7-layout--spacing)
8. [Motion & Interaction Design](#8-motion--interaction-design)
9. [Responsive Behavior](#9-responsive-behavior)
10. [CTA Hierarchy & Conversion Flow](#10-cta-hierarchy--conversion-flow)
11. [Media & Imagery Guidelines](#11-media--imagery-guidelines)
12. [Secondary Pages](#12-secondary-pages)
13. [Accessibility](#13-accessibility)
14. [Known Gaps & Review Notes](#14-known-gaps--review-notes)
15. [File Reference Map](#15-file-reference-map)

---

## 1. Product & Brand Context

### 1.1 What NOMA TRAVEL Is

NOMA TRAVEL is a boutique Himalayan travel consultancy founded by Kai Mai. The product is **personalized travel consulting**, not a mass-market tour catalog. Trips are designed one-on-one for Nepal and Bhutan (Southeast Asia expansion planned).

### 1.2 Brand Positioning (UI Implications)

| Attribute | UX Expression |
|-----------|---------------|
| Personal, founder-led | Founder section with LinkedIn-style profile card; first-person copy in consulting CTA |
| Premium but approachable | Liquid glass aesthetic, serif headlines, warm cream palette, no aggressive sales language |
| Authentic / firsthand | Real Nepal photo carousel with captions; founder bullet points about time on the ground |
| Consultative, not transactional | Primary conversion = "Book a Free Call" (Calendly), not "Buy Now"; prices hidden |
| Himalayan focus | Destination imagery (Nepal peaks, Tiger's Nest), journey buckets scoped to Nepal/Bhutan |

### 1.3 Tagline

**"Explore the Uncommon"** — used in footer and metadata.

---

## 2. Information Architecture

### 2.1 Primary Navigation (Global)

Fixed centered pill navbar (`components/layout/Navbar.tsx`):

| Link | Route | Purpose |
|------|-------|---------|
| NOMA TRAVEL (logo) | `/` | Home |
| Tours | `/tours` | Journey type explorer |
| Destinations | `/destinations` | Destination index |
| About | `/about` | Founder story + values |
| Blog | `/blog` | Content marketing |
| Contact | `/contact` | Form + inline Calendly |
| Book a Trip (CTA) | `/tours` | Primary nav conversion |

**Auth:** Account link appears when Supabase session exists (desktop only in nav; mobile in hamburger menu).

### 2.2 Site Map (Public Pages)

```
/                          Homepage (HomeExperience)
/tours                     Journey banner + consulting CTA
/tours/[slug]              Journey bucket detail (6 buckets)
/destinations              Destination grid
/destinations/nepal        Nepal destination page
/destinations/bhutan       Bhutan destination page
/about                     Full founder story + values
/contact                   Contact form + Calendly embed
/blog                      Blog index
/blog/[slug]               Blog post
/login                     Auth
/account                   User account
/privacy, /terms           Legal
```

### 2.3 Global Shell

Every public page renders via `app/layout.tsx`:

```
<html lang="en">
  <Navbar />          — fixed top, z-50
  <main>{children}</main>
  <Footer />          — charcoal dark footer
  <FloatingCalendlyButton />  — fixed bottom-right, z-50
  <Calendly widget script />
```

---

## 3. Homepage Structure (Top to Bottom)

Orchestrated by `components/home/HomeExperience.tsx`. Total scroll height ~8,757px at 1440px viewport width (design review capture).

### Section 1 — Hero

**File:** `components/home/HeroSection.tsx` + `HeroBackground.tsx`

| Element | Content / Behavior |
|---------|-------------------|
| Background | Full-viewport looping video (`/hero/nomaback2.mp4`), grayscale + contrast/brightness filters, cream radial overlays |
| Location pill | "Nepal · Bhutan · Southeast Asia" with animated ping dot (earth color) |
| Headline (h1) | "Discover the World's **Most Sacred Journeys**" — earth accent on second line |
| Primary CTA | "Explore Tours" → `/tours` (earth glass button) |
| Secondary CTA | "Book a Free Call" → Calendly popup (outline glass button) |
| Scroll anchor | "Explore our journeys ↓" → `#featured-tours`, bouncing chevron |

**Layout:** `h-screen min-h-[600px]`, content centered, `pt-24` clears navbar.

---

### Section 2 — Parallax Transition (Nepal)

**File:** `components/shared/SectionTransition.tsx`

| Property | Value |
|----------|-------|
| Image | `/destinations/nepal.jpg` |
| Subcaption | "Nepal" |
| Caption | "The Roof of the World" |
| Height | `h-screen min-h-[560px]` |
| Effect | Scroll-driven parallax scale (1.18→1) and vertical shift; frosted glass caption card fades in/out |

---

### Section 3 — Journey Buckets (Featured Tours)

**File:** `components/home/JourneyBuckets.tsx` · **ID:** `#featured-tours`

Wrapped in `LiquidSection tone="light"` with `liquid-glass-panel` inner container.

#### 3a. Section Header
- Label pill: "Curated Journeys"
- Title: "Find Your Kind of Trip"
- Description: "Hover a journey type to explore. We'll shape the details together on a call."

#### 3b. Journey Banner (Interactive)
**File:** `components/tours/JourneyBanner.tsx`

Six journey type buttons in a flex-wrap grid:

| Slug | Title | Destinations |
|------|-------|--------------|
| pure-trekking | Pure Trekking | Nepal · Bhutan |
| pure-adventure | Pure Adventure | Nepal · Bhutan |
| cultural-immersion | Cultural Immersion | Nepal · Bhutan |
| safari-wildlife | Safari & Wildlife | Nepal |
| active-travel | Active Travel | Nepal |
| relaxed-retired | Relaxed & Retired Life | Nepal · Bhutan |

**Interaction model:**
- **Hover / focus / click** activates a bucket button
- Active button: scales to 1.05, lifts -3px, forest background, cream text, glow shadow
- Inactive: white glass card, hover brightens
- **Popup panel** (in-flow, not absolute): expands below with spring animation showing example journeys + "Learn more →" link to `/tours/{slug}`
- **Dismiss:** mouse leave on container

#### 3c. Travel Photo Carousel
**File:** `components/home/TravelPhotoCarousel.tsx`

- 10 real Nepal photos from `/public/gallery/` with personal captions
- Auto-advance every 7 seconds
- Manual: prev/next arrows (visible on hover), dot indicators
- Layout: image left (portrait, `object-contain`), caption panel right on desktop; stacked on mobile
- Min heights: 520px mobile → 680px desktop

#### 3d. Consulting CTA (Inline)
**File:** `components/tours/ConsultingCta.tsx` (banner variant)

- Eyebrow: "Work with Kai Mai"
- Headline: "Personalized travel consulting"
- Body: First-person copy from Kai; emphasizes no off-the-shelf itineraries
- CTA: "Schedule a Free Call →" → Calendly popup

#### 3e. Footer link
- "View All Journey Types →" → `/tours` (outline glass button, centered)

---

### Section 4 — Parallax Transition (Poon Hill)

| Property | Value |
|----------|-------|
| Image | `/gallery/poon-hill-sunrise.jpg` |
| Subcaption | "On the trail" |
| Caption | "Having fun in Nepal" |

---

### Section 5 — Founder (Compact)

**File:** `components/about/FounderSection.tsx` · `variant="compact"`

Two-column grid on desktop (`lg:grid-cols-2`):

**Left column:**
- Pill: "The Founder"
- h2: "Kai Mai"
- Role: "Founder, NOMA Travel"
- 4 bullet points (Wharton, 4 months Nepal, local relationships, personal experience)
- CTAs: "Read My Story →" (`/about`), "Schedule a Call" (Calendly)

**Right column:**
- LinkedIn-style profile card (`featured` variant):
  - Banner image (120–208px height)
  - Circular profile photo (112–128px), overlapping banner
  - Name, headline, location
  - About, Experience, Education sections (from `lib/contact.ts` FOUNDER data)
  - "View on LinkedIn" external link

---

### Section 6 — Parallax Transition (Bhutan)

| Property | Value |
|----------|-------|
| Image | `/destinations/bhutan.jpg` |
| Subcaption | "Bhutan" |
| Caption | "The Last Shangri-La" |

---

### Section 7 — Destinations

**File:** `components/home/DestinationsSection.tsx`

- Label pill: "Destinations"
- Title: "Where Will You Go?"
- Two destination cards (Nepal, Bhutan) in `lg:grid-cols-2`
- Each card: 16:10 image, gradient overlay, white title + tagline, "→ Explore {name}" pill CTA
- Hover: image scales 110% over 700ms
- Footer note: "More destinations coming soon — Vietnam, Laos, Cambodia"

---

### Section 8 — Why NOMA

**File:** `components/home/WhyNoma.tsx`

Four feature cards in `sm:grid-cols-2 lg:grid-cols-4`:

| Icon | Title | Description |
|------|-------|-------------|
| Mountain | Local Expert Guides | Handpicked guides with deep cultural knowledge |
| Users | Small Group Sizes | Maximum 12 travellers |
| ClipboardList | Fully Customisable | Tailored to pace and interests |
| Leaf | Responsible Travel | Supporting local communities |

Each card: liquid glass panel, colored icon badge, serif h3, slate body text.

---

### Section 9 — Footer

**File:** `components/layout/Footer.tsx`

- Background: `bg-charcoal`, `border-t-2 border-forest`
- 4-column grid: Brand, Quick Links, Destinations, Contact
- Social: Instagram, LinkedIn
- Copyright + Privacy/Terms links
- **Note:** Newsletter signup removed from footer (May 2026)

---

### Global Floating Element

**File:** `components/shared/FloatingCalendlyButton.tsx`

- Fixed `bottom-6 right-6` (md: `bottom-8 right-8`), `z-50`
- Earth glass button with phone icon: "Book a Free Call"
- Opens Calendly popup
- Hidden on `/admin/*` routes
- Persists across all scroll positions

---

## 4. Design System

### 4.1 Color Palette

Defined in `tailwind.config.ts` and `app/globals.css`.

| Token | Hex | Role |
|-------|-----|------|
| `forest` | `#2D4A3E` | Primary brand, dark buttons, headings accent, text selection bg |
| `earth` | `#8B6914` | Gold accent, eyebrow labels, primary CTAs, ping animation |
| `cream` | `#F5F0E8` | Page background, light text on dark surfaces |
| `slate` | `#4A5568` | Body text, secondary copy |
| `charcoal` | `#1A202C` | Headings, dark overlays, footer bg |
| `mist` | `#E8EDF0` | Muted surfaces, carousel bg, icon backgrounds |

**CSS custom properties** (shadcn compatibility): `--primary` (forest), `--accent` (earth), `--background` (cream), `--radius: 0.5rem`.

**Text selection:** forest background, cream text.

### 4.2 Liquid Glass System

Custom CSS classes in `app/globals.css`. Core aesthetic of the site.

#### Surface variants

| Class | Background | Blur | Border radius | Use |
|-------|------------|------|---------------|-----|
| `.liquid-glass` | white 72% | 18px | default | Feature cards, destination cards |
| `.liquid-glass-frosted` | white 58% | 24px | 1.25rem | Navbar (scrolled), section captions, consulting panels |
| `.liquid-glass-panel` | white 50% | 28px | 1.5rem | Homepage journey section wrapper, founder section |
| `.liquid-glass-dark` | forest 72% | 24px | default | Dark section CTAs (CalendlyBanner — currently unused on home) |

All variants use:
- Semi-transparent white/forest backgrounds
- `backdrop-filter: blur() saturate()`
- Inset highlight (`inset 0 1px 0 rgba(255,255,255,...)`)
- Layered box shadows with forest-tinted rgba

**Hover behavior:** `.liquid-glass` lifts `-3px`; `.liquid-glass-dark` lifts `-2px`.

#### Button variants

| Class | Background | Text | Shadow |
|-------|------------|------|--------|
| `.glass-button` | forest 92% | cream | forest glow |
| `.glass-button-earth` | earth 94% | white | earth glow (primary CTA) |
| `.glass-button-outline` | cream 65% | forest | subtle forest |

All buttons: `rounded-full`, backdrop blur, `:hover` lifts `-2px`, `:active` resets transform.

#### Pill variants

| Class | Use |
|-------|-----|
| `.glass-pill` | Section label pills in SectionHeader |
| `.glass-pill-hero` | Hero location badge, scroll chip, navbar on hero |

#### Glow utilities

| Class | Effect |
|-------|--------|
| `.shadow-glow-earth` | `0 0 40px rgba(139,105,20,0.22)` |
| `.shadow-glow-forest` | `0 0 40px rgba(45,74,62,0.2)` |

#### Section mesh backgrounds

| Class | Gradient |
|-------|----------|
| `.section-mesh-light` | white 92% → cream 85% |
| `.section-mesh-cream` | cream 95% → mist 70% |
| `.section-mesh-dark` | forest 96% → charcoal 98% |

All `LiquidSection` components also include radial accent overlays (earth + forest at 8–10% opacity).

### 4.3 shadcn/ui Components

Used selectively (forms, admin, booking):

- `Button`, `Input`, `Label`, `Textarea`, `Select`
- Button variant `earth` maps to brand gold
- Radix primitives for accordion, dialog, tabs, etc.

Brand-facing pages prefer custom `.glass-button-*` classes over shadcn Button for visual consistency.

---

## 5. Component Library & Patterns

### 5.1 Layout Components

| Component | Path | Purpose |
|-----------|------|---------|
| `Navbar` | `components/layout/Navbar.tsx` | Fixed centered pill nav; hero-aware styling |
| `Footer` | `components/layout/Footer.tsx` | 4-column dark footer |
| `LiquidSection` | `components/shared/LiquidSection.tsx` | Section wrapper with tone + mesh bg |
| `SectionHeader` | `components/shared/SectionHeader.tsx` | Reusable label + h2 + description |

### 5.2 Animation Components

| Component | Path | Behavior |
|-----------|------|----------|
| `ScrollReveal` | `components/shared/ScrollReveal.tsx` | Fade-up + scale on scroll into view; respects reduced motion |
| `SectionTransition` | `components/shared/SectionTransition.tsx` | Full-viewport parallax image breaks between sections |

### 5.3 Conversion Components

| Component | Path | Behavior |
|-----------|------|----------|
| `FloatingCalendlyButton` | `components/shared/FloatingCalendlyButton.tsx` | Persistent bottom-right FAB |
| `CalendlyEmbed` | `components/shared/CalendlyEmbed.tsx` | Inline widget + `openCalendlyPopup()` |
| `ConsultingCta` | `components/tours/ConsultingCta.tsx` | Banner or inline consulting pitch |

### 5.4 Content Components

| Component | Path | Use |
|-----------|------|-----|
| `JourneyBanner` | `components/tours/JourneyBanner.tsx` | Interactive journey type selector |
| `TravelPhotoCarousel` | `components/home/TravelPhotoCarousel.tsx` | Nepal photo gallery |
| `FounderSection` | `components/about/FounderSection.tsx` | Founder bio + LinkedIn card |
| `DestinationsSection` | `components/home/DestinationsSection.tsx` | Destination card grid |
| `WhyNoma` | `components/home/WhyNoma.tsx` | Value proposition grid |
| `Badge` | `components/shared/Badge.tsx` | Tour metadata pills |
| `ImageGallery` | `components/shared/ImageGallery.tsx` | Lightbox gallery (tour pages) |

### 5.5 Components Built But Not on Homepage

| Component | Status |
|-----------|--------|
| `FeaturedTours.tsx` | Legacy tour grid — not in HomeExperience |
| `TestimonialsSection.tsx` | Removed per product decision |
| `CalendlyBanner.tsx` | Removed from home/about — replaced by floating button |
| `NewsletterSignup.tsx` | Removed from home — replaced by floating button focus |

---

## 6. Typography

### 6.1 Font Stack

| Role | Font | CSS Variable | Tailwind |
|------|------|--------------|----------|
| Headings | Playfair Display | `--font-playfair` | `font-serif` |
| Body | Inter | `--font-inter` | `font-sans` |
| Labels / coords | JetBrains Mono | `--font-jetbrains` | `font-mono` |

Loaded via `next/font/google` in `app/layout.tsx`.

### 6.2 Utility Classes

- `.coord`, `.data` — mono, uppercase, `letter-spacing: 0.05em` (used for location pills, section eyebrows, metadata)

### 6.3 Type Scale

| Level | Classes | Example Usage |
|-------|---------|---------------|
| Hero h1 | `text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.08]` | Hero headline |
| Page h1 | `text-4xl md:text-5xl font-bold` | About, Contact page titles |
| Section h2 | `text-3xl md:text-4xl lg:text-5xl tracking-tight` | SectionHeader titles |
| Card h3 | `text-lg` to `text-3xl font-bold` | Feature cards, destination names |
| Body (long) | `text-lg leading-relaxed text-slate` | About story, consulting copy |
| Body (short) | `text-sm leading-6 text-slate` | Feature descriptions, card text |
| Eyebrow | `text-xs font-semibold uppercase tracking-[0.15em–0.22em] text-earth` | Section labels |
| Pill label | `text-[11px] font-semibold tracking-[0.15em] text-earth` | Glass pill badges |

### 6.4 Heading Defaults

Global rule in `globals.css`: all `h1–h6` → `font-serif text-charcoal`. Body → `bg-cream text-slate font-sans antialiased`.

### 6.5 Accent Pattern

Earth-colored uppercase micro-labels precede every major section. Creates consistent visual rhythm and scannability.

---

## 7. Layout & Spacing

### 7.1 Content Width

- Max content width: `max-w-7xl` (1280px)
- Horizontal padding: `px-4 lg:px-8`
- Hero content: narrower `max-w-3xl` for focus

### 7.2 Section Spacing

- Default section padding: `py-20 lg:py-28` (LiquidSection)
- Section header bottom margin: `mb-12`
- Grid gaps: `gap-5` (features), `gap-6` (destinations), `gap-12` (founder grid)

### 7.3 Navbar Offset

- Fixed navbar requires `pt-24` on page content below hero
- Hero handles its own `pt-24` internally

### 7.4 Z-Index Stack

| Layer | z-index | Element |
|-------|---------|---------|
| Floating CTA | z-50 | FloatingCalendlyButton |
| Navbar | z-50 | Navbar |
| Carousel arrows | z-10 | TravelPhotoCarousel nav |
| Journey active button | z-10 | JourneyBanner active state |

---

## 8. Motion & Interaction Design

### 8.1 Animation Library

Framer Motion (`framer-motion@11`) for all client-side animations.

### 8.2 ScrollReveal

```
initial:   opacity 0, y 36px, scale 0.96
animate:   opacity 1, y 0, scale 1
viewport:  once true, amount 0.22
duration:  0.85s, ease [0.16, 1, 0.3, 1]
stagger:   delay prop (0.04–0.24s typical)
fallback:  plain div when prefers-reduced-motion
```

Used on: hero content, section headers, cards, carousel wrapper, founder section elements.

### 8.3 SectionTransition Parallax

Scroll-linked via `useScroll` + `useTransform`:

| Property | Range |
|----------|-------|
| Image scale | 1.18 → 1.0 |
| Image Y | -8% → 8% |
| Caption Y | 40px → 0 → -40px |
| Caption opacity | 0 → 1 → 1 → 0 |

Overlays: charcoal gradient + radial vignette. Caption in frosted glass card.

### 8.4 Journey Banner

| State | Animation |
|-------|-------------|
| Button activate | spring scale 1.05, y -3 |
| Popup enter | opacity 0→1, height 0→auto, spring stiffness 360 |
| Popup exit | reverse |

Triggers: mouseEnter, focus, click (toggle). Dismiss: mouseLeave on container.

### 8.5 Photo Carousel

| Transition | Duration | Easing |
|------------|----------|--------|
| Image slide | 0.45s | `[0.2, 0.8, 0.2, 1]` |
| Caption fade | 0.35s | default |
| Auto-advance | 7s interval | — |

`AnimatePresence mode="wait"` prevents overlap between slides.

### 8.6 Navbar

| Trigger | Behavior |
|---------|----------|
| scrollY < 85vh | `glass-pill-hero` (lighter, hero-integrated) |
| scrollY ≥ 85vh | `liquid-glass-frosted shadow-glow-forest` |
| Mobile menu open | AnimatePresence fade + scale dropdown |

Transition: `duration-300` on nav pill class swap.

### 8.7 Micro-interactions

| Element | Effect |
|---------|--------|
| Hero ping dot | `animate-ping` on earth color |
| Scroll chevron | `animate-bounce` |
| Destination card image | `group-hover:scale-110` over 700ms |
| Liquid glass cards | hover lift + shadow intensify |
| Glass buttons | hover `-2px` lift |
| Floating CTA | hover `scale-[1.03]` |
| Carousel arrows | hidden → visible on group hover |

---

## 9. Responsive Behavior

### 9.1 Breakpoints (Tailwind defaults)

| Prefix | Min width |
|--------|-----------|
| sm | 640px |
| md | 768px |
| lg | 1024px |
| xl | 1280px |
| 2xl | 1536px |

No custom breakpoints defined.

### 9.2 Key Responsive Patterns

| Component | Mobile | Desktop |
|-----------|--------|---------|
| Navbar links | Hamburger menu | Inline horizontal nav |
| Hero CTAs | Stacked column | Row |
| Hero h1 | 36px (text-4xl) | 60px (text-6xl) |
| Journey buttons | flex-wrap, smaller padding | md:px-5 md:py-4, md:text-lg |
| Photo carousel | Stacked, 520px min-height | Side-by-side grid, 680px |
| Founder section | Single column | lg:grid-cols-2 |
| Why NOMA | 1 col | sm:2 col, lg:4 col |
| Destinations | 1 col | lg:2 col |
| Footer | Stacked | md:2 col, lg:4 col |
| Floating CTA | text-sm, bottom-6 | text-base, bottom-8 |

### 9.3 Mobile-Specific UX

- "Book a Trip" CTA always visible in navbar (not hidden in hamburger)
- Carousel navigation arrows use smaller inset (`left-3` vs `md:left-4`)
- Journey banner buttons wrap naturally with `flex-wrap`
- Touch: journey buckets respond to click (toggle) in addition to hover

---

## 10. CTA Hierarchy & Conversion Flow

### 10.1 Primary Conversion Goal

**Book a free consultation call** via Calendly (`NEXT_PUBLIC_CALENDLY_URL`).

### 10.2 CTA Inventory (Homepage)

| Location | Label | Action | Priority |
|----------|-------|--------|----------|
| Navbar | Book a Trip | → `/tours` | Secondary (exploration) |
| Hero | Explore Tours | → `/tours` | Secondary |
| Hero | Book a Free Call | Calendly popup | Primary |
| Consulting CTA | Schedule a Free Call → | Calendly popup | Primary |
| Founder section | Schedule a Call | Calendly popup | Primary |
| Floating FAB | Book a Free Call | Calendly popup | Primary (persistent) |

### 10.3 CTA Visual Hierarchy

1. **Earth gold pill** (`.glass-button-earth`) — highest emphasis, used for all Calendly triggers
2. **Outline pill** (`.glass-button-outline`) — secondary actions (Read My Story, View All Journey Types)
3. **Text links** — tertiary (Learn more →, footer links)

### 10.4 Calendly Integration

| Mode | Where | Implementation |
|------|-------|----------------|
| Popup | Hero, founder, consulting, floating button, tour booking | `openCalendlyPopup()` → `Calendly.initPopupWidget()` |
| Inline embed | Contact page only | `<div class="calendly-inline-widget">` |

Global script loaded lazily in layout. CSS loaded in `<head>`.

### 10.5 Intentionally Absent

- No pricing displayed anywhere on public pages
- No "Add to cart" or checkout CTAs on homepage
- No newsletter capture on homepage (removed)
- No testimonials section (removed per product decision)

---

## 11. Media & Imagery Guidelines

### 11.1 Asset Registry

Centralized in `lib/media.ts`:

| Asset | Path | Usage |
|-------|------|-------|
| Hero video | `/hero/nomaback2.mp4` | HeroBackground |
| Nepal destination | `/destinations/nepal.jpg` | SectionTransition, destination cards |
| Bhutan destination | `/destinations/bhutan.jpg` | SectionTransition, destination cards |
| Founder profile | `/founder/kai-mai-profile.jpg` | LinkedIn card (200×200 source) |
| Founder banner | `/founder/linkedin-banner.jpg` | LinkedIn card header |
| Gallery photos | `/gallery/*.jpg` (10 files) | TravelPhotoCarousel |

### 11.2 Image Treatment by Context

| Context | Object fit | Filters / overlays |
|---------|------------|-------------------|
| Hero video | cover | grayscale, contrast 1.55, brightness 1.14, cream radial overlays |
| Section transitions | cover | charcoal gradient + radial vignette |
| Destination cards | cover | gradient from-charcoal/85, hover scale 110% |
| Carousel photos | contain | Portrait-oriented, mist background |
| Founder profile | cover | Circular crop, white border |
| Founder banner | cover | Fixed height container (176–208px) |

### 11.3 Next.js Image Conventions

- `fill` used for full-bleed contexts (section transitions, destination cards) with explicit `relative` + dimension parents
- Explicit `width`/`height` used for founder profile and banner (prevents layout escape bugs)
- `unoptimized` on gallery and transition images for dev reliability
- `sizes` attribute tuned per breakpoint for performance
- `priority` on above-fold founder and first carousel image

### 11.4 Gallery Content (Carousel)

10 photos with personal captions documenting Kai's time in Nepal:

1. Poon Hill sunrise
2. Mad honey hunting
3. Camping trip in Kulekhani
4. Celebrating local holiday in Nepal countryside
5. Partaking in buffalo butchering
6. Helicopter from Kathmandu to Lukla
7. Mera Peak adventure
8. Driving in Kathmandu
9. Visiting Lumbini at Maya Devi Temple
10. Celebrating local holiday in Kathmandu

---

## 12. Secondary Pages

### 12.1 Tours (`/tours`)

- JourneyBanner (same interactive component as homepage)
- ConsultingCta banner variant
- No tour catalog grid (product is consultative buckets, not fixed packages)

### 12.2 Tour Bucket Detail (`/tours/[slug]`)

- Bucket title, description, ideal-for, example journeys
- JourneyBucketCard grid linking to related content

### 12.3 Destinations

**Index:** Grid of destination cards (same visual as homepage section)

**Nepal / Bhutan pages:**
- Forest hero with h1 + tagline
- Quick facts (dl/dt/dd)
- Journey bucket cards filtered by destination

### 12.4 About (`/about`)

- Forest hero: "About NOMA Travel"
- Our Story (longform prose)
- FounderSection (full variant): extended bio, personal trip list, sticky sidebar LinkedIn card
- Values grid: Personal, Local-first, Firsthand (emoji icons)

### 12.5 Contact (`/contact`)

- Two-column layout: contact form (react-hook-form + zod) | contact info + inline Calendly
- Form fields: name, email, phone (optional), destination (select), message
- White card form on cream background (distinct from liquid glass homepage aesthetic)

### 12.6 Blog

- Standard content pages with RichText renderer
- Not styled with liquid glass system (more conventional layout)

---

## 13. Accessibility

### 13.1 Implemented

| Pattern | Location |
|---------|----------|
| `lang="en"` on html | layout.tsx |
| Semantic landmarks | header, main, footer, section, nav |
| aria-label on icon-only buttons | FloatingCalendlyButton, navbar toggle, carousel controls, footer social |
| aria-hidden on decorative icons | Lucide icons throughout |
| prefers-reduced-motion | ScrollReveal fallback |
| Keyboard focus on journey buckets | onFocus trigger |
| Form labels with htmlFor | Contact page |
| External link security | rel="noopener noreferrer" |
| Definition lists for facts | Nepal/Bhutan destination pages |

### 13.2 Gaps (For Review)

| Issue | Severity | Location |
|-------|----------|----------|
| Hero video lacks captions/aria-label | Medium | HeroBackground |
| Journey popup lacks aria-expanded/aria-controls | Medium | JourneyBanner |
| Mobile nav toggle lacks aria-expanded | Low | Navbar |
| Carousel dots lack aria-current | Low | TravelPhotoCarousel |
| Glass buttons lack explicit focus-visible styles | Medium | globals.css |
| Founder banner alt="" (decorative — acceptable) | Info | FounderSection |
| Contact form validation lacks aria-invalid | Low | Contact page |

---

## 14. Known Gaps & Review Notes

### 14.1 Design Review Context

A full-page PDF capture of the homepage at 1440px width is available at:

```
docs/design-review/noma-travel-homepage.pdf
docs/design-review/noma-travel-homepage-full.png
```

Captured scroll height: ~8,757px. Includes all sections from hero through footer with floating CTA visible.

### 14.2 UX Principles Embodied

| Principle | How It's Applied |
|-----------|-----------------|
| **Progressive disclosure** | Journey buckets reveal details on hover; parallax transitions tease destinations before content sections |
| **Social proof via founder** | LinkedIn card with real credentials, not anonymous agency |
| **Low-friction conversion** | Persistent floating Calendly button; no pricing friction |
| **Visual hierarchy** | Earth eyebrows → serif headlines → slate body; consistent section rhythm |
| **Emotional design** | Full-bleed Himalayan imagery, personal photo carousel, video hero |
| **Consistency** | Liquid glass system applied uniformly across homepage sections |

### 14.3 Potential UX Concerns for Evaluation

1. **CTA redundancy** — "Book a Free Call" appears 4+ times on homepage plus floating button; evaluate whether this helps or feels pushy
2. **Journey banner discoverability** — hover-only popup may be missed on mobile (click works but no visual affordance)
3. **Section length** — homepage is ~8,750px tall; evaluate scroll fatigue vs. storytelling value
4. **Parallax performance** — three full-viewport SectionTransitions may impact low-end devices
5. **Visual consistency across pages** — Contact/Blog pages use conventional white-card forms, not liquid glass
6. **Prices hidden** — intentional for consultative model but may frustrate comparison shoppers
7. **Navbar CTA says "Book a Trip" but links to /tours** — slight label/action mismatch vs. Calendly CTAs

### 14.4 Technical Notes

- Tibet removed from all destination references
- Testimonials removed
- Newsletter removed from homepage and footer
- CalendlyBanner removed from homepage and about (replaced by floating button)
- LinkedIn profile card uses explicit image dimensions (not fill) to prevent layout bugs when CSS fails to load

---

## 15. File Reference Map

```
app/
  layout.tsx                 Global shell, fonts, Calendly, floating button
  page.tsx                   Homepage entry → HomeExperience
  globals.css                Design system (liquid glass, buttons, meshes)
  about/page.tsx             About page
  contact/page.tsx           Contact form + Calendly
  destinations/              Destination pages
  tours/                     Journey explorer pages

components/
  home/
    HomeExperience.tsx       Homepage orchestrator
    HeroSection.tsx          Hero content
    HeroBackground.tsx       Video background
    JourneyBuckets.tsx       Journey + carousel + consulting section
    TravelPhotoCarousel.tsx  Nepal photo gallery
    DestinationsSection.tsx  Destination cards
    WhyNoma.tsx              Value proposition grid
  about/
    FounderSection.tsx       Founder bio + LinkedIn card
  tours/
    JourneyBanner.tsx          Interactive journey selector
    ConsultingCta.tsx          Consulting pitch block
    JourneyBucketCard.tsx      Static bucket card
  layout/
    Navbar.tsx               Fixed pill navigation
    Footer.tsx               Site footer
  shared/
    FloatingCalendlyButton.tsx  Persistent CTA
    CalendlyEmbed.tsx           Calendly popup + inline
    ScrollReveal.tsx            Scroll animation wrapper
    SectionTransition.tsx       Parallax section breaks
    LiquidSection.tsx           Section wrapper
    SectionHeader.tsx           Section title pattern

lib/
  media.ts                   Asset path registry
  gallery.ts                 Carousel photo data
  contact.ts                 CONTACT + FOUNDER constants
  journey-buckets.ts         6 journey type definitions

tailwind.config.ts           Color tokens, fonts, animations
docs/
  design-review/
    noma-travel-homepage.pdf     Full homepage PDF (design review)
    noma-travel-homepage-full.png Full homepage PNG screenshot
  UI-UX-SPECIFICATIONS.md        This document
```

---

*End of specification. For questions about implementation details, refer to source files listed in Section 15.*
