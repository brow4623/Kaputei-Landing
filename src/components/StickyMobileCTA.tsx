"use client";

import type { SiteConfigContent } from "@/lib/storyblok-types";
import { shopifyLink, whatsappLink } from "@/lib/site-content";
import { trackEvent } from "@/lib/analytics";

export default function StickyMobileCTA({ config }: { config: SiteConfigContent }) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-white/95 backdrop-blur-md border-t border-warm-dark/20 px-3 py-2.5 safe-area-bottom">
      <div className="flex gap-2">
        <a
          href={config.sticky_cta_offers_anchor}
          onClick={() => trackEvent("shop_now_clicked", { source: "sticky_bar" })}
          className="flex-1 inline-flex items-center justify-center gap-1.5 bg-gold-light text-white font-semibold py-3 rounded-xl text-sm"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
          </svg>
          {config.sticky_cta_offers_label}
        </a>
        <a
          href={shopifyLink(config.shopify_domain, config.sticky_cta_shop_href, "sticky_bar")}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("shopify_shop_all_clicked", { source: "sticky_bar" })}
          className="flex-1 inline-flex items-center justify-center gap-1.5 bg-brand text-white font-semibold py-3 rounded-xl text-sm"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          {config.sticky_cta_shop_label}
        </a>
        <a
          href={whatsappLink(config.whatsapp_phone, config.whatsapp_general)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("whatsapp_clicked", { context: "sticky_bar" })}
          className="inline-flex items-center justify-center w-12 bg-[#1F7A3A] text-white font-semibold rounded-xl shrink-0"
          aria-label={config.sticky_cta_whatsapp_label}
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19.05 4.91A9.82 9.82 0 0012.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 004.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91a9.86 9.86 0 00-2.91-7.01z" />
          </svg>
        </a>
      </div>
    </div>
  );
}
