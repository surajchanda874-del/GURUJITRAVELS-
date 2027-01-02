import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Compass,
  Info,
  MapPin,
  MessageCircle,
  Sun,
} from "lucide-react";
import { getDestinationBySlug, getPackagesByDestination } from "@/lib/data";
import { PackageCard } from "@/components/PackageCard";
import { buildWhatsAppUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const destination = await getDestinationBySlug(slug);
  if (!destination) return { title: "Destination Not Found" };
  return {
    title: `${destination.name} Tour Guide & Packages`,
    description: destination.short_description,
    openGraph: {
      title: `${destination.name} — GURUJI TRAVELS`,
      description: destination.short_description,
      images: [{ url: destination.hero_image_url }],
    },
  };
}

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const destination = await getDestinationBySlug(slug);
  if (!destination) notFound();

  const packages = await getPackagesByDestination(destination.slug);
  const waUrl = buildWhatsAppUrl(
    `Hello GURUJI TRAVELS! I am interested in planning a ${destination.name} tour.`
  );

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative bg-navy-950 text-white overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={destination.hero_image_url}
            alt={destination.name}
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/55 to-navy-950/40" />
        </div>
        <div className="relative container-max py-16 sm:py-24 space-y-5">
          <Link
            href="/destinations"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Destinations
          </Link>
          <div className="space-y-3 max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 px-3.5 py-1 text-xs font-semibold">
              <MapPin className="w-3.5 h-3.5 text-orange-400" />
              {destination.region_label}
            </span>
            <h1 className="font-display text-4xl sm:text-6xl font-bold">
              {destination.name}
            </h1>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed">
              {destination.short_description}
            </p>
          </div>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              href={`/enquiry?destination=${encodeURIComponent(destination.name)}`}
              className="inline-flex items-center gap-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 text-sm font-bold transition-colors"
            >
              Enquire for {destination.name}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 text-sm font-bold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      </section>

      {/* Main Details */}
      <section className="container-max py-14 sm:py-20 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Overview & Attractions */}
          <div className="lg:col-span-8 space-y-10">
            <div className="space-y-3">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
                Destination Overview
              </h2>
              <p className="text-base text-muted leading-relaxed">
                {destination.overview}
              </p>
            </div>

            {destination.highlights.length > 0 && (
              <div className="rounded-2xl bg-orange-50/70 border border-orange-200/70 p-6 space-y-4">
                <h3 className="text-lg font-bold text-navy-900 flex items-center gap-2">
                  <Compass className="w-5 h-5 text-orange-500" />
                  Journey Highlights with GURUJI TRAVELS
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-navy-900">
                  {destination.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="space-y-4">
              <h3 className="font-display text-2xl font-bold text-navy-900">
                Key Tourist Attractions
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {destination.attractions.map((place) => (
                  <div
                    key={place}
                    className="flex items-center gap-3 rounded-xl border border-border-soft bg-white p-3.5 text-sm font-medium text-navy-900"
                  >
                    <MapPin className="w-4 h-4 text-orange-500 shrink-0" />
                    <span>{place}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Info Sidebar */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="rounded-2xl bg-navy-50 border border-border-soft p-6 space-y-5 sticky top-28">
              <div className="space-y-1.5">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-600">
                  <Sun className="w-4 h-4" />
                  Best Time to Visit
                </p>
                <p className="text-sm text-navy-900 leading-relaxed">
                  {destination.best_time_to_visit}
                </p>
              </div>

              <div className="pt-4 border-t border-border-soft space-y-1.5">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-600">
                  <CalendarClock className="w-4 h-4" />
                  Suggested Duration
                </p>
                <p className="text-sm font-semibold text-navy-900">
                  {destination.recommended_duration}
                </p>
              </div>

              <div className="pt-4 border-t border-border-soft space-y-1.5">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-600">
                  <Info className="w-4 h-4" />
                  Travel &amp; Access Info
                </p>
                <p className="text-sm text-navy-900 leading-relaxed">
                  {destination.travel_info}
                </p>
              </div>

              <div className="pt-4 border-t border-border-soft space-y-2.5">
                <Link
                  href={`/enquiry?destination=${encodeURIComponent(destination.name)}`}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 text-sm font-bold transition-colors"
                >
                  Request Custom Quote
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 hover:bg-navy-800 text-white px-5 py-3 text-sm font-bold transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </aside>
        </div>

        {/* Image Gallery */}
        {destination.gallery_urls.length > 0 && (
          <div className="space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
              {destination.name} Gallery
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {destination.gallery_urls.map((src, i) => (
                <div
                  key={`${src}-${i}`}
                  className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-navy-900 shadow-xs"
                >
                  <Image
                    src={src}
                    alt={`${destination.name} view ${i + 1}`}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Available Packages */}
        <div className="space-y-6 pt-4 border-t border-border-soft">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-orange-600">
                Available Tours
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
                {destination.name} Tour Packages
              </h2>
            </div>
            <Link
              href={`/packages?destination=${destination.slug}`}
              className="text-sm font-bold text-orange-600 hover:underline inline-flex items-center gap-1"
            >
              View in Package Catalog
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {packages.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {packages.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-border-soft p-10 text-center text-muted">
              Custom {destination.name} itineraries are available on request.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
