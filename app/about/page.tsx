"use client";

import { FounderSection } from "@/components/about/FounderSection";

const values = [
  { icon: "🎯", title: "Personal", description: "Every itinerary starts with a conversation, not a catalog." },
  { icon: "🌍", title: "Local-first", description: "Deep relationships with operators and guides on the ground in Nepal and Bhutan." },
  { icon: "⭐", title: "Firsthand", description: "Trips shaped by real experience on the trail, not recycled brochures." },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-forest py-24 pt-32">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h1 className="font-serif text-4xl font-bold text-white md:text-5xl">About NOMA Travel</h1>
          <p className="mt-4 max-w-2xl text-lg text-cream/85">
            Boutique Himalayan travel, designed by someone who&apos;s actually been there.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <section className="max-w-3xl">
          <h2 className="font-serif text-3xl">Our Story</h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate">
            <p>
              NOMA Travel was founded by Kai Mai after four months living and traveling across Nepal.
              The name comes from the Tibetan word for &ldquo;nomad&rdquo;: a belief that the best
              travellers stay curious, move thoughtfully, and connect with places on a human level.
            </p>
            <p>
              We&apos;re not a mass-market tour operator. NOMA is personal travel consulting for
              Nepal and Bhutan: small groups, trusted local partners, and itineraries built around
              what you actually want to do, at a pace that works for you.
            </p>
          </div>
        </section>

        <FounderSection />

        <section className="mt-20">
          <h2 className="text-center font-serif text-3xl">What We Stand For</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="text-center">
                <span className="text-4xl">{v.icon}</span>
                <h3 className="mt-4 font-serif text-xl">{v.title}</h3>
                <p className="mt-2 text-sm text-slate">{v.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
