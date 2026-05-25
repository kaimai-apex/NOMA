import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ConsultingCta } from "@/components/tours/ConsultingCta";
import { JourneyBucketCard } from "@/components/tours/JourneyBucketCard";
import {
  getAllBucketSlugs,
  getJourneyBucket,
  JOURNEY_BUCKETS,
} from "@/lib/journey-buckets";

interface BucketPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BucketPageProps): Promise<Metadata> {
  const { slug } = await params;
  const bucket = getJourneyBucket(slug);
  if (!bucket) return { title: "Journey Not Found" };
  return {
    title: bucket.title,
    description: bucket.description,
  };
}

export async function generateStaticParams() {
  return getAllBucketSlugs().map((slug) => ({ slug }));
}

export default async function BucketPage({ params }: BucketPageProps) {
  const { slug } = await params;
  const bucket = getJourneyBucket(slug);
  if (!bucket) notFound();

  const otherBuckets = JOURNEY_BUCKETS.filter((b) => b.slug !== slug);

  return (
    <div className="bg-cream pt-24 pb-20">
      <div className="mx-auto max-w-3xl px-4 lg:px-8">
        <Link href="/tours" className="text-sm font-semibold text-forest hover:text-earth">
          ← All journey types
        </Link>

        <header className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-earth">
            {bucket.destinations.join(" · ")}
          </p>
          <h1 className="mt-2 font-serif text-4xl font-bold text-charcoal md:text-5xl">
            {bucket.title}
          </h1>
          <p className="mt-2 text-lg font-medium text-slate">{bucket.tagline}</p>
          <p className="mt-4 text-sm text-slate">
            <span className="font-semibold text-charcoal">Ideal for:</span>{" "}
            {bucket.idealFor}
          </p>
        </header>

        <section className="mt-10">
          <h2 className="font-serif text-xl font-bold text-charcoal">Example journeys</h2>
          <ul className="mt-4 space-y-2">
            {bucket.examples.map((example) => (
              <li
                key={example}
                className="flex items-start gap-3 border-b border-charcoal/10 py-3 text-sm text-slate last:border-0"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-earth" />
                {example}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-slate">
            These are starting points, not fixed packages. Kai Mai will tailor the
            route, duration, and logistics to you.
          </p>
        </section>

        <div className="mt-10">
          <ConsultingCta variant="inline" />
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-7xl px-4 lg:px-8">
        <h2 className="mb-6 font-serif text-2xl font-bold text-charcoal">
          Other journey types
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {otherBuckets.map((b) => (
            <JourneyBucketCard key={b.slug} bucket={b} />
          ))}
        </div>
      </div>
    </div>
  );
}
