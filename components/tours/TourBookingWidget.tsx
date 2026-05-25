"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/shared/Badge";
import { openCalendlyPopup } from "@/components/shared/CalendlyEmbed";
import { formatCurrency, getDestinationLabel } from "@/lib/utils";
import { Check } from "lucide-react";
import type { Tour, TourDeparture } from "@/types";

interface TourBookingWidgetProps {
  tour: Tour;
  departures: TourDeparture[];
}

export function TourBookingWidget({ tour, departures }: TourBookingWidgetProps) {
  const router = useRouter();
  const [pax, setPax] = useState("1");
  const [departureId, setDepartureId] = useState(departures[0]?.id || "");

  const availableDepartures = departures.filter((d) => d.is_available);

  function handleBook() {
    if (!departureId) return;
    router.push(`/book/${tour.slug}?date=${departureId}&pax=${pax}`);
  }

  return (
    <div className="sticky top-24 rounded-xl border bg-white p-6 shadow-lg">
      <Badge variant="destination">{getDestinationLabel(tour.destination)}</Badge>
      <h3 className="mt-3 font-serif text-xl">{tour.title}</h3>
      <p className="mt-2 text-2xl font-semibold text-charcoal">
        From {formatCurrency(tour.price_usd)}{" "}
        <span className="text-sm font-normal text-slate">USD per person</span>
      </p>

      <div className="mt-6 space-y-4">
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate">
            Group Size
          </label>
          <Select value={pax} onValueChange={setPax}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              {Array.from({ length: tour.max_group_size }, (_, i) => i + 1).map((n) => (
                <SelectItem key={n} value={String(n)}>
                  {n} {n === 1 ? "traveller" : "travellers"}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate">
            Departure Date
          </label>
          <Select value={departureId} onValueChange={setDepartureId}>
            <SelectTrigger><SelectValue placeholder="Select date" /></SelectTrigger>
            <SelectContent>
              {availableDepartures.map((d) => (
                <SelectItem key={d.id} value={d.id}>
                  {format(new Date(d.departure_date), "MMM d, yyyy")}
                  {d.available_spots != null && ` (${d.available_spots} spots)`}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <Button className="mt-6 w-full" variant="earth" size="lg" onClick={handleBook} disabled={!departureId}>
        Book Now
      </Button>
      <Button className="mt-3 w-full" variant="outline" onClick={openCalendlyPopup}>
        Ask a Question
      </Button>

      <ul className="mt-6 space-y-2 text-sm text-slate">
        {[
          "Free cancellation 30 days",
          "Secure payment",
          "Instant confirmation",
        ].map((item) => (
          <li key={item} className="flex items-center gap-2">
            <Check className="h-4 w-4 text-forest" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
