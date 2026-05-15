// ============================================================================
// BLOCK RENDERER
// ============================================================================
// Dispatches each Storyblok blok to its matching component. The editor adds,
// removes, and reorders bloks; the renderer renders whatever it gets in order.
// Unknown blok types render as a visible warning so missing schemas surface
// immediately during editing.
// ============================================================================

import type { AnyPageBlok, SiteConfigContent } from "@/lib/storyblok-types";
import Hero from "./Hero";
import WhyKaputei from "./WhyKaputei";
import FlavorClub from "./FlavorClub";
import FindYourFlavor from "./FindYourFlavor";
import FeaturedProducts from "./FeaturedProducts";
import BrandStory from "./BrandStory";
import Recipes from "./Recipes";
import InstagramFeed from "./InstagramFeed";
import FAQ from "./FAQ";
import Testimonials from "./Testimonials";

interface Props {
  bloks: AnyPageBlok[];
  config: SiteConfigContent;
}

export default function BlockRenderer({ bloks, config }: Props) {
  return (
    <>
      {bloks.map((blok) => {
        switch (blok.component) {
          case "hero":
            return (
              <Hero
                key={blok._uid}
                blok={blok}
                shopifyDomain={config.shopify_domain}
                whatsappPhone={config.whatsapp_phone}
                whatsappGeneral={config.whatsapp_general}
              />
            );
          case "trust_signals":
            return <WhyKaputei key={blok._uid} blok={blok} />;
          case "flavor_club":
            return (
              <FlavorClub
                key={blok._uid}
                blok={blok}
                privacyPolicyUrl={config.privacy_policy_url}
              />
            );
          case "flavor_categories":
            return (
              <FindYourFlavor
                key={blok._uid}
                blok={blok}
                shopifyDomain={config.shopify_domain}
                whatsappPhone={config.whatsapp_phone}
                whatsappProductTemplate={config.whatsapp_product_template}
              />
            );
          case "featured_products":
            return (
              <FeaturedProducts
                key={blok._uid}
                blok={blok}
                shopifyDomain={config.shopify_domain}
                whatsappPhone={config.whatsapp_phone}
                whatsappProductTemplate={config.whatsapp_product_template}
              />
            );
          case "brand_story":
            return (
              <BrandStory
                key={blok._uid}
                blok={blok}
                shopifyDomain={config.shopify_domain}
              />
            );
          case "recipes":
            return (
              <Recipes
                key={blok._uid}
                blok={blok}
                shopifyDomain={config.shopify_domain}
                whatsappPhone={config.whatsapp_phone}
                whatsappProductTemplate={config.whatsapp_product_template}
              />
            );
          case "instagram_feed":
            return (
              <InstagramFeed
                key={blok._uid}
                blok={blok}
                instagramHandle={config.instagram_handle}
                instagramUrl={config.instagram_url}
              />
            );
          case "faq":
            return <FAQ key={blok._uid} blok={blok} />;
          case "testimonials":
            return <Testimonials key={blok._uid} blok={blok} />;
          default: {
            const unknown = blok as { _uid: string; component: string };
            if (process.env.NODE_ENV !== "production") {
              return (
                <div
                  key={unknown._uid}
                  className="bg-yellow-50 border-y border-yellow-200 px-4 py-3 text-sm text-yellow-900"
                >
                  Unknown block type: <code>{unknown.component}</code>
                </div>
              );
            }
            return null;
          }
        }
      })}
    </>
  );
}
