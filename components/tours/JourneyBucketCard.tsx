import Link from "next/link";
import type { JourneyBucket } from "@/lib/journey-buckets";

interface JourneyBucketCardProps {
  bucket: JourneyBucket;
}

export function JourneyBucketCard({ bucket }: JourneyBucketCardProps) {
  return (
    <Link
      href={`/tours/${bucket.slug}`}
      className="group block h-full border border-charcoal/10 bg-white p-6 transition hover:border-forest/30 hover:shadow-md"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.15em] text-earth">
        {bucket.destinations.join(" · ")}
      </p>
      <h3 className="mt-2 font-serif text-2xl font-bold text-charcoal group-hover:text-forest">
        {bucket.title}
      </h3>
      <p className="mt-1 text-sm font-medium text-slate">{bucket.tagline}</p>
      <span className="mt-5 inline-block text-sm font-semibold text-forest group-hover:text-earth">
        Explore examples →
      </span>
    </Link>
  );
}
