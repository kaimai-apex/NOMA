"use client";

import { HeroBackground } from "@/components/home/HeroBackground";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { openCalendlyPopup } from "@/components/shared/CalendlyEmbed";

export function HeroSection() {
  return (
    <section className="relative flex h-screen min-h-[600px] flex-col overflow-hidden">
      <HeroBackground />

      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-5 pb-10 pt-24 text-center">
        <ScrollReveal>
          <div className="glass-pill-hero inline-flex items-center gap-3 rounded-full px-6 py-3 md:px-8 md:py-4">
            <span className="relative flex h-2.5 w-2.5 md:h-3 md:w-3">
              <span className="absolute inline-flex h-full w-full animate-ping bg-earth opacity-50" />
              <span className="relative inline-flex h-full w-full rounded-full bg-earth" />
            </span>
            <span className="coord text-sm font-semibold tracking-[0.18em] text-forest md:text-base md:tracking-[0.22em]">
              Nepal · Bhutan · Designed by hand
            </span>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.06}>
          <h1 className="mt-5 font-serif text-balance text-4xl font-bold leading-[1.08] tracking-tight text-charcoal sm:text-5xl md:text-6xl">
            Discover the World&apos;s{" "}
            <span className="text-earth">Most Sacred Journeys</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate md:text-xl">
            I&apos;m Kai. I spent four months in Nepal building real relationships with local
            operators. No middlemen, no packaged itineraries, no upsells. Just trips that fit you.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.12}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4">
            <button
              type="button"
              onClick={openCalendlyPopup}
              className="glass-button-earth inline-flex items-center gap-2 rounded-full px-10 py-4 text-base font-bold shadow-glow-earth md:text-lg"
            >
              Talk to Kai →
            </button>
            <a
              href="#featured-tours"
              className="text-sm font-medium text-slate transition hover:text-forest"
            >
              or see what a trip looks like ↓
            </a>
          </div>
        </ScrollReveal>
      </div>

      <div className="flex justify-center pb-8">
        <a
          href="#featured-tours"
          className="glass-pill-hero group flex items-center gap-2.5 rounded-full px-5 py-2.5 transition hover:shadow-glow-forest"
        >
          <span className="text-sm font-medium text-slate transition group-hover:text-forest">
            Explore our journeys
          </span>
          <span className="flex h-5 w-5 items-center justify-center border border-forest/25">
            <svg
              width="10"
              height="10"
              viewBox="0 0 10 10"
              fill="none"
              className="animate-bounce text-forest"
              aria-hidden="true"
            >
              <path
                d="M5 1v8M1.5 5.5l3.5 3.5 3.5-3.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </a>
      </div>
    </section>
  );
}
