import Link from "next/link";
import { TourCard } from "@/components/tours/TourCard";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import type { Tour } from "@/types";

interface FeaturedToursProps {
  tours: Tour[];
}

export function FeaturedTours({ tours }: FeaturedToursProps) {
  return (
    <section id="featured-tours" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <ScrollReveal>
          <SectionHeader
            label="Curated Journeys"
            title="Our Most Popular Journeys"
            pill
          />
        </ScrollReveal>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {tours.map((tour, i) => (
            <ScrollReveal key={tour.id} delay={0.04 + i * 0.06}>
              <TourCard tour={tour} />
            </ScrollReveal>
          ))}
        </div>
        <ScrollReveal delay={0.2}>
          <div className="mt-12 text-center">
            <Link
              href="/tours"
              className="glass-button-outline inline-flex items-center gap-2 px-6 py-2.5 text-sm font-bold"
            >
              View All Tours →
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
