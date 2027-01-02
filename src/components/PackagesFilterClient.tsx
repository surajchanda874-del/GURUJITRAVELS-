"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { Destination, TourPackage } from "@/lib/types";
import { PackageCard } from "./PackageCard";
import { cn } from "@/lib/utils";

interface PackagesFilterClientProps {
  packages: TourPackage[];
  destinations: Destination[];
  initialDestination?: string;
}

export function PackagesFilterClient({
  packages,
  destinations,
  initialDestination = "all",
}: PackagesFilterClientProps) {
  const [selectedDest, setSelectedDest] = useState<string>(initialDestination || "all");
  const [durationFilter, setDurationFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    return packages.filter((pkg) => {
      if (selectedDest !== "all" && pkg.destination_slug !== selectedDest) {
        return false;
      }
      if (durationFilter === "short" && pkg.days > 3) return false;
      if (durationFilter === "medium" && (pkg.days < 4 || pkg.days > 5)) return false;
      if (durationFilter === "long" && pkg.days < 6) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hay = `${pkg.name} ${pkg.summary} ${pkg.duration} ${pkg.destination_slug} ${pkg.highlights.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [packages, selectedDest, durationFilter, searchQuery]);

  const resetFilters = () => {
    setSelectedDest("all");
    setDurationFilter("all");
    setSearchQuery("");
  };

  const hasActiveFilter = selectedDest !== "all" || durationFilter !== "all" || searchQuery.trim() !== "";

  return (
    <div className="space-y-8">
      {/* Filter Controls */}
      <div className="rounded-2xl bg-navy-50 border border-border-soft p-4 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Destination Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy-900 mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5 text-orange-500" />
              Destination:
            </span>
            <button
              type="button"
              onClick={() => setSelectedDest("all")}
              className={cn(
                "px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer",
                selectedDest === "all"
                  ? "bg-navy-900 text-white shadow-xs"
                  : "bg-white text-navy-900 border border-border-soft hover:border-orange-400"
              )}
            >
              All ({packages.length})
            </button>
            {destinations.map((dest) => {
              const count = packages.filter((p) => p.destination_slug === dest.slug).length;
              return (
                <button
                  key={dest.slug}
                  type="button"
                  onClick={() => setSelectedDest(dest.slug)}
                  className={cn(
                    "px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer",
                    selectedDest === dest.slug
                      ? "bg-orange-500 text-white shadow-xs"
                      : "bg-white text-navy-900 border border-border-soft hover:border-orange-400"
                  )}
                >
                  {dest.name} ({count})
                </button>
              );
            })}
          </div>

          {/* Search & Duration */}
          <div className="flex flex-col sm:flex-row gap-2.5 lg:w-auto">
            <div className="relative flex-1 sm:w-60">
              <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tours (e.g. Tsomgo)..."
                aria-label="Search tour packages"
                className="w-full h-10 rounded-xl border border-border-soft bg-white pl-10 pr-3 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <select
              value={durationFilter}
              onChange={(e) => setDurationFilter(e.target.value)}
              aria-label="Filter by duration"
              className="h-10 rounded-xl border border-border-soft bg-white px-3 text-sm font-medium text-navy-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="all">Any Duration</option>
              <option value="short">Up to 3 Days</option>
              <option value="medium">4 – 5 Days</option>
              <option value="long">6+ Days</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-muted pt-2 border-t border-border-soft/80">
          <p>
            Showing <strong className="text-navy-900">{filtered.length}</strong> of{" "}
            <strong className="text-navy-900">{packages.length}</strong> packages
          </p>
          {hasActiveFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 font-semibold text-orange-600 hover:underline cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border-soft bg-white p-12 text-center">
          <p className="text-lg font-bold text-navy-900">
            No matching packages found
          </p>
          <p className="mt-2 text-sm text-muted">
            Try clearing your filters or send us a custom enquiry — we design flexible trips across Darjeeling, Sikkim, Nepal, and Bhutan.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex items-center justify-center rounded-lg bg-navy-900 text-white px-5 py-2.5 text-sm font-bold hover:bg-orange-500 transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {filtered.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      )}
    </div>
  );
}
