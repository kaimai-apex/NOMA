"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { TOUR_CATEGORIES } from "@/lib/tours-catalog";
import { cn } from "@/lib/utils";

interface TourFiltersProps {
  className?: string;
}

const DIFFICULTY_OPTIONS = [
  { value: "", label: "All" },
  { value: "challenging", label: "Hard" },
  { value: "moderate", label: "Medium" },
  { value: "easy", label: "Easy" },
];

export function TourFilters({ className }: TourFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "";
  const difficulty = searchParams.get("difficulty") || "";
  const maxPrice = Number(searchParams.get("maxPrice") || 4000);
  const minDuration = Number(searchParams.get("minDuration") || 1);
  const maxDuration = Number(searchParams.get("maxDuration") || 30);

  function pushParams(mutator: (params: URLSearchParams) => void) {
    const params = new URLSearchParams(searchParams.toString());
    mutator(params);
    router.push(`/tours?${params.toString()}`);
  }

  function updateParam(key: string, value: string) {
    pushParams((params) => {
      if (value) params.set(key, value);
      else params.delete(key);
    });
  }

  function resetSection(keys: string[]) {
    pushParams((params) => {
      keys.forEach((key) => params.delete(key));
    });
  }

  return (
    <div className={cn("space-y-6", className)}>
      <button
        type="button"
        onClick={() => router.push("/tours")}
        className="text-sm font-semibold text-earth hover:underline"
      >
        Clear All Filters
      </button>

      <div>
        <Label htmlFor="tour-search" className="sr-only">
          Find your trip
        </Label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate" />
          <Input
            id="tour-search"
            placeholder="Find your trip.."
            value={search}
            onChange={(e) => updateParam("search", e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <FilterSection
        title="Price Range USD"
        onReset={() => resetSection(["maxPrice", "minPrice"])}
      >
        <div className="flex justify-between text-xs text-slate">
          <span>0</span>
          <span>4000</span>
        </div>
        <Slider
          value={[maxPrice]}
          min={0}
          max={4000}
          step={50}
          onValueCommit={([v]) => updateParam("maxPrice", String(v))}
          className="mt-2 [&_[role=slider]]:border-earth [&_[role=slider]]:bg-earth [&_.bg-primary]:bg-earth"
        />
      </FilterSection>

      <FilterSection
        title="Days"
        onReset={() => resetSection(["minDuration", "maxDuration"])}
      >
        <div className="flex justify-between text-xs text-slate">
          <span>{minDuration}</span>
          <span>{maxDuration}</span>
        </div>
        <Slider
          value={[minDuration, maxDuration]}
          min={1}
          max={30}
          step={1}
          onValueCommit={([min, max]) => {
            pushParams((params) => {
              params.set("minDuration", String(min));
              params.set("maxDuration", String(max));
            });
          }}
          className="mt-2 [&_[role=slider]]:border-earth [&_[role=slider]]:bg-earth [&_.bg-primary]:bg-earth"
        />
      </FilterSection>

      <FilterSection
        title="Difficulty"
        onReset={() => resetSection(["difficulty"])}
      >
        <div className="space-y-2">
          {DIFFICULTY_OPTIONS.filter((o) => o.value !== "").map((option) => (
            <label key={option.value} className="flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="radio"
                name="difficulty"
                checked={difficulty === option.value}
                onChange={() => updateParam("difficulty", option.value)}
                className="accent-earth"
              />
              {option.label}
            </label>
          ))}
        </div>
      </FilterSection>

      <FilterSection
        title="Select Category"
        onReset={() => resetSection(["category"])}
      >
        <div className="max-h-64 space-y-2 overflow-y-auto pr-1">
          {TOUR_CATEGORIES.map((option) => (
            <label key={option.value} className="flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="radio"
                name="category"
                checked={category === option.value}
                onChange={() => updateParam("category", option.value)}
                className="accent-earth"
              />
              {option.label}
            </label>
          ))}
        </div>
      </FilterSection>
    </div>
  );
}

function FilterSection({
  title,
  onReset,
  children,
}: {
  title: string;
  onReset: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-charcoal/10 pt-5">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-sm font-semibold text-charcoal">{title}</h4>
        <button
          type="button"
          onClick={onReset}
          className="text-xs font-semibold text-earth hover:underline"
        >
          Reset
        </button>
      </div>
      {children}
    </div>
  );
}
