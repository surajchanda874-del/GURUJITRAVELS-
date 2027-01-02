import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, MapPin, Tag } from "lucide-react";
import type { TourPackage } from "@/lib/types";
import { formatPackagePrice, getDestinationDisplayName } from "@/lib/utils";

interface PackageCardProps {
  pkg: TourPackage;
}

export function PackageCard({ pkg }: PackageCardProps) {
  const displayPrice = formatPackagePrice(pkg.price, pkg.currency, pkg.price_label);
  const hasConfirmedPrice = pkg.price !== null && pkg.price !== undefined;

  return (
    <article className="group flex flex-col h-full overflow-hidden rounded-2xl bg-white border border-border-soft shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <Link href={`/packages/${pkg.slug}`} className="relative block h-56 w-full overflow-hidden bg-navy-900">
        <Image
          src={pkg.cover_image_url}
          alt={pkg.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/65 via-transparent to-transparent" />
        <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-navy-900/90 text-white px-3 py-1 text-xs font-semibold backdrop-blur-xs">
            <MapPin className="w-3 h-3 text-orange-400" />
            {getDestinationDisplayName(pkg.destination_slug)}
          </span>
          {pkg.is_featured && (
            <span className="inline-flex items-center rounded-full bg-orange-500 text-white px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide">
              Popular
            </span>
          )}
        </div>
        <div className="absolute bottom-3 left-3.5">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-bold text-navy-900 shadow-xs">
            <Calendar className="w-3.5 h-3.5 text-orange-500" />
            {pkg.duration}
          </span>
        </div>
      </Link>

      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <Link href={`/packages/${pkg.slug}`}>
          <h3 className="text-lg font-bold text-navy-900 group-hover:text-orange-600 transition-colors leading-snug">
            {pkg.name}
          </h3>
        </Link>

        <p className="mt-2.5 text-sm text-muted leading-relaxed line-clamp-2">
          {pkg.summary}
        </p>

        <ul className="mt-4 space-y-1.5 text-xs text-navy-800">
          {pkg.highlights.slice(0, 2).map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-orange-500 shrink-0" />
              <span className="line-clamp-1">{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-5 border-t border-border-soft flex items-center justify-between gap-3">
          <div>
            <span className="flex items-center gap-1 text-[11px] uppercase tracking-wider font-semibold text-muted">
              <Tag className="w-3 h-3 text-orange-500" />
              {hasConfirmedPrice ? "Starting From" : "Tariff"}
            </span>
            <p className="text-base font-extrabold text-navy-900">
              {displayPrice}
            </p>
          </div>

          <Link
            href={`/packages/${pkg.slug}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 hover:bg-orange-500 text-white px-4 py-2.5 text-xs font-bold transition-colors shrink-0"
          >
            View Plan
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
