// ============================================================================
// SITE CONTENT — unified source
// ============================================================================
// One async API the page + layout consume. Returns Storyblok content when the
// delivery token is set; otherwise synthesizes the same shape from the static
// JSON fallbacks under `content/`. This lets the site keep rendering during
// the Storyblok migration and acts as a safety net if the CDN is unreachable.
// ============================================================================

import { cache } from "react";
import {
  getHomeStory,
  getSiteConfigStory,
  hasStoryblok,
} from "./storyblok";
import type {
  PageStoryContent,
  SiteConfigContent,
  SbAsset,
} from "./storyblok-types";

import _siteConfig from "../../content/site-config.json";
import _seo from "../../content/seo.json";
import _promoBanner from "../../content/promo-banner.json";
import _hero from "../../content/hero.json";
import _brandStory from "../../content/brand-story.json";
import _flavorClub from "../../content/flavor-club.json";
import _whatsappMessages from "../../content/whatsapp-messages.json";
import _trustSignals from "../../content/trust-signals.json";
import _featuredProducts from "../../content/featured-products.json";
import _faqItems from "../../content/faq-items.json";
import _testimonials from "../../content/testimonials.json";
import _recipes from "../../content/recipes.json";
import _flavorCategories from "../../content/flavor-categories.json";
import _instagramFallbackPosts from "../../content/instagram-fallback-posts.json";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

let _uidCounter = 0;
function uid(prefix: string): string {
  return `${prefix}-${++_uidCounter}`;
}

function asset(url: string, alt = ""): SbAsset {
  return { filename: url, alt };
}

// ---------------------------------------------------------------------------
// Fallback synthesizers — build Storyblok-shaped content from the JSON files
// ---------------------------------------------------------------------------

function fallbackHomePage(): PageStoryContent {
  _uidCounter = 0; // deterministic uids per render

  return {
    _uid: uid("page"),
    component: "page",
    body: [
      {
        _uid: uid("hero"),
        component: "hero",
        badge: _hero.badge,
        headline: _hero.headline,
        subheadline: _hero.subheadline,
        primary_cta_label: _hero.primaryCtaLabel,
        primary_cta_anchor: "#flavor-club",
        secondary_cta_label: _hero.secondaryCtaLabel,
        secondary_cta_href: _hero.secondaryCtaHref,
        images: _hero.images.map((img) => ({
          _uid: uid("img"),
          component: "hero_image" as const,
          image: asset(img.src, img.alt),
        })),
        stats: _hero.stats.map((s) => ({
          _uid: uid("stat"),
          component: "hero_stat" as const,
          value: s.value,
          label: s.label,
        })),
      },
      {
        _uid: uid("trust"),
        component: "trust_signals",
        heading: "Why Kaputei?",
        items: (_trustSignals.items as Array<{
          title: string;
          description: string;
          icon: "shield" | "globe" | "heart" | "truck";
        }>).map((item) => ({
          _uid: uid("trust-item"),
          component: "trust_item" as const,
          title: item.title,
          description: item.description,
          icon: item.icon,
        })),
      },
      {
        _uid: uid("club"),
        component: "flavor_club",
        heading: _flavorClub.heading,
        description: _flavorClub.description,
        consent_text: _flavorClub.consentText,
        consent_version: _flavorClub.consentVersion,
        success_message: _flavorClub.successMessage,
        category_options: _flavorClub.categoryOptions.map((label) => ({
          _uid: uid("opt"),
          component: "flavor_club_option" as const,
          label,
        })),
      },
      {
        _uid: uid("flavor-cats"),
        component: "flavor_categories",
        heading: "Find Your Flavour",
        subheading: "Browse Kaputei products by category and use case",
        items: _flavorCategories.items.map((c) => ({
          _uid: uid("cat"),
          component: "flavor_category" as const,
          id: c.id,
          label: c.label,
          description: c.description,
          shopify_collection_path: c.shopifyCollectionPath,
          whatsapp_message: c.whatsappMessage,
          products: c.products.map((p) => ({
            _uid: uid("cat-prod"),
            component: "flavor_product" as const,
            name: p.name,
            use_case: p.useCase,
            image: asset(p.image, p.name),
            shopify_path: p.shopifyPath,
          })),
        })),
      },
      {
        _uid: uid("featured"),
        component: "featured_products",
        heading: "Featured Products",
        subheading: "Browse selected Kaputei products on Shopify",
        view_all_label: "View all on Shopify",
        items: _featuredProducts.items.map((p) => ({
          _uid: uid("featured-prod"),
          component: "featured_product" as const,
          name: p.name,
          use_case: p.useCase,
          image: asset(p.image, p.name),
          shopify_path: p.shopifyPath,
          price: p.price ?? "",
          badge: p.badge ?? "",
        })),
      },
      {
        _uid: uid("brand"),
        component: "brand_story",
        heading: _brandStory.heading,
        paragraphs: _brandStory.paragraphs.map((text) => ({
          _uid: uid("para"),
          component: "paragraph" as const,
          text,
        })),
        cta_label: _brandStory.ctaLabel,
        cta_href: _brandStory.ctaHref,
      },
      {
        _uid: uid("recipes"),
        component: "recipes",
        heading: "Flavour Ideas & Recipes",
        subheading: "Simple ways to enjoy Kaputei products every day",
        filters: _recipes.filters.map((name) => ({
          _uid: uid("filter"),
          component: "recipe_filter" as const,
          name,
        })),
        items: _recipes.items.map((r) => ({
          _uid: uid("recipe"),
          component: "recipe" as const,
          title: r.title,
          description: r.description,
          image: asset(r.image, r.title),
          related_product: r.relatedProduct,
          shopify_path: r.shopifyPath,
          filter: r.filter,
        })),
      },
      {
        _uid: uid("ig"),
        component: "instagram_feed",
        heading: "Follow Us on Instagram",
        fallback_posts: _instagramFallbackPosts.items.map((p) => ({
          _uid: uid("ig-post"),
          component: "instagram_post" as const,
          image: asset(p.imageUrl, p.caption ?? ""),
          permalink: p.permalink,
          caption: p.caption,
        })),
      },
      {
        _uid: uid("faq"),
        component: "faq",
        heading: "Frequently Asked Questions",
        items: _faqItems.items.map((item) => ({
          _uid: uid("faq-item"),
          component: "faq_item" as const,
          question: item.question,
          answer: item.answer,
        })),
      },
      {
        _uid: uid("testimonials"),
        component: "testimonials",
        heading: "Customer Notes",
        subheading: "What people are saying about Kaputei",
        items: (_testimonials.items as Array<{
          name: string;
          location: string;
          text: string;
          rating: number;
          product: string;
        }>).map((t) => ({
          _uid: uid("testimonial"),
          component: "testimonial" as const,
          name: t.name,
          location: t.location,
          text: t.text,
          rating: t.rating,
          product: t.product,
        })),
      },
    ],
  };
}

