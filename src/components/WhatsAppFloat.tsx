"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/utils";

export function WhatsAppFloat() {
  const url = buildWhatsAppUrl(
    "Hello Guruji Travels! I am planning a trip to Darjeeling / Sikkim / Nepal / Bhutan and would like more details."
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with GURUJI TRAVELS on WhatsApp"
      className="fixed bottom-5 right-5 z-50 group flex items-center gap-2.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-3.5 shadow-lg hover:shadow-xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-emerald-300"
    >
      <MessageCircle className="w-6 h-6 shrink-0" />
      <span className="hidden sm:inline font-bold text-sm pr-1">
        WhatsApp Us
      </span>
    </a>
  );
}
