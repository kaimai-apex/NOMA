"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { slugify } from "@/lib/utils";
import type { Tour } from "@/types";

interface TourFormProps {
  tour?: Tour;
  onSave: (data: Partial<Tour>) => Promise<void>;
}

export function TourForm({ tour, onSave }: TourFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState(tour?.title || "");
  const [slug, setSlug] = useState(tour?.slug || "");
  const [destination, setDestination] = useState<string>(tour?.destination || "nepal");
  const [durationDays, setDurationDays] = useState(String(tour?.duration_days || 7));
  const [shortDescription, setShortDescription] = useState(tour?.short_description || "");
  const [description, setDescription] = useState(tour?.description || "");
  const [priceUsd, setPriceUsd] = useState(String(tour?.price_usd || 0));
  const [depositPercentage, setDepositPercentage] = useState(String(tour?.deposit_percentage || 30));
  const [difficulty, setDifficulty] = useState<string>(tour?.difficulty || "moderate");
  const [maxGroupSize, setMaxGroupSize] = useState(String(tour?.max_group_size || 12));
  const [highlights, setHighlights] = useState((tour?.highlights || []).join("\n"));
  const [inclusions, setInclusions] = useState((tour?.inclusions || []).join("\n"));
  const [exclusions, setExclusions] = useState((tour?.exclusions || []).join("\n"));
  const [practicalInfo, setPracticalInfo] = useState(tour?.practical_info || "");
  const [isFeatured, setIsFeatured] = useState(tour?.is_featured || false);
  const [status, setStatus] = useState<string>(tour?.status || "draft");
  const [heroImage, setHeroImage] = useState(tour?.hero_image || "");

  function handleTitleChange(value: string) {
    setTitle(value);
    if (!tour) setSlug(slugify(value));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await onSave({
        title,
        slug,
        destination: destination as Tour["destination"],
        category: tour?.category || "trekking",
        region: tour?.region || null,
        review_count: tour?.review_count ?? 0,
        is_luxury: tour?.is_luxury ?? false,
        duration_days: Number(durationDays),
        short_description: shortDescription,
        description,
        price_usd: Number(priceUsd),
        deposit_percentage: Number(depositPercentage),
        difficulty: difficulty as Tour["difficulty"],
        max_group_size: Number(maxGroupSize),
        highlights: highlights.split("\n").filter(Boolean),
        inclusions: inclusions.split("\n").filter(Boolean),
        exclusions: exclusions.split("\n").filter(Boolean),
        practical_info: practicalInfo,
        is_featured: isFeatured,
        status: status as Tour["status"],
        hero_image: heroImage,
      });
      router.push("/admin/tours");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="title">Title</Label>
          <Input id="title" value={title} onChange={(e) => handleTitleChange(e.target.value)} required className="mt-1" />
        </div>
        <div>
          <Label htmlFor="slug">Slug</Label>
          <Input id="slug" value={slug} onChange={(e) => setSlug(e.target.value)} required className="mt-1" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <Label>Destination</Label>
          <Select value={destination} onValueChange={setDestination}>
            <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="nepal">Nepal</SelectItem>
              <SelectItem value="bhutan">Bhutan</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="duration">Duration (days)</Label>
          <Input id="duration" type="number" value={durationDays} onChange={(e) => setDurationDays(e.target.value)} className="mt-1" />
        </div>
        <div>
          <Label htmlFor="price">Price (USD)</Label>
          <Input id="price" type="number" value={priceUsd} onChange={(e) => setPriceUsd(e.target.value)} className="mt-1" />
        </div>
      </div>

      <div>
        <Label htmlFor="shortDescription">Short Description</Label>
        <Textarea id="shortDescription" value={shortDescription} onChange={(e) => setShortDescription(e.target.value)} className="mt-1" rows={2} />
      </div>

      <div>
        <Label htmlFor="description">Full Description (HTML)</Label>
        <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} className="mt-1 font-mono text-sm" rows={8} />
      </div>

      <div>
        <Label htmlFor="heroImage">Hero Image URL</Label>
        <Input id="heroImage" value={heroImage} onChange={(e) => setHeroImage(e.target.value)} className="mt-1" />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <Label>Difficulty</Label>
          <Select value={difficulty || "moderate"} onValueChange={setDifficulty}>
            <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="easy">Easy</SelectItem>
              <SelectItem value="moderate">Moderate</SelectItem>
              <SelectItem value="challenging">Challenging</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="deposit">Deposit %</Label>
          <Input id="deposit" type="number" value={depositPercentage} onChange={(e) => setDepositPercentage(e.target.value)} className="mt-1" />
        </div>
        <div>
          <Label htmlFor="maxGroup">Max Group Size</Label>
          <Input id="maxGroup" type="number" value={maxGroupSize} onChange={(e) => setMaxGroupSize(e.target.value)} className="mt-1" />
        </div>
      </div>

      <div>
        <Label htmlFor="highlights">Highlights (one per line)</Label>
        <Textarea id="highlights" value={highlights} onChange={(e) => setHighlights(e.target.value)} className="mt-1" rows={4} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="inclusions">Inclusions (one per line)</Label>
          <Textarea id="inclusions" value={inclusions} onChange={(e) => setInclusions(e.target.value)} className="mt-1" rows={4} />
        </div>
        <div>
          <Label htmlFor="exclusions">Exclusions (one per line)</Label>
          <Textarea id="exclusions" value={exclusions} onChange={(e) => setExclusions(e.target.value)} className="mt-1" rows={4} />
        </div>
      </div>

      <div>
        <Label htmlFor="practicalInfo">Practical Info (HTML)</Label>
        <Textarea id="practicalInfo" value={practicalInfo} onChange={(e) => setPracticalInfo(e.target.value)} className="mt-1" rows={4} />
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <Checkbox id="featured" checked={isFeatured} onCheckedChange={(c) => setIsFeatured(c === true)} />
          <Label htmlFor="featured">Featured</Label>
        </div>
        <div>
          <Label>Status</Label>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger className="mt-1 w-40"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="published">Published</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex gap-4">
        <Button type="submit" variant="default" disabled={loading}>
          {loading ? "Saving..." : tour ? "Update Tour" : "Create Tour"}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button>
      </div>
    </form>
  );
}
