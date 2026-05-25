import { createClient } from "@/lib/supabase/server";
import {
  SEED_BLOG_POSTS,
  SEED_DEPARTURES,
  SEED_TESTIMONIALS,
  SEED_TOURS,
} from "@/lib/seed-data";
import { TOUR_REGIONS } from "@/lib/tours-catalog";
import type { BlogPost, Testimonial, Tour } from "@/types";

function isSupabaseConfigured(): boolean {
  return !!(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

export async function getTours(filters?: {
  destination?: string;
  category?: string;
  region?: string;
  difficulty?: string;
  minDuration?: number;
  maxDuration?: number;
  minPrice?: number;
  maxPrice?: number;
  featured?: boolean;
  search?: string;
  sort?: string;
}): Promise<Tour[]> {
  if (!isSupabaseConfigured()) {
    let tours = [...SEED_TOURS];
    tours = applyFilters(tours, filters);
    return applySort(tours, filters?.sort);
  }

  const supabase = await createClient();
  let query = supabase
    .from("tours")
    .select("*, itinerary_days(*), tour_departures(*)")
    .eq("status", "published");

  if (filters?.destination && filters.destination !== "all") {
    query = query.eq("destination", filters.destination);
  }
  if (filters?.category && filters.category !== "all") {
    query = query.eq("category", filters.category);
  }
  if (filters?.region && filters.region !== "all") {
    query = query.eq("region", filters.region);
  }
  if (filters?.difficulty) {
    query = query.eq("difficulty", filters.difficulty);
  }
  if (filters?.minDuration) {
    query = query.gte("duration_days", filters.minDuration);
  }
  if (filters?.maxDuration) {
    query = query.lte("duration_days", filters.maxDuration);
  }
  if (filters?.minPrice !== undefined) {
    query = query.gte("price_usd", filters.minPrice);
  }
  if (filters?.maxPrice !== undefined) {
    query = query.lte("price_usd", filters.maxPrice);
  }
  if (filters?.featured) {
    query = query.eq("is_featured", true);
  }

  const { data, error } = await query;
  if (error || !data?.length) {
    let tours = [...SEED_TOURS];
    tours = applyFilters(tours, filters);
    return applySort(tours, filters?.sort);
  }

  let tours = data as Tour[];
  if (filters?.search) {
    tours = applyFilters(tours, filters);
  }
  return applySort(tours, filters?.sort);
}

function applyFilters(tours: Tour[], filters?: {
  destination?: string;
  category?: string;
  region?: string;
  difficulty?: string;
  minDuration?: number;
  maxDuration?: number;
  minPrice?: number;
  maxPrice?: number;
  featured?: boolean;
  search?: string;
}): Tour[] {
  let result = [...tours];

  if (filters?.destination && filters.destination !== "all") {
    result = result.filter((t) => t.destination === filters.destination);
  }
  if (filters?.category && filters.category !== "all") {
    result = result.filter((t) => t.category === filters.category);
  }
  if (filters?.region && filters.region !== "all") {
    result = result.filter((t) => t.region === filters.region);
  }
  if (filters?.difficulty) {
    result = result.filter((t) => t.difficulty === filters.difficulty);
  }
  if (filters?.minDuration) {
    result = result.filter((t) => t.duration_days >= filters.minDuration!);
  }
  if (filters?.maxDuration) {
    result = result.filter((t) => t.duration_days <= filters.maxDuration!);
  }
  if (filters?.minPrice !== undefined) {
    result = result.filter((t) => t.price_usd >= filters.minPrice!);
  }
  if (filters?.maxPrice !== undefined) {
    result = result.filter((t) => t.price_usd <= filters.maxPrice!);
  }
  if (filters?.featured) {
    result = result.filter((t) => t.is_featured);
  }
  if (filters?.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.short_description?.toLowerCase().includes(q)
    );
  }

  return result;
}

function applySort(tours: Tour[], sort?: string): Tour[] {
  const sorted = [...tours];
  switch (sort) {
    case "price-asc":
      return sorted.sort((a, b) => a.price_usd - b.price_usd);
    case "price-desc":
      return sorted.sort((a, b) => b.price_usd - a.price_usd);
    case "duration":
      return sorted.sort((a, b) => a.duration_days - b.duration_days);
    default:
      return sorted;
  }
}

export function getRegionMeta(region?: string) {
  if (!region) return null;
  return TOUR_REGIONS.find((r) => r.value === region) ?? null;
}

export async function getTourBySlug(slug: string): Promise<Tour | null> {
  if (!isSupabaseConfigured()) {
    const tour = SEED_TOURS.find((t) => t.slug === slug);
    if (!tour) return null;
    return {
      ...tour,
      tour_departures: SEED_DEPARTURES.filter((d) => d.tour_id === tour.id),
    };
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("tours")
    .select("*, itinerary_days(*), tour_departures(*)")
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (error || !data) {
    const fallback = SEED_TOURS.find((t) => t.slug === slug);
    if (!fallback) return null;
    return {
      ...fallback,
      tour_departures: SEED_DEPARTURES.filter((d) => d.tour_id === fallback.id),
    };
  }
  return data as Tour;
}

export async function getFeaturedTours(limit = 6): Promise<Tour[]> {
  const tours = await getTours({ featured: true });
  return tours.slice(0, limit);
}

export async function getTestimonials(featured?: boolean): Promise<Testimonial[]> {
  if (!isSupabaseConfigured()) {
    return featured
      ? SEED_TESTIMONIALS.filter((t) => t.is_featured)
      : SEED_TESTIMONIALS;
  }

  const supabase = await createClient();
  let query = supabase.from("testimonials").select("*");
  if (featured) query = query.eq("is_featured", true);

  const { data, error } = await query;
  if (error || !data?.length) return SEED_TESTIMONIALS;
  return data as Testimonial[];
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  if (!isSupabaseConfigured()) return SEED_BLOG_POSTS;

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("status", "published")
    .order("published_at", { ascending: false });

  if (error || !data?.length) return SEED_BLOG_POSTS;
  return data as BlogPost[];
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  if (!isSupabaseConfigured()) {
    return SEED_BLOG_POSTS.find((p) => p.slug === slug) || null;
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (error || !data) {
    return SEED_BLOG_POSTS.find((p) => p.slug === slug) || null;
  }
  return data as BlogPost;
}

export async function getAllTourSlugs(): Promise<string[]> {
  return [];
}

export async function getAllBlogSlugs(): Promise<string[]> {
  const posts = await getBlogPosts();
  return posts.map((p) => p.slug);
}
