import products from "../../content/products.json";
import reviews from "../../content/product-reviews.json";
import landing from "../../content/landing.json";

export type Product = (typeof products)["items"][number];
export type ProductReview = (typeof reviews)["items"][number];
export type Recipe = (typeof landing)["recipes"]["items"][number];

export const CARREFOUR_BASE = products.carrefourSearchBase;

export function getAllProducts(): Product[] {
  return products.items;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.items.find((p) => p.slug === slug);
}

export function carrefourUrl(keyword: string): string {
  return `${CARREFOUR_BASE}${encodeURIComponent(keyword)}`;
}

export function reviewsForProduct(productName: string): ProductReview[] {
  const target = productName.toLowerCase();
  return reviews.items.filter((r) => {
    const rp = r.product.toLowerCase();
    return rp === target || target.includes(rp) || rp.includes(target);
  });
}

export function recipesForProduct(productName: string): Recipe[] {
  const target = productName.toLowerCase();
  return landing.recipes.items.filter((it) => {
    const rp = it.product.toLowerCase();
    return rp === target || target.includes(rp) || rp.includes(target);
  });
}

export function relatedProducts(slug: string, categoryId: string, limit = 3): Product[] {
  return products.items
    .filter((p) => p.slug !== slug && p.categoryId === categoryId)
    .slice(0, limit);
}

const _aliasMap: Record<string, string> = {
  "bbq sauce": "barbecue-sauce",
  "passion chutney": "passion-fruit-chutney",
  pickles: "pickled-gherkins",
  honey: "premium-honey",
  "squeeze honey": "premium-honey",
  "wildflower honey": "premium-honey",
  "highland honey": "premium-honey",
};

export function findProductSlug(label: string): string | null {
  if (!label) return null;
  const norm = label.toLowerCase().trim();
  if (_aliasMap[norm]) return _aliasMap[norm];

  for (const p of products.items) {
    const pn = p.name.toLowerCase();
    if (pn === norm) return p.slug;
  }

  for (const p of products.items) {
    const pn = p.name.toLowerCase();
    if (pn.includes(norm) || norm.includes(pn)) return p.slug;
    const core = pn
      .replace(/\b(sauce|jam|chutney|pesto|honey|gherkins|squeeze)\b/g, "")
      .trim();
    if (core && (norm.includes(core) || core.includes(norm))) return p.slug;
  }
  return null;
}

export function findProductByCategory(categoryId: string): Product | undefined {
  return products.items.find((p) => p.categoryId === categoryId);
}

