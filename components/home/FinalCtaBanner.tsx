"use client";

import { openCalendlyPopup } from "@/components/shared/CalendlyEmbed";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { LiquidSection } from "@/components/shared/LiquidSection";

export function FinalCtaBanner() {
  return (
    <LiquidSection tone="dark" className="py-24 lg:py-32">
      <ScrollReveal>
        <div className="liquid-glass-dark mx-auto max-w-2xl rounded-3xl p-10 text-center md:p-14">
          <h2 className="relative z-10 font-serif text-3xl font-bold text-cream md:text-4xl">
            Ready to plan something uncommon?
          </h2>
          <p className="relative z-10 mt-4 text-lg text-cream/80">
            Start with a free 30-minute call. We&apos;ll know within 10 minutes if we&apos;re a fit.
          </p>
          <ul className="relative z-10 mx-auto mt-6 max-w-md space-y-2 text-left text-sm text-cream/75">
            <li className="flex items-start gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-earth" />
              Where you&apos;re thinking, when, and who&apos;s coming
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-earth" />
              What kind of trip fits you — not what fits everyone
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-earth" />
              Realistic budget and timeline. No pitch, no obligation.
            </li>
          </ul>
          <button
            type="button"
            onClick={openCalendlyPopup}
            className="glass-button-earth relative z-10 mt-8 inline-flex items-center gap-2 rounded-full px-8 py-3 text-base font-bold shadow-glow-earth"
          >
            Talk to Kai →
          </button>
        </div>
      </ScrollReveal>
    </LiquidSection>
  );
}
