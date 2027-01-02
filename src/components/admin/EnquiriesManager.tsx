"use client";

import { useState } from "react";
import { CheckCircle2, Mail, MessageCircle, Phone, Trash2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { ContactMessage, Enquiry, EnquiryStatus } from "@/lib/types";
import { buildWhatsAppUrl, cn, formatDateShort } from "@/lib/utils";

interface EnquiriesManagerProps {
  enquiries: Enquiry[];
  messages: ContactMessage[];
  onEnquiriesChange: (next: Enquiry[]) => void;
  onMessagesChange: (next: ContactMessage[]) => void;
}

const STATUSES: EnquiryStatus[] = ["new", "contacted", "quoted", "confirmed", "closed"];

export function EnquiriesManager({
  enquiries,
  messages,
  onEnquiriesChange,
  onMessagesChange,
}: EnquiriesManagerProps) {
  const [view, setView] = useState<"enquiries" | "messages">("enquiries");
  const [statusFilter, setStatusFilter] = useState<"all" | EnquiryStatus>("all");
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const filtered = statusFilter === "all"
    ? enquiries
    : enquiries.filter((e) => e.status === statusFilter);

  const updateEnquiry = async (id: string, patch: Partial<Pick<Enquiry, "status" | "admin_notes">>) => {
    setError(null);
    const supabase = createClient();
    const { data, error: err } = await supabase
      .from("enquiries")
      .update(patch)
      .eq("id", id)
      .select("*")
      .single();

    if (err || !data) {
      setError(err?.message || "Failed to update enquiry.");
      return;
    }
    onEnquiriesChange(enquiries.map((e) => (e.id === id ? (data as Enquiry) : e)));
    setNotice(`Updated ${data.reference_code}.`);
  };

  const deleteEnquiry = async (enq: Enquiry) => {
    if (!window.confirm(`Delete enquiry ${enq.reference_code} from ${enq.customer_name}?`)) return;
    const supabase = createClient();
    const { error: err } = await supabase.from("enquiries").delete().eq("id", enq.id);
    if (err) {
      setError(err.message);
      return;
    }
    onEnquiriesChange(enquiries.filter((e) => e.id !== enq.id));
  };

  const toggleMessageResolved = async (msg: ContactMessage) => {
    const supabase = createClient();
    const { data, error: err } = await supabase
      .from("contact_messages")
      .update({ is_resolved: !msg.is_resolved })
      .eq("id", msg.id)
      .select("*")
      .single();
    if (err || !data) {
      setError(err?.message || "Could not update message.");
      return;
    }
    onMessagesChange(messages.map((m) => (m.id === msg.id ? (data as ContactMessage) : m)));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl bg-white border border-border-soft p-1">
          <button
            type="button"
            onClick={() => setView("enquiries")}
            className={cn("px-4 py-2 rounded-lg text-xs font-bold cursor-pointer", view === "enquiries" ? "bg-navy-900 text-white" : "text-navy-900")}
          >
            Booking Enquiries ({enquiries.length})
          </button>
          <button
            type="button"
            onClick={() => setView("messages")}
            className={cn("px-4 py-2 rounded-lg text-xs font-bold cursor-pointer", view === "messages" ? "bg-navy-900 text-white" : "text-navy-900")}
          >
            Contact Messages ({messages.length})
          </button>
        </div>

        {view === "enquiries" && (
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as "all" | EnquiryStatus)}
            className="h-10 rounded-xl border border-border-soft bg-white px-3 text-xs font-bold text-navy-900"
          >
            <option value="all">All Statuses</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>{s.toUpperCase()}</option>
            ))}
          </select>
        )}
      </div>

      {notice && <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-sm text-emerald-900">{notice}</div>}
      {error && <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-sm text-red-900">{error}</div>}

      {view === "enquiries" ? (
        filtered.length === 0 ? (
          <div className="rounded-2xl bg-white border border-dashed border-border-soft p-10 text-center text-sm text-muted">
            No enquiries match this filter yet.
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((enq) => (
              <div key={enq.id} className="rounded-2xl bg-white border border-border-soft p-5 sm:p-6 shadow-xs space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold bg-navy-100 text-navy-900 px-2.5 py-0.5 rounded">
                        {enq.reference_code}
                      </span>
                      <h3 className="text-base font-bold text-navy-900">{enq.customer_name}</h3>
                    </div>
                    <p className="text-xs text-muted mt-1">
                      Submitted {formatDateShort(enq.created_at)} • {enq.destination}
                      {enq.package_name ? ` — ${enq.package_name}` : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={enq.status}
                      onChange={(e) => updateEnquiry(enq.id, { status: e.target.value as EnquiryStatus })}
                      className="h-9 rounded-lg border border-border-soft bg-navy-50 px-2.5 text-xs font-bold uppercase text-navy-900"
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => deleteEnquiry(enq)}
                      className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-red-200 text-red-700 hover:bg-red-50 cursor-pointer"
                      aria-label="Delete enquiry"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-navy-50/70 rounded-xl p-3.5">
                  <div><span className="text-muted block">Travel Date</span><strong>{formatDateShort(enq.travel_date)}</strong></div>
                  <div><span className="text-muted block">Travellers</span><strong>{enq.travellers}</strong></div>
                  <div><span className="text-muted block">Duration</span><strong>{enq.days} days</strong></div>
                  <div><span className="text-muted block">Budget</span><strong>{enq.budget || "Open"}</strong></div>
                </div>

                {enq.special_requirements && (
                  <p className="text-sm text-navy-900 bg-orange-50/60 border border-orange-200/60 rounded-xl p-3">
                    <strong>Notes:</strong> {enq.special_requirements}
                  </p>
                )}

                <div className="flex flex-wrap gap-2.5 text-xs">
                  <a href={`tel:${enq.phone}`} className="inline-flex items-center gap-1.5 rounded-lg border border-border-soft px-3 py-1.5 font-semibold text-navy-900">
                    <Phone className="w-3.5 h-3.5 text-orange-500" /> {enq.phone}
                  </a>
                  <a href={`mailto:${enq.email}`} className="inline-flex items-center gap-1.5 rounded-lg border border-border-soft px-3 py-1.5 font-semibold text-navy-900">
                    <Mail className="w-3.5 h-3.5 text-orange-500" /> {enq.email}
                  </a>
                  <a
                    href={buildWhatsAppUrl(`Hello ${enq.customer_name}, thank you for contacting GURUJI TRAVELS regarding ${enq.destination} (Ref: ${enq.reference_code}).`, enq.phone)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 text-white px-3 py-1.5 font-bold"
                  >
                    <MessageCircle className="w-3.5 h-3.5" /> Reply on WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        )
      ) : messages.length === 0 ? (
        <div className="rounded-2xl bg-white border border-dashed border-border-soft p-10 text-center text-sm text-muted">
          No contact form messages yet.
        </div>
      ) : (
        <div className="space-y-3">
          {messages.map((msg) => (
            <div key={msg.id} className="rounded-2xl bg-white border border-border-soft p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-navy-900">{msg.name}</h3>
                  <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full", msg.is_resolved ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800")}>
                    {msg.is_resolved ? "Resolved" : "Open"}
                  </span>
                </div>
                <p className="text-xs text-muted">{msg.email}{msg.phone ? ` • ${msg.phone}` : ""} • {formatDateShort(msg.created_at)}</p>
                {msg.subject && <p className="text-xs font-bold text-orange-600">{msg.subject}</p>}
                <p className="text-sm text-navy-900 leading-relaxed pt-1">{msg.message}</p>
              </div>
              <button
                type="button"
                onClick={() => toggleMessageResolved(msg)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border-soft hover:border-emerald-400 px-3.5 py-2 text-xs font-bold text-navy-900 shrink-0 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                {msg.is_resolved ? "Reopen" : "Mark Resolved"}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
