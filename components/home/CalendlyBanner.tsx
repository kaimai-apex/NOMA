"use client";

import { openCalendlyPopup } from "@/components/shared/CalendlyEmbed";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { LiquidSection } from "@/components/shared/LiquidSection";

export function CalendlyBanner() {
  return (
    <LiquidSection tone="dark" className="py-24 lg:py-32">
      <ScrollReveal>
        <div className="liquid-glass-dark mx-auto max-w-2xl rounded-3xl p-10 text-center md:p-14">
          <p className="coord relative z-10 text-xs tracking-[0.15em] text-cream/60">Free Consultation</p>
          <h2 className="relative z-10 mt-3 font-serif text-3xl font-bold text-cream md:text-4xl">
            Not Sure Where to Start?
          </h2>
          <p className="relative z-10 mt-4 text-lg text-cream/80">
            Kai Mai offers personalized travel consulting. Book a free call and we&apos;ll figure out what&apos;s best for you together.
          </p>
          <button
            type="button"
            onClick={openCalendlyPopup}
            className="glass-button-earth relative z-10 mt-8 inline-flex items-center gap-2 rounded-full px-8 py-3 text-base font-bold shadow-glow-earth"
          >
            Book a Free Call
          </button>
        </div>
      </ScrollReveal>
    </LiquidSection>
  );
}
