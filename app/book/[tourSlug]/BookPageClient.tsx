"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { format } from "date-fns";
import { BookingForm } from "@/components/booking/BookingForm";
import { PaymentSummary } from "@/components/booking/PaymentSummary";
import type { Tour, TourDeparture, TravellerDetails } from "@/types";

interface BookPageClientProps {
  tour: Tour;
  departure: TourDeparture;
  numTravellers: number;
}

export function BookPageClient({ tour, departure, numTravellers }: BookPageClientProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [traveller, setTraveller] = useState<TravellerDetails | null>(null);
  const [paymentType, setPaymentType] = useState<"deposit" | "full">("deposit");
  const [loading, setLoading] = useState(false);

  async function handleCheckout() {
    if (!traveller) return;
    setLoading(true);
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tourId: tour.id,
          departureId: departure.id,
          numTravellers,
          paymentType,
          traveller,
        }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch {
      setLoading(false);
    }
  }

  return (
    <div className="bg-cream pt-24 pb-20">
      <div className="mx-auto max-w-4xl px-4 lg:px-8">
        <h1 className="font-serif text-3xl md:text-4xl">Book: {tour.title}</h1>
        <p className="mt-2 text-slate">
          Departure: {format(new Date(departure.departure_date), "MMMM d, yyyy")} · {numTravellers}{" "}
          {numTravellers === 1 ? "traveller" : "travellers"}
        </p>

        <div className="mt-4 flex gap-4">
          <span className={`text-sm font-semibold ${step === 1 ? "text-forest" : "text-slate"}`}>
            1. Traveller Details
          </span>
          <span className="text-slate">→</span>
          <span className={`text-sm font-semibold ${step === 2 ? "text-forest" : "text-slate"}`}>
            2. Payment
          </span>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-3">
            {step === 1 ? (
              <div className="rounded-xl bg-white p-8 shadow-sm">
                <h2 className="mb-6 font-serif text-xl">Lead Traveller Details</h2>
                <BookingForm
                  loading={loading}
                  onSubmit={(data) => {
                    setTraveller(data);
                    setStep(2);
                  }}
                />
              </div>
            ) : (
              <div className="rounded-xl bg-white p-8 shadow-sm">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="mb-4 text-sm text-forest hover:underline"
                >
                  ← Edit traveller details
                </button>
                <PaymentSummary
                  tourTitle={tour.title}
                  departureDate={format(new Date(departure.departure_date), "MMMM d, yyyy")}
                  numTravellers={numTravellers}
                  pricePerPerson={tour.price_usd}
                  depositPercentage={tour.deposit_percentage}
                  paymentType={paymentType}
                  onPaymentTypeChange={setPaymentType}
                  onCheckout={handleCheckout}
                  loading={loading}
                />
              </div>
            )}
          </div>

          <div className="lg:col-span-2">
            <div className="sticky top-24 rounded-xl border bg-white p-6 shadow-sm">
              <h3 className="font-serif text-lg">{tour.title}</h3>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-slate">Duration</dt>
                  <dd>{tour.duration_days} days</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate">Travellers</dt>
                  <dd>{numTravellers}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate">Price/person</dt>
                  <dd>${tour.price_usd.toLocaleString()}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
