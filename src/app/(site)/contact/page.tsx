import type { Metadata } from "next";
import { ExternalLink, Mail, MapPin, MessageCircle, Phone, Clock } from "lucide-react";
import { getSiteContent } from "@/lib/data";
import { SITE_BRAND } from "@/lib/catalog-defaults";
import { buildWhatsAppUrl } from "@/lib/utils";
import { ContactFormClient } from "@/components/ContactFormClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Us — NJP Station Road, Siliguri",
  description:
    "Contact GURUJI TRAVELS at NJP Station Road, Siliguri, West Bengal. Call +91 9382914589 / +91 9932055203, WhatsApp +91 9382914589, or email rajchanda537@gmail.com.",
};

export default async function ContactPage() {
  const { company } = await getSiteContent();
  const waUrl = buildWhatsAppUrl(
    "Hello GURUJI TRAVELS! I would like to connect regarding a tour enquiry."
  );

  return (
    <div className="bg-white">
      <section className="bg-navy-900 text-white py-16 sm:py-20">
        <div className="container-max space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-orange-400">
            Get in Touch
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold">
            Contact {SITE_BRAND.name}
          </h1>
          <p className="text-base text-white/80 max-w-2xl leading-relaxed">
            Call, WhatsApp, email, or visit our desk near NJP Station Road in Siliguri for Darjeeling, Sikkim, Nepal, and Bhutan travel planning.
          </p>
        </div>
      </section>

      <section className="container-max py-14 sm:py-20 space-y-14">
        {/* Direct Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="rounded-2xl border border-border-soft bg-navy-50/60 p-6 space-y-2.5 hover:border-orange-400 transition-colors">
            <div className="h-11 w-11 rounded-xl bg-navy-900 text-orange-400 flex items-center justify-center">
              <Phone className="w-5 h-5" />
            </div>
            <p className="text-xs font-bold uppercase tracking-wider text-muted">
              Phone
            </p>
            <div className="flex flex-col gap-1">
              <a
                href={`tel:${company.phone.replace(/[^\d+]/g, "")}`}
                className="text-base font-bold text-navy-900 hover:text-orange-600 transition-colors"
              >
                {company.phone}
              </a>
              <a
                href={`tel:${(company.secondaryPhone || SITE_BRAND.secondaryPhoneDisplay).replace(/[^\d+]/g, "")}`}
                className="text-base font-bold text-navy-900 hover:text-orange-600 transition-colors"
              >
                {company.secondaryPhone || SITE_BRAND.secondaryPhoneDisplay}
              </a>
            </div>
          </div>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 space-y-2.5 hover:border-emerald-400 transition-colors"
          >
            <div className="h-11 w-11 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
              <MessageCircle className="w-5 h-5" />
            </div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
              WhatsApp
            </p>
            <p className="text-base font-bold text-navy-900">{company.phone}</p>
          </a>

          <a
            href={SITE_BRAND.emailHref}
            className="rounded-2xl border border-border-soft bg-navy-50/60 p-6 space-y-2.5 hover:border-orange-400 transition-colors"
          >
            <div className="h-11 w-11 rounded-xl bg-orange-500 text-white flex items-center justify-center">
              <Mail className="w-5 h-5" />
            </div>
            <p className="text-xs font-bold uppercase tracking-wider text-muted">
              Email
            </p>
            <p className="text-sm font-bold text-navy-900 break-all">
              {company.email}
            </p>
          </a>

          <div className="rounded-2xl border border-border-soft bg-navy-50/60 p-6 space-y-2.5">
            <div className="h-11 w-11 rounded-xl bg-navy-900 text-orange-400 flex items-center justify-center">
              <MapPin className="w-5 h-5" />
            </div>
            <p className="text-xs font-bold uppercase tracking-wider text-muted">
              Address
            </p>
            <p className="text-sm font-bold text-navy-900">{company.address}</p>
          </div>
        </div>

        {/* Contact Form & Google Maps */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <div className="lg:col-span-6 rounded-2xl border border-border-soft bg-white p-6 sm:p-8 shadow-xs">
            <h2 className="font-display text-2xl font-bold text-navy-900 mb-2">
              Send Us a Message
            </h2>
            <p className="text-sm text-muted mb-6">
              Have a question about routes, permits, or custom packages? Drop us a note below.
            </p>
            <ContactFormClient />
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="rounded-2xl border border-border-soft overflow-hidden bg-navy-50 shadow-xs">
              <div className="p-5 flex items-center justify-between gap-3 border-b border-border-soft bg-white">
                <div>
                  <h2 className="text-lg font-bold text-navy-900">
                    Google Maps Location
                  </h2>
                  <p className="text-xs text-muted">{company.address}</p>
                </div>
                <a
                  href={SITE_BRAND.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 hover:bg-orange-500 text-white px-3.5 py-2 text-xs font-bold transition-colors shrink-0"
                >
                  Open Maps
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              <iframe
                title="GURUJI TRAVELS — NJP Station Road, Siliguri Location"
                src={SITE_BRAND.mapsEmbedUrl}
                className="w-full h-[360px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="rounded-2xl bg-navy-50 border border-border-soft p-5 flex items-start gap-3">
              <Clock className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-bold text-navy-900">Desk Hours</p>
                <p className="text-muted mt-0.5">{company.officeHours}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
