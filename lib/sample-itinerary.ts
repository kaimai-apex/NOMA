export interface ItineraryDay {
  day: number;
  place: string;
  summary: string;
  image: string;
}

export const SAMPLE_ITINERARY = {
  title: "10 days · Nepal · Mid-range adventure couple",
  subtitle: "What a Kai-designed trip actually looks like",
  budgetNote: "Custom trips typically start around $4,000/person all-in",
  days: [
    {
      day: 1,
      place: "Kathmandu",
      summary: "Arrive, private transfer, rooftop dinner with Kai's favorite Thamel spot — not the tourist strip.",
      image: "/sample-itinerary/day-01-kathmandu.jpg",
    },
    {
      day: 2,
      place: "Kathmandu Valley",
      summary: "Patan and Bhaktapur with a local guide who actually lives in the valley, not a bus tour.",
      image: "/sample-itinerary/day-02-patan.jpg",
    },
    {
      day: 3,
      place: "Pokhara",
      summary: "Scenic flight, lakeside check-in, short walk to World Peace Pagoda for first Annapurna views.",
      image: "/sample-itinerary/day-03-pokhara-pagoda.jpg",
    },
    {
      day: 4,
      place: "Ghandruk",
      summary: "Drive to trailhead, moderate trek through Gurung villages. Teahouse night, early bed.",
      image: "/sample-itinerary/day-04-ghandruk.jpg",
    },
    {
      day: 5,
      place: "Poon Hill",
      summary: "Pre-dawn push for sunrise over Dhaulagiri and Annapurna. Back for breakfast, slow afternoon.",
      image: "/sample-itinerary/day-05-poon-hill.jpg",
    },
    {
      day: 6,
      place: "Pokhara",
      summary: "Descend, recovery day. Optional paragliding or lakeside — your call, not a package upsell.",
      image: "/sample-itinerary/day-06-paragliding.jpg",
    },
    {
      day: 7,
      place: "Chitwan",
      summary: "Drive south. Afternoon canoe on the Rapti, evening with a naturalist guide Kai trusts.",
      image: "/sample-itinerary/day-07-chitwan-river.jpg",
    },
    {
      day: 8,
      place: "Chitwan",
      summary: "Jeep safari at dawn. Rhinos, deer, and if you're lucky — a quiet moment before the buses arrive.",
      image: "/sample-itinerary/day-08-rhino.jpg",
    },
    {
      day: 9,
      place: "Kathmandu",
      summary: "Fly or drive back. Last-night dinner at a place you'd never find without someone on the ground.",
      image: "/sample-itinerary/day-09-kathmandu-dinner.jpg",
    },
    {
      day: 10,
      place: "Departure",
      summary: "Private transfer out. Notes from Kai on what to do differently next time — because there will be a next time.",
      image: "/sample-itinerary/day-10-departure.jpg",
    },
  ] satisfies ItineraryDay[],
};
