"use client";

import { useState, type FormEvent } from "react";
import { Loader2, Pencil, Plus, Trash2, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { Destination, ItineraryDay, TourPackage } from "@/lib/types";
import { formatPackagePrice, slugify } from "@/lib/utils";

interface PackagesManagerProps {
  packages: TourPackage[];
  destinations: Destination[];
  onChange: (next: TourPackage[]) => void;
}

interface PackageDraft {
  id?: string;
  name: string;
  slug: string;
  destination_slug: string;
  duration: string;
  nights: number;
  days: number;
  price: string;
  price_label: string;
  summary: string;
  cover_image_url: string;
  highlightsText: string;
  inclusionsText: string;
  exclusionsText: string;
  itineraryText: string;
  galleryText: string;
  is_featured: boolean;
  is_active: boolean;
  sort_order: number;
}

function toDraft(pkg?: TourPackage): PackageDraft {
  if (!pkg) {
    return {
      name: "",
      slug: "",
      destination_slug: "darjeeling",
      duration: "3 Nights / 4 Days",
      nights: 3,
      days: 4,
      price: "",
      price_label: "Price on Request",
      summary: "",
      cover_image_url: "/images/darjeeling-main.jpg",
      highlightsText: "",
      inclusionsText: "",
      exclusionsText: "",
      itineraryText: "Day 1 Title | Day 1 description",
      galleryText: "/images/darjeeling-main.jpg",
      is_featured: false,
      is_active: true,
      sort_order: 20,
    };
  }
  return {
    id: pkg.id,
    name: pkg.name,
    slug: pkg.slug,
    destination_slug: pkg.destination_slug,
    duration: pkg.duration,
    nights: pkg.nights,
    days: pkg.days,
    price: pkg.price === null || pkg.price === undefined ? "" : String(pkg.price),
    price_label: pkg.price_label || "Price on Request",
    summary: pkg.summary,
    cover_image_url: pkg.cover_image_url,
    highlightsText: pkg.highlights.join("\n"),
    inclusionsText: pkg.inclusions.join("\n"),
    exclusionsText: pkg.exclusions.join("\n"),
    itineraryText: pkg.itinerary
      .map((d) => `${d.title} | ${d.description}`)
      .join("\n"),
    galleryText: pkg.gallery_urls.join("\n"),
    is_featured: pkg.is_featured,
    is_active: pkg.is_active,
    sort_order: pkg.sort_order,
  };
}

function splitLines(raw: string): string[] {
  return raw
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
}

function parseItinerary(raw: string): ItineraryDay[] {
  return splitLines(raw).map((line, index) => {
    const [titlePart, ...rest] = line.split("|");
    return {
      day: index + 1,
      title: (titlePart || `Day ${index + 1}`).trim(),
      description: rest.join("|").trim() || "Sightseeing & leisure as finalized.",
    };
  });
}

export function PackagesManager({ packages, destinations, onChange }: PackagesManagerProps) {
  const [draft, setDraft] = useState<PackageDraft | null>(null);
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
    const numericPrice = draft.price.trim() === "" ? null : Number(draft.price.trim());
    if (numericPrice !== null && (Number.isNaN(numericPrice) || numericPrice < 0)) {
      setError("Price must be a valid non-negative number or left blank.");
      setSaving(false);
      return;
    }

    const payload = {
      name: draft.name.trim(),
      slug: (draft.slug.trim() || slugify(draft.name)).toLowerCase(),
      destination_slug: draft.destination_slug,
      duration: draft.duration.trim(),
      nights: Number(draft.nights) || 0,
      days: Number(draft.days) || 1,
      price: numericPrice,
      currency: "INR",
      price_label: draft.price_label.trim() || "Price on Request",
      summary: draft.summary.trim(),
      cover_image_url: draft.cover_image_url.trim() || "/images/hero-himalayas.jpg",
      highlights: splitLines(draft.highlightsText),
      inclusions: splitLines(draft.inclusionsText),
      exclusions: splitLines(draft.exclusionsText),
      itinerary: parseItinerary(draft.itineraryText),
      gallery_urls: splitLines(draft.galleryText),
      is_featured: draft.is_featured,
      is_active: draft.is_active,
      sort_order: Number(draft.sort_order) || 0,
    };

    try {
      if (draft.id) {
        const { data, error: err } = await supabase
          .from("packages")
          .update(payload)
          .eq("id", draft.id)
          .select("*")
          .single();
        if (err || !data) throw err || new Error("Update failed");
        const updated = { ...data, price: data.price === null ? null : Number(data.price) } as TourPackage;
        onChange(packages.map((p) => (p.id === updated.id ? updated : p)));
        setNotice(`Updated "${updated.name}".`);
      } else {
        const { data, error: err } = await supabase
          .from("packages")
          .insert(payload)
          .select("*")
          .single();
        if (err || !data) throw err || new Error("Insert failed");
        const inserted = { ...data, price: data.price === null ? null : Number(data.price) } as TourPackage;
        onChange([...packages, inserted]);
        setNotice(`Added "${inserted.name}".`);
      }
      setDraft(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save package.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (pkg: TourPackage) => {
    if (!window.confirm(`Delete package "${pkg.name}"?`)) return;
    setError(null);
    const supabase = createClient();
    const { error: err } = await supabase.from("packages").delete().eq("id", pkg.id);
    if (err) {
      setError(err.message);
      return;
    }
    onChange(packages.filter((p) => p.id !== pkg.id));
    setNotice(`Deleted "${pkg.name}".`);
  };

  const inputClass =
    "w-full h-10 rounded-lg border border-border-soft bg-white px-3 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-orange-500";

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted">
          Set real prices in INR or leave Price blank to show &ldquo;Price on Request&rdquo;.
        </p>
        <button
          type="button"
          onClick={() => setDraft(toDraft())}
          className="inline-flex items-center gap-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white px-4 py-2.5 text-sm font-bold transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add New Package
        </button>
      </div>

      {notice && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-900">
          {notice}
        </div>
      )}
      {error && (
        <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-900">
          {error}
        </div>
      )}

      {/* Package Table */}
      <div className="rounded-2xl bg-white border border-border-soft overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-navy-50 text-xs uppercase text-muted border-b border-border-soft">
              <tr>
                <th className="py-3 px-4">Package</th>
                <th className="py-3 px-4">Destination</th>
                <th className="py-3 px-4">Duration</th>
                <th className="py-3 px-4">Price</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-soft">
              {packages.map((pkg) => (
                <tr key={pkg.id} className="hover:bg-navy-50/40">
                  <td className="py-3.5 px-4 font-semibold text-navy-900">{pkg.name}</td>
                  <td className="py-3.5 px-4 capitalize text-muted">{pkg.destination_slug}</td>
                  <td className="py-3.5 px-4 text-muted">{pkg.duration}</td>
                  <td className="py-3.5 px-4 font-bold text-navy-900">
                    {formatPackagePrice(pkg.price, pkg.currency, pkg.price_label)}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${pkg.is_active ? "bg-emerald-100 text-emerald-800" : "bg-slate-200 text-slate-700"}`}>
                      {pkg.is_active ? "Active" : "Hidden"}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap space-x-1.5">
                    <button
                      type="button"
                      onClick={() => setDraft(toDraft(pkg))}
                      className="inline-flex items-center gap-1 rounded-lg border border-border-soft hover:border-orange-400 px-3 py-1.5 text-xs font-semibold text-navy-900 cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(pkg)}
                      className="inline-flex items-center gap-1 rounded-lg border border-red-200 hover:bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Editor Modal */}
      {draft && (
        <div className="fixed inset-0 z-50 bg-navy-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[92vh] overflow-y-auto shadow-2xl">
            <div className="sticky top-0 bg-white border-b border-border-soft px-6 py-4 flex items-center justify-between">
              <h3 className="text-lg font-bold text-navy-900">
                {draft.id ? "Edit Tour Package" : "Add Tour Package"}
              </h3>
              <button type="button" onClick={() => setDraft(null)} className="p-1.5 rounded-lg hover:bg-navy-50 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-navy-900 mb-1">Package Name *</label>
                  <input required value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-navy-900 mb-1">URL Slug</label>
                  <input value={draft.slug} onChange={(e) => setDraft({ ...draft, slug: e.target.value })} placeholder="auto-generated-from-name" className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-navy-900 mb-1">Destination *</label>
                  <select value={draft.destination_slug} onChange={(e) => setDraft({ ...draft, destination_slug: e.target.value })} className={inputClass}>
                    {destinations.map((d) => (
                      <option key={d.slug} value={d.slug}>{d.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-navy-900 mb-1">Duration Label *</label>
                  <input required value={draft.duration} onChange={(e) => setDraft({ ...draft, duration: e.target.value })} className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-navy-900 mb-1">Price (INR — blank for On Request)</label>
                  <input type="number" min={0} step="1" value={draft.price} onChange={(e) => setDraft({ ...draft, price: e.target.value })} placeholder="Leave blank for Price on Request" className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-navy-900 mb-1">Fallback Price Label</label>
                  <input value={draft.price_label} onChange={(e) => setDraft({ ...draft, price_label: e.target.value })} placeholder="Price on Request" className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-navy-900 mb-1">Nights</label>
                  <input type="number" min={0} value={draft.nights} onChange={(e) => setDraft({ ...draft, nights: Number(e.target.value) })} className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-navy-900 mb-1">Days</label>
                  <input type="number" min={1} value={draft.days} onChange={(e) => setDraft({ ...draft, days: Number(e.target.value) })} className={inputClass} />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-navy-900 mb-1">Cover Image URL *</label>
                <input required value={draft.cover_image_url} onChange={(e) => setDraft({ ...draft, cover_image_url: e.target.value })} className={inputClass} />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-navy-900 mb-1">Short Summary *</label>
                <textarea required rows={2} value={draft.summary} onChange={(e) => setDraft({ ...draft, summary: e.target.value })} className="w-full rounded-lg border border-border-soft p-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-navy-900 mb-1">Highlights (one per line)</label>
                <textarea rows={3} value={draft.highlightsText} onChange={(e) => setDraft({ ...draft, highlightsText: e.target.value })} className="w-full rounded-lg border border-border-soft p-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-navy-900 mb-1">Itinerary (one day per line: Title | Description)</label>
                <textarea rows={5} value={draft.itineraryText} onChange={(e) => setDraft({ ...draft, itineraryText: e.target.value })} className="w-full rounded-lg border border-border-soft p-3 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-orange-500" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-navy-900 mb-1">Inclusions (one per line)</label>
                  <textarea rows={4} value={draft.inclusionsText} onChange={(e) => setDraft({ ...draft, inclusionsText: e.target.value })} className="w-full rounded-lg border border-border-soft p-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-navy-900 mb-1">Exclusions (one per line)</label>
                  <textarea rows={4} value={draft.exclusionsText} onChange={(e) => setDraft({ ...draft, exclusionsText: e.target.value })} className="w-full rounded-lg border border-border-soft p-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-navy-900 mb-1">Gallery Image URLs (one per line)</label>
                <textarea rows={2} value={draft.galleryText} onChange={(e) => setDraft({ ...draft, galleryText: e.target.value })} className="w-full rounded-lg border border-border-soft p-3 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-orange-500" />
              </div>

              <div className="flex flex-wrap gap-6 pt-1">
                <label className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900">
                  <input type="checkbox" checked={draft.is_featured} onChange={(e) => setDraft({ ...draft, is_featured: e.target.checked })} className="h-4 w-4 accent-orange-500" />
                  Featured on Home Page
                </label>
                <label className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900">
                  <input type="checkbox" checked={draft.is_active} onChange={(e) => setDraft({ ...draft, is_active: e.target.checked })} className="h-4 w-4 accent-emerald-600" />
                  Visible Publicly
                </label>
              </div>

              <div className="pt-4 border-t border-border-soft flex justify-end gap-3">
                <button type="button" onClick={() => setDraft(null)} className="rounded-lg border border-border-soft px-4 py-2 text-sm font-semibold text-navy-900 cursor-pointer">
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="inline-flex items-center gap-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 text-sm font-bold cursor-pointer">
                  {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                  Save Package
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
