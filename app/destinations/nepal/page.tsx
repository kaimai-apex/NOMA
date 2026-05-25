import type { Metadata } from "next";
import { JourneyBucketCard } from "@/components/tours/JourneyBucketCard";
import { ConsultingCta } from "@/components/tours/ConsultingCta";
import { JOURNEY_BUCKETS } from "@/lib/journey-buckets";

export const metadata: Metadata = {
  title: "Nepal",
  description: "Discover Nepal — the Roof of the World. Trekking, culture, and Himalayan adventures.",
};

const facts = [
  { label: "Capital", value: "Kathmandu" },
  { label: "Currency", value: "Nepalese Rupee (NPR)" },
  { label: "Language", value: "Nepali" },
  { label: "Timezone", value: "UTC+5:45" },
  { label: "Best Months", value: "Mar–May, Sep–Nov" },
];

const nepalBuckets = JOURNEY_BUCKETS.filter((b) =>
  b.destinations.some((d) => d === "Nepal")
);

export default function NepalPage() {
  return (
    <>
      <section className="relative bg-forest py-24 pt-32">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h1 className="font-serif text-4xl font-bold text-white md:text-5xl">Nepal</h1>
          <p className="mt-3 text-lg text-cream/90">The Roof of the World</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <p className="text-lg leading-relaxed text-slate">
              Nepal is a land of extraordinary contrasts, from the steamy jungles of the Terai to the
              icy summits of the Himalayas. Home to Mount Everest and eight of the world&apos;s fourteen
              8,000-metre peaks, it draws trekkers, climbers, and spiritual seekers from every corner of the globe.
            </p>
            <p className="text-lg leading-relaxed text-slate">
              Beyond the mountains, discover ancient Hindu and Buddhist temples in Kathmandu Valley,
              wildlife safaris in Chitwan National Park, and the legendary hospitality of the Sherpa people
              in the Khumbu region.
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
          <h2 className="mb-6 font-serif text-2xl">Journey types in Nepal</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {nepalBuckets.map((bucket) => (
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
