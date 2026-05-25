import Link from "next/link";
import { format } from "date-fns";
import { createClient } from "@/lib/supabase/server";
import { formatCurrency } from "@/lib/utils";

export default async function AccountPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: bookings } = await supabase
    .from("bookings")
    .select("*, tour:tours(title, slug), tour_departures(departure_date)")
    .eq("user_id", user?.id)
    .order("created_at", { ascending: false });

  return (
    <div className="bg-cream pt-24 pb-20">
      <div className="mx-auto max-w-4xl px-4 lg:px-8">
        <div className="flex items-center justify-between">
          <h1 className="font-serif text-3xl">My Bookings</h1>
          <Link href="/account/profile" className="text-sm text-forest hover:underline">
            Edit Profile →
          </Link>
        </div>

        {!bookings?.length ? (
          <div className="mt-12 rounded-xl bg-white p-12 text-center shadow-sm">
            <p className="text-slate">You don&apos;t have any bookings yet.</p>
            <Link href="/tours" className="mt-4 inline-block text-forest hover:underline">
              Browse Tours →
            </Link>
          </div>
        ) : (
          <div className="mt-8 space-y-4">
            {bookings.map((booking) => (
              <details key={booking.id} className="rounded-xl bg-white p-6 shadow-sm">
                <summary className="flex cursor-pointer items-center justify-between">
                  <div>
                    <p className="font-mono text-xs text-slate">{booking.reference}</p>
                    <p className="font-serif text-lg">{booking.tour?.title}</p>
                  </div>
                  <div className="text-right">
                    <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold capitalize ${
                      booking.status === "confirmed" ? "bg-green-100 text-green-800" :
                      booking.status === "cancelled" ? "bg-red-100 text-red-800" :
                      "bg-yellow-100 text-yellow-800"
                    }`}>
                      {booking.status}
                    </span>
                    <p className="mt-1 text-sm font-semibold">
                      {formatCurrency(booking.amount_paid_usd || booking.total_amount_usd || 0)}
                    </p>
                  </div>
                </summary>
                <div className="mt-4 border-t pt-4 text-sm text-slate">
                  <p>Travellers: {booking.num_travellers}</p>
                  {booking.tour_departures?.departure_date && (
                    <p>Departure: {format(new Date(booking.tour_departures.departure_date), "MMM d, yyyy")}</p>
                  )}
                  <p>Lead: {booking.lead_first_name} {booking.lead_last_name}</p>
                  <p>Email: {booking.lead_email}</p>
                </div>
              </details>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
