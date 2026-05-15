/* eslint-disable @typescript-eslint/no-explicit-any, no-console */
/**
 * Seed a fresh Storyblok space with the Kaputei component schema and
 * homepage / site-config stories ported from `content/*.json`.
 *
 * Usage:
 *   STORYBLOK_OAUTH_TOKEN=... STORYBLOK_SPACE_ID=... npx tsx scripts/seed-storyblok.ts
 *
 *   --components-only  Only sync component schemas, skip content
 *   --content-only     Only port content, skip component schemas
 *   --dry-run          Print what would happen, don't call the API
 *
 * The OAuth token is a Personal Access Token from
 * https://app.storyblok.com/#/me/account?tab=token (NOT the delivery token).
 */

import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";
import { config as loadEnv } from "dotenv";

const __filename_ = fileURLToPath(import.meta.url);
const __dirname_ = path.dirname(__filename_);
loadEnv({ path: path.resolve(__dirname_, "../.env.local") });
loadEnv({ path: path.resolve(__dirname_, "../.env") });

const ROOT = path.resolve(__dirname_, "..");

const TOKEN = process.env.STORYBLOK_OAUTH_TOKEN;
const SPACE_ID = process.env.STORYBLOK_SPACE_ID;
const REGION = (process.env.STORYBLOK_REGION ?? "eu").toLowerCase();
const DRY = process.argv.includes("--dry-run");
const COMPONENTS_ONLY = process.argv.includes("--components-only");
const CONTENT_ONLY = process.argv.includes("--content-only");

if (!TOKEN || !SPACE_ID) {
  console.error(
    "[seed] STORYBLOK_OAUTH_TOKEN and STORYBLOK_SPACE_ID are required.",
  );
  process.exit(1);
}

const HOST =
  REGION === "us"
    ? "https://api-us.storyblok.com"
    : REGION === "ap"
      ? "https://api-ap.storyblok.com"
      : REGION === "ca"
        ? "https://api-ca.storyblok.com"
        : "https://mapi.storyblok.com";

// ---------------------------------------------------------------------------
// HTTP helpers
// ---------------------------------------------------------------------------

