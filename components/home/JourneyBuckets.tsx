import Link from "next/link";
import { JourneyBanner } from "@/components/tours/JourneyBanner";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { LiquidSection } from "@/components/shared/LiquidSection";

export function JourneyBuckets() {
  return (
    <LiquidSection id="featured-tours" tone="light">
      <ScrollReveal>
        <SectionHeader
          label="Curated Journeys"
          title="Find Your Kind of Trip"
          description="Tap a journey type to explore. We'll shape the details together on a call."
          pill
        />
      </ScrollReveal>

      <ScrollReveal delay={0.08}>
        <div className="liquid-glass-panel p-6 md:p-10">
          <JourneyBanner />
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.24}>
        <div className="mt-10 text-center">
          <Link
            href="/tours"
            className="glass-button-outline inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-bold"
          >
            View All Journey Types →
          </Link>
        </div>
      </ScrollReveal>
    </LiquidSection>
  );
}
