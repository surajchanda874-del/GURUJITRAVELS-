import {
  DEFAULT_COMPANY_CONTENT,
  DEFAULT_DESTINATIONS,
  DEFAULT_GALLERY_IMAGES,
  DEFAULT_HERO_CONTENT,
  DEFAULT_PACKAGES,
  SITE_BRAND,
} from "./catalog-defaults";
import { createClient } from "./supabase/server";
import type {
  CompanyContent,
  Destination,
  GalleryImage,
  HeroContent,
  SiteContentBundle,
  Testimonial,
  TourPackage,
} from "./types";

function normalizeArray<T>(value: unknown, fallback: T[] = []): T[] {
  if (Array.isArray(value)) return value as T[];
  return fallback;
}

export async function getDestinations(): Promise<Destination[]> {
  try {
    const supabase = await createClient();
    if (!supabase) return DEFAULT_DESTINATIONS;

    const { data, error } = await supabase
      .from("destinations")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) return DEFAULT_DESTINATIONS;

    return data.map((row) => ({
      ...row,
      attractions: normalizeArray<string>(row.attractions),
      highlights: normalizeArray<string>(row.highlights),
      gallery_urls: normalizeArray<string>(row.gallery_urls),
    })) as Destination[];
  } catch {
    return DEFAULT_DESTINATIONS;
  }
}

export async function getDestinationBySlug(slug: string): Promise<Destination | null> {
  try {
    const supabase = await createClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("destinations")
        .select("*")
        .eq("slug", slug)
        .eq("is_active", true)
        .maybeSingle();

      if (!error && data) {
        return {
          ...data,
          attractions: normalizeArray<string>(data.attractions),
          highlights: normalizeArray<string>(data.highlights),
          gallery_urls: normalizeArray<string>(data.gallery_urls),
        } as Destination;
      }
    }
  } catch {
    // Fall back to default catalog
  }
  return DEFAULT_DESTINATIONS.find((d) => d.slug === slug) ?? null;
}

export async function getPackages(): Promise<TourPackage[]> {
  try {
    const supabase = await createClient();
    if (!supabase) return DEFAULT_PACKAGES;

    const { data, error } = await supabase
      .from("packages")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) return DEFAULT_PACKAGES;

    return data.map((row) => ({
      ...row,
      price: row.price === null || row.price === undefined ? null : Number(row.price),
      highlights: normalizeArray<string>(row.highlights),
      itinerary: normalizeArray(row.itinerary),
      inclusions: normalizeArray<string>(row.inclusions),
      exclusions: normalizeArray<string>(row.exclusions),
      gallery_urls: normalizeArray<string>(row.gallery_urls),
    })) as TourPackage[];
  } catch {
    return DEFAULT_PACKAGES;
  }
}

export async function getPackagesByDestination(destinationSlug: string): Promise<TourPackage[]> {
  const all = await getPackages();
  return all.filter((p) => p.destination_slug === destinationSlug);
}

export async function getPackageBySlug(slug: string): Promise<TourPackage | null> {
  try {
    const supabase = await createClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("packages")
        .select("*")
        .eq("slug", slug)
        .eq("is_active", true)
        .maybeSingle();

      if (!error && data) {
        return {
          ...data,
          price: data.price === null || data.price === undefined ? null : Number(data.price),
          highlights: normalizeArray<string>(data.highlights),
          itinerary: normalizeArray(data.itinerary),
          inclusions: normalizeArray<string>(data.inclusions),
          exclusions: normalizeArray<string>(data.exclusions),
          gallery_urls: normalizeArray<string>(data.gallery_urls),
        } as TourPackage;
      }
    }
  } catch {
    // Fall back to default catalog
  }
  return DEFAULT_PACKAGES.find((p) => p.slug === slug) ?? null;
}

export async function getGalleryImages(): Promise<GalleryImage[]> {
  try {
    const supabase = await createClient();
    if (!supabase) return DEFAULT_GALLERY_IMAGES;

    const { data, error } = await supabase
      .from("gallery_images")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error || !data || data.length === 0) return DEFAULT_GALLERY_IMAGES;
    return data as GalleryImage[];
  } catch {
    return DEFAULT_GALLERY_IMAGES;
  }
}

/**
 * Only returns admin-verified real customer reviews from Supabase.
 * Never returns fabricated/placeholder reviews.
 */
export async function getVerifiedTestimonials(): Promise<Testimonial[]> {
  try {
    const supabase = await createClient();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from("testimonials")
      .select("*")
      .eq("is_verified", true)
      .order("created_at", { ascending: false });

    if (error || !data) return [];
    return data as Testimonial[];
  } catch {
    return [];
  }
}

export async function getSiteContent(): Promise<SiteContentBundle> {
  const fallback: SiteContentBundle = {
    hero: DEFAULT_HERO_CONTENT,
    company: DEFAULT_COMPANY_CONTENT,
  };

  try {
    const supabase = await createClient();
    if (!supabase) return fallback;

    const { data, error } = await supabase.from("site_content").select("key, value");
    if (error || !data || data.length === 0) return fallback;

    const map = new Map<string, Record<string, unknown>>();
    for (const row of data) {
      if (row.key && row.value && typeof row.value === "object") {
        map.set(row.key as string, row.value as Record<string, unknown>);
      }
    }

    const hero = map.get("hero")
      ? ({ ...DEFAULT_HERO_CONTENT, ...map.get("hero") } as HeroContent)
      : DEFAULT_HERO_CONTENT;
    const company = map.get("company")
      ? ({
          ...DEFAULT_COMPANY_CONTENT,
          ...map.get("company"),
          brandName: SITE_BRAND.name,
        } as CompanyContent)
      : DEFAULT_COMPANY_CONTENT;

    return { hero, company };
  } catch {
    return fallback;
  }
}
