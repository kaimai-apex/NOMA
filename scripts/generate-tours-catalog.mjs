import { writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const SLUGS = `adventure-trip-in-nepal
ama-dablam-expedition
annapurna-base-camp-10-days
annapurna-base-camp-helicopter-tour
annapurna-base-camp-trek-15-days
annapurna-circuit-16-days
annapurna-circuit-mountain-bike-tour
annapurna-circuit-trek-21-days
annapurna-foothill-trek
annapurna-panorama-trek-12-days
bardia-safari-adventure
baruntse-expedition
bhutan-at-a-glance-6-days
bhutan-program-4-days-3-nights
bhutan-program-5-days-4-nights
bhutan-tour-six-days
bhutan-trip-6-days-5-nights
bhutan-trip-7-days-6-nights
bird-watching-trip-in-nepal
bumthang-cultural-tours-treks
bungee-jump-in-nepal
central-bhutan-cultural-tour
chele-la-nature-trek
chitwan-national-park-wildlife-tour
day-cycling-tour-in-kathmandu
dhaulagiri-circuit-trek
dhulikhel-namo-buddha-hike
discover-kathmandu
discovering-nagarkot-with-intensive-day-hike
discovering-nepali-cuisine
druk-path-trek
druk-yul-journey-to-bhutan
everest-3-passes-trek-renjo-la-cho-la-kongma-la
everest-base-camp-helicopter-tour
everest-base-camp-short-trek-11-days
everest-base-camp-trek-14-days
everest-base-camp-trek-20-days
everest-base-camp-trek-and-helicopter-ride-to-lukla
everest-base-camp-trek-via-gokyo-valley
everest-base-camp-trek-via-jiri
everest-base-camp-trek-with-return-by-helicopter-to-kathmandu
everest-kangshung-face-trek
everest-luxury-lodge-trek
everest-luxury-trek
everest-panorama-trek
everest-view-trek-7-days
explore-kathmandu-and-pokhara-valley
ghorepani-poon-hill-trek-10-days
glimpses-of-bhutan
gokyo-valley-trek-gokyo-ri
golden-triangle-tour-india
heli-tour-to-rara-lake
hidden-lake-trek-11-days
himlung-expedition
honey-hunting-with-annapurna-trek
hunting-in-nepal
india-panoromic-circuit-via-nepal
introduction-to-nepal-10-days
island-lobuche-peak-climbing
island-peak-climb-16-days
island-peak-climbing-21-days
island-peak-climbing-with-gokyo-ri-and-ebc
jomolhari-trek-in-bhutan
jomsom-muktinath-family-trek
journey-to-the-dragon-kingdom
kailash-mansarovar-trip
kanchenjunga-base-camp-trek
kanchenjunga-extreme-trek
kathmandu-chisapani-nagarkot-hike
kathmandu-pokhara-lumbini-tour
kathmandu-world-heritage-site-visit
khopra-ridge-with-khayar-lake-trek
langtang-gosaikunda-trek
langtang-helambu-explorer-trek
langtang-trek-12-days
langtang-valley-helicopter-tour
lhasa-tours-journey-of-the-forbidden-city
lobuche-peak-climbing
lower-dolpo-trek
makalu-base-camp-trek
makalu-west-col-sherpani-col-trek
manaslu-circuit-trek
manaslu-circuit-trek-via-larkya-pass
mardi-himal-trek-12-days
mardi-trek-4-days
marshyangdi-river-rafting
medical-tourism-in-nepal-an-emerging-health-and-travel-destination
mera-island-peak-via-amphu-laptsa
mera-peak-climb-15-days
mera-peak-climb-18-days
motorbike-tour-in-nepal
mount-everest-expedition
mt-cho-oyu-expedition-north-west-ridge
mt-kailash-mansarovar-yatra
muktinath-pilgrimage-tour
muldai-view-trek
nepal-experience-tour-for-senior-citizens-11days
nepal-introductory-tour
nepal-jungle-excursion-trip
north-everest-base-camp-tour-via-lhasa
pachermo-peak-climbing-20-days
panchase-trek-9-days
paragliding-in-pokhara
pikey-peak-trek-8-days
pikey-peak-trek-9-days
pisang-peak-climbing
pokhara-day-excursion
pumori-expedition
rapid-annapurna-base-camp-trek-5-days
rara-lake-trek-17-days
rara-lake-trek-8-days
rock-climbing-in-kathmandu
rolwalling-trek
shivapuri-day-hiking
short-annapurna-circuit-trek-11-days
short-langtang-trek
splendors-of-bhutan
sundar-peak-trek
tamang-heritage-trek
three-peak-climb-pokalde-peak-island-peak-lobuche-east-peak
tibet-overland-tour
trishuli-river-day-rafting
trishuli-river-rafting
tsum-valley-trek
upper-dolpo-trek
upper-mustang-heli-trip
upper-mustang-trek-17-days
yala-peak-climbing`.trim().split("\n");

const EVEREST = new Set([
  "everest-base-camp-trek-14-days",
  "gokyo-valley-trek-gokyo-ri",
  "everest-base-camp-short-trek-11-days",
  "everest-3-passes-trek-renjo-la-cho-la-kongma-la",
  "everest-base-camp-trek-via-gokyo-valley",
  "everest-base-camp-trek-with-return-by-helicopter-to-kathmandu",
  "everest-base-camp-trek-20-days",
  "everest-base-camp-trek-and-helicopter-ride-to-lukla",
  "everest-panorama-trek",
  "everest-view-trek-7-days",
  "everest-base-camp-trek-via-jiri",
  "everest-kangshung-face-trek",
  "everest-luxury-trek",
  "everest-luxury-lodge-trek",
]);

const ANNAPURNA = new Set([
  "annapurna-base-camp-10-days",
  "annapurna-base-camp-trek-15-days",
  "annapurna-circuit-16-days",
  "annapurna-circuit-trek-21-days",
  "annapurna-foothill-trek",
  "annapurna-panorama-trek-12-days",
  "ghorepani-poon-hill-trek-10-days",
  "short-annapurna-circuit-trek-11-days",
  "mardi-himal-trek-12-days",
  "rapid-annapurna-base-camp-trek-5-days",
  "mardi-trek-4-days",
  "muldai-view-trek",
  "hidden-lake-trek-11-days",
  "khopra-ridge-with-khayar-lake-trek",
  "jomsom-muktinath-family-trek",
  "honey-hunting-with-annapurna-trek",
  "annapurna-circuit-mountain-bike-tour",
  "panchase-trek-9-days",
]);

const LANGTANG = new Set([
  "langtang-trek-12-days",
  "langtang-gosaikunda-trek",
  "tamang-heritage-trek",
  "short-langtang-trek",
  "langtang-helambu-explorer-trek",
]);

const BHUTAN_TREK = new Set([
  "bumthang-cultural-tours-treks",
  "druk-path-trek",
  "chele-la-nature-trek",
  "jomolhari-trek-in-bhutan",
]);

const BHUTAN_TOUR = new Set([
  "glimpses-of-bhutan",
  "splendors-of-bhutan",
  "journey-to-the-dragon-kingdom",
  "bhutan-trip-7-days-6-nights",
  "bhutan-trip-6-days-5-nights",
  "bhutan-program-5-days-4-nights",
  "bhutan-program-4-days-3-nights",
  "central-bhutan-cultural-tour",
  "bhutan-tour-six-days",
  "bhutan-at-a-glance-6-days",
  "druk-yul-journey-to-bhutan",
]);

const OVERRIDES = {
  "everest-base-camp-trek-14-days": { title: "Everest Base Camp Trek - 14 Days", days: 14, price: 1570, difficulty: "challenging", reviews: 52, featured: true },
  "gokyo-valley-trek-gokyo-ri": { title: "Gokyo Valley Trek (Gokyo Ri)", days: 14, price: 1980, difficulty: "challenging", reviews: 18 },
  "everest-base-camp-short-trek-11-days": { title: "Everest Base Camp Short Trek - 11 Days", days: 11, price: 1395, difficulty: "challenging", reviews: 31, featured: true },
  "everest-3-passes-trek-renjo-la-cho-la-kongma-la": { title: "Everest 3 Passes Trek: Renjo La, Cho La & Kongma La", days: 19, price: 2390, difficulty: "challenging", reviews: 29 },
  "everest-base-camp-trek-via-gokyo-valley": { title: "Everest Base Camp Trek via Gokyo Valley", days: 19, price: 2290, difficulty: "challenging", reviews: 44 },
  "everest-base-camp-trek-with-return-by-helicopter-to-kathmandu": { title: "Everest Base Camp Trek with Return by Helicopter", days: 14, price: 2890, difficulty: "challenging", reviews: 12 },
  "everest-base-camp-trek-20-days": { title: "Everest Base Camp Trek - 20 Days", days: 20, price: 2050, difficulty: "challenging", reviews: 22 },
  "everest-base-camp-trek-and-helicopter-ride-to-lukla": { title: "Everest Base Camp Trek and Helicopter Ride to Lukla", days: 14, price: 2650, difficulty: "challenging", reviews: 8 },
  "everest-panorama-trek": { title: "Everest Panorama Trek", days: 12, price: 1495, difficulty: "moderate", reviews: 10 },
  "everest-view-trek-7-days": { title: "Everest View Trek 7 Days", days: 7, price: 1325, difficulty: "easy", reviews: 9, luxury: true },
  "everest-base-camp-trek-via-jiri": { title: "Everest Base Camp Trek via Jiri", days: 25, price: 2560, difficulty: "challenging", reviews: 34 },
  "journey-to-the-dragon-kingdom": { title: "Journey to the Dragon Kingdom", days: 8, price: 2940, difficulty: "easy", reviews: 14, featured: true },
  "bhutan-trip-7-days-6-nights": { title: "Bhutan Trip - 7 Days 6 Nights", days: 7, price: 2520, difficulty: "easy", reviews: 11 },
  "bhutan-trip-6-days-5-nights": { title: "Bhutan Trip - 6 Days 5 Nights", days: 6, price: 2100, difficulty: "easy", reviews: 9 },
  "bhutan-program-5-days-4-nights": { title: "Bhutan Program - 5 Days 4 Nights", days: 5, price: 1680, difficulty: "easy", reviews: 7 },
  "bhutan-program-4-days-3-nights": { title: "Bhutan Program - 4 Days 3 Nights", days: 4, price: 1260, difficulty: "easy", reviews: 6 },
  "bhutan-at-a-glance-6-days": { title: "Bhutan at a Glance 6 Days", days: 6, price: 2190, difficulty: "easy", reviews: 8 },
  "druk-yul-journey-to-bhutan": { title: "Druk Yul - Journey to Bhutan", days: 5, price: 2210, difficulty: "easy", reviews: 5 },
  "annapurna-circuit-trek-21-days": { title: "Annapurna Circuit Trek - 21 Days", days: 21, price: 2180, difficulty: "moderate", reviews: 26, featured: true },
  "langtang-trek-12-days": { title: "Langtang Trek - 12 Days", days: 12, price: 1290, difficulty: "moderate", reviews: 15 },
  "upper-mustang-trek-17-days": { title: "Upper Mustang Trek 17 Days", days: 17, price: 2490, difficulty: "moderate", reviews: 19 },
  "manaslu-circuit-trek": { title: "Manaslu Circuit Trek", days: 16, price: 1890, difficulty: "challenging", reviews: 21 },
};

function slugToTitle(slug) {
  return slug
    .replace(/-(\d+)-days/g, " - $1 Days")
    .replace(/-(\d+)days/g, " - $1 Days")
    .replace(/-(\d+)-nights/g, " $1 Nights")
    .replace(/bhutan-trip-/g, "Bhutan Trip - ")
    .replace(/bhutan-program-/g, "Bhutan Program - ")
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ")
    .replace(/\bEbc\b/g, "EBC")
    .replace(/\bUs\b/g, "US");
}

function parseDays(slug, title) {
  const m = slug.match(/(\d+)-days/) || slug.match(/(\d+)days/) || title.match(/(\d+)\s*Days/i);
  if (m) return Number(m[1]);
  if (slug.includes("6-days-5-nights")) return 6;
  if (slug.includes("7-days-6-nights")) return 7;
  if (slug.includes("5-days-4-nights")) return 5;
  if (slug.includes("4-days-3-nights")) return 4;
  if (slug.includes("day-")) return 1;
  if (slug.includes("expedition")) return 45;
  if (slug.includes("peak")) return 18;
  return 10;
}

function categorize(slug) {
  if (BHUTAN_TREK.has(slug)) return { destination: "bhutan", category: "trekking-in-bhutan", region: "bhutan" };
  if (BHUTAN_TOUR.has(slug)) return { destination: "bhutan", category: "tours-in-bhutan", region: "bhutan" };
  if (slug.includes("rafting")) return { destination: "nepal", category: "white-water-rafting", region: null };
  if (slug.includes("safari") || slug.includes("jungle") || slug.includes("chitwan") || slug.includes("bardia"))
    return { destination: "nepal", category: "jungle-safari", region: null };
  if (slug.includes("india") || slug.includes("golden-triangle"))
    return { destination: "other", category: "culture-heritage-india", region: null };
  if (slug.includes("tibet") || slug.includes("lhasa") || slug.includes("kailash"))
    return { destination: "other", category: "tours-in-tibet", region: null };
  if (slug.includes("helicopter") || slug.includes("heli-"))
    return { destination: "nepal", category: "helicopter-tour", region: EVEREST.has(slug) ? "everest-region" : null };
  if (slug.includes("expedition") || slug.includes("peak-climb") || slug.includes("peak-climbing") || slug.includes("-peak-"))
    return { destination: "nepal", category: "peak-climbing", region: EVEREST.has(slug) ? "everest-region" : null };
  if (
    slug.includes("day-") ||
    slug.includes("hike") ||
    slug.includes("excursion") ||
    slug.includes("bungee") ||
    slug.includes("paragliding") ||
    slug.includes("cycling") ||
    slug.includes("rock-climbing") ||
    slug.includes("discover-kathmandu")
  )
    return { destination: "nepal", category: "day-tours", region: null };
  if (
    slug.includes("tour") ||
    slug.includes("introduction") ||
    slug.includes("motorbike") ||
    slug.includes("pilgrimage") ||
    slug.includes("bird-watching") ||
    slug.includes("cuisine") ||
    slug.includes("medical-tourism") ||
    slug.includes("adventure-trip")
  )
    return { destination: "nepal", category: "nepal-tour", region: null };
  if (EVEREST.has(slug) || slug.startsWith("everest-"))
    return { destination: "nepal", category: "trekking", region: "everest-region" };
  if (ANNAPURNA.has(slug) || slug.startsWith("annapurna-"))
    return { destination: "nepal", category: "trekking", region: "annapurna-region" };
  if (LANGTANG.has(slug) || slug.startsWith("langtang-"))
    return { destination: "nepal", category: "trekking", region: "langtang-region" };
  return { destination: "nepal", category: "trekking", region: "remote-regions" };
}

function estimatePrice(days, category, slug) {
  if (category === "white-water-rafting") return slug.includes("day") ? 85 : 180;
  if (category === "jungle-safari") return 420;
  if (category === "day-tours") return 95;
  if (category === "helicopter-tour") return 1450;
  if (category === "peak-climbing") return 3200;
  if (category === "expedition") return 8500;
  if (category === "tours-in-bhutan") return 1200 + days * 220;
  if (category === "trekking-in-bhutan") return 1800 + days * 80;
  if (category === "nepal-tour") return 800 + days * 60;
  if (category === "culture-heritage-india" || category === "tours-in-tibet") return 1800 + days * 90;
  if (days <= 5) return 980;
  if (days <= 10) return 1350;
  if (days <= 14) return 1680;
  if (days <= 18) return 1980;
  return 2280;
}

function estimateDifficulty(category, days, slug) {
  if (category === "tours-in-bhutan" || category === "nepal-tour" || category === "day-tours" || category === "jungle-safari")
    return "easy";
  if (category === "peak-climbing" || category === "expedition" || slug.includes("extreme") || days >= 20)
    return "challenging";
  if (days <= 8 || slug.includes("view") || slug.includes("panorama") || slug.includes("poon-hill"))
    return "moderate";
  if (category === "trekking-in-bhutan") return "moderate";
  return days >= 14 ? "challenging" : "moderate";
}

const entries = SLUGS.map((slug, index) => {
  const meta = categorize(slug);
  const override = OVERRIDES[slug] || {};
  const title = override.title || slugToTitle(slug);
  const days = override.days || parseDays(slug, title);
  const price = override.price || estimatePrice(days, meta.category, slug);
  const difficulty = override.difficulty || estimateDifficulty(meta.category, days, slug);
  const reviews = override.reviews ?? 5 + (index % 40);
  const luxury = override.luxury || slug.includes("luxury");
  const featured = override.featured || ["everest-base-camp-trek-14-days", "everest-base-camp-short-trek-11-days", "journey-to-the-dragon-kingdom", "annapurna-circuit-trek-21-days", "gokyo-valley-trek-gokyo-ri", "everest-view-trek-7-days"].includes(slug);

  return {
    slug,
    title,
    destination: meta.destination,
    category: meta.category,
    region: meta.region,
    duration_days: days,
    price_usd: price,
    difficulty,
    review_count: reviews,
    is_luxury: luxury,
    is_featured: featured,
  };
});

const out = `import type { Tour, TourCategory, TourRegion } from "@/types";
import { MEDIA } from "@/lib/media";

export interface TourCatalogEntry {
  slug: string;
  title: string;
  destination: Tour["destination"];
  category: TourCategory;
  region: TourRegion | null;
  duration_days: number;
  price_usd: number;
  difficulty: NonNullable<Tour["difficulty"]>;
  review_count: number;
  is_luxury: boolean;
  is_featured: boolean;
}

export const TOUR_CATALOG: TourCatalogEntry[] = ${JSON.stringify(entries, null, 2)};

export const TOUR_CATEGORIES: { value: TourCategory; label: string }[] = [
  { value: "trekking", label: "Trekking" },
  { value: "white-water-rafting", label: "White Water Rafting" },
  { value: "jungle-safari", label: "Jungle Safari" },
  { value: "culture-heritage-india", label: "Culture Heritage India" },
  { value: "tours-in-tibet", label: "Tours In Tibet" },
  { value: "nepal-tour", label: "Nepal Tour" },
  { value: "helicopter-tour", label: "Helicopter Tour" },
  { value: "peak-climbing", label: "Peak Climbing" },
  { value: "day-tours", label: "Day Tours" },
  { value: "trekking-in-bhutan", label: "Trekking In Bhutan" },
  { value: "tours-in-bhutan", label: "Tours In Bhutan" },
];

export const TOUR_REGIONS: { value: TourRegion; label: string; heading: string; description: string }[] = [
  {
    value: "everest-region",
    label: "Everest Region",
    heading: "Everest Region Trekking",
    description: "Explore our curated list of the best treks in the Khumbu — from classic Base Camp routes to high passes and luxury lodge experiences.",
  },
  {
    value: "annapurna-region",
    label: "Annapurna Region",
    heading: "Annapurna Region Trekking",
    description: "Circle the Annapurna massif, hike to Base Camp, or take in sunrise views from Poon Hill.",
  },
  {
    value: "langtang-region",
    label: "Langtang Region",
    heading: "Langtang Region Trekking",
    description: "Trek close to Kathmandu through Tamang heritage villages and alpine valleys.",
  },
  {
    value: "remote-regions",
    label: "Remote Regions",
    heading: "Remote Region Trekking",
    description: "Off-the-beaten-path adventures in Mustang, Dolpo, Kanchenjunga, and beyond.",
  },
  {
    value: "bhutan",
    label: "Bhutan",
    heading: "Tours in Bhutan",
    description: "Cultural journeys and Himalayan treks in the Last Shangri-La.",
  },
];

const IMAGES = [
  MEDIA.hero.moun,
  MEDIA.hero.coord2,
  MEDIA.hero.post1,
  MEDIA.hero.post2,
  MEDIA.hero.post3,
  MEDIA.hero.oak,
  MEDIA.hero.oak2,
];

function tourId(index: number): string {
  return \`00000000-0000-4000-8000-\${String(index + 1).padStart(12, "0")}\`;
}

export function buildTourFromCatalog(entry: TourCatalogEntry, index: number): Tour {
  const image = IMAGES[index % IMAGES.length];
  const destLabel = entry.destination === "bhutan" ? "Bhutan" : entry.destination === "nepal" ? "Nepal" : "Asia";

  return {
    id: tourId(index),
    slug: entry.slug,
    title: entry.title,
    destination: entry.destination,
    category: entry.category,
    region: entry.region,
    short_description: \`\${entry.duration_days}-day \${destLabel.toLowerCase()} journey — \${entry.title}.\`,
    description: \`<p>\${entry.title} is one of our handpicked \${destLabel.toLowerCase()} experiences, designed for small groups with expert local guides.</p><p>From \${entry.duration_days} days of adventure to carefully planned logistics, we handle every detail so you can focus on the journey.</p>\`,
    hero_image: image,
    gallery_images: [image, IMAGES[(index + 1) % IMAGES.length], IMAGES[(index + 2) % IMAGES.length]],
    price_usd: entry.price_usd,
    deposit_percentage: 30,
    duration_days: entry.duration_days,
    difficulty: entry.difficulty,
    max_group_size: entry.destination === "bhutan" ? 10 : 12,
    review_count: entry.review_count,
    is_luxury: entry.is_luxury,
    highlights: [
      "Small group sizes with expert local guides",
      "Handcrafted itinerary with cultural immersion",
      "All essential permits and logistics included",
    ],
    inclusions: [
      "Accommodation as per itinerary",
      "Meals during the trip",
      "Licensed guide and support crew",
      "Permits and entry fees",
    ],
    exclusions: [
      "International flights",
      "Travel insurance",
      "Personal expenses and tips",
      "Visa fees where applicable",
    ],
    practical_info: \`<p><strong>Duration:</strong> \${entry.duration_days} days</p><p><strong>Difficulty:</strong> \${entry.difficulty}</p>\`,
    is_featured: entry.is_featured,
    status: "published",
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2025-01-01T00:00:00Z",
    itinerary_days: [],
  };
}

export function buildAllTours(): Tour[] {
  return TOUR_CATALOG.map((entry, index) => buildTourFromCatalog(entry, index));
}
`;

writeFileSync(join(__dirname, "../lib/tours-catalog.ts"), out);
console.log(`Generated ${entries.length} tours in lib/tours-catalog.ts`);
