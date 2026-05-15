"use client";

import { useState } from "react";
import { FONT, PALETTE, SectionEyebrow } from "./atoms";
import type { LandingContent } from "./types";

export default function Sourcing({ data }: { data: LandingContent["sourcing"] }) {
  const [active, setActive] = useState(0);
  const p = PALETTE;
  const region = data.regions[active];

  return (
    <section
      id="sourcing"
      style={{ background: p.surface, padding: "80px 0" }}
      className="lp-section"
    >
      <div className="lp-container">
        <div
          style={{
            display: "grid",
            gap: 56,
            marginBottom: 40,
            alignItems: "end",
          }}
          className="lp-sourcing-head"
        >
          <div>
            <SectionEyebrow color={p.accent}>{data.eyebrow}</SectionEyebrow>
            <h2
              style={{
                fontFamily: FONT.display,
                fontSize: 52,
                lineHeight: 1.05,
                fontWeight: 400,
                margin: "12px 0 0",
                color: p.ink,
                letterSpacing: "-0.025em",
              }}
              className="lp-sourcing-h2"
            >
              {data.headingHead}
              <br />
              <em style={{ fontStyle: "italic", color: p.brand }}>{data.headingTail}</em>
            </h2>
          </div>
          <p
            style={{
              fontFamily: FONT.body,
              fontSize: 17,
              color: p.inkSoft,
              lineHeight: 1.6,
              margin: 0,
              maxWidth: 540,
            }}
          >
            {data.intro}
          </p>
        </div>

        <div className="lp-sourcing-grid">
          <div
            style={{
              position: "relative",
              aspectRatio: "1/1.05",
              borderRadius: 14,
              overflow: "hidden",
              background: "#1a1a1a",
            }}
            className="lp-sourcing-photo"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={data.photo}
              alt={data.photoAlt}
              loading="lazy"
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.6) 100%)",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 18,
                top: 16,
                fontFamily: FONT.mono,
                fontSize: 10.5,
                color: "#fff",
                opacity: 0.9,
                letterSpacing: "0.18em",
              }}
            >
              KENYA · EAST AFRICA
            </div>
            <div
              style={{
                position: "absolute",
                right: 18,
                top: 16,
                fontFamily: FONT.mono,
                fontSize: 10.5,
                color: "#fff",
                opacity: 0.9,
                letterSpacing: "0.08em",
              }}
            >
              {`0${active + 1} / 0${data.regions.length}`}
            </div>
            <div style={{ position: "absolute", left: 20, bottom: 18, right: 20, color: "#fff" }}>
              <div
                style={{
                  fontFamily: FONT.mono,
                  fontSize: 10.5,
                  letterSpacing: "0.14em",
                  opacity: 0.85,
                  marginBottom: 6,
                }}
              >
                {region.region.toUpperCase()} · {region.ingredient.toUpperCase()}
              </div>
              <div
                style={{
                  fontFamily: FONT.display,
                  fontStyle: "italic",
                  fontSize: 26,
                  lineHeight: 1.2,
                  letterSpacing: "-0.01em",
                  maxWidth: 460,
                  textShadow: "0 2px 16px rgba(0,0,0,0.4)",
                }}
                className="lp-sourcing-caption"
              >
                {region.note}
              </div>
            </div>
            <div
              style={{
                position: "absolute",
                right: 18,
                bottom: 18,
                background: "rgba(255,255,255,0.92)",
                color: p.ink,
                padding: "5px 10px",
                borderRadius: 999,
                fontFamily: FONT.mono,
                fontSize: 10,
                letterSpacing: "0.08em",
              }}
            >
              SOURCED IN KENYA
            </div>
          </div>

          <div>
            <div
              style={{
                fontFamily: FONT.mono,
                fontSize: 11,
                color: p.inkSoft,
                letterSpacing: "0.1em",
                marginBottom: 12,
              }}
            >
              SIX REGIONS · ONE COUNTRY
            </div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {data.regions.map((r, i) => (
                <li
                  key={r.ingredient}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  tabIndex={0}
                  style={{
                    borderTop: `1px solid ${p.rule}`,
                    padding: "18px 0",
                    display: "grid",
                    gridTemplateColumns: "auto 1fr auto",
                    gap: 16,
                    alignItems: "center",
                    cursor: "default",
                    background: active === i ? "rgba(192,74,46,0.05)" : "transparent",
                    transition: "background .2s",
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONT.mono,
                      fontSize: 11,
                      color: active === i ? p.accent : p.inkSoft,
                      letterSpacing: "0.05em",
                      width: 26,
                    }}
                  >
                    0{i + 1}
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: FONT.display,
                        fontSize: 22,
                        fontWeight: 400,
                        color: p.ink,
                        letterSpacing: "-0.01em",
                        marginBottom: 4,
                      }}
                    >
                      {r.ingredient}
                    </div>
                    <div
                      style={{
                        fontFamily: FONT.body,
                        fontSize: 13,
                        color: p.inkSoft,
                        lineHeight: 1.45,
                      }}
                    >
                      {r.note}
                    </div>
                  </div>
                  <div
                    style={{
                      fontFamily: FONT.mono,
                      fontSize: 11,
                      color: p.ink,
                      letterSpacing: "0.04em",
                      textAlign: "right",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {r.region}
                  </div>
                </li>
              ))}
              <li style={{ borderTop: `1px solid ${p.rule}` }} />
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
