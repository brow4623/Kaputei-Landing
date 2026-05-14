import { siteConfig, whatsappMessages } from "./content";
import { trackEvent } from "./analytics";

export function createWhatsAppLink(message: string): string {
  const phone = siteConfig.whatsappPhone;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function openWhatsApp(
  message: string,
  context?: string,
) {
  trackEvent("whatsapp_clicked", { context: context ?? "general" });
  window.open(createWhatsAppLink(message), "_blank", "noopener,noreferrer");
}

export const whatsappLinks = {
  general: createWhatsAppLink(whatsappMessages.general),
  bulk: createWhatsAppLink(whatsappMessages.bulk),
  flavorClub: createWhatsAppLink(whatsappMessages.flavorClub),
  product: (name: string) =>
    createWhatsAppLink(whatsappMessages.product(name)),
};
