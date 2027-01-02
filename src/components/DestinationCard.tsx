import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import type { Destination } from "@/lib/types";

interface DestinationCardProps {
  destination: Destination;
  packageCount?: number;
}

export function DestinationCard({ destination, packageCount }: DestinationCardProps) {
  return (
    <Link
      href={`/destinations/${destination.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-white border border-border-soft shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      <div className="relative h-64 w-full overflow-hidden bg-navy-900">
        <Image
          src={destination.hero_image_url}
          alt={`${destination.name} — Himalayan destination`}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent" />
        <div className="absolute top-4 left-4">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/95 backdrop-blur-xs px-3 py-1 text-xs font-bold text-navy-900 shadow-xs">
            <MapPin className="w-3.5 h-3.5 text-orange-500" />
            {destination.region_label}
          </span>
        </div>
        <div className="absolute bottom-4 left-5 right-5 text-white">
          <h3 className="font-display text-3xl font-bold tracking-tight">
            {destination.name}
          </h3>
          {typeof packageCount === "number" && (
            <p className="text-xs font-semibold text-orange-300 mt-1 uppercase tracking-wider">
              {packageCount} Tour {packageCount === 1 ? "Package" : "Packages"} Available
            </p>
          )}
        </div>
      </div>

      <div className="p-6 flex flex-col flex-1 justify-between gap-4">
        <p className="text-sm text-muted leading-relaxed">
          {destination.short_description}
        </p>

        <div className="pt-4 border-t border-border-soft flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-800">
            <Clock className="w-3.5 h-3.5 text-orange-500 shrink-0" />
            {destination.recommended_duration.split("(")[0].trim()}
          </span>
          <span className="inline-flex items-center gap-1 text-sm font-bold text-orange-600 group-hover:translate-x-0.5 transition-transform">
            Explore
            <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
