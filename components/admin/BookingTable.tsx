"use client";

import { formatCurrency } from "@/lib/utils";
import type { Booking } from "@/types";

interface BookingTableProps {
  bookings: (Booking & { tour?: { title: string } })[];
  onSelect?: (booking: Booking) => void;
}

export function BookingTable({ bookings, onSelect }: BookingTableProps) {
  if (!bookings.length) {
    return <p className="py-8 text-center text-slate">No bookings found.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b text-left text-xs uppercase tracking-wider text-slate">
            <th className="pb-3 pr-4">Reference</th>
            <th className="pb-3 pr-4">Customer</th>
            <th className="pb-3 pr-4">Tour</th>
            <th className="pb-3 pr-4">Pax</th>
            <th className="pb-3 pr-4">Amount</th>
            <th className="pb-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking) => (
            <tr
              key={booking.id}
              className="border-b cursor-pointer hover:bg-mist/50"
              onClick={() => onSelect?.(booking)}
            >
              <td className="py-3 pr-4 font-mono text-xs">{booking.reference}</td>
              <td className="py-3 pr-4">
                <p className="font-medium">{booking.lead_first_name} {booking.lead_last_name}</p>
                <p className="text-xs text-slate">{booking.lead_email}</p>
              </td>
              <td className="py-3 pr-4">{booking.tour?.title || "—"}</td>
              <td className="py-3 pr-4">{booking.num_travellers}</td>
              <td className="py-3 pr-4">{formatCurrency(booking.amount_paid_usd || booking.total_amount_usd || 0)}</td>
              <td className="py-3">
                <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold capitalize ${
                  booking.status === "confirmed" ? "bg-green-100 text-green-800" :
                  booking.status === "cancelled" ? "bg-red-100 text-red-800" :
                  "bg-yellow-100 text-yellow-800"
                }`}>
                  {booking.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
