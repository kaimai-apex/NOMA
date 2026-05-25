"use client";

import { openCalendlyPopup } from "@/components/shared/CalendlyEmbed";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { LiquidSection } from "@/components/shared/LiquidSection";
import { FEATURED_TESTIMONIALS } from "@/lib/testimonials";

function YoursNextCard() {
  return (
    <button
      type="button"
      onClick={openCalendlyPopup}
      className="liquid-glass flex h-full min-h-[220px] flex-col items-center justify-center rounded-2xl p-8 text-center transition hover:shadow-glow-earth"
    >
      <p className="font-serif text-2xl font-bold text-forest">Yours next →</p>
      <p className="mt-3 text-sm text-slate">Start with a free 30-minute call with Kai.</p>
    </button>
  );
}

export function SocialProofSection() {
  const testimonials = FEATURED_TESTIMONIALS;
  const slots = testimonials.length >= 2 ? testimonials.slice(0, 2) : testimonials;

  return (
    <LiquidSection tone="light">
      <ScrollReveal>
        <SectionHeader
          label="Social proof"
          title="What travelers say"
          description={
            testimonials.length
              ? "Real feedback from people Kai has planned trips for."
              : "Featured traveler stories appear here after each trip. Be first."
          }
          pill
        />
      </ScrollReveal>

      <div className="grid gap-6 md:grid-cols-3">
        {slots.map((item, i) => (
          <ScrollReveal key={`${item.name}-${i}`} delay={0.04 + i * 0.06}>
            <div className="liquid-glass h-full rounded-2xl p-8">
              <blockquote className="font-serif text-lg italic leading-relaxed text-charcoal md:text-xl">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <p className="coord mt-6 text-[11px] tracking-[0.12em] text-earth">
                {item.name} · {item.location} · {item.trip}
              </p>
            </div>
          </ScrollReveal>
        ))}

        {slots.length === 0 && (
          <ScrollReveal delay={0.04}>
            <div className="liquid-glass flex h-full min-h-[220px] flex-col justify-center rounded-2xl p-8">
              <p className="font-serif text-lg italic leading-relaxed text-charcoal">
                Every trip starts with a real conversation — not a catalog page. Traveler quotes
                are added here after each journey.
              </p>
              <p className="coord mt-6 text-[11px] tracking-[0.12em] text-earth">
                NOMA TRAVEL · EARLY 2026
              </p>
            </div>
          </ScrollReveal>
        )}

        {slots.length <= 1 && (
          <ScrollReveal delay={0.1}>
            <div className="liquid-glass flex h-full min-h-[220px] flex-col justify-center rounded-2xl p-8">
              <p className="font-serif text-lg italic leading-relaxed text-charcoal">
                Planning a honeymoon, a milestone trip, or your first time in the Himalayas? Kai
                designs each itinerary from scratch around your party.
              </p>
              <p className="coord mt-6 text-[11px] tracking-[0.12em] text-earth">
                CUSTOM · NEPAL · BHUTAN
              </p>
            </div>
          </ScrollReveal>
        )}

        <ScrollReveal delay={0.16}>
          <YoursNextCard />
        </ScrollReveal>
      </div>
    </LiquidSection>
  );
}
