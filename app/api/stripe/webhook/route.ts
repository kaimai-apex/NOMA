import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { getStripe } from "@/lib/stripe";
import { createServiceClient } from "@/lib/supabase/server";
import { getResend, FROM_EMAIL, ADMIN_EMAIL } from "@/lib/resend";
import { SEED_TOURS } from "@/lib/seed-data";
import Stripe from "stripe";

export async function POST(req: Request) {
  const body = await req.text();
  const headersList = await headers();
  const signature = headersList.get("stripe-signature");

  const stripe = getStripe();
  if (!signature || !process.env.STRIPE_WEBHOOK_SECRET || !stripe) {
    return NextResponse.json({ error: "Webhook not configured" }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const { bookingId, reference, tourId, paymentType } = session.metadata || {};

    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      const supabase = await createServiceClient();

      const updateData = {
        status: "confirmed",
        amount_paid_usd: (session.amount_total || 0) / 100,
        stripe_payment_intent_id: session.payment_intent as string,
        updated_at: new Date().toISOString(),
      };

      if (bookingId) {
        await supabase.from("bookings").update(updateData).eq("id", bookingId);
      } else if (reference) {
        await supabase.from("bookings").update(updateData).eq("reference", reference);
      }

      const { data: booking } = await supabase
        .from("bookings")
        .select("*, tour:tours(title)")
        .eq("reference", reference)
        .single();

      const resend = getResend();
      if (booking && resend) {
        const tourTitle = booking.tour?.title || SEED_TOURS.find((t) => t.id === tourId)?.title || "Your Tour";

        await resend.emails.send({
          from: FROM_EMAIL,
          to: booking.lead_email,
          subject: `Your NOMA TRAVEL booking is confirmed — ${tourTitle}`,
          html: `
            <p>Dear ${booking.lead_first_name},</p>
            <p>Your booking is confirmed!</p>
            <p><strong>Reference:</strong> ${booking.reference}</p>
            <p><strong>Tour:</strong> ${tourTitle}</p>
            <p><strong>Travellers:</strong> ${booking.num_travellers}</p>
            <p><strong>Amount Paid:</strong> $${booking.amount_paid_usd}</p>
            <p>We'll be in touch with pre-trip information soon.</p>
            <p>Safe travels,<br/>The NOMA TRAVEL Team</p>
          `,
        });

        await resend.emails.send({
          from: FROM_EMAIL,
          to: ADMIN_EMAIL,
          subject: `New booking — ${tourTitle} — ${booking.reference}`,
          html: `
            <h2>New Booking</h2>
            <p><strong>Reference:</strong> ${booking.reference}</p>
            <p><strong>Customer:</strong> ${booking.lead_first_name} ${booking.lead_last_name}</p>
            <p><strong>Email:</strong> ${booking.lead_email}</p>
            <p><strong>Tour:</strong> ${tourTitle}</p>
            <p><strong>Travellers:</strong> ${booking.num_travellers}</p>
            <p><strong>Payment:</strong> ${paymentType}</p>
            <p><strong>Amount:</strong> $${booking.amount_paid_usd}</p>
          `,
        });
      }
    }
  }

  return NextResponse.json({ received: true });
}
