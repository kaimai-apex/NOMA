import type { BlogPost, Testimonial, Tour, TourDeparture } from "@/types";
import { MEDIA } from "@/lib/media";

/** Minimal seed tours kept for admin / booking backend only — not shown on public site */
export const SEED_TOURS: Tour[] = [];

export const SEED_TOUR_IDS = {
  ebc: "00000000-0000-4000-8000-000000000001",
  bhutan: "00000000-0000-4000-8000-000000000002",
} as const;

export const SEED_DEPARTURE_IDS = {
  ebc1: "00000000-0000-4000-8000-000000000011",
  bhutan1: "00000000-0000-4000-8000-000000000031",
} as const;

export const SEED_DEPARTURES: TourDeparture[] = [];

export const SEED_TESTIMONIALS: Testimonial[] = [];

export const SEED_BLOG_POSTS: BlogPost[] = [
  {
    id: "b1",
    slug: "10-things-everest-base-camp",
    title: "10 Things to Know Before Trekking Everest Base Camp",
    excerpt: "Essential tips for first-time trekkers planning the journey of a lifetime to the base of the world's highest mountain.",
    cover_image: MEDIA.hero.moun,
    content: "<h2>1. Train Before You Go</h2><p>Start training at least 2–3 months before departure.</p>",
    category: "Trekking Tips",
    author_name: "Kai Mai",
    author_avatar: null,
    read_time_minutes: 8,
    status: "published",
    published_at: "2025-01-15T00:00:00Z",
    created_at: "2025-01-15T00:00:00Z",
  },
  {
    id: "b2",
    slug: "bhutan-on-a-budget",
    title: "Bhutan on a Budget: Is It Possible?",
    excerpt: "Understanding Bhutan's Sustainable Development Fee and how to make the most of your investment.",
    cover_image: MEDIA.hero.post3,
    content: "<h2>The SDF Explained</h2><p>Bhutan's Sustainable Development Fee supports healthcare, education, and conservation.</p>",
    category: "Destinations",
    author_name: "Kai Mai",
    author_avatar: null,
    read_time_minutes: 6,
    status: "published",
    published_at: "2025-02-01T00:00:00Z",
    created_at: "2025-02-01T00:00:00Z",
  },
  {
    id: "b3",
    slug: "best-time-visit-nepal",
    title: "Best Time to Visit Nepal: A Month-by-Month Guide",
    excerpt: "From spring rhododendrons to autumn clear skies — find the perfect season for your Nepal adventure.",
    cover_image: MEDIA.hero.oak,
    content: "<h2>Spring (March–May)</h2><p>Peak trekking season with clear skies and blooming rhododendrons.</p>",
    category: "Travel Guides",
    author_name: "Kai Mai",
    author_avatar: null,
    read_time_minutes: 7,
    status: "published",
    published_at: "2025-02-15T00:00:00Z",
    created_at: "2025-02-15T00:00:00Z",
  },
];

export const TEAM_MEMBERS = [
  {
    name: "Kai Mai",
    role: "Founder & Travel Consultant",
    bio: "Wharton graduate in finance and computer science. Four months on the ground in Nepal building direct relationships with local operators.",
    image: MEDIA.hero.post1,
    linkedin: "https://www.linkedin.com/in/kaimai122/",
  },
];
