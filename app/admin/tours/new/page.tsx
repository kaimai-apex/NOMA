"use client";

import { TourForm } from "@/components/admin/TourForm";
import { createClient } from "@/lib/supabase/client";

export default function NewTourPage() {
  async function handleSave(data: Record<string, unknown>) {
    const supabase = createClient();
    await supabase.from("tours").insert(data);
  }

  return (
    <div>
      <h1 className="font-serif text-3xl">New Tour</h1>
      <div className="mt-8">
        <TourForm onSave={handleSave} />
      </div>
    </div>
  );
}
