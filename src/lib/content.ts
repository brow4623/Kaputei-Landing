// ============================================================================
// KAPUTEI LANDING PAGE — CONTENT CONFIG
// ============================================================================
// All marketing content is managed via the Keystatic CMS at /keystatic.
// These exports read from JSON files in /content/ that Keystatic writes to.
// Do not edit the JSON files directly — use the CMS instead.
// ============================================================================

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
// SITE-WIDE
// ---------------------------------------------------------------------------
export const siteConfig = _siteConfig;

// ---------------------------------------------------------------------------
// UTM PARAMETERS (appended to all Shopify outbound links)
// ---------------------------------------------------------------------------
export const utmDefaults = {
  utm_source: "kaputei_main_site",
  utm_medium: "landing_page",
  utm_campaign: "site_navigation",
};

export function shopifyLink(path: string, campaignOverride?: string): string {
  const params = new URLSearchParams({
    ...utmDefaults,
    ...(campaignOverride ? { utm_campaign: campaignOverride } : {}),
  });
  const base = siteConfig.shopifyDomain + path;
  return `${base}${base.includes("?") ? "&" : "?"}${params.toString()}`;
}

// ---------------------------------------------------------------------------
// SEO
// ---------------------------------------------------------------------------
export const seo = _seo;

// ---------------------------------------------------------------------------
// PROMO BANNER
// ---------------------------------------------------------------------------
export const promoBanner = _promoBanner;

// ---------------------------------------------------------------------------
// HERO
// ---------------------------------------------------------------------------
export const hero = {
  badge: _hero.badge,
  headline: _hero.headline,
  subheadline: _hero.subheadline,
  primaryCta: { label: _hero.primaryCtaLabel, anchor: "#flavor-club" },
  secondaryCta: {
    label: _hero.secondaryCtaLabel,
    href: _hero.secondaryCtaHref,
  },
  images: _hero.images,
  stats: _hero.stats,
};

// ---------------------------------------------------------------------------
// WHY KAPUTEI (trust signals)
// ---------------------------------------------------------------------------
export const trustSignals = _trustSignals.items as Array<{
  title: string;
  description: string;
  icon: "shield" | "globe" | "heart" | "truck";
}>;

// ---------------------------------------------------------------------------
// FIND YOUR FLAVOR — tabbed product discovery
// ---------------------------------------------------------------------------
export interface FlavorCategory {
  id: string;
  label: string;
  description: string;
  shopifyCollectionPath: string;
  whatsappMessage: string;
  products: {
    name: string;
    useCase: string;
    image: string;
    shopifyPath: string;
  }[];
}

export const flavorCategories: FlavorCategory[] = _flavorCategories.items;

// ---------------------------------------------------------------------------
// FEATURED PRODUCTS
// ---------------------------------------------------------------------------
export interface FeaturedProduct {
  name: string;
  useCase: string;
  image: string;
  shopifyPath: string;
  price?: string;
  badge?: string;
}

export const featuredProducts: FeaturedProduct[] = _featuredProducts.items.map(
  (p) => ({
    ...p,
    price: p.price || undefined,
    badge: p.badge || undefined,
  })
);

// ---------------------------------------------------------------------------
// RECIPES / USE-CASE IDEAS
// ---------------------------------------------------------------------------
export interface RecipeCard {
  title: string;
  description: string;
  image: string;
  relatedProduct: string;
  shopifyPath: string;
  filter: string;
}

export const recipes: RecipeCard[] = _recipes.items;
export const recipeFilters: string[] = _recipes.filters;

// ---------------------------------------------------------------------------
// BRAND STORY
// ---------------------------------------------------------------------------
export const brandStory = {
  heading: _brandStory.heading,
  paragraphs: _brandStory.paragraphs,
  cta: { label: _brandStory.ctaLabel, href: _brandStory.ctaHref },
};

// ---------------------------------------------------------------------------
// TESTIMONIALS
// ---------------------------------------------------------------------------
export const testimonials: Array<{
  name: string;
  location: string;
  text: string;
  rating: number;
  product: string;
}> = _testimonials.items;

// ---------------------------------------------------------------------------
// FAQ
// ---------------------------------------------------------------------------
export interface FAQItem {
  question: string;
  answer: string;
}

export const faqItems: FAQItem[] = _faqItems.items;

// ---------------------------------------------------------------------------
// FLAVOR CLUB SIGNUP
// ---------------------------------------------------------------------------
export const flavorClub = _flavorClub;

// ---------------------------------------------------------------------------
// WHATSAPP MESSAGE TEMPLATES
// ---------------------------------------------------------------------------
export const whatsappMessages = {
  general: _whatsappMessages.general,
  product: (productName: string) =>
    _whatsappMessages.productTemplate.replace("{{product}}", productName),
  bulk: _whatsappMessages.bulk,
  flavorClub: _whatsappMessages.flavorClub,
};

// ---------------------------------------------------------------------------
// INSTAGRAM FALLBACK POSTS (used when API fails)
// ---------------------------------------------------------------------------
export const instagramFallbackPosts = _instagramFallbackPosts.items;

// ---------------------------------------------------------------------------
// NAVIGATION (anchor links on the landing page)
// ---------------------------------------------------------------------------
export const navAnchors = [
  { label: "Updates", href: "#flavor-club" },
  { label: "Shop", href: "#featured" },
  { label: "Recipes", href: "#recipes" },
  { label: "Instagram", href: "#instagram" },
  { label: "Contact", href: "#contact" },
];

// ---------------------------------------------------------------------------
// STICKY MOBILE CTA BAR
// ---------------------------------------------------------------------------
export const stickyCtas = {
  offers: { label: "Email Updates", anchor: "#flavor-club" },
  shop: { label: "Shop Now", href: "/collections/all" },
  whatsapp: { label: "WhatsApp" },
};
