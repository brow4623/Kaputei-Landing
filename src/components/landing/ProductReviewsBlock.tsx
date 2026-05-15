import { FONT, PALETTE, SectionEyebrow } from "./atoms";
import type { ProductReview } from "@/lib/products";

function Stars({ rating }: { rating: number }) {
  return (
    <div style={{ display: "inline-flex", gap: 2 }} aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((s) => (
        <svg
          key={s}
          width="14"
          height="14"
          viewBox="0 0 20 20"
          fill={s <= rating ? PALETTE.accentSoft : "rgba(0,0,0,0.12)"}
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
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export default function ProductReviewsBlock({
  productName,
  reviews,
}: {
  productName: string;
  reviews: ProductReview[];
}) {
  const p = PALETTE;
  if (reviews.length === 0) {
    return (
      <section className="lp-section" style={{ background: p.surface }}>
        <div className="lp-container">
          <SectionEyebrow color={p.accent}>Customer reviews</SectionEyebrow>
          <p
            style={{
              fontFamily: FONT.display,
              fontStyle: "italic",
              fontSize: 22,
              color: p.ink,
              marginTop: 16,
            }}
          >
            No reviews yet for {productName}.
          </p>
          <p style={{ fontFamily: FONT.body, fontSize: 14, color: p.inkSoft, maxWidth: 480 }}>
            Tried it? Tag <strong>@kaputeifarmproducts</strong> with <strong>#TasteKenya</strong> and
            we&apos;ll share your review here.
          </p>
        </div>
      </section>
    );
  }

  const total = reviews.length;
  const avg = reviews.reduce((sum, r) => sum + r.rating, 0) / total;
  const buckets: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  for (const r of reviews) buckets[r.rating] = (buckets[r.rating] || 0) + 1;

  return (
    <section className="lp-section" style={{ background: p.surface }}>
      <div className="lp-container">
        <div className="pdp-reviews-head">
          <div>
            <SectionEyebrow color={p.accent}>Customer reviews</SectionEyebrow>
            <h2
              style={{
                fontFamily: FONT.display,
                lineHeight: 1.05,
                fontWeight: 400,
                margin: "12px 0 18px",
                letterSpacing: "-0.02em",
                color: p.ink,
              }}
              className="pdp-reviews-h2"
            >
              What people are saying about{" "}
              <em style={{ fontStyle: "italic", color: p.brand }}>{productName.toLowerCase()}.</em>
            </h2>
          </div>
          <div className="pdp-reviews-summary">
            <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
              <span
                style={{
                  fontFamily: FONT.display,
                  fontSize: 48,
                  lineHeight: 1,
                  color: p.ink,
                  fontWeight: 400,
                }}
              >
                {avg.toFixed(1)}
              </span>
              <span style={{ fontFamily: FONT.mono, fontSize: 11, color: p.inkSoft }}>
                /5
              </span>
            </div>
            <Stars rating={Math.round(avg)} />
            <div
              style={{
                fontFamily: FONT.mono,
                fontSize: 11,
                color: p.inkSoft,
                marginTop: 6,
                letterSpacing: "0.04em",
              }}
            >
              {total} REVIEW{total === 1 ? "" : "S"}
            </div>
            <div style={{ marginTop: 14, width: "100%", maxWidth: 260 }}>
              {[5, 4, 3, 2, 1].map((stars) => {
                const count = buckets[stars];
                const pct = total === 0 ? 0 : (count / total) * 100;
                return (
                  <div
                    key={stars}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      marginBottom: 4,
                      fontSize: 11,
                      fontFamily: FONT.mono,
                      color: p.inkSoft,
                    }}
                  >
                    <span style={{ width: 12 }}>{stars}</span>
                    <div
                      style={{
                        flex: 1,
                        height: 4,
                        background: "rgba(0,0,0,0.08)",
                        borderRadius: 999,
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          height: "100%",
                          width: `${pct}%`,
                          background: p.accentSoft,
                        }}
                      />
                    </div>
                    <span style={{ width: 18, textAlign: "right" }}>{count}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="pdp-reviews-grid">
          {reviews.map((r) => (
            <article
              key={r.id}
              style={{
                background: p.bg,
                borderRadius: 14,
                padding: 22,
                border: `1px solid ${p.rule}`,
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Stars rating={r.rating} />
                <span style={{ fontFamily: FONT.mono, fontSize: 10.5, color: p.inkSoft }}>
                  {formatDate(r.date)}
                </span>
              </div>
              <h3
                style={{
                  fontFamily: FONT.display,
                  fontSize: 20,
                  fontWeight: 400,
                  lineHeight: 1.2,
                  margin: 0,
                  letterSpacing: "-0.01em",
                  color: p.ink,
                }}
              >
                {r.title}
              </h3>
              <p
                style={{
                  fontFamily: FONT.body,
                  fontSize: 14,
                  lineHeight: 1.55,
                  color: p.inkSoft,
                  margin: 0,
                  flex: 1,
                }}
              >
                {r.text}
              </p>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  paddingTop: 12,
                  borderTop: `1px solid ${p.rule}`,
                }}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 99,
                    background: p.surface,
                    color: p.brand,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: FONT.display,
                    fontStyle: "italic",
                    fontSize: 16,
                    fontWeight: 500,
                  }}
                  aria-hidden="true"
                >
                  {r.name.charAt(0)}
                </div>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div
                    style={{
                      fontFamily: FONT.body,
                      fontSize: 13,
                      fontWeight: 500,
                      color: p.ink,
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    {r.name}
                    {r.verified && (
                      <span
                        style={{
                          fontFamily: FONT.mono,
                          fontSize: 9,
                          letterSpacing: "0.08em",
                          color: p.accent,
                          textTransform: "uppercase",
                        }}
                      >
                        · Verified
                      </span>
                    )}
                  </div>
                  <div style={{ fontFamily: FONT.mono, fontSize: 10.5, color: p.inkSoft }}>
                    {r.location}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
