"use client";

import { useEffect, useState } from "react";
import { BookingTable } from "@/components/admin/BookingTable";
import { createClient } from "@/lib/supabase/client";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Booking } from "@/types";

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<(Booking & { tour?: { title: string } })[]>([]);
  const [selected, setSelected] = useState<Booking | null>(null);

  useEffect(() => {
    async function load() {
      const supabase = createClient();
      const { data } = await supabase
        .from("bookings")
        .select("*, tour:tours(title)")
        .order("created_at", { ascending: false });
      setBookings(data || []);
    }
    load();
  }, []);

  return (
    <div>
      <h1 className="font-serif text-3xl">Bookings</h1>
      <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">
        <BookingTable bookings={bookings} onSelect={setSelected} />
      </div>

      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Booking {selected?.reference}</DialogTitle>
          </DialogHeader>
          {selected && (
            <dl className="space-y-2 text-sm">
              <div><dt className="text-slate">Customer</dt><dd>{selected.lead_first_name} {selected.lead_last_name}</dd></div>
              <div><dt className="text-slate">Email</dt><dd>{selected.lead_email}</dd></div>
              <div><dt className="text-slate">Phone</dt><dd>{selected.lead_phone || "—"}</dd></div>
              <div><dt className="text-slate">Country</dt><dd>{selected.lead_country || "—"}</dd></div>
              <div><dt className="text-slate">Travellers</dt><dd>{selected.num_travellers}</dd></div>
              <div><dt className="text-slate">Status</dt><dd className="capitalize">{selected.status}</dd></div>
              <div><dt className="text-slate">Payment Type</dt><dd className="capitalize">{selected.payment_type || "—"}</dd></div>
              {selected.special_requirements && (
                <div><dt className="text-slate">Special Requirements</dt><dd>{selected.special_requirements}</dd></div>
              )}
            </dl>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
