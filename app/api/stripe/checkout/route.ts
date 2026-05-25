import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { createServiceClient } from "@/lib/supabase/server";
import { generateBookingReference } from "@/lib/utils";
import { SEED_TOURS, SEED_DEPARTURES } from "@/lib/seed-data";

export async function POST(req: Request) {
  try {
    const { tourId, departureId, numTravellers, paymentType, traveller } = await req.json();

    let tour = SEED_TOURS.find((t) => t.id === tourId);
    let departure = SEED_DEPARTURES.find((d) => d.id === departureId);

    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      const supabase = await createServiceClient();
      const { data: dbTour } = await supabase.from("tours").select("*").eq("id", tourId).single();
      const { data: dbDeparture } = await supabase.from("tour_departures").select("*").eq("id", departureId).single();
      if (dbTour) tour = dbTour;
      if (dbDeparture) departure = dbDeparture;
    }

    if (!tour || !departure) {
      return NextResponse.json({ error: "Tour or departure not found" }, { status: 404 });
    }

    const subtotal = tour.price_usd * numTravellers;
    const fullDiscount = paymentType === "full" ? subtotal * 0.05 : 0;
    const total = subtotal - fullDiscount;
    const depositAmount = total * (tour.deposit_percentage / 100);
    const amountDue = paymentType === "deposit" ? depositAmount : total;

    const reference = generateBookingReference();

    let bookingId: string | null = null;

    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      const supabase = await createServiceClient();
      const { data: booking, error } = await supabase
        .from("bookings")
        .insert({
          reference,
          tour_id: tourId,
          departure_id: departureId,
          lead_first_name: traveller.firstName,
          lead_last_name: traveller.lastName,
          lead_email: traveller.email,
          lead_phone: traveller.phone,
          lead_country: traveller.country,
          num_travellers: numTravellers,
          special_requirements: traveller.specialRequirements || null,
          total_amount_usd: total,
          deposit_amount_usd: depositAmount,
          payment_type: paymentType,
          status: "pending",
        })
        .select("id")
        .single();

      if (error) {
        console.error("Booking insert error:", error);
      } else {
        bookingId = booking?.id;
      }
    }

    const stripe = getStripe();
    if (!stripe) {
      return NextResponse.json({
        url: `/booking-confirmation?session_id=${reference}`,
        message: "Stripe not configured — redirecting to confirmation",
      });
    }

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: traveller.email,
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: tour.title,
              description: `${numTravellers} traveller(s) — ${paymentType === "deposit" ? "Deposit" : "Full payment"}`,
            },
            unit_amount: Math.round(amountDue * 100),
          },
          quantity: 1,
        },
      ],
      metadata: {
        bookingId: bookingId || reference,
        reference,
        tourId,
        departureId,
        paymentType,
      },
      success_url: `${siteUrl}/booking-confirmation?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/book/${tour.slug}?date=${departureId}&pax=${numTravellers}`,
    });

    if (bookingId && process.env.NEXT_PUBLIC_SUPABASE_URL) {
      const supabase = await createServiceClient();
      await supabase
        .from("bookings")
        .update({ stripe_session_id: session.id })
        .eq("id", bookingId);
    }

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Checkout error:", error);
    return NextResponse.json({ error: "Failed to create checkout session" }, { status: 500 });
  }
}