function fallbackSiteConfig(): SiteConfigContent {
  return {
    _uid: "site-config-fallback",
    component: "site_config",
    site_name: _siteConfig.name,
    tagline: _siteConfig.tagline,
    shopify_domain: _siteConfig.shopifyDomain,
    whatsapp_phone: _siteConfig.whatsappPhone,
    email: _siteConfig.email,
    phone: _siteConfig.phone,
    logo: asset(_siteConfig.logoUrl, _siteConfig.name),
    privacy_policy_url: _siteConfig.privacyPolicyUrl,
    promotion_terms_url: _siteConfig.promotionTermsUrl,
    instagram_handle: _siteConfig.instagramHandle,
    tiktok_handle: _siteConfig.tiktokHandle,
    facebook_url: _siteConfig.facebookUrl,
    instagram_url: _siteConfig.instagramUrl,
    tiktok_url: _siteConfig.tiktokUrl,
    youtube_url: _siteConfig.youtubeUrl ?? "",
    x_url: _siteConfig.xUrl ?? "",

    seo_title: _seo.title,
    seo_description: _seo.description,
    seo_canonical: _seo.canonical,
    seo_og_image: asset(_seo.ogImage, _siteConfig.name),

    promo_banner_text: _promoBanner.text,
    promo_banner_visible: _promoBanner.visible,

    whatsapp_general: _whatsappMessages.general,
    whatsapp_product_template: _whatsappMessages.productTemplate,
    whatsapp_bulk: _whatsappMessages.bulk,
    whatsapp_flavor_club: _whatsappMessages.flavorClub,

    nav_anchors: [
      { _uid: "nav-1", component: "nav_anchor", label: "Updates", href: "/#flavor-club" },
      { _uid: "nav-2", component: "nav_anchor", label: "Shop", href: "/#featured" },
      { _uid: "nav-3", component: "nav_anchor", label: "Recipes", href: "/#recipes" },
      { _uid: "nav-4", component: "nav_anchor", label: "Reviews", href: "/reviews" },
      { _uid: "nav-5", component: "nav_anchor", label: "Instagram", href: "/#instagram" },
      { _uid: "nav-6", component: "nav_anchor", label: "Contact", href: "/#contact" },
    ],

    sticky_cta_offers_label: "Email Updates",
    sticky_cta_offers_anchor: "#flavor-club",
    sticky_cta_shop_label: "Shop Now",
    sticky_cta_shop_href: "/collections/all",
    sticky_cta_whatsapp_label: "WhatsApp",
  };
}

// ---------------------------------------------------------------------------
// Public API — what page.tsx / layout.tsx consume
// ---------------------------------------------------------------------------

export interface SiteContent {
  page: PageStoryContent;
  siteConfig: SiteConfigContent;
  source: "storyblok" | "fallback";
}

/** Cached per-request so layout + page share one fetch. */
export const getSiteContent = cache(
  async (opts: { draft?: boolean } = {}): Promise<SiteContent> => {
    if (!hasStoryblok()) {
      return {
        page: fallbackHomePage(),
        siteConfig: fallbackSiteConfig(),
        source: "fallback",
      };
    }

    const [home, config] = await Promise.all([
      getHomeStory({ draft: opts.draft }),
      getSiteConfigStory({ draft: opts.draft }),
    ]);

    return {
      page: home?.content ?? fallbackHomePage(),
      siteConfig: config?.content ?? fallbackSiteConfig(),
      source: home && config ? "storyblok" : "fallback",
    };
  },
);

// ---------------------------------------------------------------------------
// Utility helpers (called from blok components)
// ---------------------------------------------------------------------------

export interface UtmDefaults {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
}

export const utmDefaults: UtmDefaults = {
  utm_source: "kaputei_main_site",
  utm_medium: "landing_page",
  utm_campaign: "site_navigation",
};

export function shopifyLink(
  shopifyDomain: string,
  path: string,
  campaignOverride?: string,
): string {
  const params = new URLSearchParams({
    ...utmDefaults,
    ...(campaignOverride ? { utm_campaign: campaignOverride } : {}),
  });
  const base = shopifyDomain + path;
  return `${base}${base.includes("?") ? "&" : "?"}${params.toString()}`;
}

export function whatsappLink(phone: string, message: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function whatsappProductMessage(template: string, productName: string): string {
  return template.replace("{{product}}", productName);
}
