"use client";

import { useState, type FormEvent } from "react";
import { Loader2, Save } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { CompanyContent, HeroContent } from "@/lib/types";

interface SiteContentManagerProps {
  hero: HeroContent;
  company: CompanyContent;
  onHeroChange: (next: HeroContent) => void;
  onCompanyChange: (next: CompanyContent) => void;
}

export function SiteContentManager({
  hero,
  company,
  onHeroChange,
  onCompanyChange,
}: SiteContentManagerProps) {
  const [heroDraft, setHeroDraft] = useState<HeroContent>(hero);
  const [companyDraft, setCompanyDraft] = useState<CompanyContent>(company);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setNotice(null);
    setError(null);

    try {
      const supabase = createClient();
      const { error: err } = await supabase.from("site_content").upsert([
        { key: "hero", value: heroDraft },
        { key: "company", value: { ...companyDraft, brandName: "GURUJI TRAVELS" } },
      ]);
      if (err) throw err;

      onHeroChange(heroDraft);
      onCompanyChange({ ...companyDraft, brandName: "GURUJI TRAVELS" });
      setNotice("Website content saved successfully.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save content.");
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full h-10 rounded-lg border border-border-soft bg-white px-3 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-orange-500";

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {notice && <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-900">{notice}</div>}
      {error && <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-900">{error}</div>}

      <div className="rounded-2xl bg-white border border-border-soft p-6 space-y-4 shadow-xs">
        <h2 className="text-lg font-bold text-navy-900">Home Hero Banner Content</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-navy-900 mb-1">Eyebrow Label</label>
            <input value={heroDraft.eyebrow} onChange={(e) => setHeroDraft({ ...heroDraft, eyebrow: e.target.value })} className={inputClass} />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-navy-900 mb-1">Main Headline</label>
            <input value={heroDraft.headline} onChange={(e) => setHeroDraft({ ...heroDraft, headline: e.target.value })} className={inputClass} />
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-navy-900 mb-1">Tagline</label>
          <input value={heroDraft.tagline} onChange={(e) => setHeroDraft({ ...heroDraft, tagline: e.target.value })} className={inputClass} />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-navy-900 mb-1">Subheadline</label>
          <textarea rows={3} value={heroDraft.subheadline} onChange={(e) => setHeroDraft({ ...heroDraft, subheadline: e.target.value })} className="w-full rounded-lg border border-border-soft p-3 text-sm" />
        </div>
      </div>

      <div className="rounded-2xl bg-white border border-border-soft p-6 space-y-4 shadow-xs">
        <h2 className="text-lg font-bold text-navy-900">Company &amp; Contact Content</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-navy-900 mb-1">Primary Phone Number</label>
            <input value={companyDraft.phone} onChange={(e) => setCompanyDraft({ ...companyDraft, phone: e.target.value })} className={inputClass} />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-navy-900 mb-1">Secondary Phone Number</label>
            <input value={companyDraft.secondaryPhone || ""} onChange={(e) => setCompanyDraft({ ...companyDraft, secondaryPhone: e.target.value })} className={inputClass} />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-navy-900 mb-1">Email Address</label>
            <input value={companyDraft.email} onChange={(e) => setCompanyDraft({ ...companyDraft, email: e.target.value })} className={inputClass} />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-navy-900 mb-1">Address</label>
            <input value={companyDraft.address} onChange={(e) => setCompanyDraft({ ...companyDraft, address: e.target.value })} className={inputClass} />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-navy-900 mb-1">Desk Hours</label>
            <input value={companyDraft.officeHours} onChange={(e) => setCompanyDraft({ ...companyDraft, officeHours: e.target.value })} className={inputClass} />
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-navy-900 mb-1">Company Introduction</label>
          <textarea rows={3} value={companyDraft.intro} onChange={(e) => setCompanyDraft({ ...companyDraft, intro: e.target.value })} className="w-full rounded-lg border border-border-soft p-3 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-navy-900 mb-1">Our Mission</label>
          <textarea rows={3} value={companyDraft.mission} onChange={(e) => setCompanyDraft({ ...companyDraft, mission: e.target.value })} className="w-full rounded-lg border border-border-soft p-3 text-sm" />
        </div>
      </div>

      <button type="submit" disabled={saving} className="inline-flex items-center gap-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 text-sm font-bold cursor-pointer">
        {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
        Save All Website Content
      </button>
    </form>
  );
}
