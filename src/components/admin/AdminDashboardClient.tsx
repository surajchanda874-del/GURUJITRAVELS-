"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Briefcase,
  Compass,
  ExternalLink,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  LogOut,
  MessageSquareQuote,
  Settings,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type {
  CompanyContent,
  ContactMessage,
  Destination,
  Enquiry,
  GalleryImage,
  HeroContent,
  Testimonial,
  TourPackage,
} from "@/lib/types";
import { cn, formatDateShort } from "@/lib/utils";
import { PackagesManager } from "./PackagesManager";
import { DestinationsManager } from "./DestinationsManager";
import { MediaManager } from "./MediaManager";
import { EnquiriesManager } from "./EnquiriesManager";
import { TestimonialsManager } from "./TestimonialsManager";
import { SiteContentManager } from "./SiteContentManager";

type TabKey =
  | "overview"
  | "packages"
  | "destinations"
  | "enquiries"
  | "media"
  | "testimonials"
  | "content";

interface AdminDashboardClientProps {
  adminEmail: string;
  initialDestinations: Destination[];
  initialPackages: TourPackage[];
  initialEnquiries: Enquiry[];
  initialMessages: ContactMessage[];
  initialGallery: GalleryImage[];
  initialTestimonials: Testimonial[];
  initialHero: HeroContent;
  initialCompany: CompanyContent;
}

