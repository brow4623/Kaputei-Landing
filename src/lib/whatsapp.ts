// ============================================================================
// WHATSAPP HELPERS
// ============================================================================
// The phone number lives in Storyblok site-config and is fetched at request
// time, so these helpers take it as an explicit argument rather than reading
// from a module-level constant.
// ============================================================================

import { trackEvent } from "./analytics";

export function createWhatsAppLink(phone: string, message: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function openWhatsApp(
  phone: string,
  message: string,
  context?: string,
) {
  trackEvent("whatsapp_clicked", { context: context ?? "general" });
  window.open(createWhatsAppLink(phone, message), "_blank", "noopener,noreferrer");
}
