import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getDestinations, getPackages } from "@/lib/data";
import { DestinationCard } from "@/components/DestinationCard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Destinations — Darjeeling, Sikkim, Nepal & Bhutan",
  description:
    "Explore detailed travel guides, attractions, best seasons, and tour packages for Darjeeling, Sikkim, Nepal, and Bhutan with GURUJI TRAVELS.",
};

export default async function DestinationsPage() {
  const [destinations, packages] = await Promise.all([
    getDestinations(),
    getPackages(),
  ]);

  return (
    <div className="bg-white">
      <section className="bg-navy-900 text-white py-16 sm:py-20">
        <div className="container-max space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-orange-400">
            DARJEELING | SIKKIM | NEPAL | BHUTAN
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold">
            Our Himalayan Destinations
          </h1>
          <p className="text-base text-white/80 max-w-2xl leading-relaxed">
            Every destination page includes key attractions, best time to visit, recommended durations, travel &amp; permit guidance, gallery photos, and available packages.
          </p>
        </div>
      </section>

      <section className="container-max py-14 sm:py-20 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {destinations.map((dest) => (
            <DestinationCard
              key={dest.id}
              destination={dest}
              packageCount={
                packages.filter((p) => p.destination_slug === dest.slug).length
              }
            />
          ))}
        </div>

        <div className="rounded-2xl bg-navy-50 border border-border-soft p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-navy-900">
              Want to combine Darjeeling, Sikkim, Nepal &amp; Bhutan?
            </h2>
            <p className="text-sm text-muted mt-1">
              We can craft a single multi-destination itinerary starting from NJP Station or Bagdogra Airport.
            </p>
          </div>
          <Link
            href="/enquiry"
            className="inline-flex items-center gap-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 text-sm font-bold transition-colors shrink-0"
          >
            Plan Custom Trip
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
