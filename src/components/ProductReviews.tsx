"use client";

import { useMemo, useState } from "react";

export interface ProductReview {
  id: string;
  product: string;
  name: string;
  location: string;
  rating: number;
  title: string;
  text: string;
  date: string;
  verified: boolean;
}

type SortKey = "newest" | "highest" | "lowest";

function Stars({ rating, size = "w-4 h-4" }: { rating: number; size?: string }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`${size} ${star <= rating ? "text-gold" : "text-gray-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function ProductReviews({ reviews }: { reviews: ProductReview[] }) {
  const [product, setProduct] = useState<string>("All products");
  const [sort, setSort] = useState<SortKey>("newest");

  const products = useMemo(() => {
    const names = Array.from(new Set(reviews.map((r) => r.product))).sort();
    return ["All products", ...names];
  }, [reviews]);

  const overall = useMemo(() => {
    if (reviews.length === 0) return { avg: 0, count: 0 };
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return { avg: sum / reviews.length, count: reviews.length };
  }, [reviews]);

  const productStats = useMemo(() => {
    const map = new Map<string, { sum: number; count: number }>();
    for (const r of reviews) {
      const cur = map.get(r.product) ?? { sum: 0, count: 0 };
      cur.sum += r.rating;
      cur.count += 1;
      map.set(r.product, cur);
    }
    return map;
  }, [reviews]);

  const visible = useMemo(() => {
    const filtered =
      product === "All products"
        ? [...reviews]
        : reviews.filter((r) => r.product === product);
    filtered.sort((a, b) => {
      if (sort === "newest") return b.date.localeCompare(a.date);
      if (sort === "highest") return b.rating - a.rating || b.date.localeCompare(a.date);
      return a.rating - b.rating || b.date.localeCompare(a.date);
    });
    return filtered;
  }, [reviews, product, sort]);

  const ratingBuckets = useMemo(() => {
    const buckets: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    for (const r of reviews) {
      buckets[r.rating] = (buckets[r.rating] ?? 0) + 1;
    }
    return buckets;
  }, [reviews]);

  return (
    <section className="py-10 sm:py-14 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 sm:mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
            Customer Reviews
          </h1>
          <p className="text-foreground/60">
            Verified notes from people cooking with Kaputei every day.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-10">
          <div className="bg-white rounded-2xl p-6 border border-warm-dark/20 lg:col-span-1">
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-5xl font-bold text-foreground">
                {overall.avg.toFixed(1)}
              </span>
              <span className="text-foreground/50 text-sm">out of 5</span>
            </div>
            <Stars rating={Math.round(overall.avg)} size="w-5 h-5" />
            <p className="text-sm text-foreground/60 mt-2">
              Based on {overall.count} review{overall.count === 1 ? "" : "s"}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-warm-dark/20 lg:col-span-2">
            <div className="space-y-2">
              {[5, 4, 3, 2, 1].map((stars) => {
                const count = ratingBuckets[stars] ?? 0;
                const pct = overall.count === 0 ? 0 : (count / overall.count) * 100;
                return (
                  <div key={stars} className="flex items-center gap-3 text-sm">
                    <span className="w-12 text-foreground/70 tabular-nums">
                      {stars} star
                    </span>
                    <div className="flex-1 h-2 bg-warm rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gold transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="w-8 text-right text-foreground/50 tabular-nums">
                      {count}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
            {products.map((p) => {
              const isActive = p === product;
              const stats = p === "All products" ? null : productStats.get(p);
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => setProduct(p)}
                  className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                    isActive
                      ? "bg-brand text-white border-brand"
                      : "bg-white text-foreground/80 border-warm-dark/30 hover:border-brand/40"
                  }`}
                >
                  {p}
                  {stats && (
                    <span className={`ml-1.5 text-xs ${isActive ? "text-white/80" : "text-foreground/50"}`}>
                      ({stats.count})
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <label className="flex items-center gap-2 text-sm text-foreground/70 shrink-0">
            <span>Sort</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="bg-white border border-warm-dark/30 rounded-full px-3 py-2 text-sm font-medium text-foreground focus:outline-none focus:border-brand"
            >
              <option value="newest">Newest</option>
              <option value="highest">Highest rated</option>
              <option value="lowest">Lowest rated</option>
            </select>
          </label>
        </div>

        {visible.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center border border-warm-dark/20 text-foreground/60">
            No reviews yet for this product.
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {visible.map((r) => (
              <article
                key={r.id}
                className="bg-white rounded-2xl p-5 sm:p-6 border border-warm-dark/20 hover:shadow-md transition-shadow flex flex-col"
              >
                <div className="flex items-center justify-between mb-3">
                  <Stars rating={r.rating} />
                  <span className="text-xs text-foreground/40">{formatDate(r.date)}</span>
                </div>

                <h3 className="font-semibold text-foreground mb-1.5 leading-snug">
                  {r.title}
                </h3>
                <p className="text-sm text-foreground/70 leading-relaxed mb-4 flex-1">
                  {r.text}
                </p>

                <div className="pt-3 border-t border-warm-dark/10 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-brand/10 flex items-center justify-center text-brand font-bold text-sm">
                    {r.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-foreground truncate">
                      {r.name}
                      {r.verified && (
                        <span className="ml-1.5 inline-flex items-center gap-0.5 text-[10px] font-medium text-brand uppercase tracking-wide">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                            <path fillRule="evenodd" d="M16.704 5.29a1 1 0 010 1.42l-7.5 7.5a1 1 0 01-1.42 0l-3.5-3.5a1 1 0 011.42-1.42L8.5 12.08l6.79-6.79a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          Verified
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-foreground/50 truncate">
                      {r.location} · {r.product}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
