"use client";

import { useState } from "react";
import { flavorCategories, shopifyLink } from "@/lib/content";
import { createWhatsAppLink } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import SafeImage from "./SafeImage";

export default function FindYourFlavor() {
  const [activeTab, setActiveTab] = useState(flavorCategories[0].id);
  const active = flavorCategories.find((c) => c.id === activeTab)!;

  return (
    <section id="flavor" className="py-14 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            Find Your Flavour
          </h2>
          <p className="text-foreground/60 text-base max-w-2xl mx-auto">
            Browse Kaputei products by category and use case
          </p>
        </div>

        {/* Tabs — horizontally scrollable on mobile */}
        <div className="flex gap-2 overflow-x-auto pb-3 -mx-4 px-4 sm:mx-0 sm:px-0 sm:justify-center sm:flex-wrap scrollbar-hide">
          {flavorCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveTab(cat.id);
                trackEvent("flavor_category_clicked", { category: cat.id });
              }}
              className={`whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-semibold transition-all shrink-0 ${
                activeTab === cat.id
                  ? "bg-brand text-white shadow-md"
                  : "bg-warm text-foreground/70 hover:bg-warm-dark"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Active tab content */}
        <div className="mt-6 animate-fade-in" key={activeTab}>
          <p className="text-center text-foreground/60 mb-6 text-sm">
            {active.description}
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {active.products.map((product) => (
              <div
                key={product.name}
                className="bg-background rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-warm-dark/10"
              >
                <div className="aspect-[4/3] overflow-hidden bg-warm">
                  <SafeImage
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-foreground mb-1">
                    {product.name}
                  </h3>
                  <p className="text-sm text-foreground/50 mb-3">
                    {product.useCase}
                  </p>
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
                      className="flex-1 inline-flex items-center justify-center bg-brand text-white text-sm font-semibold py-2.5 rounded-xl hover:bg-brand-dark transition-colors"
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
                          context: `flavor_${product.name}`,
                        })
                      }
                      className="inline-flex items-center justify-center w-11 h-11 bg-[#1F7A3A] text-white rounded-xl hover:bg-[#166D2E] transition-colors shrink-0"
                      aria-label={`WhatsApp about ${product.name}`}
                    >
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M19.05 4.91A9.82 9.82 0 0012.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 004.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91a9.86 9.86 0 00-2.91-7.01z" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={shopifyLink(
                active.shopifyCollectionPath,
                `flavor_${active.id}`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("shopify_collection_clicked", {
                  collection: active.id,
                })
              }
              className="inline-flex items-center justify-center gap-2 bg-brand text-white font-semibold px-6 py-3 rounded-full hover:bg-brand-dark transition-colors text-sm"
            >
              Shop {active.label} Collection
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
            <a
              href={createWhatsAppLink(active.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("whatsapp_clicked", {
                  context: `flavor_collection_${active.id}`,
                })
              }
              className="inline-flex items-center justify-center gap-2 border-2 border-[#1F7A3A] text-[#1F7A3A] font-semibold px-6 py-3 rounded-full hover:bg-[#1F7A3A] hover:text-white transition-colors text-sm"
            >
              <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M19.05 4.91A9.82 9.82 0 0012.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 004.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91a9.86 9.86 0 00-2.91-7.01z" />
              </svg>
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
