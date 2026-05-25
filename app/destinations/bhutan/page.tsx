import type { Metadata } from "next";
import Link from "next/link";
import { JourneyBucketCard } from "@/components/tours/JourneyBucketCard";
import { ConsultingCta } from "@/components/tours/ConsultingCta";
import { JOURNEY_BUCKETS } from "@/lib/journey-buckets";

export const metadata: Metadata = {
  title: "Bhutan",
  description: "Discover Bhutan — the Last Shangri-La. Culture, monasteries, and Gross National Happiness.",
};

const facts = [
  { label: "Capital", value: "Thimphu" },
  { label: "Currency", value: "Ngultrum (BTN)" },
  { label: "Language", value: "Dzongkha" },
  { label: "Timezone", value: "UTC+6" },
  { label: "Best Months", value: "Mar–May, Sep–Nov" },
];

const bhutanBuckets = JOURNEY_BUCKETS.filter((b) =>
  b.destinations.some((d) => d === "Bhutan")
);

export default function BhutanPage() {
  return (
    <>
      <section className="relative bg-forest py-24 pt-32">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h1 className="font-serif text-4xl font-bold text-white md:text-5xl">Bhutan</h1>
          <p className="mt-3 text-lg text-cream/90">The Last Shangri-La</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="mb-8 rounded-lg border border-earth/30 bg-earth/5 p-6">
          <p className="text-sm font-semibold text-earth">Sustainable Development Fee (SDF)</p>
          <p className="mt-2 text-slate">
            Bhutan charges a Sustainable Development Fee that supports free healthcare, education,
            and environmental conservation. We&apos;ll walk you through what&apos;s included on a call; no fixed pricing listed here.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <p className="text-lg leading-relaxed text-slate">
              Nestled in the eastern Himalayas, Bhutan is a kingdom unlike any other. With a philosophy
              of Gross National Happiness over GDP, it has preserved its culture, environment, and way of life
              while welcoming thoughtful travellers.
            </p>
            <p className="text-lg leading-relaxed text-slate">
              From the cliff-hanging Tiger&apos;s Nest monastery to the majestic Punakha Dzong, every corner
              of Bhutan tells a story of spirituality, tradition, and natural beauty.
            </p>
          </div>

          <aside className="rounded-xl bg-white p-6 shadow-sm">
            <h3 className="font-serif text-xl">Quick Facts</h3>
            <dl className="mt-4 space-y-3">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate">{f.label}</dt>
                  <dd className="font-medium text-charcoal">{f.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>

        <section className="mt-16">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-serif text-2xl">Journey types in Bhutan</h2>
            <Link href="/tours/cultural-immersion" className="text-sm font-semibold text-forest hover:text-earth">
              Cultural immersion →
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {bhutanBuckets.map((bucket) => (
              <JourneyBucketCard key={bucket.slug} bucket={bucket} />
            ))}
          </div>
        </section>

        <div className="mt-12">
          <ConsultingCta variant="inline" />
        </div>
      </div>
    </>
  );
}
