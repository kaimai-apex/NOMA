import { notFound } from "next/navigation";
import { getTourBySlug } from "@/lib/data";
import { BookPageClient } from "./BookPageClient";

interface BookPageProps {
  params: Promise<{ tourSlug: string }>;
  searchParams: Promise<{ date?: string; pax?: string }>;
}

export default async function BookPage({ params, searchParams }: BookPageProps) {
  const { tourSlug } = await params;
  const { date: departureId, pax } = await searchParams;

  const tour = await getTourBySlug(tourSlug);
  if (!tour) notFound();

  const departures = tour.tour_departures || [];
  const departure = departures.find((d) => d.id === departureId);
  if (!departure) notFound();

  const numTravellers = Math.min(Math.max(Number(pax) || 1, 1), tour.max_group_size);

  return (
    <BookPageClient tour={tour} departure={departure} numTravellers={numTravellers} />
  );
}
