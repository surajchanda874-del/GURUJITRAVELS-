"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Plus, Star, Trash2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { Testimonial } from "@/lib/types";

interface TestimonialsManagerProps {
  testimonials: Testimonial[];
  onChange: (next: Testimonial[]) => void;
}

export function TestimonialsManager({ testimonials, onChange }: TestimonialsManagerProps) {
  const [customerName, setCustomerName] = useState("");
  const [location, setLocation] = useState("");
  const [destination, setDestination] = useState("Darjeeling");
  const [rating, setRating] = useState(5);
  const [travelDate, setTravelDate] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [isVerified, setIsVerified] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAdd = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    const supabase = createClient();

    const { data, error: err } = await supabase
      .from("testimonials")
      .insert({
        customer_name: customerName.trim(),
        location: location.trim() || null,
        destination: destination.trim() || null,
        rating,
        travel_date: travelDate.trim() || null,
        review_text: reviewText.trim(),
        is_verified: isVerified,
      })
      .select("*")
      .single();

    if (err || !data) {
      setError(err?.message || "Could not add review.");
      setSaving(false);
      return;
    }

    onChange([data as Testimonial, ...testimonials]);
    setCustomerName("");
    setLocation("");
    setTravelDate("");
    setReviewText("");
    setIsVerified(false);
    setSaving(false);
  };

  const toggleVerify = async (t: Testimonial) => {
    const supabase = createClient();
    const { data, error: err } = await supabase
      .from("testimonials")
      .update({ is_verified: !t.is_verified })
      .eq("id", t.id)
      .select("*")
      .single();
    if (err || !data) {
      setError(err?.message || "Could not update verification.");
      return;
    }
    onChange(testimonials.map((item) => (item.id === t.id ? (data as Testimonial) : item)));
  };

  const handleDelete = async (t: Testimonial) => {
    if (!window.confirm(`Delete review from "${t.customer_name}"?`)) return;
    const supabase = createClient();
    const { error: err } = await supabase.from("testimonials").delete().eq("id", t.id);
    if (err) {
      setError(err.message);
      return;
    }
    onChange(testimonials.filter((item) => item.id !== t.id));
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleAdd} className="rounded-2xl bg-white border border-border-soft p-6 space-y-4 shadow-xs">
        <div>
          <h2 className="text-lg font-bold text-navy-900">Add Real Customer Review</h2>
          <p className="text-xs text-muted mt-0.5">
            Only publish reviews after verifying they come from real GURUJI TRAVELS guests.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <input required value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="Customer Name *" className="h-10 rounded-lg border border-border-soft px-3 text-sm" />
          <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="City (optional)" className="h-10 rounded-lg border border-border-soft px-3 text-sm" />
          <input value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="Destination" className="h-10 rounded-lg border border-border-soft px-3 text-sm" />
          <select value={rating} onChange={(e) => setRating(Number(e.target.value))} className="h-10 rounded-lg border border-border-soft px-3 text-sm">
            {[5, 4, 3, 2, 1].map((n) => (
              <option key={n} value={n}>{n} Stars</option>
            ))}
          </select>
        </div>
        <input value={travelDate} onChange={(e) => setTravelDate(e.target.value)} placeholder="Travel Month/Year (e.g. Oct 2026)" className="w-full sm:w-64 h-10 rounded-lg border border-border-soft px-3 text-sm" />
        <textarea required rows={3} value={reviewText} onChange={(e) => setReviewText(e.target.value)} placeholder="Exact verified review text from the customer..." className="w-full rounded-lg border border-border-soft p-3 text-sm" />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900">
            <input type="checkbox" checked={isVerified} onChange={(e) => setIsVerified(e.target.checked)} className="h-4 w-4 accent-emerald-600" />
            I have verified this is a genuine customer review (publish publicly)
          </label>
          <button type="submit" disabled={saving} className="inline-flex items-center gap-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 text-sm font-bold cursor-pointer">
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
            Save Review
          </button>
        </div>
      </form>

      {error && <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-900">{error}</div>}

      {testimonials.length === 0 ? (
        <div className="rounded-2xl bg-white border border-dashed border-border-soft p-10 text-center text-sm text-muted">
          No customer reviews saved yet. The public site shows an honest empty state until verified reviews exist.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {testimonials.map((t) => (
            <div key={t.id} className="rounded-2xl bg-white border border-border-soft p-5 space-y-3 shadow-xs">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-bold text-navy-900">{t.customer_name}</h3>
                  <p className="text-xs text-muted">{[t.location, t.destination, t.travel_date].filter(Boolean).join(" • ")}</p>
                </div>
                <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${t.is_verified ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>
                  {t.is_verified ? "Published" : "Pending Verification"}
                </span>
              </div>
              <div className="flex gap-0.5 text-orange-500">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-orange-500" />
                ))}
              </div>
              <p className="text-sm text-navy-900 leading-relaxed">&ldquo;{t.review_text}&rdquo;</p>
              <div className="flex gap-2 pt-2 border-t border-border-soft">
                <button type="button" onClick={() => toggleVerify(t)} className="inline-flex items-center gap-1 rounded-lg border border-border-soft hover:border-emerald-400 px-3 py-1.5 text-xs font-bold text-navy-900 cursor-pointer">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  {t.is_verified ? "Unpublish" : "Verify & Publish"}
                </button>
                <button type="button" onClick={() => handleDelete(t)} className="inline-flex items-center gap-1 rounded-lg border border-red-200 hover:bg-red-50 px-3 py-1.5 text-xs font-bold text-red-700 cursor-pointer">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
