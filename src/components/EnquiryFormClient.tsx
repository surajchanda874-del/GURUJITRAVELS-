"use client";

import { useState, type FormEvent } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Send,
} from "lucide-react";
import { enquirySchema, type EnquiryFormValues } from "@/lib/validation";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { Destination, TourPackage } from "@/lib/types";

interface EnquiryFormClientProps {
  destinations: Destination[];
  packages: TourPackage[];
  initialDestination?: string;
  initialPackageName?: string;
  initialDate?: string;
  initialTravellers?: string;
}

type SubmitState =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "saved"; referenceCode: string; whatsappUrl: string }
  | { kind: "unconfigured"; message: string; whatsappUrl: string }
  | { kind: "error"; message: string };

export function EnquiryFormClient({
  destinations,
  packages,
  initialDestination = "",
  initialPackageName = "",
  initialDate = "",
  initialTravellers = "2",
}: EnquiryFormClientProps) {
  const [values, setValues] = useState<EnquiryFormValues>({
    customer_name: "",
    phone: "",
    email: "",
    destination: initialDestination || "Darjeeling",
    package_name: initialPackageName || "",
    travel_date: initialDate || "",
    travellers: Number(initialTravellers) || 2,
    days: 4,
    budget: "",
    special_requirements: "",
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ kind: "idle" });

  const buildSummaryMessage = (refCode?: string) => {
    const lines = [
      "Hello GURUJI TRAVELS! I would like to submit a tour enquiry:",
      refCode ? `Reference: ${refCode}` : null,
      `Name: ${values.customer_name || "-"}`,
      `Phone: ${values.phone || "-"}`,
      `Email: ${values.email || "-"}`,
      `Destination: ${values.destination || "-"}`,
      values.package_name ? `Package: ${values.package_name}` : null,
      values.travel_date ? `Travel Date: ${values.travel_date}` : "Travel Date: Flexible",
      `Travellers: ${values.travellers}`,
      `Duration: ${values.days} days`,
      values.budget ? `Budget: ${values.budget}` : null,
      values.special_requirements ? `Notes: ${values.special_requirements}` : null,
    ].filter(Boolean);
    return lines.join("\n");
  };

  const handleChange = <K extends keyof EnquiryFormValues>(
    field: K,
    val: EnquiryFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: val }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFieldErrors({});

    const parsed = enquirySchema.safeParse(values);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!errs[key]) errs[key] = issue.message;
      }
      setFieldErrors(errs);
      return;
    }

    setSubmitState({ kind: "submitting" });

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = await res.json();

      if (res.ok && json.saved && json.reference_code) {
        setSubmitState({
          kind: "saved",
          referenceCode: json.reference_code,
          whatsappUrl: buildWhatsAppUrl(buildSummaryMessage(json.reference_code)),
        });
        return;
      }

      if (res.status === 503 && json.code === "SUPABASE_NOT_CONFIGURED") {
        setSubmitState({
          kind: "unconfigured",
          message:
            json.error ||
            "Online database storage is not connected yet. No record was saved. You can send this enquiry directly via WhatsApp or Email below.",
          whatsappUrl: buildWhatsAppUrl(buildSummaryMessage()),
        });
        return;
      }

      setSubmitState({
        kind: "error",
        message:
          json.error ||
          "Could not save your enquiry right now. Please try again or reach us on WhatsApp.",
      });
    } catch {
      setSubmitState({
        kind: "error",
        message:
          "Network error while sending your enquiry. Please check your connection or use WhatsApp below.",
      });
    }
  };

  if (submitState.kind === "saved") {
    return (
      <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-8 sm:p-10 text-center space-y-5">
        <div className="mx-auto h-14 w-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
          Enquiry Saved Successfully
        </h3>
        <p className="text-sm sm:text-base text-muted max-w-lg mx-auto leading-relaxed">
          Thank you, <strong className="text-navy-900">{values.customer_name}</strong>. Your tour
          enquiry has been recorded in our database with reference code:
        </p>
        <div className="inline-block rounded-xl bg-white border border-emerald-300 px-6 py-3 font-mono text-lg font-bold text-navy-900 shadow-xs">
          {submitState.referenceCode}
        </div>
        <p className="text-xs text-muted max-w-md mx-auto">
          This is an enquiry acknowledgement (not a confirmed booking). Our team will review your
          details and share a transparent custom quote.
        </p>
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={submitState.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 text-sm font-bold transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Also Send on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitState({ kind: "idle" });
              setValues((prev) => ({
                ...prev,
                customer_name: "",
                phone: "",
                email: "",
                special_requirements: "",
              }));
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl border border-navy-900/20 bg-white px-6 py-3 text-sm font-bold text-navy-900 hover:bg-navy-50 transition-colors cursor-pointer"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  const inputClass =
    "w-full h-12 rounded-xl border border-border-soft bg-white px-4 text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-shadow";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {submitState.kind === "unconfigured" && (
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-2 text-sm text-amber-950">
            <p className="font-bold">Database not connected yet — no fake confirmation shown</p>
            <p className="text-amber-900/90 leading-relaxed">{submitState.message}</p>
            <a
              href={submitState.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 text-xs font-bold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Send Enquiry via WhatsApp Now
            </a>
          </div>
        </div>
      )}

      {submitState.kind === "error" && (
        <div className="rounded-xl bg-red-50 border border-red-200 p-4 flex items-start gap-3 text-sm text-red-900">
          <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <p>{submitState.message}</p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="customer_name" className="block text-xs font-bold uppercase tracking-wider text-navy-900 mb-1.5">
            Full Name *
          </label>
          <input
            id="customer_name"
            type="text"
            required
            value={values.customer_name}
            onChange={(e) => handleChange("customer_name", e.target.value)}
            placeholder="Your full name"
            className={inputClass}
          />
          {fieldErrors.customer_name && (
            <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.customer_name}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-navy-900 mb-1.5">
            Phone / WhatsApp Number *
          </label>
          <input
            id="phone"
            type="tel"
            required
            value={values.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            placeholder="+91 XXXXX XXXXX"
            className={inputClass}
          />
          {fieldErrors.phone && (
            <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.phone}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-navy-900 mb-1.5">
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            required
            value={values.email}
            onChange={(e) => handleChange("email", e.target.value)}
            placeholder="you@example.com"
            className={inputClass}
          />
          {fieldErrors.email && (
            <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="destination" className="block text-xs font-bold uppercase tracking-wider text-navy-900 mb-1.5">
            Destination *
          </label>
          <select
            id="destination"
            required
            value={values.destination}
            onChange={(e) => handleChange("destination", e.target.value)}
            className={inputClass}
          >
            {destinations.map((d) => (
              <option key={d.slug} value={d.name}>
                {d.name}
              </option>
            ))}
            <option value="Darjeeling + Sikkim Combo">Darjeeling + Sikkim Combo</option>
            <option value="Darjeeling + Sikkim + Nepal">Darjeeling + Sikkim + Nepal</option>
            <option value="Darjeeling + Sikkim + Bhutan">Darjeeling + Sikkim + Bhutan</option>
            <option value="Nepal + Bhutan Combo">Nepal + Bhutan Combo</option>
            <option value="Custom Himalayan Tour">Custom Himalayan Tour</option>
          </select>
          {fieldErrors.destination && (
            <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.destination}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="package_name" className="block text-xs font-bold uppercase tracking-wider text-navy-900 mb-1.5">
            Preferred Tour Package (Optional)
          </label>
          <select
            id="package_name"
            value={values.package_name || ""}
            onChange={(e) => handleChange("package_name", e.target.value)}
            className={inputClass}
          >
            <option value="">I would like a custom itinerary / quote</option>
            {packages.map((p) => (
              <option key={p.slug} value={p.name}>
                {p.name} ({p.duration})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="travel_date" className="block text-xs font-bold uppercase tracking-wider text-navy-900 mb-1.5">
            Preferred Travel Date
          </label>
          <input
            id="travel_date"
            type="date"
            value={values.travel_date || ""}
            onChange={(e) => handleChange("travel_date", e.target.value)}
            className={inputClass}
          />
          {fieldErrors.travel_date && (
            <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.travel_date}</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="travellers" className="block text-xs font-bold uppercase tracking-wider text-navy-900 mb-1.5">
              Travellers *
            </label>
            <input
              id="travellers"
              type="number"
              min={1}
              max={100}
              required
              value={values.travellers}
              onChange={(e) => handleChange("travellers", Number(e.target.value))}
              className={inputClass}
            />
            {fieldErrors.travellers && (
              <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.travellers}</p>
            )}
          </div>

          <div>
            <label htmlFor="days" className="block text-xs font-bold uppercase tracking-wider text-navy-900 mb-1.5">
              Days *
            </label>
            <input
              id="days"
              type="number"
              min={1}
              max={60}
              required
              value={values.days}
              onChange={(e) => handleChange("days", Number(e.target.value))}
              className={inputClass}
            />
            {fieldErrors.days && (
              <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.days}</p>
            )}
          </div>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="budget" className="block text-xs font-bold uppercase tracking-wider text-navy-900 mb-1.5">
            Approximate Budget Preference (Optional)
          </label>
          <select
            id="budget"
            value={values.budget || ""}
            onChange={(e) => handleChange("budget", e.target.value)}
            className={inputClass}
          >
            <option value="">Open to suggestion / Quote based on itinerary</option>
            <option value="Economy / Budget-friendly">Economy / Budget-friendly</option>
            <option value="Standard / Comfort">Standard / Comfort</option>
            <option value="Deluxe / Premium">Deluxe / Premium</option>
            <option value="Private Luxury / Custom">Private Luxury / Custom</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="special_requirements" className="block text-xs font-bold uppercase tracking-wider text-navy-900 mb-1.5">
            Special Requirements / Notes
          </label>
          <textarea
            id="special_requirements"
            rows={4}
            value={values.special_requirements || ""}
            onChange={(e) => handleChange("special_requirements", e.target.value)}
            placeholder="Pickup point (NJP / Bagdogra / Siliguri), hotel category preference, elderly travellers, child ages, Nathula Pass interest, etc."
            className="w-full rounded-xl border border-border-soft bg-white p-4 text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 resize-y"
          />
          {fieldErrors.special_requirements && (
            <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.special_requirements}</p>
          )}
        </div>
      </div>

      <div className="pt-2 flex flex-col sm:flex-row gap-3">
        <button
          type="submit"
          disabled={submitState.kind === "submitting"}
          className="flex-1 h-12 inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white font-bold text-sm px-6 shadow-sm transition-all cursor-pointer"
        >
          {submitState.kind === "submitting" ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Submitting Enquiry...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Submit Booking Enquiry
            </>
          )}
        </button>

        <a
          href={buildWhatsAppUrl(buildSummaryMessage())}
          target="_blank"
          rel="noopener noreferrer"
          className="h-12 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-6 transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          Enquire on WhatsApp
        </a>
      </div>

      <p className="text-xs text-muted">
        Submitting this form sends a trip enquiry only. Final availability, inclusions, and pricing are confirmed directly by GURUJI TRAVELS before payment.
      </p>
    </form>
  );
}
