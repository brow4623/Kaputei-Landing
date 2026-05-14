import { featuredProducts, shopifyLink } from "@/lib/content";
import FeaturedProductsClient from "./FeaturedProductsClient";

export default function FeaturedProducts() {
  return (
    <section id="featured" className="py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
              Featured Products
            </h2>
            <p className="text-foreground/60 text-base">
              Browse selected Kaputei products on Shopify
            </p>
          </div>
          <a
            href={shopifyLink("/collections/all", "featured_view_all")}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 text-brand font-semibold hover:text-brand-dark transition-colors text-sm"
          >
            View all on Shopify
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
        </div>

        <FeaturedProductsClient products={featuredProducts} />

        <div className="text-center mt-8 sm:hidden">
          <a
            href={shopifyLink("/collections/all", "featured_view_all_mobile")}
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
