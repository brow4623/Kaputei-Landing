import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { FONT, IconArrow, PALETTE, SectionEyebrow } from "@/components/landing/atoms";
import { TopBar, Nav, FooterSection } from "@/components/landing/chrome";
import BuyOnCarrefour from "@/components/landing/BuyOnCarrefour";
import ProductReviewsBlock from "@/components/landing/ProductReviewsBlock";
import "@/components/landing/landing.css";
import "./product.css";
import {
  getAllProducts,
  getProductBySlug,
  recipesForProduct,
  relatedProducts,
  reviewsForProduct,
} from "@/lib/products";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product not found — Kaputei" };
  return {
    title: `${product.name} — Kaputei`,
    description: product.tagline,
    openGraph: {
      title: `${product.name} — Kaputei`,
      description: product.tagline,
      images: [product.image],
    },
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const reviews = reviewsForProduct(product.name);
  const recipes = recipesForProduct(product.name);
  const related = relatedProducts(product.slug, product.categoryId, 3);
  const p = PALETTE;

  return (
    <div
      style={{ background: p.bg, color: p.ink, fontFamily: FONT.body, minHeight: "100%" }}
      className="lp-root"
    >
      <TopBar />
      <Nav />

      <nav
        className="lp-container pdp-breadcrumb"
        aria-label="Breadcrumb"
        style={{ fontFamily: FONT.mono }}
      >
        <Link href="/" style={{ color: "inherit", textDecoration: "none" }}>
          Home
        </Link>
        <span aria-hidden="true">·</span>
        <Link href="/products" style={{ color: "inherit", textDecoration: "none" }}>
          The Range
        </Link>
        <span aria-hidden="true">·</span>
        <span style={{ color: p.accent }}>{product.name}</span>
      </nav>

      {/* Hero */}
      <section className="pdp-hero">
        <div className="lp-container pdp-hero-grid">
          <div className="pdp-hero-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={product.image} alt={product.name} className="pdp-hero-img" />
            <div className="pdp-hero-tag">{product.category}</div>
          </div>
          <div className="pdp-hero-text">
            <SectionEyebrow color={p.accent}>{product.category} · {product.size}</SectionEyebrow>
            <h1
              className="pdp-hero-h1"
              style={{
                fontFamily: FONT.display,
                lineHeight: 1.02,
                fontWeight: 400,
                margin: "12px 0 20px",
                letterSpacing: "-0.025em",
                color: p.ink,
              }}
            >
              {product.name}
            </h1>
            <p
              style={{
                fontFamily: FONT.display,
                fontStyle: "italic",
                fontSize: 22,
                lineHeight: 1.35,
                color: p.brand,
                margin: "0 0 22px",
                maxWidth: 460,
              }}
            >
              {product.tagline}
            </p>
            {product.description.map((para, i) => (
              <p
                key={i}
                style={{
                  fontFamily: FONT.body,
                  fontSize: 15.5,
                  lineHeight: 1.6,
                  color: p.inkSoft,
                  margin: "0 0 14px",
                  maxWidth: 520,
                }}
              >
                {para}
              </p>
            ))}

            <div className="pdp-cta-row">
              <BuyOnCarrefour keyword={product.carrefourKeyword} size="lg" />
              <span
                style={{
                  fontFamily: FONT.mono,
                  fontSize: 11,
                  color: p.inkSoft,
                  letterSpacing: "0.06em",
                }}
              >
                See live price on Carrefour Kenya
              </span>
            </div>

            <dl className="pdp-meta">
              <div>
                <dt>Size</dt>
                <dd>{product.size}</dd>
              </div>
              <div>
                <dt>Taste</dt>
                <dd>{product.tasteNotes}</dd>
              </div>
              <div>
                <dt>Pairs with</dt>
                <dd>{product.pairsWith.join(" · ")}</dd>
              </div>
              <div>
                <dt>Ingredients</dt>
                <dd>{product.ingredients}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Recipes that use this product */}
      {recipes.length > 0 && (
        <section className="lp-section" style={{ background: p.bg }}>
          <div className="lp-container">
            <SectionEyebrow color={p.accent}>Ways to taste it</SectionEyebrow>
            <h2
              className="pdp-related-h2"
              style={{
                fontFamily: FONT.display,
                lineHeight: 1.05,
                fontWeight: 400,
                margin: "12px 0 28px",
                color: p.ink,
                letterSpacing: "-0.025em",
              }}
            >
              Recipes with{" "}
              <em style={{ fontStyle: "italic", color: p.brand }}>
                {product.name.toLowerCase()}
              </em>
            </h2>
            <div className="pdp-recipes-grid">
              {recipes.map((rec) => (
                <article
                  key={rec.title}
                  style={{
                    background: p.surface,
                    borderRadius: 14,
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <div style={{ position: "relative", aspectRatio: "4/3", overflow: "hidden" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={rec.img}
                      alt={rec.title}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        left: 10,
                        top: 10,
                        background: "rgba(255,255,255,0.92)",
                        color: p.ink,
                        padding: "4px 8px",
                        borderRadius: 999,
                        fontFamily: FONT.mono,
                        fontSize: 10,
                        letterSpacing: "0.05em",
                      }}
                    >
                      {rec.time}
                    </div>
                  </div>
                  <div style={{ padding: 18 }}>
                    <h3
                      style={{
                        fontFamily: FONT.display,
                        fontSize: 19,
                        fontWeight: 400,
                        margin: 0,
                        lineHeight: 1.2,
                        color: p.ink,
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {rec.title}
                    </h3>
                    <p
                      style={{
                        fontFamily: FONT.body,
                        fontSize: 13.5,
                        lineHeight: 1.5,
                        color: p.inkSoft,
                        margin: "8px 0 0",
                      }}
                    >
                      {rec.desc}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Reviews */}
      <ProductReviewsBlock productName={product.name} reviews={reviews} />

      {/* Related products */}
      {related.length > 0 && (
        <section className="lp-section" style={{ background: p.bg }}>
          <div className="lp-container">
            <SectionEyebrow color={p.accent}>More from {product.category}</SectionEyebrow>
            <h2
              className="pdp-related-h2"
              style={{
                fontFamily: FONT.display,
                lineHeight: 1.05,
                fontWeight: 400,
                margin: "12px 0 28px",
                color: p.ink,
                letterSpacing: "-0.025em",
              }}
            >
              Pair it with the rest of the{" "}
              <em style={{ fontStyle: "italic", color: p.brand }}>range.</em>
            </h2>
            <div className="pdp-related-grid">
              {related.map((rp) => (
                <Link
                  key={rp.slug}
                  href={`/products/${rp.slug}`}
                  className="pdp-related-card"
                  style={{
                    background: p.surface,
                    borderRadius: 14,
                    padding: 18,
                    display: "block",
                    textDecoration: "none",
                    color: "inherit",
                  }}
                >
                  <div className="pdp-related-img-wrap" style={{ background: p.surfaceWarm }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={rp.image} alt={rp.name} className="pdp-related-img" />
                  </div>
                  <div style={{ marginTop: 14 }}>
                    <div
                      style={{
                        fontFamily: FONT.mono,
                        fontSize: 10.5,
                        color: p.inkSoft,
                        letterSpacing: "0.08em",
                        marginBottom: 6,
                      }}
                    >
                      {rp.category} · {rp.size}
                    </div>
                    <h3
                      style={{
                        fontFamily: FONT.display,
                        fontSize: 22,
                        fontWeight: 400,
                        margin: "0 0 6px",
                        lineHeight: 1.15,
                        color: p.ink,
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {rp.name}
                    </h3>
                    <p
                      style={{
                        fontFamily: FONT.body,
                        fontSize: 13.5,
                        lineHeight: 1.45,
                        color: p.inkSoft,
                        margin: 0,
                      }}
                    >
                      {rp.tagline}
                    </p>
                    <div
                      style={{
                        marginTop: 14,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        fontFamily: FONT.body,
                        fontSize: 13,
                        color: p.accent,
                      }}
                    >
                      View product <IconArrow size={12} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <FooterSection />
    </div>
  );
}
