export interface JourneyBucket {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  destinations: string[];
  examples: string[];
  idealFor: string;
}

export const JOURNEY_BUCKETS: JourneyBucket[] = [
  {
    slug: "pure-trekking",
    title: "Pure Trekking",
    tagline: "Multi-day trails through the Himalayas",
    description:
      "Classic teahouse and camping treks for people who want long days on the trail, high passes, and big mountain views, from Everest and Annapurna to Langtang and remote valleys.",
    destinations: ["Nepal", "Bhutan"],
    idealFor: "Fit travellers ready for altitude, long walking days, and teahouse life.",
    examples: [
      "Everest Base Camp & Gokyo Valley",
      "Annapurna Circuit & Base Camp",
      "Langtang & Gosaikunda",
      "Manaslu, Upper Mustang & Dolpo",
      "Druk Path & Jomolhari (Bhutan)",
    ],
  },
  {
    slug: "pure-adventure",
    title: "Pure Adventure",
    tagline: "Expeditions, peaks, and high-stakes routes",
    description:
      "For travellers chasing the hardest routes: high passes, peak climbs, and expedition-style journeys that demand preparation, grit, and time.",
    destinations: ["Nepal", "Bhutan"],
    idealFor: "Experienced adventurers with prior trekking or climbing background.",
    examples: [
      "Everest 3 Passes & Kangshung Face",
      "Island Peak, Mera Peak & Lobuche",
      "Ama Dablam & expedition peaks",
      "Kanchenjunga & Makalu remote treks",
      "Upper Dolpo & Dhaulagiri circuits",
    ],
  },
  {
    slug: "cultural-immersion",
    title: "Cultural Immersion",
    tagline: "Temples, dzongs, villages, and living traditions",
    description:
      "Slow, meaningful travel through Nepal and Bhutan: monasteries, festivals, local food, artisan villages, and time to actually understand a place.",
    destinations: ["Nepal", "Bhutan"],
    idealFor: "Curious travellers who want depth, not just landmarks.",
    examples: [
      "Bhutan cultural circuits & dzong visits",
      "Kathmandu Valley heritage & Pokhara",
      "Tiger's Nest & central Bhutan",
      "Patan, Bhaktapur & living Newari culture",
      "Village homestays & local craft traditions",
    ],
  },
  {
    slug: "safari-wildlife",
    title: "Safari & Wildlife",
    tagline: "Jungle, rhinos, tigers, and birdlife",
    description:
      "Nepal's lowland national parks: jeep safaris, canoe rides, and guided walks through some of the richest wildlife habitat in Asia.",
    destinations: ["Nepal"],
    idealFor: "Nature lovers, families, and photographers.",
    examples: [
      "Chitwan National Park wildlife tour",
      "Bardia safari adventure",
      "Jungle excursion combos with Kathmandu",
      "Bird watching across Nepal",
    ],
  },
  {
    slug: "active-travel",
    title: "Active Travel",
    tagline: "Rafting, cycling, day hikes, and adrenaline",
    description:
      "Shorter, high-energy experiences, perfect as add-ons to a longer trip or for travellers who want movement every day without committing to a two-week trek.",
    destinations: ["Nepal"],
    idealFor: "Energetic travellers who want variety and action.",
    examples: [
      "Trishuli & Marshyangdi river rafting",
      "Paragliding in Pokhara",
      "Day cycling & rock climbing in Kathmandu",
      "Pikey Peak, Poon Hill & short hill treks",
      "Motorbike tours across Nepal",
    ],
  },
  {
    slug: "slow-travel",
    title: "Slow Travel",
    tagline: "Comfortable pace, shorter days, no roughing it",
    description:
      "Gently paced itineraries designed for comfort: shorter walks, good hotels, scenic drives, and enough rest built in. Ideal for senior travellers or anyone who prefers ease over endurance.",
    destinations: ["Nepal", "Bhutan"],
    idealFor: "Senior travellers, couples, and anyone who wants the Himalayas without the hardship.",
    examples: [
      "Everest View & Panorama short treks",
      "Bhutan 4 to 7 day comfort programs",
      "Nepal experience tour for senior citizens",
      "Kathmandu, Pokhara & Lumbini at an easy pace",
      "Luxury lodge treks in the Everest region",
    ],
  },
];

export function getJourneyBucket(slug: string): JourneyBucket | undefined {
  return JOURNEY_BUCKETS.find((b) => b.slug === slug);
}

export function getAllBucketSlugs(): string[] {
  return JOURNEY_BUCKETS.map((b) => b.slug);
}
