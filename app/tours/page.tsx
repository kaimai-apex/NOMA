import type { Metadata } from "next";
import { JourneyBanner } from "@/components/tours/JourneyBanner";
import { ConsultingCta } from "@/components/tours/ConsultingCta";

export const metadata: Metadata = {
  title: "Journeys",
  description:
    "Explore Nepal and Bhutan by journey type. Trekking, culture, safari, adventure, and more. Personalized consulting with Kai Mai.",
};

export default function ToursPage() {
  return (
    <div className="bg-cream pt-24 pb-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <header className="mb-12 max-w-3xl">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-earth">
            Our Journeys
          </p>
          <h1 className="font-serif text-4xl font-bold text-charcoal md:text-5xl">
            What kind of trip are you looking for?
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-slate">
            Hover a journey type to see examples. Kai Mai offers personalized consulting to find
            the right pace, region, and season.
          </p>
        </header>

        <JourneyBanner />

        <div className="mt-10">
          <ConsultingCta />
        </div>
      </div>
    </div>
  );
}
