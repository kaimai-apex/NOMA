import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { MEDIA } from "@/lib/media";

export const metadata: Metadata = {
  title: "Destinations",
  description: "Explore Nepal, Bhutan and upcoming Southeast Asia destinations with NOMA TRAVEL.",
};

const destinations = [
  {
    href: "/destinations/nepal",
    name: "Nepal",
    tagline: "The Roof of the World",
    description: "Home to eight of the world's fourteen highest peaks, ancient temples, and warm Sherpa hospitality.",
    image: MEDIA.destinations.nepal,
  },
  {
    href: "/destinations/bhutan",
    name: "Bhutan",
    tagline: "The Last Shangri-La",
    description: "A kingdom where happiness is measured, monasteries cling to cliffs, and tradition thrives.",
    image: MEDIA.destinations.bhutan,
  },
];

export default function DestinationsPage() {
  return (
    <div className="bg-cream pt-24 pb-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <h1 className="font-serif text-4xl md:text-5xl">Destinations</h1>
        <p className="mt-4 max-w-2xl text-lg text-slate">
          From the towering Himalayas to the mystical kingdom of Bhutan — discover our curated destinations.
        </p>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {destinations.map((dest) => (
            <Link key={dest.href} href={dest.href} className="group overflow-hidden rounded-xl bg-white shadow-sm">
              <div className="relative aspect-[16/9]">
                <Image src={dest.image} alt={dest.name} fill className="object-cover transition-transform group-hover:scale-105" sizes="50vw" />
              </div>
              <div className="p-6">
                <h2 className="font-serif text-2xl">{dest.name}</h2>
                <p className="text-sm text-earth">{dest.tagline}</p>
                <p className="mt-3 text-slate">{dest.description}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-forest group-hover:text-earth">
                  Explore {dest.name} →
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-16 rounded-xl border border-dashed border-slate/30 bg-white/50 p-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-slate">Coming Soon</p>
          <p className="mt-2 font-serif text-xl text-charcoal">Vietnam · Laos · Cambodia</p>
        </div>
      </div>
    </div>
  );
}
