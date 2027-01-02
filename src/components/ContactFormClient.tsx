"use client";

import { useState, type FormEvent } from "react";
import { AlertTriangle, CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import { contactSchema, type ContactFormValues } from "@/lib/validation";
import { buildWhatsAppUrl } from "@/lib/utils";

type ContactState =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "saved" }
  | { kind: "unconfigured"; message: string }
  | { kind: "error"; message: string };

export function ContactFormClient() {
  const [values, setValues] = useState<ContactFormValues>({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<ContactState>({ kind: "idle" });

  const waUrl = buildWhatsAppUrl(
    `Hello GURUJI TRAVELS!\nName: ${values.name || "-"}\nPhone: ${values.phone || "-"}\nEmail: ${values.email || "-"}\nSubject: ${values.subject || "General Enquiry"}\nMessage: ${values.message || "-"}`
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFieldErrors({});

    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!errs[key]) errs[key] = issue.message;
      }
      setFieldErrors(errs);
      return;
    }

    setState({ kind: "submitting" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = await res.json();

      if (res.ok && json.saved) {
        setState({ kind: "saved" });
        return;
      }
      if (res.status === 503 && json.code === "SUPABASE_NOT_CONFIGURED") {
        setState({
          kind: "unconfigured",
          message:
            json.error ||
            "Database storage is not connected yet. Your message was not saved online — please send it directly via WhatsApp or Email.",
        });
        return;
      }
      setState({
        kind: "error",
        message: json.error || "Unable to send your message right now. Please try again.",
      });
    } catch {
      setState({
        kind: "error",
        message: "Network error. Please try again or reach us directly on WhatsApp.",
      });
    }
  };

  if (state.kind === "saved") {
    return (
      <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-8 text-center space-y-4">
        <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
        <h3 className="text-xl font-bold text-navy-900">Message Received</h3>
        <p className="text-sm text-muted">
          Your message has been saved securely. Our team will get back to you soon.
        </p>
        <button
          type="button"
          onClick={() => {
            setState({ kind: "idle" });
            setValues({ name: "", phone: "", email: "", subject: "", message: "" });
          }}
          className="rounded-lg bg-navy-900 text-white px-5 py-2.5 text-sm font-bold hover:bg-orange-500 transition-colors cursor-pointer"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  const inputClass =
    "w-full h-12 rounded-xl border border-border-soft bg-white px-4 text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {state.kind === "unconfigured" && (
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-3 text-sm text-amber-950">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-2">
            <p className="font-bold">Database not connected yet</p>
            <p>{state.message}</p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 text-white px-4 py-2 text-xs font-bold"
            >
              <MessageCircle className="w-4 h-4" />
              Message on WhatsApp
            </a>
          </div>
        </div>
      )}

      {state.kind === "error" && (
        <div className="rounded-xl bg-red-50 border border-red-200 p-4 text-sm text-red-900 flex items-center gap-2.5">
          <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" />
          <span>{state.message}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-wider text-navy-900 mb-1.5">
            Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            value={values.name}
            onChange={(e) => setValues((p) => ({ ...p, name: e.target.value }))}
            placeholder="Full name"
            className={inputClass}
          />
          {fieldErrors.name && <p className="mt-1 text-xs text-red-600">{fieldErrors.name}</p>}
        </div>
        <div>
          <label htmlFor="contact-phone" className="block text-xs font-bold uppercase tracking-wider text-navy-900 mb-1.5">
            Phone Number
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={values.phone || ""}
            onChange={(e) => setValues((p) => ({ ...p, phone: e.target.value }))}
            placeholder="+91 XXXXX XXXXX"
            className={inputClass}
          />
          {fieldErrors.phone && <p className="mt-1 text-xs text-red-600">{fieldErrors.phone}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-navy-900 mb-1.5">
            Email *
          </label>
          <input
            id="contact-email"
            type="email"
            value={values.email}
            onChange={(e) => setValues((p) => ({ ...p, email: e.target.value }))}
            placeholder="you@example.com"
            className={inputClass}
          />
          {fieldErrors.email && <p className="mt-1 text-xs text-red-600">{fieldErrors.email}</p>}
        </div>
        <div>
          <label htmlFor="contact-subject" className="block text-xs font-bold uppercase tracking-wider text-navy-900 mb-1.5">
            Subject
          </label>
          <input
            id="contact-subject"
            type="text"
            value={values.subject || ""}
            onChange={(e) => setValues((p) => ({ ...p, subject: e.target.value }))}
            placeholder="Tour enquiry, transfer, feedback..."
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-navy-900 mb-1.5">
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={values.message}
          onChange={(e) => setValues((p) => ({ ...p, message: e.target.value }))}
          placeholder="How can GURUJI TRAVELS help plan your trip?"
          className="w-full rounded-xl border border-border-soft bg-white p-4 text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 resize-y"
        />
        {fieldErrors.message && <p className="mt-1 text-xs text-red-600">{fieldErrors.message}</p>}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <button
          type="submit"
          disabled={state.kind === "submitting"}
          className="flex-1 h-12 inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white font-bold text-sm px-6 transition-colors cursor-pointer"
        >
          {state.kind === "submitting" ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Send Message
            </>
          )}
        </button>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="h-12 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-6 transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp
        </a>
      </div>
    </form>
  );
}
