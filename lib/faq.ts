export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How does the consulting process work?",
    answer:
      "Most trips come together in about three calls over two weeks. First call: where you're going, who's coming, and what you actually want. I send back a custom proposal. Second call: we shape it. Third call: we book it. I stay available through the trip itself.",
  },
  {
    question: "What does a trip typically cost?",
    answer:
      "Trips usually range from $4,000 to $30,000 per person depending on duration, season, and style. I can build something for almost any budget above $4k/person — the call is where we figure out what's realistic for you.",
  },
  {
    question: "Is there a planning fee?",
    answer:
      "The initial consultation is free. If we move forward, planning is included in the trip cost — there is no separate fee on top of what you pay for the journey itself.",
  },
  {
    question: "What if I need to cancel?",
    answer:
      "Cancellation terms depend on the operators and hotels involved — I walk you through this before you commit. I always push for the most flexible terms available, but Himalayan travel has real lead times. We'll discuss this on the first call.",
  },
  {
    question: "Are you bonded or insured?",
    answer:
      "I'm building NOMA as a transparent, founder-led consultancy. I'll share full licensing and insurance details as they're finalized. Until then, every operator I work with carries their own local licenses and insurance — and I only work with ones I've used personally.",
  },
  {
    question: "Do you handle visas, vaccines, and gear?",
    answer:
      "I guide you through all of it: visa requirements, recommended vaccines, gear lists tailored to your specific trek or route, and what you can rent vs. buy in Kathmandu. You won't get a generic PDF — you get a list for your trip.",
  },
  {
    question: "Are you a travel agent or a tour operator?",
    answer:
      "I'm a travel consultant. I design your itinerary and connect you with vetted local operators I've worked with directly. I don't run group tours off a shelf — every trip is built for your party.",
  },
  {
    question: "What's the minimum lead time?",
    answer:
      "Six weeks is the practical minimum for Nepal and Bhutan. Longer is better for peak season (October–November) and for trips that need permits or helicopter slots. If you're flexible, we can often move faster.",
  },
];
