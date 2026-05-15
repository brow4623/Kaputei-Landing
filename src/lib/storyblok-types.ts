// ============================================================================
// STORYBLOK TYPES
// ============================================================================
// Every blok and story shape the site renders. Mirrors the component schema
// defined in `storyblok/components.json` and seeded by `scripts/seed-storyblok.ts`.
// ============================================================================

/** Storyblok asset field. `filename` is the CDN URL. */
export interface SbAsset {
  filename: string;
  alt: string | null;
  name?: string;
  title?: string | null;
}

/**
 * Base shape every blok shares. The index signature uses `SbBlokKeyDataTypes`
 * so our typed bloks are accepted by `storyblokEditable` from @storyblok/js.
 */
export type SbBlokKeyDataTypes = string | number | object | boolean | undefined;

export interface SbBlokBase<TComponent extends string> {
  _uid: string;
  component: TComponent;
  _editable?: string;
  [key: string]: SbBlokKeyDataTypes;
}

// ---------- Page bloks (the editor adds/removes/reorders these) ----------

export interface HeroBlok extends SbBlokBase<"hero"> {
  badge: string;
  headline: string;
  subheadline: string;
  primary_cta_label: string;
  primary_cta_anchor: string;
  secondary_cta_label: string;
  secondary_cta_href: string;
  images: { _uid: string; component: "hero_image"; image: SbAsset }[];
  stats: { _uid: string; component: "hero_stat"; value: string; label: string }[];
}

export interface TrustSignalsBlok extends SbBlokBase<"trust_signals"> {
  heading: string;
  items: {
    _uid: string;
    component: "trust_item";
    title: string;
    description: string;
    icon: "shield" | "globe" | "heart" | "truck";
  }[];
}

export interface FlavorClubBlok extends SbBlokBase<"flavor_club"> {
  heading: string;
  description: string;
  consent_text: string;
  consent_version: string;
  success_message: string;
  category_options: { _uid: string; component: "flavor_club_option"; label: string }[];
}

export interface FlavorCategoriesBlok extends SbBlokBase<"flavor_categories"> {
  heading: string;
  subheading: string;
  items: {
    _uid: string;
    component: "flavor_category";
    id: string;
    label: string;
    description: string;
    shopify_collection_path: string;
    whatsapp_message: string;
    products: {
      _uid: string;
      component: "flavor_product";
      name: string;
      use_case: string;
      image: SbAsset;
      shopify_path: string;
    }[];
  }[];
}

export interface FeaturedProductsBlok extends SbBlokBase<"featured_products"> {
  heading: string;
  subheading: string;
  view_all_label: string;
  items: {
    _uid: string;
    component: "featured_product";
    name: string;
    use_case: string;
    image: SbAsset;
    shopify_path: string;
    price: string;
    badge: string;
  }[];
}

export interface BrandStoryBlok extends SbBlokBase<"brand_story"> {
  heading: string;
  paragraphs: { _uid: string; component: "paragraph"; text: string }[];
  cta_label: string;
  cta_href: string;
}

export interface RecipesBlok extends SbBlokBase<"recipes"> {
  heading: string;
  subheading: string;
  filters: { _uid: string; component: "recipe_filter"; name: string }[];
  items: {
    _uid: string;
    component: "recipe";
    title: string;
    description: string;
    image: SbAsset;
    related_product: string;
    shopify_path: string;
    filter: string;
  }[];
}

export interface InstagramFeedBlok extends SbBlokBase<"instagram_feed"> {
  heading: string;
  fallback_posts: {
    _uid: string;
    component: "instagram_post";
    image: SbAsset;
    permalink: string;
    caption: string;
  }[];
}

export interface FaqBlok extends SbBlokBase<"faq"> {
  heading: string;
  items: {
    _uid: string;
    component: "faq_item";
    question: string;
    answer: string;
  }[];
}

export interface TestimonialsBlok extends SbBlokBase<"testimonials"> {
  heading: string;
  subheading: string;
  items: {
    _uid: string;
    component: "testimonial";
    name: string;
    location: string;
    text: string;
    rating: number;
    product: string;
  }[];
}

export type AnyPageBlok =
  | HeroBlok
  | TrustSignalsBlok
  | FlavorClubBlok
  | FlavorCategoriesBlok
  | FeaturedProductsBlok
  | BrandStoryBlok
  | RecipesBlok
  | InstagramFeedBlok
  | FaqBlok
  | TestimonialsBlok;

// ---------- Page story root ----------

export interface PageStoryContent extends SbBlokBase<"page"> {
  body: AnyPageBlok[];
}

// ---------- Site config (global, not a page blok) ----------

export interface SiteConfigContent extends SbBlokBase<"site_config"> {
  site_name: string;
  tagline: string;
  shopify_domain: string;
  whatsapp_phone: string;
  email: string;
  phone: string;
  logo: SbAsset;
  privacy_policy_url: string;
  promotion_terms_url: string;
  instagram_handle: string;
  tiktok_handle: string;
  facebook_url: string;
  instagram_url: string;
  tiktok_url: string;
  youtube_url: string;
  x_url: string;

  // SEO
  seo_title: string;
  seo_description: string;
  seo_canonical: string;
  seo_og_image: SbAsset;

  // Promo banner
  promo_banner_text: string;
  promo_banner_visible: boolean;

  // WhatsApp messages
  whatsapp_general: string;
  whatsapp_product_template: string;
  whatsapp_bulk: string;
  whatsapp_flavor_club: string;

  // Navigation anchors
  nav_anchors: {
    _uid: string;
    component: "nav_anchor";
    label: string;
    href: string;
  }[];

  // Sticky mobile CTA
  sticky_cta_offers_label: string;
  sticky_cta_offers_anchor: string;
  sticky_cta_shop_label: string;
  sticky_cta_shop_href: string;
  sticky_cta_whatsapp_label: string;
}

// ---------- Story envelope (what the Storyblok CDN returns) ----------

export interface SbStory<TContent> {
  id: number;
  uuid: string;
  name: string;
  slug: string;
  full_slug: string;
  published_at: string | null;
  content: TContent;
}