async function api<T>(method: string, p: string, body?: unknown): Promise<T> {
  const url = `${HOST}/v1/spaces/${SPACE_ID}${p}`;
  if (DRY) {
    console.log(`[dry-run] ${method} ${url}`, body ? "(body omitted)" : "");
    return {} as T;
  }
  const res = await fetch(url, {
    method,
    headers: {
      Authorization: TOKEN!,
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`${method} ${p} → ${res.status} ${text.slice(0, 500)}`);
  }
  return text ? (JSON.parse(text) as T) : ({} as T);
}

// ---------------------------------------------------------------------------
// Component sync
// ---------------------------------------------------------------------------

async function syncComponents() {
  console.log("[seed] syncing component schemas…");
  const spec = JSON.parse(
    fs.readFileSync(path.join(ROOT, "storyblok/components.json"), "utf8"),
  );

  const existing = await api<{ components: any[] }>("GET", "/components");
  const byName = new Map<string, any>(
    (existing.components ?? []).map((c) => [c.name, c]),
  );

  for (const comp of spec.components) {
    const found = byName.get(comp.name);
    if (found) {
      console.log(`  ↻ update ${comp.name}`);
      await api("PUT", `/components/${found.id}`, { component: comp });
    } else {
      console.log(`  + create ${comp.name}`);
      await api("POST", "/components", { component: comp });
    }
  }
}

// ---------------------------------------------------------------------------
// Content sync — port content/*.json into Storyblok stories
// ---------------------------------------------------------------------------

function readJson(file: string): any {
  return JSON.parse(fs.readFileSync(path.join(ROOT, "content", file), "utf8"));
}

let _uidCounter = 0;
const uid = (p: string) => `u-${p}-${++_uidCounter}`;

const asset = (url: string, alt = ""): any => ({
  filename: url,
  alt,
  name: "",
  title: "",
});

function buildHomeBody() {
  _uidCounter = 0;
  const hero = readJson("hero.json");
  const trust = readJson("trust-signals.json");
  const club = readJson("flavor-club.json");
  const cats = readJson("flavor-categories.json");
  const feat = readJson("featured-products.json");
  const brand = readJson("brand-story.json");
  const recipes = readJson("recipes.json");
  const ig = readJson("instagram-fallback-posts.json");
  const faq = readJson("faq-items.json");
  const testimonials = readJson("testimonials.json");

  return [
    {
      _uid: uid("hero"),
      component: "hero",
      badge: hero.badge,
      headline: hero.headline,
      subheadline: hero.subheadline,
      primary_cta_label: hero.primaryCtaLabel,
      primary_cta_anchor: "#flavor-club",
      secondary_cta_label: hero.secondaryCtaLabel,
      secondary_cta_href: hero.secondaryCtaHref,
      images: hero.images.map((img: any) => ({
        _uid: uid("img"),
        component: "hero_image",
        image: asset(img.src, img.alt),
      })),
      stats: hero.stats.map((s: any) => ({
        _uid: uid("stat"),
        component: "hero_stat",
        value: s.value,
        label: s.label,
      })),
    },
    {
      _uid: uid("trust"),
      component: "trust_signals",
      heading: "Why Kaputei?",
      items: trust.items.map((i: any) => ({
        _uid: uid("trust-item"),
        component: "trust_item",
        title: i.title,
        description: i.description,
        icon: i.icon,
      })),
    },
    {
      _uid: uid("club"),
      component: "flavor_club",
      heading: club.heading,
      description: club.description,
      consent_text: club.consentText,
      consent_version: club.consentVersion,
      success_message: club.successMessage,
      category_options: club.categoryOptions.map((label: string) => ({
        _uid: uid("opt"),
        component: "flavor_club_option",
        label,
      })),
    },
    {
      _uid: uid("cats"),
      component: "flavor_categories",
      heading: "Find Your Flavour",
      subheading: "Browse Kaputei products by category and use case",
      items: cats.items.map((c: any) => ({
        _uid: uid("cat"),
        component: "flavor_category",
        id: c.id,
        label: c.label,
        description: c.description,
        shopify_collection_path: c.shopifyCollectionPath,
        whatsapp_message: c.whatsappMessage,
        products: c.products.map((p: any) => ({
          _uid: uid("cat-prod"),
          component: "flavor_product",
          name: p.name,
          use_case: p.useCase,
          image: asset(p.image, p.name),
          shopify_path: p.shopifyPath,
        })),
      })),
    },
    {
      _uid: uid("feat"),
      component: "featured_products",
      heading: "Featured Products",
      subheading: "Browse selected Kaputei products on Shopify",
      view_all_label: "View all on Shopify",
      items: feat.items.map((p: any) => ({
        _uid: uid("feat-prod"),
        component: "featured_product",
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
      heading: brand.heading,
      paragraphs: brand.paragraphs.map((text: string) => ({
        _uid: uid("para"),
        component: "paragraph",
        text,
      })),
      cta_label: brand.ctaLabel,
      cta_href: brand.ctaHref,
    },
    {
      _uid: uid("rec"),
      component: "recipes",
      heading: "Flavour Ideas & Recipes",
      subheading: "Simple ways to enjoy Kaputei products every day",
      filters: recipes.filters.map((name: string) => ({
        _uid: uid("filter"),
        component: "recipe_filter",
        name,
      })),
      items: recipes.items.map((r: any) => ({
        _uid: uid("recipe"),
        component: "recipe",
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
      fallback_posts: ig.items.map((p: any) => ({
        _uid: uid("ig-post"),
        component: "instagram_post",
        image: asset(p.imageUrl, p.caption ?? ""),
        permalink: p.permalink,
        caption: p.caption,
      })),
    },
    {
      _uid: uid("faq"),
      component: "faq",
      heading: "Frequently Asked Questions",
      items: faq.items.map((i: any) => ({
        _uid: uid("faq-item"),
        component: "faq_item",
        question: i.question,
        answer: i.answer,
      })),
    },
    {
      _uid: uid("testimonials"),
      component: "testimonials",
      heading: "Customer Notes",
      subheading: "What people are saying about Kaputei",
      items: testimonials.items.map((t: any) => ({
        _uid: uid("testimonial"),
        component: "testimonial",
        name: t.name,
        location: t.location,
        text: t.text,
        rating: String(t.rating),
        product: t.product,
      })),
    },
  ];
}

function buildSiteConfig() {
  const sc = readJson("site-config.json");
  const seo = readJson("seo.json");
  const promo = readJson("promo-banner.json");
  const wa = readJson("whatsapp-messages.json");

  return {
    _uid: "site-config",
    component: "site_config",
    site_name: sc.name,
    tagline: sc.tagline,
    shopify_domain: sc.shopifyDomain,
    whatsapp_phone: sc.whatsappPhone,
    email: sc.email,
    phone: sc.phone,
    logo: asset(sc.logoUrl, sc.name),
    privacy_policy_url: sc.privacyPolicyUrl,
    promotion_terms_url: sc.promotionTermsUrl,
    instagram_handle: sc.instagramHandle,
    tiktok_handle: sc.tiktokHandle,
    facebook_url: sc.facebookUrl,
    instagram_url: sc.instagramUrl,
    tiktok_url: sc.tiktokUrl,
    youtube_url: sc.youtubeUrl ?? "",
    x_url: sc.xUrl ?? "",
    seo_title: seo.title,
    seo_description: seo.description,
    seo_canonical: seo.canonical,
    seo_og_image: asset(seo.ogImage, sc.name),
    promo_banner_text: promo.text,
    promo_banner_visible: promo.visible,
    whatsapp_general: wa.general,
    whatsapp_product_template: wa.productTemplate,
    whatsapp_bulk: wa.bulk,
    whatsapp_flavor_club: wa.flavorClub,
    nav_anchors: [
      { _uid: "nav-1", component: "nav_anchor", label: "Updates", href: "#flavor-club" },
      { _uid: "nav-2", component: "nav_anchor", label: "Shop", href: "#featured" },
      { _uid: "nav-3", component: "nav_anchor", label: "Recipes", href: "#recipes" },
      { _uid: "nav-4", component: "nav_anchor", label: "Instagram", href: "#instagram" },
      { _uid: "nav-5", component: "nav_anchor", label: "Contact", href: "#contact" },
    ],
    sticky_cta_offers_label: "Email Updates",
    sticky_cta_offers_anchor: "#flavor-club",
    sticky_cta_shop_label: "Shop Now",
    sticky_cta_shop_href: "/collections/all",
    sticky_cta_whatsapp_label: "WhatsApp",
  };
}

async function upsertStory(slug: string, name: string, content: any) {
  const existing = await api<{ stories: any[] }>(
    "GET",
    `/stories?with_slug=${slug}`,
  );
  const found = existing.stories?.[0];

  const payload = { story: { name, slug, content }, publish: 1 };

  if (found) {
    console.log(`  ↻ update story /${slug}`);
    await api("PUT", `/stories/${found.id}`, payload);
  } else {
    console.log(`  + create story /${slug}`);
    await api("POST", "/stories", payload);
  }
}

async function syncContent() {
  console.log("[seed] porting content/*.json → Storyblok stories…");
  await upsertStory("home", "Home", {
    _uid: "home-root",
    component: "page",
    body: buildHomeBody(),
  });
  await upsertStory("site-config", "Site Config", buildSiteConfig());
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

async function main() {
  console.log(
    `[seed] space ${SPACE_ID} via ${HOST} ${DRY ? "(dry run)" : ""}`,
  );
  if (!CONTENT_ONLY) await syncComponents();
  if (!COMPONENTS_ONLY) await syncContent();
  console.log("[seed] done.");
}

main().catch((err) => {
  console.error("[seed] failed:", err);
  process.exit(1);
});
