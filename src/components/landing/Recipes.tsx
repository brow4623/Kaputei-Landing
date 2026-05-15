"use client";

import Link from "next/link";
import { useState } from "react";
import { FONT, PALETTE, SectionEyebrow } from "./atoms";
import type { LandingContent } from "./types";
import { findProductSlug } from "@/lib/products";

export default function Recipes({ data }: { data: LandingContent["recipes"] }) {
  const [filter, setFilter] = useState<string>("All");
  const p = PALETTE;
  const filtered = filter === "All" ? data.items : data.items.filter((it) => it.filter === filter);

  const italic = data.headingItalic;
  const headBefore = italic && data.heading.endsWith(italic)
    ? data.heading.slice(0, data.heading.length - italic.length).trimEnd()
    : data.heading;

  return (
    <section id="recipes" style={{ background: p.bg, padding: "80px 0" }} className="lp-section">
      <div className="lp-container">
        <div style={{ marginBottom: 36, maxWidth: 720 }}>
          <SectionEyebrow color={p.accent}>{data.eyebrow}</SectionEyebrow>
          <h2
            style={{
              fontFamily: FONT.display,
              fontSize: 52,
              lineHeight: 1.05,
              fontWeight: 400,
              margin: "12px 0 0",
              letterSpacing: "-0.025em",
              color: p.ink,
            }}
            className="lp-recipes-h2"
          >
            {headBefore && <>{headBefore} </>}
            <em style={{ fontStyle: "italic", color: p.brand }}>{italic}</em>
          </h2>
          <p
            style={{
              fontFamily: FONT.body,
              fontSize: 15,
              color: p.inkSoft,
              marginTop: 14,
              lineHeight: 1.5,
            }}
          >
            {data.sub}
          </p>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 32 }}>
          {data.filters.map((f) => {
            const isActive = filter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                style={{
                  padding: "8px 16px",
                  borderRadius: 999,
                  fontFamily: FONT.body,
                  fontSize: 13,
                  background: isActive ? p.ink : "transparent",
                  color: isActive ? p.bg : p.ink,
                  border: `1px solid ${isActive ? p.ink : p.rule}`,
                  cursor: "pointer",
                  transition: "all .2s",
                }}
              >
                {f}
              </button>
            );
          })}
        </div>

        <div className="lp-recipes-grid">
          {filtered.map((it) => {
            const slug = findProductSlug(it.product);
            const href = slug ? `/products/${slug}` : "#";
            return (
            <Link key={it.title} href={href} className="lp-recipe-card" style={{ display: "block", textDecoration: "none", color: "inherit" }}>
              <div
                style={{
                  position: "relative",
                  borderRadius: 12,
                  overflow: "hidden",
                  aspectRatio: "4/5",
                  marginBottom: 12,
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={it.img}
                  alt={it.title}
                  loading="lazy"
                  className="lp-recipe-img"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform .5s cubic-bezier(.2,.7,.3,1)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,0.65) 100%)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: 12,
                    top: 12,
                    background: "rgba(255,255,255,0.92)",
                    color: p.ink,
                    padding: "5px 9px",
                    borderRadius: 999,
                    fontFamily: FONT.mono,
                    fontSize: 10,
                    letterSpacing: "0.05em",
                  }}
                >
                  {it.time}
                </div>
                <div style={{ position: "absolute", left: 14, bottom: 14, right: 14, color: "#fff" }}>
                  <div
                    style={{
                      fontFamily: FONT.mono,
                      fontSize: 10,
                      opacity: 0.85,
                      letterSpacing: "0.05em",
                      marginBottom: 4,
                    }}
                  >
                    WITH {it.product.toUpperCase()}
                  </div>
                  <div
                    style={{
                      fontFamily: FONT.display,
                      fontSize: 19,
                      lineHeight: 1.15,
                      letterSpacing: "-0.01em",
                      fontWeight: 400,
                    }}
                  >
                    {it.title}
                  </div>
                </div>
              </div>
              <p
                style={{
                  fontFamily: FONT.body,
                  fontSize: 13,
                  color: p.inkSoft,
                  margin: 0,
                  lineHeight: 1.45,
                }}
              >
                {it.desc}
              </p>
            </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
