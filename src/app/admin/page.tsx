import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AlertTriangle, ArrowLeft, ShieldAlert } from "lucide-react";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";
import {
  DEFAULT_COMPANY_CONTENT,
  DEFAULT_HERO_CONTENT,
} from "@/lib/catalog-defaults";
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

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  if (!isSupabaseConfigured()) {
    return (
      <div className="min-h-screen bg-navy-50 flex items-center justify-center p-6">
        <div className="max-w-lg w-full rounded-3xl bg-white border border-border-soft p-8 sm:p-10 shadow-sm space-y-5">
          <div className="h-14 w-14 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center">
            <AlertTriangle className="w-7 h-7" />
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
            Supabase Configuration Required
          </h1>
          <p className="text-sm text-muted leading-relaxed">
            The GURUJI TRAVELS Admin Dashboard uses real Supabase authentication, PostgreSQL database storage, and Supabase Storage for uploaded images. No hardcoded passwords or mock admin sessions exist.
          </p>
          <ol className="text-sm text-navy-900 space-y-2 list-decimal list-inside bg-navy-50 rounded-xl p-4">
            <li>Copy <code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded">.env.example</code> to <code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded">.env.local</code> and add your Supabase URL and Anon Key.</li>
            <li>Run <code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded">supabase/schema.sql</code> and <code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded">supabase/seed.sql</code> in Supabase SQL Editor.</li>
            <li>Create an admin user in Supabase Auth and add its UUID to <code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded">public.admin_users</code>.</li>
            <li>Restart the server and sign in at <code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded">/admin/login</code>.</li>
          </ol>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-navy-900 hover:bg-orange-500 text-white px-5 py-2.5 text-sm font-bold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Return to Website
          </Link>
        </div>
      </div>
    );
  }

  const supabase = await createClient();
  if (!supabase) redirect("/admin/login");

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const { data: adminRecord } = await supabase
    .from("admin_users")
    .select("user_id, email, role")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!adminRecord) {
    return (
      <div className="min-h-screen bg-navy-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full rounded-3xl bg-white border border-border-soft p-8 text-center shadow-sm space-y-4">
          <div className="mx-auto h-14 w-14 rounded-2xl bg-red-100 text-red-700 flex items-center justify-center">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <h1 className="font-display text-2xl font-bold text-navy-900">
            Access Restricted
          </h1>
          <p className="text-sm text-muted leading-relaxed">
            You are signed in as <strong>{user.email}</strong>, which is not listed in <code className="font-mono text-xs">public.admin_users</code>. Ask the project owner to grant admin access in Supabase.
          </p>
          <Link
            href="/admin/login"
            className="inline-flex items-center justify-center rounded-xl bg-navy-900 text-white px-5 py-2.5 text-sm font-bold hover:bg-orange-500 transition-colors"
          >
            Back to Login
          </Link>
        </div>
      </div>
    );
  }

  const [destRes, pkgRes, enqRes, msgRes, galRes, testRes, contentRes] =
    await Promise.all([
      supabase.from("destinations").select("*").order("sort_order", { ascending: true }),
      supabase.from("packages").select("*").order("sort_order", { ascending: true }),
      supabase.from("enquiries").select("*").order("created_at", { ascending: false }),
      supabase.from("contact_messages").select("*").order("created_at", { ascending: false }),
      supabase
        .from("gallery_images")
        .select("*")
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false }),
      supabase.from("testimonials").select("*").order("created_at", { ascending: false }),
      supabase.from("site_content").select("key, value"),
    ]);

  let hero: HeroContent = DEFAULT_HERO_CONTENT;
  let company: CompanyContent = DEFAULT_COMPANY_CONTENT;
  for (const row of contentRes.data ?? []) {
    if (row.key === "hero" && row.value && typeof row.value === "object") {
      hero = { ...DEFAULT_HERO_CONTENT, ...(row.value as Record<string, unknown>) } as HeroContent;
    }
    if (row.key === "company" && row.value && typeof row.value === "object") {
      company = { ...DEFAULT_COMPANY_CONTENT, ...(row.value as Record<string, unknown>) } as CompanyContent;
    }
  }

  const normalizedPackages: TourPackage[] = (pkgRes.data ?? []).map((p) => ({
    ...p,
    price: p.price === null || p.price === undefined ? null : Number(p.price),
    highlights: Array.isArray(p.highlights) ? p.highlights : [],
    itinerary: Array.isArray(p.itinerary) ? p.itinerary : [],
    inclusions: Array.isArray(p.inclusions) ? p.inclusions : [],
    exclusions: Array.isArray(p.exclusions) ? p.exclusions : [],
    gallery_urls: Array.isArray(p.gallery_urls) ? p.gallery_urls : [],
  })) as TourPackage[];

  const normalizedDestinations: Destination[] = (destRes.data ?? []).map((d) => ({
    ...d,
    attractions: Array.isArray(d.attractions) ? d.attractions : [],
    highlights: Array.isArray(d.highlights) ? d.highlights : [],
    gallery_urls: Array.isArray(d.gallery_urls) ? d.gallery_urls : [],
  })) as Destination[];

  return (
    <AdminDashboardClient
      adminEmail={adminRecord.email}
      initialDestinations={normalizedDestinations}
      initialPackages={normalizedPackages}
      initialEnquiries={(enqRes.data ?? []) as Enquiry[]}
      initialMessages={(msgRes.data ?? []) as ContactMessage[]}
      initialGallery={(galRes.data ?? []) as GalleryImage[]}
      initialTestimonials={(testRes.data ?? []) as Testimonial[]}
      initialHero={hero}
      initialCompany={company}
    />
  );
}
