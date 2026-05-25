export type UserRole = "customer" | "admin";

export interface Profile {
  id: string;
  first_name: string | null;
  last_name: string | null;
  email: string | null;
  phone: string | null;
  country: string | null;
  role: UserRole;
  created_at: string;
}

export type TourCategory =
  | "trekking"
  | "white-water-rafting"
  | "jungle-safari"
  | "culture-heritage-india"
  | "tours-in-tibet"
  | "nepal-tour"
  | "helicopter-tour"
  | "peak-climbing"
  | "day-tours"
  | "trekking-in-bhutan"
  | "tours-in-bhutan"
  | "expedition";

export type TourRegion =
  | "everest-region"
  | "annapurna-region"
  | "langtang-region"
  | "remote-regions"
  | "bhutan";

export interface Tour {
  id: string;
  slug: string;
  title: string;
  destination: "nepal" | "bhutan" | "other";
  category: TourCategory | null;
  region: TourRegion | null;
  short_description: string | null;
  description: string | null;
  hero_image: string | null;
  gallery_images: string[] | null;
  price_usd: number;
  deposit_percentage: number;
  duration_days: number;
  difficulty: "easy" | "moderate" | "challenging" | null;
  max_group_size: number;
  review_count: number;
  is_luxury: boolean;
  highlights: string[] | null;
  inclusions: string[] | null;
  exclusions: string[] | null;
  practical_info: string | null;
  is_featured: boolean;
  status: "draft" | "published";
  created_at: string;
  updated_at: string;
  itinerary_days?: ItineraryDay[];
  tour_departures?: TourDeparture[];
}

export interface ItineraryDay {
  id: string;
  tour_id: string;
  day_number: number;
  title: string;
  description: string | null;
  accommodation: string | null;
  meals: string[] | null;
  created_at: string;
}

export interface TourDeparture {
  id: string;
  tour_id: string;
  departure_date: string;
  return_date: string | null;
  available_spots: number | null;
  is_available: boolean;
  created_at: string;
}

export interface Booking {
  id: string;
  reference: string;
  user_id: string | null;
  tour_id: string | null;
  departure_id: string | null;
  lead_first_name: string;
  lead_last_name: string;
  lead_email: string;
  lead_phone: string | null;
  lead_country: string | null;
  num_travellers: number;
  special_requirements: string | null;
  total_amount_usd: number | null;
  deposit_amount_usd: number | null;
  payment_type: "deposit" | "full" | null;
  amount_paid_usd: number;
  status: "pending" | "confirmed" | "cancelled";
  stripe_session_id: string | null;
  stripe_payment_intent_id: string | null;
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
  tour?: Tour;
  tour_departures?: TourDeparture;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  cover_image: string | null;
  content: string | null;
  category: string | null;
  author_name: string | null;
  author_avatar: string | null;
  read_time_minutes: number | null;
  status: "draft" | "published";
  published_at: string | null;
  created_at: string;
}

export interface Testimonial {
  id: string;
  name: string;
  destination: string | null;
  year: number | null;
  rating: number;
  quote: string;
  avatar_url: string | null;
  tour_id: string | null;
  is_featured: boolean;
  created_at: string;
}

export interface Subscriber {
  id: string;
  email: string;
  created_at: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
  linkedin?: string;
}

export interface TravellerDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  specialRequirements?: string;
  agreeToTerms: boolean;
}

export interface CheckoutPayload {
  tourId: string;
  departureId: string;
  numTravellers: number;
  paymentType: "deposit" | "full";
  traveller: TravellerDetails;
}

declare global {
  interface Window {
    Calendly?: {
      initPopupWidget: (options: { url: string }) => void;
    };
  }
}
