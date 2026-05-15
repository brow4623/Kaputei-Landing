"use client";

import { whatsappLink } from "@/lib/site-content";
import { trackEvent } from "@/lib/analytics";

interface Props {
  whatsappPhone: string;
  whatsappGeneral: string;
}

export default function FloatingWhatsApp({ whatsappPhone, whatsappGeneral }: Props) {
  return (
    <a
      href={whatsappLink(whatsappPhone, whatsappGeneral)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("whatsapp_clicked", { context: "floating_btn" })}
      className="fixed bottom-6 right-6 z-30 hidden sm:inline-flex items-center gap-2 rounded-full bg-[#1F7A3A] px-4 py-3 text-sm font-bold text-white shadow-xl shadow-brand/20 transition-transform hover:-translate-y-0.5"
      aria-label="Order on WhatsApp"
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15">
        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19.05 4.91A9.82 9.82 0 0012.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 004.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91a9.86 9.86 0 00-2.91-7.01zm-7.01 15.24h-.01a8.25 8.25 0 01-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.22 8.22 0 01-1.26-4.38c0-4.55 3.71-8.26 8.27-8.26a8.2 8.2 0 015.84 2.42 8.2 8.2 0 012.42 5.85c-.01 4.56-3.72 8.23-8.27 8.23zm4.53-6.18c-.25-.13-1.47-.72-1.7-.8-.23-.09-.39-.13-.56.13-.16.25-.64.8-.79.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.24-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.13-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.16 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.56c.13.16 1.75 2.67 4.23 3.74.59.25 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.08.14-1.18-.06-.11-.22-.17-.47-.3z" />
        </svg>
      </span>
      <span className="hidden sm:inline">Order on WhatsApp</span>
    </a>
  );
}
