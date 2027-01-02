import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, MessageCircle, Phone, ArrowRight } from "lucide-react";
import { SITE_BRAND } from "@/lib/catalog-defaults";
import { buildWhatsAppUrl } from "@/lib/utils";

export function Footer() {
  const year = new Date().getFullYear();
  const waUrl = buildWhatsAppUrl(
    "Hello Guruji Travels! I would like to enquire about a Darjeeling / Sikkim / Nepal / Bhutan tour package."
  );

  return (
    <footer className="bg-navy-950 text-white border-t border-white/10">
      <div className="container-max py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-1 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="h-14 w-14 rounded-xl bg-white p-1.5 flex items-center justify-center shrink-0">
                <Image
                  src="/images/guruji-logo.png"
                  alt="GURUJI TRAVELS"
                  width={48}
                  height={48}
                  className="object-contain w-full h-full"
                />
              </div>
              <div>
                <p className="font-extrabold text-lg tracking-tight text-white">
                  GURUJI <span className="text-orange-400">TRAVELS</span>
                </p>
                <p className="text-[11px] font-semibold tracking-[0.14em] text-orange-300 uppercase">
                  Darjeeling | Sikkim | Nepal | Bhutan
                </p>
              </div>
            </Link>
            <p className="text-xs font-bold tracking-[0.12em] text-white/80 uppercase">
              {SITE_BRAND.tagline}
            </p>
            <p className="text-sm text-white/70 leading-relaxed">
              Professional tour &amp; travel planning from NJP Station Road, Siliguri.
              Custom itineraries, private hill transfers, and transparent quotations.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-orange-400 mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/packages", label: "Tour Packages" },
                { href: "/gallery", label: "Photo Gallery" },
                { href: "/enquiry", label: "Book / Enquire" },
                { href: "/contact", label: "Contact Us" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 hover:text-orange-400 transition-colors"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-orange-500/70" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-orange-400 mb-4">
              Destinations
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link
                  href="/destinations/darjeeling"
                  className="hover:text-orange-400 transition-colors"
                >
                  Darjeeling Tour Packages
                </Link>
              </li>
              <li>
                <Link
                  href="/destinations/sikkim"
                  className="hover:text-orange-400 transition-colors"
                >
                  Sikkim (Gangtok, North &amp; Pelling)
                </Link>
              </li>
              <li>
                <Link
                  href="/destinations/nepal"
                  className="hover:text-orange-400 transition-colors"
                >
                  Nepal (Kathmandu &amp; Pokhara)
                </Link>
              </li>
              <li>
                <Link
                  href="/destinations/bhutan"
                  className="hover:text-orange-400 transition-colors"
                >
                  Bhutan (Thimphu, Punakha &amp; Paro)
                </Link>
              </li>
              <li>
                <Link
                  href="/enquiry"
                  className="hover:text-orange-400 transition-colors"
                >
                  Custom Group &amp; Family Tours
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-orange-400 mb-4">
              Contact Desk
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                <span>{SITE_BRAND.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                <div className="flex flex-col gap-1">
                  <a
                    href={SITE_BRAND.phoneHref}
                    className="hover:text-orange-400 transition-colors"
                  >
                    {SITE_BRAND.phoneDisplay}
                  </a>
                  <a
                    href={SITE_BRAND.secondaryPhoneHref}
                    className="hover:text-orange-400 transition-colors"
                  >
                    {SITE_BRAND.secondaryPhoneDisplay}
                  </a>
                </div>
              </li>
              <li>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-orange-400 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>WhatsApp: {SITE_BRAND.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_BRAND.emailHref}
                  className="inline-flex items-center gap-2.5 hover:text-orange-400 transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-orange-400 shrink-0" />
                  <span>{SITE_BRAND.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-black/20">
        <div className="container-max py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>
            © {year} {SITE_BRAND.name}. All rights reserved.
          </p>
          <p className="tracking-wide uppercase">
            {SITE_BRAND.tagline}
          </p>
          <Link
            href="/admin/login"
            className="hover:text-orange-400 transition-colors"
          >
            Admin Portal
          </Link>
        </div>
      </div>
    </footer>
  );
}
