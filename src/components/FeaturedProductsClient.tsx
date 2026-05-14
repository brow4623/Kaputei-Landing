"use client";

import { type FeaturedProduct, shopifyLink } from "@/lib/content";
import { createWhatsAppLink } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import SafeImage from "./SafeImage";

export default function FeaturedProductsClient({
  products,
}: {
  products: FeaturedProduct[];
}) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
      {products.map((product) => (
        <article
          key={product.name}
          className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-warm-dark/10"
        >
          <a
            href={shopifyLink(product.shopifyPath)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("product_card_clicked", { product: product.name })
            }
            className="relative block aspect-square overflow-hidden bg-warm"
          >
            <SafeImage
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              loading="lazy"
            />
            {product.badge && (
              <div className="absolute top-3 left-3 bg-accent text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                {product.badge}
              </div>
            )}
          </a>

          <div className="p-4">
            <a
              href={shopifyLink(product.shopifyPath)}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <h3 className="font-semibold text-foreground group-hover:text-brand transition-colors mb-1 text-sm sm:text-base">
                {product.name}
              </h3>
            </a>
            <p className="text-xs sm:text-sm text-foreground/50 line-clamp-2 mb-2">
              {product.useCase}
            </p>
            {product.price && (
              <div className="text-base font-bold text-brand mb-3">
                {product.price}
              </div>
            )}
            <div className="flex gap-2">
              <a
                href={shopifyLink(product.shopifyPath)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("shopify_product_clicked", {
                    product: product.name,
                  })
                }
                className="flex-1 inline-flex items-center justify-center bg-brand text-white text-xs sm:text-sm font-semibold py-2.5 rounded-xl hover:bg-brand-dark transition-colors"
              >
                Shop Now
              </a>
              <a
                href={createWhatsAppLink(
                  `Hi *Kaputei Farm Products*! I'm interested in ${product.name}. Please share price, availability, and how to order.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_clicked", {
                    context: `product_${product.name}`,
                  })
                }
                className="inline-flex items-center justify-center w-10 h-10 bg-[#1F7A3A] text-white rounded-xl hover:bg-[#166D2E] transition-colors shrink-0"
                aria-label={`WhatsApp about ${product.name}`}
              >
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M19.05 4.91A9.82 9.82 0 0012.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 004.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91a9.86 9.86 0 00-2.91-7.01z" />
                </svg>
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
