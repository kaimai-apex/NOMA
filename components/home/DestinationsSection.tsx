import Link from "next/link";
import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { LiquidSection } from "@/components/shared/LiquidSection";
import { MEDIA } from "@/lib/media";

const destinations = [
  {
    href: "/destinations/nepal",
    name: "Nepal",
    tagline: "The Roof of the World",
    image: MEDIA.destinations.nepal,
  },
  {
    href: "/destinations/bhutan",
    name: "Bhutan",
    tagline: "The Last Shangri-La",
    image: MEDIA.destinations.bhutan,
  },
];

export function DestinationsSection() {
  return (
    <LiquidSection tone="cream">
      <ScrollReveal>
        <SectionHeader label="Destinations" title="Where Will You Go?" pill />
      </ScrollReveal>
      <div className="grid gap-6 lg:grid-cols-2">
        {destinations.map((dest, i) => (
          <ScrollReveal key={dest.href} delay={0.06 + i * 0.08}>
            <Link
              href={dest.href}
              className="liquid-glass group block overflow-hidden rounded-2xl transition-all duration-500"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={dest.image}
                  alt={dest.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/25 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8">
                  <h3 className="font-serif text-3xl font-bold text-white md:text-4xl">
                    {dest.name}
                  </h3>
                  <p className="mt-1 text-cream/85">{dest.tagline}</p>
                  <span className="mt-4 inline-block rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur-md transition group-hover:bg-white/20">
                    → Explore {dest.name}
                  </span>
                </div>
              </div>
            </Link>
          </ScrollReveal>
        ))}
      </div>
      <ScrollReveal delay={0.16}>
        <p className="coord mt-10 text-center text-xs tracking-[0.15em] text-slate">
          Currently designing trips for Nepal and Bhutan. Vietnam and Laos in 2027.
        </p>
      </ScrollReveal>
    </LiquidSection>
  );
}
