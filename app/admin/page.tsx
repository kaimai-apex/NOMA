import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { BookingTable } from "@/components/admin/BookingTable";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { SEED_TOURS } from "@/lib/seed-data";

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  const { data: bookings } = await supabase
    .from("bookings")
    .select("*, tour:tours(title)")
    .order("created_at", { ascending: false })
    .limit(10);

  const { count: tourCount } = await supabase
    .from("tours")
    .select("*", { count: "exact", head: true })
    .eq("status", "published");

  const bookingList = bookings || [];
  const totalRevenue = bookingList
    .filter((b) => b.status === "confirmed")
    .reduce((sum, b) => sum + (b.amount_paid_usd || 0), 0);

  const stats = [
    { label: "Total Bookings", value: bookingList.length },
    { label: "Revenue (Recent)", value: formatCurrency(totalRevenue) },
    { label: "Active Tours", value: tourCount ?? SEED_TOURS.length },
    { label: "Upcoming Departures", value: "—" },
  ];

  return (
    <div>
      <h1 className="font-serif text-3xl">Dashboard</h1>
      <p className="mt-2 text-slate">Welcome to the NOMA TRAVEL admin panel.</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate">{stat.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl">Recent Bookings</h2>
          <Link href="/admin/bookings" className="text-sm text-forest hover:underline">
            View all →
          </Link>
        </div>
        <div className="mt-4 rounded-xl bg-white p-6 shadow-sm">
          <BookingTable bookings={bookingList} />
        </div>
      </div>
    </div>
  );
}
