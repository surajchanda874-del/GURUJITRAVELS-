import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { getDestinations, getPackages } from "@/lib/data";
import { SITE_BRAND } from "@/lib/catalog-defaults";
import { buildWhatsAppUrl, getDestinationDisplayName } from "@/lib/utils";
import { EnquiryFormClient } from "@/components/EnquiryFormClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Booking & Tour Enquiry",
  description:
    "Submit your Darjeeling, Sikkim, Nepal, or Bhutan tour enquiry to GURUJI TRAVELS. Receive a transparent, customized itinerary and quote.",
};

export default async function EnquiryPage({
  searchParams,
}: {
  searchParams: Promise<{
    destination?: string;
    package?: string;
    date?: string;
    travellers?: string;
  }>;
}) {
  const params = await searchParams;
  const [destinations, packages] = await Promise.all([
    getDestinations(),
    getPackages(),
  ]);

  const initialDest = params.destination
    ? getDestinationDisplayName(params.destination)
    : "Darjeeling";

  return (
    <div className="bg-navy-50/50">
      <section className="bg-navy-900 text-white py-14 sm:py-18">
        <div className="container-max space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-orange-400">
            Booking / Enquiry Desk
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold">
            Plan Your Himalayan Journey
          </h1>
          <p className="text-base text-white/80 max-w-2xl leading-relaxed">
            Fill in your travel preferences below to request a real availability check and custom quote from GURUJI TRAVELS. You can also send your enquiry straight to WhatsApp.
          </p>
        </div>
      </section>

      <section className="container-max py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <div className="lg:col-span-8 rounded-2xl bg-white border border-border-soft shadow-sm p-6 sm:p-8 lg:p-10">
            <h2 className="font-display text-2xl font-bold text-navy-900 mb-6">
              Tour Enquiry Form
            </h2>
            <EnquiryFormClient
              destinations={destinations}
              packages={packages}
              initialDestination={initialDest}
              initialPackageName={params.package || ""}
              initialDate={params.date || ""}
              initialTravellers={params.travellers || "2"}
            />
          </div>

          <aside className="lg:col-span-4 space-y-5">
            <div className="rounded-2xl bg-navy-900 text-white p-6 space-y-5 shadow-md">
              <h3 className="text-lg font-bold">Prefer to Speak Directly?</h3>
              <p className="text-sm text-white/75 leading-relaxed">
                Reach our Siliguri desk for fast answers on routes, permit checklists, NJP/Bagdogra pickup, and group arrangements.
              </p>
              <div className="space-y-3 text-sm">
                <a
                  href={SITE_BRAND.phoneHref}
                  className="flex items-center gap-3 rounded-xl bg-white/10 hover:bg-white/15 p-3.5 transition-colors"
                >
                  <Phone className="w-4 h-4 text-orange-400 shrink-0" />
                  <span className="font-semibold">{SITE_BRAND.phoneDisplay}</span>
                </a>
                <a
                  href={SITE_BRAND.secondaryPhoneHref}
                  className="flex items-center gap-3 rounded-xl bg-white/10 hover:bg-white/15 p-3.5 transition-colors"
                >
                  <Phone className="w-4 h-4 text-orange-400 shrink-0" />
                  <span className="font-semibold">{SITE_BRAND.secondaryPhoneDisplay}</span>
                </a>
                <a
                  href={buildWhatsAppUrl("Hello GURUJI TRAVELS! I would like to enquire about a tour.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl bg-emerald-600/90 hover:bg-emerald-600 p-3.5 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-white shrink-0" />
                  <span className="font-semibold">WhatsApp: {SITE_BRAND.phoneDisplay}</span>
                </a>
                <a
                  href={SITE_BRAND.emailHref}
                  className="flex items-center gap-3 rounded-xl bg-white/10 hover:bg-white/15 p-3.5 transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-orange-400 shrink-0" />
                  <span>{SITE_BRAND.email}</span>
                </a>
                <div className="flex items-start gap-3 rounded-xl bg-white/5 p-3.5 text-white/80">
                  <MapPin className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                  <span>{SITE_BRAND.address}</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-border-soft p-6 space-y-3">
              <div className="flex items-center gap-2 text-navy-900 font-bold text-sm">
                <ShieldCheck className="w-5 h-5 text-orange-500" />
                Honest Enquiry Process
              </div>
              <ul className="space-y-2 text-xs text-muted leading-relaxed">
                <li>• Submitting an enquiry does not charge you or confirm a booking.</li>
                <li>• We verify real hotel and vehicle availability for your dates.</li>
                <li>• You receive a clear, itemized quote before making any commitment.</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
