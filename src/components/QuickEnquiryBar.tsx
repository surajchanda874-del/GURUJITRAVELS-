"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Calendar, Compass, Search, Users } from "lucide-react";

interface QuickEnquiryBarProps {
  destinations: Array<{ slug: string; name: string }>;
}

export function QuickEnquiryBar({ destinations }: QuickEnquiryBarProps) {
  const router = useRouter();
  const [destination, setDestination] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [travellers, setTravellers] = useState("2");

  const handlePlan = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destination) params.set("destination", destination);
    if (travelDate) params.set("date", travelDate);
    if (travellers) params.set("travellers", travellers);
    router.push(`/enquiry?${params.toString()}`);
  };

  const handleBrowse = () => {
    if (destination) {
      router.push(`/packages?destination=${encodeURIComponent(destination)}`);
    } else {
      router.push("/packages");
    }
  };

  return (
    <form
      onSubmit={handlePlan}
      className="rounded-2xl bg-white p-4 sm:p-5 shadow-2xl border border-white/60 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-end"
    >
      <div className="sm:col-span-2 lg:col-span-4">
        <label
          htmlFor="quick-destination"
          className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy-900 mb-1.5"
        >
          <Compass className="w-3.5 h-3.5 text-orange-500" />
          Destination
        </label>
        <select
          id="quick-destination"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          className="w-full h-12 rounded-xl border border-border-soft bg-navy-50/50 px-3.5 text-sm font-medium text-navy-900 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
        >
          <option value="">All Destinations (Darjeeling / Sikkim / Nepal / Bhutan)</option>
          {destinations.map((d) => (
            <option key={d.slug} value={d.slug}>
              {d.name}
            </option>
          ))}
        </select>
      </div>

      <div className="lg:col-span-3">
        <label
          htmlFor="quick-date"
          className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy-900 mb-1.5"
        >
          <Calendar className="w-3.5 h-3.5 text-orange-500 shrink-0" />
          Travel Date
        </label>
        <input
          id="quick-date"
          type="date"
          value={travelDate}
          onChange={(e) => setTravelDate(e.target.value)}
          className="w-full h-12 rounded-xl border border-border-soft bg-navy-50/50 px-3.5 text-sm font-medium text-navy-900 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
        />
      </div>

      <div className="lg:col-span-2">
        <label
          htmlFor="quick-travellers"
          className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy-900 mb-1.5"
        >
          <Users className="w-3.5 h-3.5 text-orange-500 shrink-0" />
          Travellers
        </label>
        <input
          id="quick-travellers"
          type="number"
          min={1}
          max={100}
          value={travellers}
          onChange={(e) => setTravellers(e.target.value)}
          className="w-full h-12 rounded-xl border border-border-soft bg-navy-50/50 px-3.5 text-sm font-medium text-navy-900 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
        />
      </div>

      <div className="sm:col-span-2 lg:col-span-3 flex gap-2">
        <button
          type="submit"
          className="flex-1 h-12 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm px-4 shadow-sm transition-all whitespace-nowrap cursor-pointer"
        >
          Request Quote
        </button>
        <button
          type="button"
          onClick={handleBrowse}
          title="Search matching tour packages"
          aria-label="Search matching tour packages"
          className="h-12 w-12 shrink-0 rounded-xl bg-navy-900 hover:bg-navy-800 text-white inline-flex items-center justify-center transition-colors cursor-pointer"
        >
          <Search className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
}
