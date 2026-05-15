import Link from "next/link";
import type { Metadata } from "next";
import { FONT, IconArrow, PALETTE, SectionEyebrow } from "@/components/landing/atoms";
import { TopBar, Nav, FooterSection } from "@/components/landing/chrome";
import BuyOnCarrefour from "@/components/landing/BuyOnCarrefour";
import "@/components/landing/landing.css";
import "./[slug]/product.css";
import { getAllProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "The Range — Kaputei",
  description:
    "Every Kaputei product, made by hand in Kenya. Sauces, condiments, honey, pasta sauces, pickles, and preserves.",
};

export default function ProductsIndexPage() {
  const products = getAllProducts();
  const p = PALETTE;

  return (
    <div
      style={{ background: p.bg, color: p.ink, fontFamily: FONT.body, minHeight: "100%" }}
      className="lp-root"
    >
      <TopBar />
      <Nav />

      <section className="lp-section" style={{ background: p.bg }}>
        <div className="lp-container">
          <div style={{ marginBottom: 36, maxWidth: 720 }}>
            <SectionEyebrow color={p.accent}>The Range</SectionEyebrow>
            <h1
              style={{
                fontFamily: FONT.display,
                fontSize: 56,
                lineHeight: 1.03,
                fontWeight: 400,
                margin: "12px 0 0",
                color: p.ink,
                letterSpacing: "-0.025em",
              }}
              className="pdp-index-h1"
            >
              Every jar, by{" "}
              <em style={{ fontStyle: "italic", color: p.brand }}>name.</em>
            </h1>
            <p
              style={{
                fontFamily: FONT.body,
                fontSize: 17,
                color: p.inkSoft,
                marginTop: 18,
                lineHeight: 1.5,
                maxWidth: 580,
              }}
            >
              The full Kaputei range — pick one to read more, see what people are saying, or buy
              direct from Carrefour Kenya.
            </p>
          </div>

          <div className="pdp-index-grid">
            {products.map((prod) => (
              <article
                key={prod.slug}
                style={{
                  background: p.surface,
                  borderRadius: 16,
                  padding: 22,
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                }}
              >
                <Link
                  href={`/products/${prod.slug}`}
                  className="pdp-index-card-img-wrap"
                  style={{
                    background: p.surfaceWarm,
                    textDecoration: "none",
                    color: "inherit",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="pdp-index-card-img"
                  />
                </Link>
                <div style={{ display: "flex", flexDirection: "column", flex: 1, gap: 8 }}>
                  <div
                    style={{
                      fontFamily: FONT.mono,
                      fontSize: 10.5,
                      color: p.inkSoft,
                      letterSpacing: "0.08em",
                    }}
                  >
                    {prod.category.toUpperCase()} · {prod.size}
                  </div>
                  <Link
                    href={`/products/${prod.slug}`}
                    style={{ textDecoration: "none", color: "inherit" }}
                  >
                    <h2
                      style={{
                        fontFamily: FONT.display,
                        fontSize: 26,
                        fontWeight: 400,
                        margin: 0,
                        lineHeight: 1.1,
                        color: p.ink,
                        letterSpacing: "-0.015em",
                      }}
                    >
                      {prod.name}
                    </h2>
                  </Link>
                  <p
                    style={{
                      fontFamily: FONT.body,
                      fontSize: 13.5,
                      lineHeight: 1.5,
                      color: p.inkSoft,
                      margin: 0,
                      flex: 1,
                    }}
                  >
                    {prod.tagline}
                  </p>
                  <div className="pdp-index-card-actions">
                    <BuyOnCarrefour keyword={prod.carrefourKeyword} size="sm" />
                    <Link
                      href={`/products/${prod.slug}`}
                      style={{
                        fontFamily: FONT.body,
                        fontSize: 13,
                        color: p.ink,
                        textDecoration: "none",
                        borderBottom: `1px solid ${p.ink}`,
                        paddingBottom: 2,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                      }}
                    >
                      Details <IconArrow size={11} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FooterSection />
    </div>
  );
}
