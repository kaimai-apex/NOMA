# NOMA TRAVEL — UI/UX Audit & Conversion Funnel Rebuild

**Reviewer's frame:** I read this as if I were a senior conversion designer doing a paid audit for a $5k–$50k luxury consultative travel service. Direct, specific, prioritized. No padding. If something is good, I say so once and move on.

**TL;DR:** Your design system is genuinely strong — better than 90% of solo-advisor sites. Your **funnel is leaky in three specific places** and your **differentiation is buried**. Fix four things in the next two weeks and you'll likely double call-bookings without touching the visual language.

The four things, in order:

1. **Rewrite the hero** to put Kai's actual story above the fold (it's currently in section 5).
2. **Add social proof** (testimonials, even one or two; you removed them — wrong call).
3. **Add a content-led micro-conversion** for the 95% of visitors not ready to book a call yet.
4. **Restructure the page order** to put Why NOMA and Founder *before* Journey Buckets, not after.

The rest of this doc is the why, plus everything else.

---

## Table of Contents

1. [The verdict in one paragraph](#1-the-verdict-in-one-paragraph)
2. [What's working — keep doing](#2-whats-working--keep-doing)
3. [What's broken — fix this week](#3-whats-broken--fix-this-week)
4. [What's missing — add this quarter](#4-whats-missing--add-this-quarter)
5. [The funnel: current vs. target](#5-the-funnel-current-vs-target)
6. [Section-by-section critique](#6-section-by-section-critique)
7. [Page order rebuild](#7-page-order-rebuild)
8. [Copy rewrites](#8-copy-rewrites)
9. [New sections to ship](#9-new-sections-to-ship)
10. [Mobile-specific issues](#10-mobile-specific-issues)
11. [Performance & technical](#11-performance--technical)
12. [Conversion infrastructure](#12-conversion-infrastructure)
13. [Accessibility — close the gaps](#13-accessibility--close-the-gaps)
14. [The 14-day fix plan](#14-the-14-day-fix-plan)
15. [The 90-day growth plan](#15-the-90-day-growth-plan)

---

## 1. The verdict in one paragraph

You have built a beautiful brochure for a service that needs to be a funnel. The visual identity is mature (liquid glass + serif + restrained palette is rare and well-executed). The brand positioning is sharp (consultative, founder-led, Himalayan focus). What's missing is the **conversion architecture sitting underneath the aesthetic**: a clear above-the-fold value proposition, a way for visitors to self-qualify, micro-conversions for the not-yet-ready 95%, social proof for the high-consideration buyer, and a page order that follows how a luxury travel decision is actually made. Fix those and the same design becomes a sales engine.

---

## 2. What's working — keep doing

| # | What | Why it matters |
|---|------|----------------|
| 1 | **Liquid glass design system** | Distinctive, premium, internally consistent. Almost no other Himalayan travel site looks like this. |
| 2 | **Founder section (LinkedIn-style card)** | This is your single strongest conversion asset. Real credentials, real photo, real story. Don't touch it — but *move it up*. |
| 3 | **Photo carousel with personal captions** | "Mad honey hunting", "Buffalo butchering" — this is the most differentiated content on the site. Real Kai, real Nepal. Nobody else has this. |
| 4 | **Floating Calendly button** | Smart persistent CTA. Keep, but tighten copy (see §8). |
| 5 | **Consultative CTA hierarchy (no pricing pressure)** | Right call for the segment. Don't add "Book Now" buttons. |
| 6 | **Restrained navigation (6 items)** | No bloat. Keep it. |
| 7 | **Typography (Playfair + Inter + JetBrains)** | Mature pairing. The mono coords/eyebrows give the brand texture. |
| 8 | **Earth-gold eyebrows preceding sections** | Visual rhythm + scannability. Good system thinking. |
| 9 | **Asset registry in `lib/media.ts`** | Maintainable. |
| 10 | **`prefers-reduced-motion` support in ScrollReveal** | Most boutique travel sites don't bother. Good. |

**Net:** the *craft* of this site is genuinely well above average. The *strategy* is where the leaks are.

---

## 3. What's broken — fix this week

These are not opinions. These are conversion principles that apply to any high-consideration consultative service.

### 3.1 Hero doesn't answer "why you, why now"

**Current headline:** *"Discover the World's Most Sacred Journeys"*

This is a category statement, not a brand statement. Replace "NOMA" with "Black Tomato" or "GeoEx" or "Intrepid" and the headline still works. That's the test it's failing.

The visitor lands. In 5 seconds they need to know:
- **What:** custom Himalayan trips
- **Who for:** people who don't want a packaged tour
- **Why this site:** because Kai actually lived there for 4 months and knows the operators personally
- **What to do next:** one clear action

Currently the hero gives them only "what." The "why this site" is 6,000 pixels of scroll away.

**Fix (this week):** rewrite the hero around the differentiator. See §8 for three drafts.

### 3.2 Two equal-weight CTAs in hero

"Explore Tours" (forest-outline) and "Book a Free Call" (earth-gold) are visually close to equal weight. Decision fatigue applies even at two options. Modern conversion design uses **one primary CTA + one text-link secondary**.

**Fix:**
- Primary: `Book a Free Call` (earth-gold pill, large)
- Secondary: `or browse the journeys ↓` as a quieter text link (or scroll affordance)

Test for 2 weeks. If "Explore Tours" was driving meaningful Calendly conversions downstream, A/B will catch it.

### 3.3 The differentiation is buried in section 5

The founder section is your strongest sales asset. It is currently the **fifth** thing a visitor sees, after:
1. A hero that doesn't differentiate
2. A full-screen parallax of a mountain
3. A grid of generic journey buckets
4. Another full-screen parallax

The cold visitor scrolls 6,000+ pixels before getting the one piece of information that would make them book the call.

**Fix:** reorder the homepage so the founder story is in the second viewport, immediately after the hero. See §7.

### 3.4 No social proof anywhere

You removed testimonials "per product decision." For a $5k–$50k consultative purchase from a single human being who is **not yet a household name**, this is the wrong call. The founder card builds *credentials trust*. Testimonials build *outcome trust*. Both are required for a high-ticket sale to someone who has never heard of you.

**Fix:**
- If you don't have testimonials yet, get three this month. Anyone you've taken on a trip, planned for, or even consulted with informally counts. Ask for two sentences and permission to use first name + last initial + city.
- If even that is unrealistic in the next 30 days, ship a **"What clients say so far"** mini-section with one or two quotes from the people closest to the project (Wharton classmates you've taken on a trip, friends, etc.) clearly framed as early testimonials. Honesty over fakery.
- Place social proof immediately after the founder section, before journey buckets.

### 3.5 The three parallax transitions are too much

Three full-viewport parallax sections (Nepal, Poon Hill, Bhutan) between content blocks means the visitor scrolls through roughly **2,700px of image-only "transition" before reaching content sections**. In the full-page PNG capture this reads as huge gray voids. On a phone scrolling at thumb speed, it's three "is this loading?" moments.

**Fix:** keep ONE parallax transition (the Nepal one, before Why NOMA). Replace the other two with shorter (~360px) horizontal image bands with a single line of caption. You keep the cinematic feel without sacrificing the read.

### 3.6 No qualifying step before Calendly

Right now any visitor — including unqualified ones (budget $1k, looking for backpacker hostels) — can book a 30-minute call with you. As inbound grows this becomes a tax on your time.

**Fix (low effort):**
- Add a single qualifying line to the Calendly intake form: *"What's your approximate trip budget per person, all-in?"* with bracketed options (`<$3k`, `$3-7k`, `$7-15k`, `$15k+`, `not sure yet`).
- Add a single line to the hero or floating CTA microcopy: *"Free 30-min call. Custom trips typically start at $X/person."* The "typically start at" is critical — it qualifies without pricing.

### 3.7 Hero CTA copy is weak

"Explore Tours" and "Book a Free Call" are both verb-driven and feature-led. Compare:

| Weak | Stronger |
|------|----------|
| Explore Tours | See what a Kai trip looks like |
| Book a Free Call | Talk to Kai → |
| Book a Trip *(nav, mismatched)* | Plan my trip |

The nav button currently labeled "Book a Trip" routes to `/tours`, which is exploration, not booking. The label/action mismatch is something your own spec calls out (§14.3.7). **Either rename to "Browse Journeys" or repoint to Calendly.** I'd repoint to Calendly — make the nav CTA a real conversion lever, not a maze.

### 3.8 The tagline and the carousel are tonally mismatched

"Explore the Uncommon" + "World's Most Sacred Journeys" sets a contemplative, almost spiritual register. The carousel captions are "Mad honey hunting", "Buffalo butchering", "Helicopter from Kathmandu to Lukla" — adventurous, edgy, almost lurid.

This is not a problem with the content (the captions are great). It's a problem with the **brand promise above them**. Two paths:

- **Path A (recommended):** lean into the wild. Rewrite the hero around adventure and authenticity. "Sacred" out, "uncommon" in. "Trips no algorithm could plan." The carousel becomes consistent with the promise.
- **Path B:** dial the carousel down. Rotate to more contemplative captions ("Sunrise over Poon Hill", "Quiet morning at Lumbini") and keep "Sacred."

Path A is more honest to who Kai is and harder to copy. Pick A.

---

## 4. What's missing — add this quarter

These aren't urgent, but every one of them addresses a known conversion gap.

### 4.1 A micro-conversion for the not-ready-yet 95%

The Calendly call is a **bottom-of-funnel** action. The 95% of visitors who aren't ready for that step today have **no way to stay in your orbit**. They leave, you have no contact, you have no retargeting.

**Fix:** add a single inline lead magnet. Suggested asset:

> **"Field Notes from Nepal"** — a 12-page PDF: Kai's honest 4-month notebook. Best operators, biggest mistakes, what's worth the helicopter, what isn't. One newsletter every 2–3 weeks with photos and a story.

Place it as an inline block between Founder and Destinations, in the same liquid-glass aesthetic. Email + first name only. Use Resend or ConvertKit. **This is the single highest-ROI addition to the site.**

### 4.2 A "what does a NOMA trip actually look like" section

Right now the only artifacts of "a trip" are the journey-bucket type-cards (abstract) and the photo carousel (vibes, no structure). A prospect cannot yet *picture* what they'd receive if they paid you.

**Fix:** add a **"Sample Itinerary"** section — one example trip (e.g., "10 days, Nepal, mid-range adventure couple, $8k/pp"), shown as a day-by-day cards (Day 1: Kathmandu arrival, Day 2: Pokhara flight + lakeside…) with one real photo per day. This is the single biggest "show, don't tell" lever on the site.

Bonus: it doubles as SEO content (long-tail searches like "10 day Nepal itinerary").

### 4.3 An FAQ section

Missing answers cost calls. A prospect at the kitchen table at 11pm has 12 questions; if your site answers them they email you tomorrow, if it doesn't they close the tab.

Required FAQs:
- How does the consulting process work? (intake → call → proposal → revisions → book → docs → trip → debrief)
- What does it cost? (be honest: "trips typically range $4k–$30k per person depending on duration, season, and style; I can build something for almost any budget over $4k/pp")
- Is there a planning fee? (yes/no, refundable if booked, etc.)
- What if I cancel? (your refund policy)
- Are you bonded/insured? IATA? Host agency? (transparency)
- Do you handle visas, vaccines, gear? (set expectations)
- Are you a travel agent or a tour operator? (legal/scope clarity)
- What's the minimum lead time? (e.g., 6 weeks)

Format: shadcn `Accordion` component. Place between Sample Itinerary and Why NOMA.

### 4.4 An "as seen / featured / certifications" trust bar

Even if you have nothing yet, **plan the slot.** A horizontal row in mist gray with `Wharton ↔ ASTA ↔ CLIA ↔ [press logo when you get it]`. Sets the visual expectation; you fill it as you earn the credentials.

### 4.5 A "Why not just book it yourself?" section

Every prospect is silently asking this. Address it directly.

> *"You could spend 40 hours on TripAdvisor and Booking.com. You'd probably build a fine trip. Here's what you'd miss…"*

Three bullets about what you specifically catch (operator quality, helicopter timing, monsoon edge cases, the rooftop bar at the Pavilions that's not on Booking).

### 4.6 A founder video (60–90 seconds)

People don't book NOMA. They book Kai. Right now Kai is a static photo + bullet points. A short, unpolished, phone-shot video — Kai talking to camera from a Kathmandu rooftop or a trail — would 3–5x the founder section's conversion.

Place it inside the LinkedIn-style card or replace the banner image with an autoplay-muted clip.

### 4.7 Newsletter signup — actually keep it, just rethink the placement

You removed it from the footer. Fine. But killing it entirely means losing every soft lead. Bring it back as:
- Inline mid-page block (see §4.1)
- Optional opt-in inside the Calendly intake ("Send me Field Notes from Nepal? ☐")

### 4.8 Live chat or async messaging (Intercom / Crisp / Front)

For high-ticket consultative, **a 24h response promise is a conversion lever**. Even a simple `Crisp` widget with "Kai usually replies within 12 hours" sets the standard. Cost: $25/mo. Likely ROI: huge.

If a chat widget feels like clutter, settle for a clear "Email Kai directly: kaimaifoto@gmail.com — replies within 24 hours" line near the floating CTA. Honest, simple, sets expectation.

### 4.9 Exit-intent capture (desktop only)

For the visitor who scrolled, didn't convert, and is mousing toward the close tab — fire a single modal with the Field Notes opt-in. Don't be aggressive (one trigger per session, dismissable forever). Tools: `react-exit-intent`, or roll your own with mouseLeave on documentElement.

### 4.10 A "sample call: what we'll talk about" expectation-setter

Most visitors hesitate at "Book a Free Call" because they don't know what they're signing up for. Add 3 short bullets directly next to the call CTA:

> **A free 30-minute call. We'll cover:**
> - Where you're thinking, when, who's coming
> - What kind of trip would actually fit you (not what fits "everyone")
> - Realistic budget, timeline, and what I can build for it
> - No pitch, no obligation. If we're not a fit, I'll point you to someone who is.

That last line is the most powerful — it removes the "sales call" fear.

---

## 5. The funnel: current vs. target

### 5.1 Current funnel

```
Awareness → ???                          (hero says "sacred journeys" — generic)
Interest → Journey Buckets               (hover-only; mobile-broken; abstract)
Consideration → Founder + Carousel       (good content, buried in section 5)
Decision → Calendly CTAs (4+ instances)  (too many, no qualification)
Action → Calendly popup                  (functional)
Retention → ❌ nothing                    (no newsletter, no follow-up surface)
```

**Leaks:**
- Top of funnel: visitors who don't immediately get "what makes this different" bounce in 8 seconds.
- Middle: no micro-conversion = no list = no retargeting.
- Bottom: every CTA goes to the same Calendly link regardless of context.
- Post-action: no nurture path for "called but didn't book."

### 5.2 Target funnel

```
Awareness → Hero with founder-led promise
            (Kai's face/voice + clear "why this site")
   ↓
Interest →  Why NOMA (4 value props)
            Founder section (LinkedIn card + 60s video)
            Sample Itinerary (concrete artifact)
   ↓
Consideration → Photo carousel
                Journey Buckets
                Social proof (testimonials)
                FAQ
   ↓
Micro-conversion → "Field Notes from Nepal" newsletter
                   (catches the 95% not ready today)
   ↓
Decision →  Single contextual CTA per section
            (each says what THIS call would be about)
   ↓
Action →    Calendly with intake form (budget question)
   ↓
Retention → Email sequence + retargeting pixel
            (warms cold/lukewarm leads to a 2nd-call moment)
```

**Effect:** the same visitor flow but with **two layers of capture** instead of one, and with the differentiation surfaced before the decision moment instead of after.

---

## 6. Section-by-section critique

### 6.1 Navbar

**Current:** centered pill, 6 links, "Book a Trip" CTA → `/tours`.

| Verdict | Note |
|---------|------|
| ✅ Pill aesthetic | Distinctive, on-brand |
| ✅ Centered | Works with the cinematic hero |
| ❌ "Book a Trip" → /tours | Mismatch. Should be "Plan My Trip" → Calendly OR "Browse Journeys" → /tours. Pick. |
| ⚠️ No active state | When the user is on /about, no visual indicator. Add. |
| ⚠️ Mobile hamburger hides nav CTA | Spec says nav CTA stays visible on mobile — confirm in actual build. |

### 6.2 Hero

**Current:** full-viewport grayscale climber video, pill location badge, h1 "Discover the World's Most Sacred Journeys", two equal CTAs.

| Verdict | Note |
|---------|------|
| ✅ Video bg | Distinctive, cinematic |
| ✅ Grayscale filter | Tasteful, lets the gold accent pop |
| ❌ Headline doesn't differentiate | See §3.1 |
| ❌ Two equal CTAs | See §3.2 |
| ⚠️ Climber footage | Looks like Everest. If most of your trips aren't 8000m climbs, this is a brand-promise mismatch. Consider a softer reel — Pokhara lakeside, Bhutanese dzong, trekkers on Annapurna circuit — that matches what 80% of your clients actually book. |
| ⚠️ No copy below headline | One sub-headline line ("12-day custom trips in the Himalayas, designed by a Wharton-trained adventurer who's lived there") would do a lot. |
| ⚠️ No video accessibility | `aria-label` and a poster image needed. |

### 6.3 Parallax Transitions ×3

**Current:** three full-viewport parallax breaks (Nepal, Poon Hill, Bhutan).

| Verdict | Note |
|---------|------|
| ⚠️ Cinematic but excessive | Three is too many. Cut to one. |
| ❌ Empty scroll bloat | In the full-page screenshot these read as gray voids. |
| ⚠️ Caption tone | "The Roof of the World" / "The Last Shangri-La" are clichés. Either drop the captions or replace with something distinctively Kai ("The first sunrise that mattered" / "Where I learned what trekking costs"). |

**Recommendation:** keep one (the Bhutan one — least seen by most US visitors), cut the other two. Replace with shorter (~360–480px) horizontal image bands between sections — same cinematic energy, 70% less scroll cost.

### 6.4 Journey Buckets

**Current:** 6 interactive cards in a 3×2 grid, hover-reveals example journeys.

| Verdict | Note |
|---------|------|
| ✅ Interactive design | Clever, distinctive |
| ✅ 6 categories | Covers the segment well |
| ⚠️ Hover-only on desktop, tap-toggle on mobile | Mobile lacks visual affordance — add a small chevron `▾` to signal "expandable" |
| ⚠️ Categories overlap | "Pure Adventure", "Pure Trekking", "Active Travel" all overlap conceptually. A first-time visitor doesn't know the difference between "Pure Trekking" and "Active Travel." Either consolidate (4 buckets) or make the distinction obvious in the eyebrow text. |
| ⚠️ "Relaxed & Retired Life" naming | Risks alienating non-retired 50-somethings. Rename to "Slow Travel" or "Comfortable Pace." |
| ❌ Buried below 4,000px of scroll | Move up — see §7. |

### 6.5 Travel Photo Carousel

**Current:** 10 Nepal photos with personal captions, auto-advance 7s.

| Verdict | Note |
|---------|------|
| ✅✅ Best content on the site | Real, personal, unmatched |
| ✅ Personal captions | Differentiates from stock |
| ⚠️ Auto-advance 7s too fast | Captions need to be read. Increase to 10–12s. Or pause-on-hover. |
| ⚠️ Buried inside Journey Buckets section | This deserves to be its own moment. Promote. |
| ❌ No way to view all 10 at once | Add a `View All Photos →` link to a lightbox grid for the curious. |
| ⚠️ Some captions are jarring out of context | "Buffalo butchering" without setup may repel some prospects. Either explain in 1 line (*"A village offering before the climb — Nepali rural life, unfiltered"*) or move that one to a deeper page. |

### 6.6 Founder Section

**Current:** two-column, bullets + LinkedIn card.

| Verdict | Note |
|---------|------|
| ✅✅ Strongest asset on the site | Genuine, credentialed, photographic evidence |
| ✅ LinkedIn-style card | Fresh — most travel sites use a generic "About the Founder" card |
| ❌ Section position (5th major block) | Move to #2 — directly under hero. |
| ⚠️ No video | A 60-second Kai-to-camera clip here would be transformative. Phone-shot is fine. |
| ⚠️ Bullets are credentials-first | Lead with the story ("Spent 4 months living in Kathmandu and Pokhara, building real relationships with local operators…") and let credentials follow. People connect with stories then verify with credentials, not the inverse. |
| ⚠️ CTA "Schedule a Call" | Should be more specific here — "Talk to Kai about your trip" or "Start with a 30-min call with Kai" |

### 6.7 Destinations

**Current:** 2 cards (Nepal, Bhutan) + "more coming soon" note.

| Verdict | Note |
|---------|------|
| ✅ Honest scope | Better than overpromising |
| ⚠️ "More coming soon: Vietnam, Laos, Cambodia" | Reads as roadmap rather than confidence. Either drop it or rephrase: "Currently designing trips for Nepal and Bhutan. Vietnam and Laos in 2027." |
| ⚠️ Position | Fine where it is — but if Nepal/Bhutan is your *whole product*, consider whether this section is doing real work or just filling space. |

### 6.8 Why NOMA

**Current:** 4 cards (Local Guides, Small Groups, Customizable, Responsible).

| Verdict | Note |
|---------|------|
| ❌ Generic | "Local Expert Guides", "Small Group Sizes", "Fully Customisable", "Responsible Travel" — these are claims every Himalayan operator makes. None differentiate NOMA. |
| ❌ Position (7th block) | Move up — should be #3, right after Founder |
| ⚠️ "Maximum 12 travellers" | Inconsistent with consultative single-party model. Are you also doing small-group fixed-departure trips? Clarify or remove. |

**Rewrite (suggested):**

| Old | New |
|-----|-----|
| Local Expert Guides | **You'll know the operators by name.** Not "trusted partners" — actual relationships built over 4 months on the ground. |
| Small Group Sizes | **Designed for you, not for 12 strangers.** Every trip is a custom party of one to twelve people — yours. |
| Fully Customisable | **No template, no upsell.** Each itinerary is built from scratch around your pace, interests, and risk tolerance. |
| Responsible Travel | **Money stays in the village.** I work directly with local outfitters — no Western middleman taking a 30% cut. |

Notice: each one now contains a specific, falsifiable claim. That's what differentiates.

### 6.9 Footer

**Current:** 4-column, dark charcoal, social, copyright.

| Verdict | Note |
|---------|------|
| ✅ Restrained | Good |
| ❌ No newsletter capture | Bring it back — even if just a one-line "Field Notes" inline form |
| ❌ No trust bar | Add associations/certifications row |
| ⚠️ "Coming Soon: Vietnam, Laos" | Same issue as 6.7 |
| ⚠️ No recent blog teasers | If you're writing content, surface the 3 most recent posts in the footer for SEO + nurture |
| ⚠️ Phone number in plain text | `+1 215 681 9267` — fine, but should be `tel:` linked |

### 6.10 Floating Calendly Button

| Verdict | Note |
|---------|------|
| ✅ Persistent CTA | Good conversion mechanic |
| ⚠️ Same copy as in-page CTAs | This is a 6th instance of "Book a Free Call." Consider contextual rotation: "Talk to Kai →" / "30-min call →" |
| ⚠️ No hide-on-scroll-up behavior | Optional: hide while scrolling down, show on scroll up — gets out of reader's way |
| ⚠️ Mobile only bottom-6 right-6 | On mobile this overlaps with iOS Safari's bottom bar. Add `pb-safe`. |

---

## 7. Page order rebuild

### 7.1 Current order

1. Hero
2. Parallax: Nepal
3. Journey Buckets (with embedded carousel + consulting CTA)
4. Parallax: Poon Hill
5. Founder
6. Parallax: Bhutan
7. Destinations
8. Why NOMA
9. Footer

### 7.2 Proposed order

1. **Hero** *(rewritten — see §8)*
2. **Founder** *(promoted; with 60s video added)*
3. **Why NOMA** *(rewritten with specific claims, promoted)*
4. **Social proof — testimonials** *(NEW)*
5. *Parallax: Bhutan* *(single, kept)*
6. **Sample Itinerary** *(NEW)*
7. **Journey Buckets**
8. **Travel Photo Carousel** *(promoted to standalone section)*
9. **Destinations**
10. **Field Notes newsletter signup** *(NEW)*
11. **FAQ** *(NEW)*
12. **Final CTA banner** — *"Ready to plan something uncommon? Talk to Kai →"*
13. **Footer** (with newsletter form retained)

**Logic of the order:** trust → proof → tangibility → exploration → nurture → close. This is how a $5k+ travel purchase actually happens in someone's head.

---

## 8. Copy rewrites

### 8.1 Hero — three drafts

**Draft A (founder-led, recommended):**
> *Eyebrow:* `Nepal · Bhutan · Custom`
> *H1:* **Himalayan trips, designed by someone who actually lived there.**
> *Sub:* I'm Kai. I spent four months in Nepal building real relationships with local operators. No middlemen, no packaged itineraries, no upsells. Just trips that fit you.
> *Primary CTA:* `Talk to Kai →` (Calendly)
> *Secondary (text link):* `or see what a trip looks like ↓`

**Draft B (outcome-led):**
> *Eyebrow:* `Boutique consulting · Nepal · Bhutan`
> *H1:* **The trip you can't book on Expedia.**
> *Sub:* Custom Himalayan journeys, planned one-on-one by a founder who's been on the ground — not a call center.
> *Primary CTA:* `Plan my trip →` (Calendly)
> *Secondary:* `or browse the kinds of trips I design ↓`

**Draft C (provocative, riskier):**
> *Eyebrow:* `Nepal · Bhutan`
> *H1:* **Stop trying to plan Nepal on TripAdvisor.**
> *Sub:* I lived there for four months. I know which operators show up, which helicopters are worth it, and which "boutique" hotels are actually boutique. Let me build your trip.
> *Primary CTA:* `Book a 30-min call →`
> *Secondary:* `or read my field notes ↓`

**My pick:** A. It centers the differentiator (Kai's lived experience) and the value (no middlemen). B is also strong. C is funnier but riskier — only use if your audience leans younger / more contrarian.

### 8.2 Tagline

**Current:** *"Explore the Uncommon"*

This is fine. It's a little generic but it's earned its place. Don't change it.

### 8.3 Consulting CTA section

**Current:** *"Personalized travel consulting"*

**Rewrite:**
> **Eyebrow:** `How it works`
> **H2:** A trip, designed in three conversations.
> **Body:** Most trips I build come together in about three calls over two weeks. First call: where you're going, who's coming, what you actually want out of it. I send back a custom proposal. Second call: we shape it. Third call: we book it. Then I stay on call through the trip.
> **CTA:** `Start with the first call →`

That's now a *process* description, not a slogan. People convert on processes.

### 8.4 Floating button microcopy

**Current:** `Book a Free Call`

**Rotation options (pick one, or rotate by section context):**
- `Talk to Kai →`
- `30-min call →`
- `Plan my trip →`

`Talk to Kai →` is my recommendation. It's personal, low-stakes, makes it about him not the funnel.

### 8.5 Hero location pill

**Current:** `NEPAL · BHUTAN · SOUTHEAST ASIA`

Southeast Asia is aspirational (you said "expansion planned"). Promising what you don't deliver is a small but real trust leak.

**Rewrite:** `NEPAL · BHUTAN · DESIGNED BY HAND`

Or just `NEPAL · BHUTAN`. Add Southeast Asia when you actually offer it.

---

## 9. New sections to ship

Concrete specs for what to add. In priority order.

### 9.1 Social proof block

**Position:** After Founder, before Bhutan parallax.

**Layout:** 3-column grid on desktop, 1-col stacked on mobile. Each card = liquid glass, photo (small circular, 56px), quote in serif italic, name + city + trip in mono eyebrow underneath.

**Example structure:**
```
"Kai built us a 12-day trip through Bhutan
 that felt like he was reading our minds.
 Two helicopter transfers we'd never have
 thought of saved us a full day."

— S. RODRIGUEZ · BROOKLYN · BHUTAN 2026
```

**If you have zero testimonials:** ship the block with two slots populated by people you've planned trips for (even friends) and one labeled `Yours next →` with the Calendly link. **Use real first name + last initial only — never a fake quote.**

### 9.2 Sample Itinerary section

**Position:** After Bhutan parallax, before Journey Buckets.

**Layout:** horizontal scroll card track on mobile, 3-up grid on desktop. 10 cards, one per day. Each card: thumbnail photo, "Day N · Place", 1-sentence summary.

Title: **"What a Kai-designed trip actually looks like."**

Below it: link to a `/sample-itineraries` page with 2–3 full sample trips and a "Want one like this? Talk to Kai →" CTA.

### 9.3 FAQ

**Position:** After Photo Carousel.

**Component:** shadcn `Accordion`, single-expand mode.

**Initial content:** the 8 questions in §4.3. Write each answer in Kai's voice, 2–4 sentences.

### 9.4 "Field Notes from Nepal" newsletter

**Position:** Between Destinations and FAQ.

**Layout:** liquid glass panel, full-width inside container. Left: short pitch + 3 bullets ("Best operators, biggest mistakes, real costs"). Right: email + first-name form.

**Tech:** Resend audience or ConvertKit form. Server action with Zod validation. Confirmation email = first real "Field Note" or a welcome PDF.

**Microcopy:**
> **Free field notes from Nepal.**
> A 12-page PDF of my honest notebook: best operators, biggest mistakes, and the things every blog gets wrong. Plus one email every two weeks with new photos and a story.
>
> `[email]` `[first name]` `Send it →`
>
> *No spam. Unsubscribe in one click. ~2 emails/month.*

### 9.5 Final CTA banner

**Position:** Above footer.

**Layout:** dark liquid glass (`.liquid-glass-dark`), full-bleed, single h2 + button.

**Copy:**
> **Ready to plan something uncommon?**
> Start with a free 30-minute call. We'll know within 10 minutes if we're a fit.
> `Talk to Kai →`

This is the **closer**. The final "if you've read this far, the only question is whether to click."

---

## 10. Mobile-specific issues

The spec implies desktop-first design with mobile concessions. For luxury travel, **mobile is now 60%+ of inbound**. Reverse the priority.

| Issue | Fix |
|-------|-----|
| Journey buckets hover-only | Add tap-affordance chevron; default-open the first bucket so the pattern is visible |
| Carousel images set to `object-contain` on mobile | Causes letterboxing. Use `object-cover` with focal-point hints; explicitly crop portraits in a portrait container |
| 4+ Calendly buttons | On mobile this is overwhelming. Cut to: hero, founder, final CTA, floating |
| Floating button + iOS Safari bar | Use `env(safe-area-inset-bottom)` so it sits above the Safari URL bar |
| Hero h1 at `text-4xl` on mobile | 36px is small for a hero. Bump to `text-5xl` (48px) at 360px+ |
| No tap-to-call on phone number | Footer `+1 215 681 9267` should be `<a href="tel:+12156819267">` |
| Mobile nav: "Book a Trip" inside hamburger? | Spec says outside — confirm. The Calendly CTA must be one tap away. |
| Parallax sections on mobile | Mobile users feel the scroll cost more. Cutting the parallax count (§3.5) helps mobile most. |

---

## 11. Performance & technical

These won't immediately hit conversion but they will once you scale traffic.

### 11.1 Likely LCP problem

Hero video + 3 large parallax JPGs + 10-image carousel + Calendly script + Framer Motion = a heavy first paint. The video is probably your LCP element.

**Fixes:**
- Use a **poster image** for the hero video (already shown until video loads — and on slow connections, *never replaced*).
- `preload="metadata"` on the video, not `auto`.
- `<link rel="preload" as="image" href="/hero/poster.jpg" fetchpriority="high">` in `<head>`.
- Defer Calendly script load until first user interaction (current loads on layout).
- Lazy-load below-the-fold images (`loading="lazy"` — your spec uses `priority` on founder/carousel; that's fine, just don't `priority` everything).

### 11.2 CLS risk

Founder banner has fixed dimensions (good). Carousel `object-contain` with variable image aspect ratios may shift on swap. Pin a container `aspect-ratio` and let images letterbox inside it.

### 11.3 JS bundle

Framer Motion is ~50KB gz. You're using it broadly. Consider:
- For the simplest fade-up motions (ScrollReveal), CSS `@keyframes` + `IntersectionObserver` is 1KB.
- Keep Framer for the parallax SectionTransition where it actually earns its weight.

### 11.4 Image strategy

You note `unoptimized` is on gallery and transition images "for dev reliability." For prod: turn this off. Use Next.js Image with proper `sizes` attribute and the Vercel image optimization will save you 60–80% on bandwidth.

### 11.5 Calendly script

The Calendly widget script is heavy and loads on every page. Lazy-load it: only attach when a Calendly CTA is hovered or first scrolls into view. Saves ~150KB on initial load.

### 11.6 Recommended targets

| Metric | Target |
|--------|--------|
| LCP | < 2.5s on Slow 4G |
| CLS | < 0.1 |
| Total transfer (homepage, first load) | < 1.5MB |
| Lighthouse Performance | ≥ 85 mobile, ≥ 95 desktop |

Run a Lighthouse audit before and after these changes. Mobile is where the gains will be most visible.

---

## 12. Conversion infrastructure

This is what's missing from a "marketing funnel" perspective — and what makes the difference between a beautiful brochure and a system.

### 12.1 Analytics — non-negotiable

**Install today:**
- **PostHog** (free tier, 1M events/mo) — event tracking + session replays. Watching one real user scroll through your site teaches you more than any audit including this one.
- **Vercel Analytics** — for page-level metrics.

**Events to tag immediately:**
- `cta_clicked` with props: `{location: 'hero' | 'founder' | 'floating' | 'final', label: string}`
- `calendly_opened`
- `calendly_booked` (via Calendly webhook → PostHog)
- `journey_bucket_opened` with `bucket: string`
- `carousel_advanced` (manual vs auto)
- `newsletter_submitted`
- `scroll_depth_25/50/75/100`
- `video_played` (founder video)

### 12.2 A/B testing

PostHog has free feature flags + A/B tests. First three tests to run, in order:

1. **Hero headline** — current "Discover the World's Most Sacred Journeys" vs. Draft A from §8.1.
2. **Page order** — current vs. proposed §7.2.
3. **Floating CTA copy** — "Book a Free Call" vs. "Talk to Kai →".

Wait for ~300 sessions per variant for any conclusion to be meaningful.

### 12.3 Retargeting pixels

Install **Meta Pixel** + **Google Ads tag** even if you're not running ads yet. Once you do, you'll have weeks of audience already collected. Forgetting this is the most common mistake I see early-stage founders make.

### 12.4 Email infrastructure

- **Resend** for transactional (Calendly confirmations, newsletter welcomes).
- **ConvertKit** or **Beehiiv** for the Field Notes newsletter (free tier covers your first 1k subscribers).
- Set up **DKIM + SPF + DMARC** on `nomatravel.com` (or whatever the domain is) before sending anything from the domain.

### 12.5 CRM (start simple)

You don't need Salesforce. You need:
- A **Notion or Airtable** "Leads" board with stages: New → Called → Proposing → Booked → Trip Done → Repeat
- Calendly webhook → Notion via Zapier (free tier).
- Calendar reminders for follow-ups.

When this maxes out, you'll know — and that's the moment you become a customer of the agentic platform from the previous spec. (Yes, this is the dogfood loop.)

### 12.6 Calendly intake form — add 3 questions

When you set up the Calendly event, add these required fields:

1. **What destination(s) are you considering?** (text)
2. **When are you hoping to travel?** (text — "I'm flexible" is fine)
3. **Approximate budget per person, all-in?** (single-select: `<$3k` / `$3-7k` / `$7-15k` / `$15k+` / `Not sure yet`)

This pre-qualifies every call and lets you walk in already knowing the shape of the conversation.

### 12.7 Heatmap (optional, after PostHog session replays prove out)

If session replays aren't enough, layer **Microsoft Clarity** (free) for scroll heatmaps and rage-click detection. Free, no cost reason not to.

---

## 13. Accessibility — close the gaps

Your own spec acknowledges these (§13.2). Close them now while the codebase is small — it gets exponentially harder later.

| Gap | Fix |
|-----|-----|
| Hero video lacks `aria-label` + decorative `aria-hidden` | Add. Video should not be announced to screen readers. |
| Journey popup lacks `aria-expanded` / `aria-controls` | Pair the toggle button with the popup via these attributes |
| Mobile nav lacks `aria-expanded` on toggle | Trivial fix |
| Carousel dots lack `aria-current` and `aria-label="Slide N of 10"` | Add |
| Glass buttons lack `:focus-visible` styles | Add ring-2 ring-earth/60 ring-offset-2 ring-offset-cream on `:focus-visible` |
| Contact form lacks `aria-invalid` and `aria-describedby` for errors | RHF helpers handle this if you wire them |
| Color contrast: forest text on cream | Check WCAG AA — forest (#2D4A3E) on cream (#F5F0E8) computes to ~9.5:1. Pass. |
| Color contrast: earth gold on cream | #8B6914 on #F5F0E8 = ~6.2:1 normal text — passes AA. Pill labels at 11px are *below* large-text threshold; double-check. |
| Tab order through Journey Buckets | Each bucket must be a `<button>`, focusable, with Enter/Space toggling |

Run **axe DevTools** (Chrome extension, free) on each page. Aim for zero violations.

---

## 14. The 14-day fix plan

Pick this up Monday morning. None of it requires redesign — just execution against this doc.

### Day 1–2 — Copy
- [ ] Rewrite hero (Draft A from §8.1)
- [ ] Rewrite Why NOMA cards (§6.8)
- [ ] Add sub-headline below hero h1
- [ ] Tighten location pill (drop Southeast Asia until you have it)

### Day 3–4 — Structure
- [ ] Reorder homepage (§7.2)
- [ ] Cut two of three parallax transitions (§3.5)
- [ ] Promote photo carousel out of Journey Buckets to standalone section

### Day 5–6 — Social proof
- [ ] Get three testimonials (text or video, doesn't matter)
- [ ] Build Social Proof component
- [ ] Place after Founder section

### Day 7 — Founder upgrade
- [ ] Shoot a 60–90 second iPhone video of yourself talking to camera. Two takes. Pick one. Don't edit.
- [ ] Replace founder card banner with autoplay-muted video

### Day 8–9 — Micro-conversion
- [ ] Write the Field Notes PDF (12 pages, your honest Nepal notebook)
- [ ] Build newsletter signup component
- [ ] Connect to Resend or ConvertKit
- [ ] Place mid-page

### Day 10 — Sample Itinerary
- [ ] Pick one sample trip
- [ ] Write 10-day card content
- [ ] Build the section (horizontal scroll on mobile, grid on desktop)

### Day 11 — FAQ
- [ ] Write 8 FAQ answers in your voice
- [ ] Build accordion section

### Day 12 — Final CTA + closing polish
- [ ] Build final CTA banner above footer
- [ ] Fix the "Book a Trip → /tours" mismatch
- [ ] Add `aria-*` accessibility fixes
- [ ] Add `:focus-visible` styles to glass buttons

### Day 13 — Analytics
- [ ] Install PostHog
- [ ] Tag all CTA clicks
- [ ] Set up Calendly → PostHog webhook
- [ ] Install Meta Pixel + Google Ads tag

### Day 14 — QA + ship
- [ ] Lighthouse audit on mobile + desktop
- [ ] axe DevTools pass
- [ ] Cross-browser check (Safari, Chrome, Firefox)
- [ ] Real-device check (iPhone, mid-range Android)
- [ ] Ship.

**End of day 14:** you have a site that converts ~2x better than what's live today. No new design. Just execution.

---

## 15. The 90-day growth plan

After the 14-day fix:

### Weeks 3–6
- **Content engine:** publish one Field Notes blog post per week. Real stories from your time in Nepal. SEO + nurture content + retargeting fuel.
- **First A/B test:** hero headline (current vs. Draft A). Run for 4 weeks at minimum.
- **First 5 sample itineraries** published as standalone pages — SEO long-tail magnets.

### Weeks 7–10
- **Founder video (long form):** 5-minute video of Kai talking about *why he started NOMA*. Embedded on About page; teaser clip on homepage.
- **Press + partnerships:** pitch one travel publication. Even "Travel + Leisure A-List" newcomer profiles are reachable for first-year advisors with a real story.
- **Second A/B test:** page order (current vs. proposed).

### Weeks 11–13
- **Retargeting ads live** on Meta + Google. Audience: 30-day site visitors who scrolled > 50% but didn't book. Creative: founder video + Field Notes lead magnet.
- **Referral mechanic:** give past clients a $250 credit for referrals that book. Notion-tracked.
- **Begin a small group fixed-departure trip** *(only if it matches strategy)* — one annual Bhutan trip with 6 spots, marketed as "Travel with Kai." Highest LTV play possible: it converts the consultative funnel into a higher-margin product.

### End of 90 days, target state:
- **3x** Calendly bookings per week vs. day-1 baseline
- **300+** Field Notes subscribers
- **5–10** five-star testimonials live on the site
- **1** retargeting audience seeded and running
- **1** published case study / sample itinerary ranking on Google for at least one long-tail term
- **Conversion data** for at least 2 A/B tests with statistical significance

---

## Appendix A — The single most important thing in this doc

If you do nothing else from this document, do this:

**Put Kai in the hero.**

Not as a static photo. As the headline. As the first thing a visitor sees. The fact that you (or Kai) personally lived in Nepal for 4 months, went to Wharton, built real relationships with operators, photographs everything yourself, and design every trip personally — **that is the only thing on this site that another travel advisor cannot copy by Monday.**

Everything else — the liquid glass, the journey buckets, the gold accent, the parallax — competitors can clone in two weeks. Your founder story cannot be cloned. So lead with it.

The current hero is a beautiful piece of generic. Replace it with a beautiful piece of you.

---

## Appendix B — Things I deliberately did not recommend

For honesty's sake, here are some standard "conversion optimization" moves I considered and rejected for your specific case:

- **Live chat widget popup** — too high-pressure for this segment. The async "email Kai" promise is better.
- **Countdown timers / scarcity ("only 3 spots left in 2026!")** — false urgency. Will damage premium positioning.
- **Exit-intent modal with discount** — you don't compete on price. Don't.
- **Pricing calculator / "Get instant quote"** — wrong for consultative. Conversation IS the product.
- **Trust badge clutter ("Best of 2026 Travel!")** — fake unless real. Use one row, real associations only.
- **Auto-playing sound on video** — never.
- **Sticky header bar with "Limited 2026 trips!" announcement** — same as scarcity timer, no.
- **Pop-up newsletter modal on entry** — kills bounce metrics, fails the brand. Inline only.

The reason a site like Black Tomato's or GeoEx's homepage doesn't have these is the same reason yours shouldn't.

---

*Built with attention. Ship in pieces, measure each one, keep what works.*
