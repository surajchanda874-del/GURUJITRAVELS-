import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  Tag,
  XCircle,
} from "lucide-react";
import { getPackageBySlug, getPackagesByDestination } from "@/lib/data";
import { SITE_BRAND } from "@/lib/catalog-defaults";
import {
  buildWhatsAppUrl,
  formatPackagePrice,
  getDestinationDisplayName,
} from "@/lib/utils";
import { PackageGalleryClient } from "@/components/PackageGalleryClient";
import { PackageCard } from "@/components/PackageCard";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = await getPackageBySlug(slug);
  if (!pkg) return { title: "Package Not Found" };
  return {
    title: `${pkg.name} (${pkg.duration})`,
    description: pkg.summary,
    openGraph: {
      title: `${pkg.name} — GURUJI TRAVELS`,
      description: pkg.summary,
      images: [{ url: pkg.cover_image_url }],
    },
  };
}

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = await getPackageBySlug(slug);
  if (!pkg) notFound();

  const related = (await getPackagesByDestination(pkg.destination_slug))
    .filter((p) => p.slug !== pkg.slug)
    .slice(0, 3);

  const destinationName = getDestinationDisplayName(pkg.destination_slug);
  const displayPrice = formatPackagePrice(pkg.price, pkg.currency, pkg.price_label);
  const hasPrice = pkg.price !== null && pkg.price !== undefined;

  const waUrl = buildWhatsAppUrl(
    `Hello GURUJI TRAVELS! I am interested in "${pkg.name}" (${pkg.duration}). Please share availability and a quotation.`
  );

  const galleryList =
    pkg.gallery_urls.length > 0 ? pkg.gallery_urls : [pkg.cover_image_url];

  return (
    <div className="bg-white">
      {/* Header Banner */}
      <section className="bg-navy-900 text-white py-10 sm:py-14">
        <div className="container-max space-y-4">
          <Link
            href="/packages"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to All Packages
          </Link>
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
            <Link
              href={`/destinations/${pkg.destination_slug}`}
              className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 hover:bg-orange-500 transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-orange-400" />
              {destinationName}
            </Link>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1">
              <Calendar className="w-3.5 h-3.5 text-orange-400" />
              {pkg.duration}
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold max-w-4xl leading-tight">
            {pkg.name}
          </h1>
          <p className="text-base text-white/80 max-w-3xl leading-relaxed">
            {pkg.summary}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="container-max py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column */}
          <div className="lg:col-span-8 space-y-10">
            <PackageGalleryClient images={galleryList} altBase={pkg.name} />

            {/* Highlights */}
            {pkg.highlights.length > 0 && (
              <div className="rounded-2xl bg-navy-50 border border-border-soft p-6 space-y-4">
                <h2 className="font-display text-2xl font-bold text-navy-900">
                  Tour Highlights
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-navy-900">
                  {pkg.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Day-by-Day Itinerary */}
            <div className="space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
                Day-by-Day Itinerary
              </h2>
              <div className="space-y-4">
                {pkg.itinerary.map((step) => (
                  <div
                    key={step.day}
                    className="rounded-2xl border border-border-soft bg-white p-5 sm:p-6 flex gap-4 sm:gap-5 shadow-xs"
                  >
                    <div className="h-11 w-11 rounded-xl bg-navy-900 text-orange-400 font-extrabold text-sm flex flex-col items-center justify-center shrink-0">
                      <span className="text-[9px] uppercase leading-none text-white/70">
                        Day
                      </span>
                      <span className="leading-tight">{step.day}</span>
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-base sm:text-lg font-bold text-navy-900">
                        {step.title}
                      </h3>
                      <p className="text-sm text-muted leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-muted italic">
                Note: Final sightseeing order and timings may adjust for mountain weather, road conditions, or protected area permit availability.
              </p>
            </div>

            {/* Inclusions & Exclusions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-emerald-50/60 border border-emerald-200/80 p-6 space-y-4">
                <h3 className="text-lg font-bold text-navy-900 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  Inclusions
                </h3>
                <ul className="space-y-2.5 text-sm text-navy-900">
                  {pkg.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-600 shrink-0" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-rose-50/60 border border-rose-200/80 p-6 space-y-4">
                <h3 className="text-lg font-bold text-navy-900 flex items-center gap-2">
                  <XCircle className="w-5 h-5 text-rose-600" />
                  Exclusions
                </h3>
                <ul className="space-y-2.5 text-sm text-navy-900">
                  {pkg.exclusions.map((exc) => (
                    <li key={exc} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-rose-500 shrink-0" />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Sticky Booking Card */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 rounded-2xl border border-border-soft bg-white shadow-lg p-6 space-y-5">
              <div className="pb-4 border-b border-border-soft">
                <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-muted">
                  <Tag className="w-3.5 h-3.5 text-orange-500" />
                  {hasPrice ? "Package Price (Starting)" : "Package Tariff"}
                </span>
                <p className="text-3xl font-extrabold text-navy-900 mt-1">
                  {displayPrice}
                </p>
                {!hasPrice && (
                  <p className="text-xs text-muted mt-1 leading-relaxed">
                    Rates vary by season, hotel category, vehicle type, and group size. Request a real quote tailored to your dates.
                  </p>
                )}
              </div>

              <dl className="space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted">Destination</dt>
                  <dd className="font-bold text-navy-900">{destinationName}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">Duration</dt>
                  <dd className="font-bold text-navy-900">{pkg.duration}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">Customization</dt>
                  <dd className="font-bold text-emerald-700">Available</dd>
                </div>
              </dl>

              <div className="space-y-2.5 pt-2">
                <Link
                  href={`/enquiry?destination=${encodeURIComponent(destinationName)}&package=${encodeURIComponent(pkg.name)}`}
                  className="w-full h-12 inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm shadow-sm transition-colors"
                >
                  Book Now / Enquire
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-12 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Get Quote on WhatsApp
                </a>
                <a
                  href={SITE_BRAND.phoneHref}
                  className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-xl border border-border-soft hover:border-navy-900 text-navy-900 font-semibold text-sm transition-colors"
                >
                  <Phone className="w-4 h-4 text-orange-500" />
                  Call {SITE_BRAND.phoneDisplay}
                </a>
                <a
                  href={SITE_BRAND.secondaryPhoneHref}
                  className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-xl border border-border-soft hover:border-navy-900 text-navy-900 font-semibold text-sm transition-colors"
                >
                  <Phone className="w-4 h-4 text-orange-500" />
                  Call {SITE_BRAND.secondaryPhoneDisplay}
                </a>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Packages */}
        {related.length > 0 && (
          <div className="mt-16 pt-12 border-t border-border-soft space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
              More {destinationName} Packages
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {related.map((p) => (
                <PackageCard key={p.id} pkg={p} />
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
