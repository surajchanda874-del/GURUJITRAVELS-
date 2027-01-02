import type { Metadata } from "next";
import { getDestinations, getPackages } from "@/lib/data";
import { PackagesFilterClient } from "@/components/PackagesFilterClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Tour Packages — Darjeeling, Sikkim, Nepal & Bhutan",
  description:
    "Browse customizable Darjeeling (2N/3D, 3N/4D, 4N/5D), Sikkim (Gangtok, Tsomgo, North Sikkim, Pelling), Nepal (Kathmandu & Pokhara), and Bhutan (Thimphu, Punakha & Paro) tour packages from GURUJI TRAVELS.",
};

export default async function PackagesPage({
  searchParams,
}: {
  searchParams: Promise<{ destination?: string }>;
}) {
  const { destination } = await searchParams;
  const [packages, destinations] = await Promise.all([
    getPackages(),
    getDestinations(),
  ]);

  return (
    <div className="bg-white">
      <section className="bg-navy-900 text-white py-16 sm:py-20">
        <div className="container-max space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-orange-400">
            Tailored Itineraries
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold">
            Tour Packages
          </h1>
          <p className="text-base text-white/80 max-w-2xl leading-relaxed">
            Explore our core Darjeeling, Sikkim, Nepal, and Bhutan itineraries. Where rates are listed as &ldquo;Price on Request&rdquo;, our team shares a real season quotation tailored to your dates, hotel tier, and group size.
          </p>
        </div>
      </section>

      <section className="container-max py-12 sm:py-16">
        <PackagesFilterClient
          packages={packages}
          destinations={destinations}
          initialDestination={destination || "all"}
        />
      </section>
    </div>
  );
}
