import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Compass,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  CarFront,
  FileCheck2,
  SlidersHorizontal,
  Star,
  Quote,
  Sparkles,
} from "lucide-react";
import {
  getDestinations,
  getGalleryImages,
  getPackages,
  getSiteContent,
  getVerifiedTestimonials,
} from "@/lib/data";
import { SITE_BRAND } from "@/lib/catalog-defaults";
import { buildWhatsAppUrl } from "@/lib/utils";
import { QuickEnquiryBar } from "@/components/QuickEnquiryBar";
import { DestinationCard } from "@/components/DestinationCard";
import { PackageCard } from "@/components/PackageCard";
import { Reveal } from "@/components/Reveal";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [destinations, packages, gallery, testimonials, siteContent] =
    await Promise.all([
      getDestinations(),
      getPackages(),
      getGalleryImages(),
      getVerifiedTestimonials(),
      getSiteContent(),
    ]);

  const featuredPackages = packages.filter((p) => p.is_featured).slice(0, 8);
  const displayPackages =
    featuredPackages.length > 0 ? featuredPackages : packages.slice(0, 8);
  const previewGallery = gallery.slice(0, 6);

  const waGeneral = buildWhatsAppUrl(
    "Hello GURUJI TRAVELS! I would like help planning a Darjeeling / Sikkim / Nepal / Bhutan tour."
  );

  const whyChooseItems = [
    {
      icon: MapPin,
      title: "NJP / Siliguri Gateway Base",
      description:
        "Conveniently positioned on NJP Station Road, Siliguri for smooth arrival pickups from New Jalpaiguri Station and Bagdogra Airport.",
    },
    {
      icon: CarFront,
      title: "Private Hill Transfers",
      description:
        "Comfortable road travel tailored for winding Eastern Himalayan routes — suited for families, couples, senior travellers, and groups.",
    },
    {
      icon: SlidersHorizontal,
      title: "Custom Itineraries & Pacing",
      description:
        "Every journey can be adjusted around your travel dates, preferred stays, sightseeing pace, and budget before you confirm.",
    },
    {
      icon: FileCheck2,
      title: "Permit & Route Guidance",
      description:
        "Clear documentation checklists and coordination support for Sikkim Protected Area Permits, Nepal, and Bhutan cross-border travel.",
    },
    {
      icon: ShieldCheck,
      title: "Transparent Quotations",
      description:
        "No hidden or invented online rates — receive itemized quotes reflecting real season hotel and vehicle availability.",
    },
    {
      icon: MessageCircle,
      title: "Direct Local Support",
      description:
        "Reach our Siliguri desk directly by phone, WhatsApp, or email before and during your Himalayan journey.",
    },
  ];

  return (
    <div className="bg-white">
      {/* 1. HERO BANNER */}
      <section className="relative bg-navy-950 text-white overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-himalayas.jpg"
            alt="Golden sunrise over Kanchenjunga peaks and Darjeeling tea gardens"
            fill
            priority
            className="object-cover object-center hero-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy-950/75 via-navy-950/55 to-navy-950/90" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/80 via-navy-950/35 to-transparent" />
        </div>

        <div className="relative container-max pt-20 pb-36 sm:pt-28 sm:pb-44 lg:pt-32 lg:pb-48">
          <div className="max-w-3xl space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-md border border-white/25 px-4 py-1.5 text-xs font-bold tracking-[0.18em] text-orange-300 uppercase">
              <Sparkles className="w-3.5 h-3.5 text-orange-400" />
              {siteContent.hero.eyebrow}
            </span>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]">
              {siteContent.hero.headline}
            </h1>

            <p className="text-sm sm:text-base font-extrabold tracking-[0.16em] text-orange-400 uppercase">
              {siteContent.hero.tagline}
            </p>

            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl">
              {siteContent.hero.subheadline}
            </p>

            <div className="pt-2 flex flex-wrap gap-3.5">
              <Link
                href="/packages"
                className="inline-flex items-center gap-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white px-7 py-3.5 text-sm font-bold shadow-lg hover:shadow-orange-500/25 transition-all"
              >
                Explore Tour Packages
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={waGeneral}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-white/12 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-7 py-3.5 text-sm font-bold transition-all"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. QUICK SEARCH / ENQUIRY BAR */}
      <section className="relative z-20 -mt-20 sm:-mt-24 container-max">
        <QuickEnquiryBar
          destinations={destinations.map((d) => ({ slug: d.slug, name: d.name }))}
        />
      </section>

      {/* 3. COMPANY INTRODUCTION */}
      <section className="py-16 sm:py-24">
        <div className="container-max grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <Reveal className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-orange-600">
              <Compass className="w-4 h-4" />
              Welcome to {SITE_BRAND.name}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900 leading-tight">
              Your Trusted Gateway to Darjeeling, Sikkim, Nepal &amp; Bhutan
            </h2>
            <p className="text-base text-muted leading-relaxed">
              {siteContent.company.intro}
            </p>
            <p className="text-base text-muted leading-relaxed">
              {siteContent.company.mission}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {[
                { label: "Location", value: "NJP Station Rd, Siliguri" },
                { label: "Core Circuits", value: "Darjeeling • Sikkim • Nepal • Bhutan" },
                { label: "Pricing Policy", value: "Transparent Custom Quotes" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl bg-navy-50 border border-border-soft p-4"
                >
                  <p className="text-[11px] font-bold uppercase tracking-wider text-orange-600">
                    {stat.label}
                  </p>
                  <p className="text-sm font-bold text-navy-900 mt-1">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-xl bg-navy-900 hover:bg-orange-500 text-white px-6 py-3 text-sm font-bold transition-colors"
              >
                About Our Agency
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={SITE_BRAND.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl border border-border-soft hover:border-orange-400 text-navy-900 px-6 py-3 text-sm font-bold transition-colors"
              >
                <Phone className="w-4 h-4 text-orange-500" />
                {SITE_BRAND.phoneDisplay}
              </a>
              <a
                href={SITE_BRAND.secondaryPhoneHref}
                className="inline-flex items-center gap-2 rounded-xl border border-border-soft hover:border-orange-400 text-navy-900 px-6 py-3 text-sm font-bold transition-colors"
              >
                <Phone className="w-4 h-4 text-orange-500" />
                {SITE_BRAND.secondaryPhoneDisplay}
              </a>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6" delayMs={120}>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative h-56 sm:h-64 rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="/images/darjeeling-train.jpg"
                    alt="Darjeeling Himalayan Toy Train at Batasia Loop"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="rounded-2xl bg-navy-900 text-white p-5 flex items-center gap-4">
                  <div className="h-14 w-14 rounded-xl bg-white p-1.5 shrink-0">
                    <Image
                      src="/images/guruji-logo.png"
                      alt="GURUJI TRAVELS emblem"
                      width={48}
                      height={48}
                      className="object-contain w-full h-full"
                    />
                  </div>
                  <div>
                    <p className="font-extrabold text-sm tracking-wide">
                      GURUJI TRAVELS
                    </p>
                    <p className="text-xs text-orange-300 mt-0.5">
                      {SITE_BRAND.tagline}
                    </p>
                  </div>
                </div>
              </div>
              <div className="space-y-4 pt-6 sm:pt-10">
                <div className="relative h-72 sm:h-80 rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="/images/sikkim-main.jpg"
                    alt="Tsomgo glacial lake in Sikkim"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. FEATURED DESTINATIONS */}
      <section className="py-16 sm:py-24 bg-navy-50/70 border-y border-border-soft">
        <div className="container-max space-y-12">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-orange-600">
                Featured Destinations
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900">
                Four Iconic Himalayan Regions
              </h2>
              <p className="text-sm sm:text-base text-muted">
                Explore detailed travel guides, key attractions, best seasons, and customizable tour options.
              </p>
            </div>
            <Link
              href="/destinations"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-navy-900 hover:text-orange-600 transition-colors shrink-0"
            >
              All Destinations
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {destinations.map((dest, idx) => (
              <Reveal key={dest.id} delayMs={idx * 90}>
                <DestinationCard
                  destination={dest}
                  packageCount={
                    packages.filter((p) => p.destination_slug === dest.slug).length
                  }
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. POPULAR TOUR PACKAGES */}
      <section className="py-16 sm:py-24">
        <div className="container-max space-y-12">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-orange-600">
                Curated Itineraries
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900">
                Popular Tour Packages
              </h2>
              <p className="text-sm sm:text-base text-muted">
                All packages are tailored to your travel dates and hotel preference — contact us for your exact quotation.
              </p>
            </div>
            <Link
              href="/packages"
              className="inline-flex items-center gap-2 rounded-xl bg-navy-900 hover:bg-orange-500 text-white px-5 py-2.5 text-sm font-bold transition-colors shrink-0"
            >
              View All {packages.length} Packages
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayPackages.map((pkg, idx) => (
              <Reveal key={pkg.id} delayMs={(idx % 4) * 70}>
                <PackageCard pkg={pkg} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE GURUJI TRAVELS */}
      <section className="py-16 sm:py-24 bg-navy-900 text-white relative overflow-hidden">
        <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-orange-500/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-sky-500/10 blur-3xl pointer-events-none" />

        <div className="container-max relative space-y-12">
          <Reveal className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-orange-400">
              Why Choose Us
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold">
              Why Travel With {SITE_BRAND.name}
            </h2>
            <p className="text-sm sm:text-base text-white/75">
              Practical local knowledge, clear communication, and reliable planning from NJP Station Road, Siliguri.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delayMs={(idx % 3) * 70}>
                  <div className="h-full rounded-2xl bg-white/5 border border-white/10 p-6 hover:bg-white/10 hover:border-orange-400/40 transition-all">
                    <div className="h-12 w-12 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-white/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. VERIFIED CUSTOMER TESTIMONIALS (Strictly real reviews only) */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="container-max space-y-10">
          <Reveal className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-orange-600">
              Traveller Feedback
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900">
              Verified Customer Reviews
            </h2>
            <p className="text-sm sm:text-base text-muted">
              We only publish real, admin-verified reviews from travellers who have journeyed with GURUJI TRAVELS.
            </p>
          </Reveal>

          {testimonials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <article
                  key={t.id}
                  className="rounded-2xl bg-navy-50/70 border border-border-soft p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-0.5 text-orange-500" aria-label={`${t.rating} out of 5 stars`}>
                        {Array.from({ length: t.rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-orange-500" />
                        ))}
                      </div>
                      <Quote className="w-5 h-5 text-navy-900/20" />
                    </div>
                    <p className="text-sm text-navy-900 leading-relaxed">
                      &ldquo;{t.review_text}&rdquo;
                    </p>
                  </div>
                  <div className="pt-4 border-t border-border-soft">
                    <p className="text-sm font-bold text-navy-900">
                      {t.customer_name}
                    </p>
                    <p className="text-xs text-muted">
                      {[t.location, t.destination, t.travel_date].filter(Boolean).join(" • ")}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <Reveal>
              <div className="max-w-2xl mx-auto rounded-2xl border border-dashed border-border-soft bg-navy-50/50 p-8 sm:p-10 text-center space-y-4">
                <div className="mx-auto h-12 w-12 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center">
                  <Star className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-navy-900">
                  No Verified Reviews Published Yet
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  We never display fabricated testimonials. Once verified traveller feedback is added and approved via our Admin Dashboard, genuine reviews will appear right here.
                </p>
                <div className="pt-1 flex flex-wrap justify-center gap-3">
                  <a
                    href={buildWhatsAppUrl("Hello GURUJI TRAVELS! I travelled with you and would like to share my genuine review.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-navy-900 hover:bg-orange-500 text-white px-5 py-2.5 text-xs font-bold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Share Your Experience
                  </a>
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* 8. GALLERY PREVIEW */}
      <section className="py-16 sm:py-24 bg-navy-50/70 border-y border-border-soft">
        <div className="container-max space-y-10">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-orange-600">
                Visual Inspiration
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900">
                Himalayan Gallery Preview
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-navy-900 hover:text-orange-600 transition-colors"
            >
              Open Full Gallery
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {previewGallery.map((img, idx) => (
              <Reveal key={img.id} delayMs={(idx % 3) * 70}>
                <Link
                  href="/gallery"
                  className="group relative block aspect-[16/10] overflow-hidden rounded-2xl bg-navy-900 shadow-xs hover:shadow-xl transition-all"
                >
                  <Image
                    src={img.image_url}
                    alt={img.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3.5 left-4 right-4 text-white">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-orange-300">
                      {img.category}
                    </span>
                    <p className="text-sm font-bold">{img.title}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CONTACT CTA */}
      <section className="py-16 sm:py-24">
        <div className="container-max">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950 text-white p-8 sm:p-12 lg:p-16 shadow-2xl">
              <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-orange-500/20 blur-3xl pointer-events-none" />
              <div className="relative max-w-3xl space-y-5">
                <span className="inline-block rounded-full bg-orange-500/20 border border-orange-400/40 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-orange-300">
                  Start Planning Today
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                  Ready to Plan Your Darjeeling, Sikkim, Nepal or Bhutan Journey?
                </h2>
                <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl">
                  Tell us your dates, number of travellers, and preferred destinations. We will prepare a practical itinerary and clear quote with no obligation.
                </p>
                <div className="pt-2 flex flex-wrap gap-3.5">
                  <Link
                    href="/enquiry"
                    className="inline-flex items-center gap-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white px-7 py-3.5 text-sm font-bold shadow-lg transition-colors"
                  >
                    Send Booking Enquiry
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={SITE_BRAND.phoneHref}
                    className="inline-flex items-center gap-2 rounded-xl bg-white text-navy-900 hover:bg-orange-50 px-6 py-3.5 text-sm font-bold transition-colors"
                  >
                    <Phone className="w-4 h-4 text-orange-600" />
                    {SITE_BRAND.phoneDisplay}
                  </a>
                  <a
                    href={SITE_BRAND.secondaryPhoneHref}
                    className="inline-flex items-center gap-2 rounded-xl bg-white text-navy-900 hover:bg-orange-50 px-6 py-3.5 text-sm font-bold transition-colors"
                  >
                    <Phone className="w-4 h-4 text-orange-600" />
                    {SITE_BRAND.secondaryPhoneDisplay}
                  </a>
                  <a
                    href={waGeneral}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-7 py-3.5 text-sm font-bold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
