"use client";

import { useState } from "react";
import { storyblokEditable } from "@storyblok/react";
import type { RecipesBlok } from "@/lib/storyblok-types";
import {
  shopifyLink,
  whatsappLink,
  whatsappProductMessage,
} from "@/lib/site-content";
import { trackEvent } from "@/lib/analytics";
import SafeImage from "./SafeImage";

interface Props {
  blok: RecipesBlok;
  shopifyDomain: string;
  whatsappPhone: string;
  whatsappProductTemplate: string;
}

export default function Recipes({
  blok,
  shopifyDomain,
  whatsappPhone,
  whatsappProductTemplate,
}: Props) {
  const filters = ["All", ...(blok.filters?.map((f) => f.name) ?? [])];
  const [filter, setFilter] = useState("All");
  const filtered =
    filter === "All" ? blok.items : blok.items.filter((r) => r.filter === filter);

  return (
    <section {...storyblokEditable(blok)} id="recipes" className="py-14 sm:py-20 bg-warm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            {blok.heading || "Flavour Ideas & Recipes"}
          </h2>
          <p className="text-foreground/60 text-base max-w-2xl mx-auto">
            {blok.subheading || "Simple ways to enjoy Kaputei products every day"}
          </p>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-3 -mx-4 px-4 sm:mx-0 sm:px-0 sm:justify-center sm:flex-wrap scrollbar-hide mb-6">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-semibold transition-all shrink-0 ${
                filter === f ? "bg-brand text-white" : "bg-white text-foreground/70 hover:bg-warm-dark"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filtered.map((recipe) => (
            <div
              {...storyblokEditable(recipe)}
              key={recipe._uid}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-warm-dark/10"
            >
              <div className="aspect-[16/10] overflow-hidden bg-warm">
                <SafeImage
                  src={recipe.image.filename}
                  alt={recipe.image.alt ?? recipe.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-4">
                <span className="inline-block text-xs font-semibold text-brand bg-brand/10 px-2.5 py-0.5 rounded-full mb-2">
                  {recipe.filter}
                </span>
                <h3 className="font-bold text-foreground mb-1 text-sm sm:text-base">{recipe.title}</h3>
                <p className="text-xs sm:text-sm text-foreground/50 mb-3 leading-relaxed">{recipe.description}</p>
                <p className="text-xs text-foreground/40 mb-3">
                  Made with: <span className="font-medium text-foreground/60">{recipe.related_product}</span>
                </p>
                <div className="flex gap-2">
                  <a
                    href={shopifyLink(shopifyDomain, recipe.shopify_path, "recipe_cta")}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent("shopify_product_clicked", { product: recipe.related_product, source: "recipe" })}
                    className="flex-1 inline-flex items-center justify-center bg-brand text-white text-xs sm:text-sm font-semibold py-2.5 rounded-xl hover:bg-brand-dark transition-colors"
                  >
                    Shop {recipe.related_product}
                  </a>
                  <a
                    href={whatsappLink(whatsappPhone, whatsappProductMessage(whatsappProductTemplate, recipe.related_product))}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent("whatsapp_clicked", { context: `recipe_${recipe.related_product}` })}
                    className="inline-flex items-center justify-center w-10 h-10 bg-[#1F7A3A] text-white rounded-xl hover:bg-[#166D2E] transition-colors shrink-0"
                    aria-label={`WhatsApp about ${recipe.related_product}`}
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19.05 4.91A9.82 9.82 0 0012.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 004.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91a9.86 9.86 0 00-2.91-7.01z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
