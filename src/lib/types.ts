export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
}

export interface Destination {
  id: string;
  slug: string;
  name: string;
  region_label: string;
  short_description: string;
  overview: string;
  hero_image_url: string;
  best_time_to_visit: string;
  recommended_duration: string;
  travel_info: string;
  attractions: string[];
  highlights: string[];
  gallery_urls: string[];
  sort_order: number;
  is_featured: boolean;
  is_active: boolean;
}

export interface TourPackage {
  id: string;
  slug: string;
  destination_slug: string;
  name: string;
  duration: string;
  nights: number;
  days: number;
  price: number | null;
  currency: string;
  price_label: string | null;
  summary: string;
  highlights: string[];
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  gallery_urls: string[];
  cover_image_url: string;
  is_featured: boolean;
  is_active: boolean;
  sort_order: number;
}

export interface GalleryImage {
  id: string;
  title: string;
  category: "Darjeeling" | "Sikkim" | "Nepal" | "Bhutan" | "Experiences";
  image_url: string;
  caption: string | null;
  storage_path?: string | null;
  sort_order: number;
  is_featured: boolean;
}

export interface Testimonial {
  id: string;
  customer_name: string;
  location: string | null;
  destination: string | null;
  rating: number;
  review_text: string;
  travel_date: string | null;
  is_verified: boolean;
  created_at?: string;
}

export type EnquiryStatus = "new" | "contacted" | "quoted" | "confirmed" | "closed";

export interface Enquiry {
  id: string;
  reference_code: string;
  customer_name: string;
  phone: string;
  email: string;
  destination: string;
  package_name: string | null;
  travel_date: string | null;
  travellers: number;
  days: number;
  budget: string | null;
  special_requirements: string | null;
  status: EnquiryStatus;
  admin_notes: string | null;
  created_at: string;
  updated_at?: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  phone: string | null;
  email: string;
  subject: string | null;
  message: string;
  is_resolved: boolean;
  created_at: string;
}

export interface HeroContent {
  eyebrow: string;
  headline: string;
  tagline: string;
  subheadline: string;
}

export interface CompanyContent {
  brandName: string;
  tagline: string;
  focus: string;
  phone: string;
  secondaryPhone?: string;
  whatsapp: string;
  email: string;
  address: string;
  officeHours: string;
  intro: string;
  mission: string;
}

export interface SiteContentBundle {
  hero: HeroContent;
  company: CompanyContent;
}
