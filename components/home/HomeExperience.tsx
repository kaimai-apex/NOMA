"use client";

import { HeroSection } from "@/components/home/HeroSection";
import { FounderSection } from "@/components/about/FounderSection";
import { WhyNoma } from "@/components/home/WhyNoma";
import { SocialProofSection } from "@/components/home/SocialProofSection";
import { SampleItinerarySection } from "@/components/home/SampleItinerarySection";
import { JourneyBuckets } from "@/components/home/JourneyBuckets";
import { TravelPhotoCarousel } from "@/components/home/TravelPhotoCarousel";
import { DestinationsSection } from "@/components/home/DestinationsSection";
import { FieldNotesSignup } from "@/components/home/FieldNotesSignup";
import { FaqSection } from "@/components/home/FaqSection";
import { FinalCtaBanner } from "@/components/home/FinalCtaBanner";
import { SectionTransition } from "@/components/shared/SectionTransition";
import { ImageBand } from "@/components/shared/ImageBand";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { LiquidSection } from "@/components/shared/LiquidSection";
import { MEDIA } from "@/lib/media";

export function HomeExperience() {
  return (
    <>
      <HeroSection />

      <FounderSection variant="compact" />

      <WhyNoma />

      <SocialProofSection />

      <SectionTransition
        src={MEDIA.destinations.bhutan}
        alt="Tiger's Nest monastery, Bhutan"
        subcaption="Bhutan"
        caption="Where I learned what trekking costs"
      />

      <SampleItinerarySection />

      <JourneyBuckets />

      <LiquidSection tone="light">
        <ScrollReveal>
          <SectionHeader
            label="From the trail"
            title="Having fun in Nepal"
            description="Real photos from my time on the ground — not stock, not staged."
            pill
          />
        </ScrollReveal>
        <ScrollReveal delay={0.08}>
          <TravelPhotoCarousel />
        </ScrollReveal>
      </LiquidSection>

      <ImageBand
        src="/gallery/poon-hill-sunrise.jpg"
        alt="Sunrise at Poon Hill, Nepal"
        caption="The first sunrise that mattered"
      />

      <DestinationsSection />

      <FieldNotesSignup />

      <FaqSection />

      <FinalCtaBanner />
    </>
  );
}
