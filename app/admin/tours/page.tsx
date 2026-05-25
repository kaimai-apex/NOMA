import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { formatCurrency, getDestinationLabel } from "@/lib/utils";
import { SEED_TOURS } from "@/lib/seed-data";

export default async function AdminToursPage() {
  const supabase = await createClient();
  const { data: tours } = await supabase
    .from("tours")
    .select("*")
    .order("created_at", { ascending: false });

  const tourList = tours?.length ? tours : SEED_TOURS;

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-3xl">Tours</h1>
        <Button asChild variant="earth">
          <Link href="/admin/tours/new">New Tour</Link>
        </Button>
      </div>

      <div className="mt-8 overflow-x-auto rounded-xl bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-left text-xs uppercase tracking-wider text-slate">
              <th className="p-4">Name</th>
              <th className="p-4">Destination</th>
              <th className="p-4">Status</th>
              <th className="p-4">Price</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tourList.map((tour) => (
              <tr key={tour.id} className="border-b">
                <td className="p-4 font-medium">{tour.title}</td>
                <td className="p-4">{getDestinationLabel(tour.destination)}</td>
                <td className="p-4">
                  <span className={`rounded-full px-2 py-0.5 text-xs font-semibold capitalize ${
                    tour.status === "published" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"
                  }`}>
                    {tour.status}
                  </span>
                </td>
                <td className="p-4">{formatCurrency(tour.price_usd)}</td>
                <td className="p-4">
                  <Link href={`/admin/tours/${tour.id}/edit`} className="text-forest hover:underline">
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