const TABS: Array<{ key: TabKey; label: string; icon: typeof LayoutDashboard }> = [
  { key: "overview", label: "Overview", icon: LayoutDashboard },
  { key: "packages", label: "Tour Packages", icon: Briefcase },
  { key: "destinations", label: "Destinations", icon: Compass },
  { key: "enquiries", label: "Enquiries", icon: Inbox },
  { key: "media", label: "Gallery & Media", icon: ImageIcon },
  { key: "testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { key: "content", label: "Site Content", icon: Settings },
];

export function AdminDashboardClient({
  adminEmail,
  initialDestinations,
  initialPackages,
  initialEnquiries,
  initialMessages,
  initialGallery,
  initialTestimonials,
  initialHero,
  initialCompany,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabKey>("overview");
  const [destinations, setDestinations] = useState(initialDestinations);
  const [packages, setPackages] = useState(initialPackages);
  const [enquiries, setEnquiries] = useState(initialEnquiries);
  const [messages, setMessages] = useState(initialMessages);
  const [gallery, setGallery] = useState(initialGallery);
  const [testimonials, setTestimonials] = useState(initialTestimonials);
  const [hero, setHero] = useState(initialHero);
  const [company, setCompany] = useState(initialCompany);

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  };

  const newEnquiryCount = enquiries.filter((e) => e.status === "new").length;
  const unresolvedMsgCount = messages.filter((m) => !m.is_resolved).length;
  const verifiedReviewCount = testimonials.filter((t) => t.is_verified).length;

  return (
    <div className="min-h-screen bg-navy-50/70 flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="lg:w-64 bg-navy-950 text-white shrink-0 flex flex-col justify-between">
        <div>
          <div className="p-5 border-b border-white/10 flex items-center gap-3">
            <div className="h-11 w-11 rounded-xl bg-white p-1 shrink-0">
              <Image
                src="/images/guruji-logo.png"
                alt="GURUJI TRAVELS"
                width={40}
                height={40}
                className="object-contain w-full h-full"
              />
            </div>
            <div className="leading-tight">
              <p className="font-extrabold text-sm tracking-tight">
                GURUJI <span className="text-orange-400">TRAVELS</span>
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-white/60">
                Admin Dashboard
              </p>
            </div>
          </div>

          <nav className="p-3 flex lg:flex-col gap-1 overflow-x-auto">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const badge =
                tab.key === "enquiries" && newEnquiryCount + unresolvedMsgCount > 0
                  ? newEnquiryCount + unresolvedMsgCount
                  : null;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={cn(
                    "flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer",
                    activeTab === tab.key
                      ? "bg-orange-500 text-white"
                      : "text-white/75 hover:bg-white/10 hover:text-white"
                  )}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Icon className="w-4 h-4 shrink-0" />
                    {tab.label}
                  </span>
                  {badge !== null && (
                    <span className="rounded-full bg-white text-navy-900 px-2 py-0.5 text-[10px] font-extrabold">
                      {badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden lg:block p-4 border-t border-white/10 space-y-2.5">
          <div className="text-xs text-white/60 truncate" title={adminEmail}>
            Signed in: <strong className="text-white/90">{adminEmail}</strong>
          </div>
          <Link
            href="/"
            target="_blank"
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-white/10 hover:bg-white/15 px-3 py-2 text-xs font-semibold transition-colors"
          >
            View Website
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/20 hover:bg-red-600 hover:border-red-600 px-3 py-2 text-xs font-semibold transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0">
        <header className="bg-white border-b border-border-soft px-5 sm:px-8 py-4 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-extrabold text-navy-900">
              {TABS.find((t) => t.key === activeTab)?.label}
            </h1>
            <p className="text-xs text-muted">
              Manage live content, pricing, media, and enquiries for GURUJI TRAVELS
            </p>
          </div>
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              href="/"
              className="rounded-lg border border-border-soft px-3 py-1.5 text-xs font-semibold text-navy-900"
            >
              Site
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="rounded-lg bg-navy-900 text-white px-3 py-1.5 text-xs font-semibold"
            >
              Sign Out
            </button>
          </div>
        </header>

        <main className="p-5 sm:p-8 max-w-6xl">
          {activeTab === "overview" && (
            <div className="space-y-8">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: "Tour Packages", value: packages.length, accent: "text-navy-900" },
                  { label: "Destinations", value: destinations.length, accent: "text-navy-900" },
                  { label: "New Enquiries", value: newEnquiryCount, accent: "text-orange-600" },
                  { label: "Verified Reviews", value: verifiedReviewCount, accent: "text-emerald-700" },
                ].map((card) => (
                  <div
                    key={card.label}
                    className="rounded-2xl bg-white border border-border-soft p-5 shadow-xs"
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-muted">
                      {card.label}
                    </p>
                    <p className={cn("text-3xl font-extrabold mt-2", card.accent)}>
                      {card.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl bg-white border border-border-soft p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-navy-900">
                    Recent Booking Enquiries
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab("enquiries")}
                    className="text-xs font-bold text-orange-600 hover:underline cursor-pointer"
                  >
                    Manage All ({enquiries.length})
                  </button>
                </div>

                {enquiries.length === 0 ? (
                  <p className="text-sm text-muted py-6 text-center border border-dashed border-border-soft rounded-xl">
                    No customer enquiries yet. New submissions from /enquiry will appear here immediately.
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                      <thead className="text-xs uppercase text-muted border-b border-border-soft">
                        <tr>
                          <th className="py-2.5 pr-4">Ref</th>
                          <th className="py-2.5 pr-4">Customer</th>
                          <th className="py-2.5 pr-4">Destination</th>
                          <th className="py-2.5 pr-4">Date</th>
                          <th className="py-2.5">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border-soft">
                        {enquiries.slice(0, 6).map((e) => (
                          <tr key={e.id}>
                            <td className="py-3 pr-4 font-mono text-xs font-bold text-navy-900">
                              {e.reference_code}
                            </td>
                            <td className="py-3 pr-4 font-medium text-navy-900">
                              {e.customer_name}
                            </td>
                            <td className="py-3 pr-4 text-muted">{e.destination}</td>
                            <td className="py-3 pr-4 text-muted">
                              {formatDateShort(e.travel_date)}
                            </td>
                            <td className="py-3">
                              <span className="inline-block rounded-full bg-navy-100 text-navy-900 px-2.5 py-0.5 text-xs font-bold capitalize">
                                {e.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === "packages" && (
            <PackagesManager
              packages={packages}
              destinations={destinations}
              onChange={setPackages}
            />
          )}

          {activeTab === "destinations" && (
            <DestinationsManager
              destinations={destinations}
              onChange={setDestinations}
            />
          )}

          {activeTab === "enquiries" && (
            <EnquiriesManager
              enquiries={enquiries}
              messages={messages}
              onEnquiriesChange={setEnquiries}
              onMessagesChange={setMessages}
            />
          )}

          {activeTab === "media" && (
            <MediaManager gallery={gallery} onChange={setGallery} />
          )}

          {activeTab === "testimonials" && (
            <TestimonialsManager
              testimonials={testimonials}
              onChange={setTestimonials}
            />
          )}

          {activeTab === "content" && (
            <SiteContentManager
              hero={hero}
              company={company}
              onHeroChange={setHero}
              onCompanyChange={setCompany}
            />
          )}
        </main>
      </div>
    </div>
  );
}
