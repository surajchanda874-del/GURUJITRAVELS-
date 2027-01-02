"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Mail, MapPin, ShieldCheck } from "lucide-react";
import { SITE_BRAND } from "@/lib/catalog-defaults";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/destinations", label: "Destinations" },
  { href: "/packages", label: "Tour Packages" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Info Strip */}
      <div className="bg-navy-950 text-white/90 text-xs border-b border-white/10">
        <div className="container-max py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <div className="inline-flex items-center gap-1.5 font-medium">
              <Phone className="w-3.5 h-3.5 text-orange-400 shrink-0" />
              <a
                href={SITE_BRAND.phoneHref}
                className="hover:text-orange-400 transition-colors"
              >
                {SITE_BRAND.phoneDisplay}
              </a>
              <span className="text-white/40">|</span>
              <a
                href={SITE_BRAND.secondaryPhoneHref}
                className="hover:text-orange-400 transition-colors"
              >
                {SITE_BRAND.secondaryPhoneDisplay}
              </a>
            </div>
            <a
              href={SITE_BRAND.emailHref}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-orange-400 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-orange-400" />
              <span>{SITE_BRAND.email}</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden md:inline-flex items-center gap-1.5 text-white/75">
              <MapPin className="w-3.5 h-3.5 text-orange-400" />
              NJP Station Road, Siliguri
            </span>
            <Link
              href="/admin/login"
              className="inline-flex items-center gap-1 text-white/75 hover:text-orange-400 transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav
        aria-label="Primary Navigation"
        className={cn(
          "bg-white/95 backdrop-blur-md transition-all duration-300 border-b",
          scrolled ? "border-border-soft shadow-sm" : "border-border-soft/70"
        )}
      >
        <div className="container-max h-20 flex items-center justify-between gap-4">
          {/* Logo + Brand */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <div className="relative h-14 w-14 rounded-xl bg-white ring-1 ring-border-soft overflow-hidden flex items-center justify-center p-1 shadow-xs group-hover:ring-orange-400/60 transition-all">
              <Image
                src="/images/guruji-logo.png"
                alt="GURUJI TRAVELS logo"
                width={52}
                height={52}
                className="object-contain h-full w-full"
                priority
              />
            </div>
            <div className="leading-tight">
              <span className="block font-extrabold tracking-tight text-navy-900 text-lg sm:text-xl">
                GURUJI <span className="text-orange-500">TRAVELS</span>
              </span>
              <span className="block text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
                Darjeeling | Sikkim | Nepal | Bhutan
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors",
                  isActive(link.href)
                    ? "text-orange-600 bg-orange-50"
                    : "text-navy-900 hover:text-orange-600 hover:bg-navy-50"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA + Mobile Menu Button */}
          <div className="flex items-center gap-2.5">
            <Link
              href="/enquiry"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm shadow-sm hover:shadow-md transition-all"
            >
              Book / Enquire
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              className="lg:hidden inline-flex items-center justify-center h-11 w-11 rounded-lg border border-border-soft text-navy-900 hover:bg-navy-50 transition-colors"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="lg:hidden border-t border-border-soft bg-white shadow-lg">
            <div className="container-max py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-4 py-3 rounded-lg text-sm font-semibold transition-colors",
                    isActive(link.href)
                      ? "text-orange-600 bg-orange-50"
                      : "text-navy-900 hover:bg-navy-50"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/enquiry"
                className="mt-2 inline-flex items-center justify-center px-5 py-3 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm"
              >
                Book / Enquire Now
              </Link>
              <div className="mt-2 grid grid-cols-1 gap-2">
                <a
                  href={SITE_BRAND.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-navy-900/15 text-navy-900 font-semibold text-sm"
                >
                  <Phone className="w-4 h-4 text-orange-500" />
                  Call {SITE_BRAND.phoneDisplay}
                </a>
                <a
                  href={SITE_BRAND.secondaryPhoneHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-navy-900/15 text-navy-900 font-semibold text-sm"
                >
                  <Phone className="w-4 h-4 text-orange-500" />
                  Call {SITE_BRAND.secondaryPhoneDisplay}
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
