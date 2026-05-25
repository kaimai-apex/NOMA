"use client";

import { useEffect, useState } from "react";
import { TourForm } from "@/components/admin/TourForm";
import { createClient } from "@/lib/supabase/client";
import { SEED_TOURS } from "@/lib/seed-data";
import type { Tour } from "@/types";

interface EditTourPageProps {
  params: Promise<{ id: string }>;
}

export default function EditTourPage({ params }: EditTourPageProps) {
  const [tour, setTour] = useState<Tour | null>(null);

  useEffect(() => {
    async function load() {
      const { id } = await params;
      const supabase = createClient();
      const { data } = await supabase.from("tours").select("*").eq("id", id).single();
      setTour(data || SEED_TOURS.find((t) => t.id === id) || null);
    }
    load();
  }, [params]);

  async function handleSave(data: Partial<Tour>) {
    if (!tour) return;
    const supabase = createClient();
    await supabase.from("tours").update(data).eq("id", tour.id);
  }

  if (!tour) return <p>Loading...</p>;

  return (
    <div>
      <h1 className="font-serif text-3xl">Edit Tour</h1>
      <div className="mt-8">
        <TourForm tour={tour} onSave={handleSave} />
      </div>
    </div>
  );
}
