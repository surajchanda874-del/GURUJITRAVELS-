"use client";

import { useState, type FormEvent } from "react";
import { Loader2, Pencil, Plus, Trash2, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { Destination } from "@/lib/types";
import { slugify } from "@/lib/utils";

interface DestinationsManagerProps {
  destinations: Destination[];
  onChange: (next: Destination[]) => void;
}

interface DestDraft {
  id?: string;
  name: string;
  slug: string;
  region_label: string;
  short_description: string;
  overview: string;
  hero_image_url: string;
  best_time_to_visit: string;
  recommended_duration: string;
  travel_info: string;
  attractionsText: string;
  highlightsText: string;
  galleryText: string;
  is_active: boolean;
  sort_order: number;
}

function toDraft(d?: Destination): DestDraft {
  if (!d) {
    return {
      name: "",
      slug: "",
      region_label: "Eastern Himalayas",
      short_description: "",
      overview: "",
      hero_image_url: "/images/hero-himalayas.jpg",
      best_time_to_visit: "",
      recommended_duration: "3 Nights / 4 Days",
      travel_info: "",
      attractionsText: "",
      highlightsText: "",
      galleryText: "/images/hero-himalayas.jpg",
      is_active: true,
      sort_order: 10,
    };
  }
  return {
    id: d.id,
    name: d.name,
    slug: d.slug,
    region_label: d.region_label,
    short_description: d.short_description,
    overview: d.overview,
    hero_image_url: d.hero_image_url,
    best_time_to_visit: d.best_time_to_visit,
    recommended_duration: d.recommended_duration,
    travel_info: d.travel_info,
    attractionsText: d.attractions.join("\n"),
    highlightsText: d.highlights.join("\n"),
    galleryText: d.gallery_urls.join("\n"),
    is_active: d.is_active,
    sort_order: d.sort_order,
  };
}

function lines(raw: string): string[] {
  return raw.split("\n").map((s) => s.trim()).filter(Boolean);
}

export function DestinationsManager({ destinations, onChange }: DestinationsManagerProps) {
  const [draft, setDraft] = useState<DestDraft | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!draft) return;
    setSaving(true);
    setError(null);
    setNotice(null);

    const supabase = createClient();
    const payload = {
      name: draft.name.trim(),
      slug: (draft.slug.trim() || slugify(draft.name)).toLowerCase(),
      region_label: draft.region_label.trim(),
      short_description: draft.short_description.trim(),
      overview: draft.overview.trim(),
      hero_image_url: draft.hero_image_url.trim(),
      best_time_to_visit: draft.best_time_to_visit.trim(),
      recommended_duration: draft.recommended_duration.trim(),
      travel_info: draft.travel_info.trim(),
      attractions: lines(draft.attractionsText),
      highlights: lines(draft.highlightsText),
      gallery_urls: lines(draft.galleryText),
      is_active: draft.is_active,
      sort_order: Number(draft.sort_order) || 0,
    };

    try {
      if (draft.id) {
        const { data, error: err } = await supabase
          .from("destinations")
          .update(payload)
          .eq("id", draft.id)
          .select("*")
          .single();
        if (err || !data) throw err || new Error("Update failed");
        onChange(destinations.map((d) => (d.id === data.id ? (data as Destination) : d)));
        setNotice(`Updated destination "${data.name}".`);
      } else {
        const { data, error: err } = await supabase
          .from("destinations")
          .insert(payload)
          .select("*")
          .single();
        if (err || !data) throw err || new Error("Insert failed");
        onChange([...destinations, data as Destination]);
        setNotice(`Added destination "${data.name}".`);
      }
      setDraft(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save destination.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (dest: Destination) => {
    if (!window.confirm(`Delete destination "${dest.name}"? (Packages referencing it must be moved or deleted first.)`)) return;
    setError(null);
    const supabase = createClient();
    const { error: err } = await supabase.from("destinations").delete().eq("id", dest.id);
    if (err) {
      setError(err.message);
      return;
    }
    onChange(destinations.filter((d) => d.id !== dest.id));
    setNotice(`Deleted "${dest.name}".`);
  };

  const inputClass =
    "w-full h-10 rounded-lg border border-border-soft bg-white px-3 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-orange-500";

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted">
          Add or edit destination guides shown on /destinations/[slug].
        </p>
        <button
          type="button"
          onClick={() => setDraft(toDraft())}
          className="inline-flex items-center gap-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white px-4 py-2.5 text-sm font-bold cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Destination
        </button>
      </div>

      {notice && <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-900">{notice}</div>}
      {error && <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-900">{error}</div>}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {destinations.map((dest) => (
          <div key={dest.id} className="rounded-2xl bg-white border border-border-soft p-5 flex flex-col justify-between gap-4 shadow-xs">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-navy-900">{dest.name}</h3>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${dest.is_active ? "bg-emerald-100 text-emerald-800" : "bg-slate-200 text-slate-700"}`}>
                  {dest.is_active ? "Active" : "Hidden"}
                </span>
              </div>
              <p className="text-xs font-semibold text-orange-600">{dest.region_label}</p>
              <p className="text-xs text-muted line-clamp-3">{dest.short_description}</p>
            </div>
            <div className="flex gap-2 pt-3 border-t border-border-soft">
              <button type="button" onClick={() => setDraft(toDraft(dest))} className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg border border-border-soft hover:border-orange-400 py-2 text-xs font-bold text-navy-900 cursor-pointer">
                <Pencil className="w-3.5 h-3.5" /> Edit
              </button>
              <button type="button" onClick={() => handleDelete(dest)} className="inline-flex items-center justify-center rounded-lg border border-red-200 hover:bg-red-50 px-3 py-2 text-xs font-bold text-red-700 cursor-pointer">
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {draft && (
        <div className="fixed inset-0 z-50 bg-navy-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[92vh] overflow-y-auto shadow-2xl">
            <div className="sticky top-0 bg-white border-b border-border-soft px-6 py-4 flex items-center justify-between">
              <h3 className="text-lg font-bold text-navy-900">
                {draft.id ? "Edit Destination" : "Add Destination"}
              </h3>
              <button type="button" onClick={() => setDraft(null)} className="p-1.5 rounded-lg hover:bg-navy-50 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-navy-900 mb-1">Name *</label>
                  <input required value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-navy-900 mb-1">Slug</label>
                  <input value={draft.slug} onChange={(e) => setDraft({ ...draft, slug: e.target.value })} placeholder="auto-generated" className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-navy-900 mb-1">Region Label *</label>
                  <input required value={draft.region_label} onChange={(e) => setDraft({ ...draft, region_label: e.target.value })} className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-navy-900 mb-1">Recommended Duration *</label>
                  <input required value={draft.recommended_duration} onChange={(e) => setDraft({ ...draft, recommended_duration: e.target.value })} className={inputClass} />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-navy-900 mb-1">Hero Image URL *</label>
                <input required value={draft.hero_image_url} onChange={(e) => setDraft({ ...draft, hero_image_url: e.target.value })} className={inputClass} />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-navy-900 mb-1">Short Description *</label>
                <textarea required rows={2} value={draft.short_description} onChange={(e) => setDraft({ ...draft, short_description: e.target.value })} className="w-full rounded-lg border border-border-soft p-3 text-sm" />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-navy-900 mb-1">Full Overview *</label>
                <textarea required rows={4} value={draft.overview} onChange={(e) => setDraft({ ...draft, overview: e.target.value })} className="w-full rounded-lg border border-border-soft p-3 text-sm" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-navy-900 mb-1">Best Time to Visit *</label>
                  <textarea required rows={3} value={draft.best_time_to_visit} onChange={(e) => setDraft({ ...draft, best_time_to_visit: e.target.value })} className="w-full rounded-lg border border-border-soft p-3 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-navy-900 mb-1">Travel &amp; Permit Info *</label>
                  <textarea required rows={3} value={draft.travel_info} onChange={(e) => setDraft({ ...draft, travel_info: e.target.value })} className="w-full rounded-lg border border-border-soft p-3 text-sm" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-navy-900 mb-1">Attractions (one per line)</label>
                  <textarea rows={4} value={draft.attractionsText} onChange={(e) => setDraft({ ...draft, attractionsText: e.target.value })} className="w-full rounded-lg border border-border-soft p-3 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-navy-900 mb-1">Highlights (one per line)</label>
                  <textarea rows={4} value={draft.highlightsText} onChange={(e) => setDraft({ ...draft, highlightsText: e.target.value })} className="w-full rounded-lg border border-border-soft p-3 text-sm" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-navy-900 mb-1">Gallery Image URLs (one per line)</label>
                <textarea rows={2} value={draft.galleryText} onChange={(e) => setDraft({ ...draft, galleryText: e.target.value })} className="w-full rounded-lg border border-border-soft p-3 text-sm font-mono" />
              </div>

              <label className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900">
                <input type="checkbox" checked={draft.is_active} onChange={(e) => setDraft({ ...draft, is_active: e.target.checked })} className="h-4 w-4 accent-emerald-600" />
                Visible Publicly
              </label>

              <div className="pt-4 border-t border-border-soft flex justify-end gap-3">
                <button type="button" onClick={() => setDraft(null)} className="rounded-lg border border-border-soft px-4 py-2 text-sm font-semibold cursor-pointer">Cancel</button>
                <button type="submit" disabled={saving} className="inline-flex items-center gap-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 text-sm font-bold cursor-pointer">
                  {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                  Save Destination
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
