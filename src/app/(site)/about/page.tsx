import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CarFront,
  Compass,
  FileCheck2,
  MapPin,
  ShieldCheck,
  SlidersHorizontal,
  Ticket,
} from "lucide-react";
import { getSiteContent } from "@/lib/data";
import { SITE_BRAND } from "@/lib/catalog-defaults";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about GURUJI TRAVELS — located on NJP Station Road, Siliguri, West Bengal. Your Journey, Our Responsibility.",
};

export default async function AboutPage() {
  const { company } = await getSiteContent();

  const services = [
    {
      icon: Compass,
      title: "Darjeeling, Sikkim, Nepal & Bhutan Tour Packages",
      description:
        "Well-paced multi-day itineraries for families, couples, pilgrims, and group travellers covering Darjeeling hills, East/West/North Sikkim, Nepal, and Bhutan.",
    },
    {
      icon: CarFront,
      title: "NJP / Bagdogra Transfers & Hill Transport",
      description:
        "Private vehicle pickup and drop arrangements from New Jalpaiguri (NJP) Railway Station, Bagdogra Airport, and Siliguri.",
    },
    {
      icon: FileCheck2,
      title: "Permit & Cross-Border Guidance",
      description:
        "Clear ID checklists and documentation guidance for Sikkim Protected Area Permits, Nepal (Panitanki / Kakarbhitta), and Bhutan (Jaigaon / Phuentsholing) border travel.",
    },
    {
      icon: SlidersHorizontal,
      title: "Custom Trip Planning",
      description:
        "Tailored routes combining Darjeeling, Gangtok, North Sikkim, Pelling, Kathmandu, Pokhara, Thimphu, or Paro around your exact dates and comfort level.",
    },
    {
      icon: Ticket,
      title: "Accommodation & Ticketing Assistance",
      description:
        "Assistance aligning stay categories and onward travel connections alongside your ground itinerary (subject to availability).",
    },
    {
      icon: ShieldCheck,
      title: "Clear Itemized Quotations",
      description:
        "Transparent breakdowns of inclusions, exclusions, and optional excursions before you decide to confirm.",
    },
  ];

  return (
    <div className="bg-white">
      <section className="bg-navy-900 text-white py-16 sm:py-20">
        <div className="container-max space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-orange-400">
            About {SITE_BRAND.name}
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold max-w-3xl">
            {SITE_BRAND.tagline}
          </h1>
          <p className="text-base text-white/80 max-w-2xl leading-relaxed">
            A dedicated tour and travel agency based on NJP Station Road, Siliguri, focused on Darjeeling, Sikkim, Nepal, and Bhutan.
          </p>
        </div>
      </section>

      <section className="container-max py-14 sm:py-20 space-y-20">
        {/* Company Profile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-orange-600">
              Company Profile
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900">
              Siliguri&apos;s Gateway Partner for Himalayan Travel
            </h2>
            <p className="text-base text-muted leading-relaxed">{company.intro}</p>

            <div className="rounded-2xl bg-orange-50 border border-orange-200/70 p-6 space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-orange-600">
                Our Mission
              </p>
              <p className="text-sm sm:text-base text-navy-900 leading-relaxed font-medium">
                {company.mission}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-navy-50 border border-border-soft p-8 sm:p-10 space-y-6">
              <div className="mx-auto max-w-[240px]">
                <Image
                  src="/images/guruji-logo.png"
                  alt="GURUJI TRAVELS Logo"
                  width={240}
                  height={240}
                  className="w-full h-auto object-contain"
                />
              </div>
              <div className="text-center space-y-1.5 border-t border-border-soft pt-5">
                <p className="font-extrabold text-xl text-navy-900">
                  {SITE_BRAND.name}
                </p>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-orange-600">
                  {SITE_BRAND.focus}
                </p>
                <p className="text-sm text-muted flex items-center justify-center gap-1.5 pt-1">
                  <MapPin className="w-4 h-4 text-orange-500" />
                  {company.address}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Services */}
        <div className="space-y-10">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-orange-600">
              What We Offer
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900">
              Our Travel Services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="rounded-2xl border border-border-soft bg-white p-6 shadow-xs space-y-3 hover:border-orange-300 transition-colors"
                >
                  <div className="h-11 w-11 rounded-xl bg-navy-900 text-orange-400 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-navy-900">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* NJP / Siliguri Location */}
        <div className="rounded-3xl bg-navy-900 text-white p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-orange-400">
              Strategic Location
            </span>
            <h2 className="font-display text-3xl font-bold">
              NJP Station Road, Siliguri, West Bengal
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              Siliguri and New Jalpaiguri (NJP) Railway Station connect the plains of India directly with Darjeeling, Sikkim, the eastern Nepal border, and the Jaigaon–Phuentsholing gateway to Bhutan. Starting your journey here means straightforward pickups, efficient routing, and timely local coordination.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 text-sm font-bold transition-colors"
              >
                Visit Contact &amp; Map
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/enquiry"
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 text-white px-6 py-3 text-sm font-bold transition-colors"
              >
                Request a Tour Quote
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5 relative h-64 rounded-2xl overflow-hidden shadow-lg">
            <Image
              src="/images/hero-himalayas.jpg"
              alt="Eastern Himalayas vista near Siliguri"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
