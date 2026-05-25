"use client";

import Image from "next/image";
import Link from "next/link";
import { openCalendlyPopup } from "@/components/shared/CalendlyEmbed";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { LiquidSection } from "@/components/shared/LiquidSection";
import { SAMPLE_ITINERARY } from "@/lib/sample-itinerary";

function CalendlyLinkButton() {
  return (
    <button
      type="button"
      onClick={openCalendlyPopup}
      className="glass-button-earth inline-flex rounded-full px-7 py-3 text-sm font-bold shadow-glow-earth"
    >
      Want one like this? Talk to Kai →
    </button>
  );
}

export function SampleItinerarySection() {
  return (
    <LiquidSection tone="cream">
      <ScrollReveal>
        <SectionHeader
          label="Sample trip"
          title={SAMPLE_ITINERARY.subtitle}
          description={`${SAMPLE_ITINERARY.title}. ${SAMPLE_ITINERARY.budgetNote}.`}
          pill
        />
      </ScrollReveal>

      <ScrollReveal delay={0.08}>
        <div className="flex gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-3 xl:grid-cols-5">
          {SAMPLE_ITINERARY.days.map((day) => (
            <div
              key={day.day}
              className="liquid-glass w-[260px] shrink-0 overflow-hidden rounded-2xl md:w-auto"
            >
              <div className="relative aspect-[4/3] bg-mist">
                <Image
                  src={day.image}
                  alt={`Day ${day.day}, ${day.place}: ${day.summary}`}
                  fill
                  className="object-cover"
                  sizes="260px"
                />
              </div>
              <div className="p-4">
                <p className="coord text-[11px] tracking-[0.12em] text-earth">
                  Day {day.day} · {day.place}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate">{day.summary}</p>
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.16}>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <CalendlyLinkButton />
          <Link
            href="/tours"
            className="glass-button-outline inline-flex rounded-full px-7 py-3 text-sm font-bold"
          >
            Browse journey types →
          </Link>
        </div>
      </ScrollReveal>
    </LiquidSection>
  );
}
