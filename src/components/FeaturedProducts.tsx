import { storyblokEditable } from "@storyblok/react/rsc";
import type { FeaturedProductsBlok } from "@/lib/storyblok-types";
import { shopifyLink } from "@/lib/site-content";
import FeaturedProductsClient from "./FeaturedProductsClient";

interface Props {
  blok: FeaturedProductsBlok;
  shopifyDomain: string;
  whatsappPhone: string;
  whatsappProductTemplate: string;
}

export default function FeaturedProducts({
  blok,
  shopifyDomain,
  whatsappPhone,
  whatsappProductTemplate,
}: Props) {
  return (
    <section {...storyblokEditable(blok)} id="featured" className="py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
              {blok.heading || "Featured Products"}
            </h2>
            <p className="text-foreground/60 text-base">
              {blok.subheading || "Browse selected Kaputei products on Shopify"}
            </p>
          </div>
          <a
            href={shopifyLink(shopifyDomain, "/collections/all", "featured_view_all")}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 text-brand font-semibold hover:text-brand-dark transition-colors text-sm"
          >
            {blok.view_all_label || "View all on Shopify"}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

        <FeaturedProductsClient
          products={blok.items}
          shopifyDomain={shopifyDomain}
          whatsappPhone={whatsappPhone}
          whatsappProductTemplate={whatsappProductTemplate}
        />

        <div className="text-center mt-8 sm:hidden">
          <a
            href={shopifyLink(shopifyDomain, "/collections/all", "featured_view_all_mobile")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-brand text-white font-semibold px-8 py-3 rounded-full hover:bg-brand-dark transition-colors text-sm"
          >
            View All on Shopify
          </a>
        </div>
      </div>
    </section>
  );
}
