import Link from "next/link";
import Image from "next/image";
import { Crown, Gauge, MapPin, Star } from "lucide-react";
import { formatCurrency, getDestinationLabel, getDifficultyLabel } from "@/lib/utils";
import type { Tour } from "@/types";

interface TourCardProps {
  tour: Tour;
}

function difficultyColor(difficulty: Tour["difficulty"]) {
  switch (difficulty) {
    case "easy":
      return "text-emerald-600";
    case "moderate":
      return "text-amber-600";
    case "challenging":
      return "text-orange-600";
    default:
      return "text-slate";
  }
}

export function TourCard({ tour }: TourCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden border border-charcoal/10 bg-white shadow-sm transition hover:shadow-md">
      <div className="relative aspect-[4/3] overflow-hidden">
        {tour.hero_image && (
          <Image
            src={tour.hero_image}
            alt={tour.title}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        )}

        {tour.is_luxury && (
          <div className="absolute right-0 top-0 flex items-center gap-1 bg-earth px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white">
            <Crown className="h-3 w-3" aria-hidden="true" />
            Luxury
          </div>
        )}

        <div className="absolute inset-x-0 bottom-0 bg-forest/85 px-4 py-2 text-center text-sm font-semibold text-white">
          {tour.duration_days} {tour.duration_days === 1 ? "Day" : "Days"}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-3 flex flex-wrap items-center gap-3 text-xs text-slate">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {getDestinationLabel(tour.destination)}
          </span>
          {tour.difficulty && (
            <span className={`inline-flex items-center gap-1 ${difficultyColor(tour.difficulty)}`}>
              <Gauge className="h-3.5 w-3.5" aria-hidden="true" />
              {getDifficultyLabel(tour.difficulty)}
            </span>
          )}
        </div>

        <h3 className="font-serif text-lg font-bold leading-snug text-charcoal group-hover:text-forest">
          {tour.title}
        </h3>

        <div className="mt-2 flex items-center gap-1 text-sm">
          <span className="text-slate">({tour.review_count} reviews)</span>
          <span className="flex items-center gap-0.5 text-earth">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            ))}
          </span>
        </div>

        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <div>
            <span className="text-xs text-slate">From</span>
            <p className="text-xl font-bold text-emerald-700">
              {formatCurrency(tour.price_usd)}
            </p>
          </div>
          <Link
            href={`/tours/${tour.slug}`}
            className="shrink-0 bg-[#1e4f8a] px-4 py-2 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-[#163d6d]"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
