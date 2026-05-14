// ============================================================================
// ANALYTICS — configurable event tracking
// ============================================================================
// Sends events to GA4, Meta Pixel, and TikTok Pixel when available.
// All tracking is gated behind window checks so it never throws server-side.
// To disable a tracker, remove or leave blank the corresponding env var.
// ============================================================================

type EventName =
  | "promo_signup_started"
  | "promo_signup_completed"
  | "promo_signup_failed"
  | "shop_now_clicked"
  | "shopify_shop_all_clicked"
  | "shopify_product_clicked"
  | "shopify_collection_clicked"
  | "flavor_category_clicked"
  | "whatsapp_clicked"
  | "instagram_post_clicked"
  | "product_card_clicked"
  | "privacy_policy_clicked"
  | "faq_opened";

interface EventParams {
  [key: string]: string | number | boolean | undefined;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    ttq?: { track: (...args: unknown[]) => void };
  }
}

export function trackEvent(name: EventName, params?: EventParams) {
  if (typeof window === "undefined") return;

  try {
    window.gtag?.("event", name, params);
  } catch {
    // GA4 not loaded
  }

  try {
    window.fbq?.("trackCustom", name, params);
  } catch {
    // Meta Pixel not loaded
  }

  try {
    window.ttq?.track(name, params);
  } catch {
    // TikTok Pixel not loaded
  }
}
