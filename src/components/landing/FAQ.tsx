"use client";

import { useState } from "react";
import { FONT, IconPlus, PALETTE, SectionEyebrow } from "./atoms";
import type { LandingContent } from "./types";

export default function FAQ({ data }: { data: LandingContent["faq"] }) {
  const [open, setOpen] = useState(0);
  const p = PALETTE;

  const italic = data.headingItalic;
  const headBefore =
    italic && data.heading.endsWith(italic)
      ? data.heading.slice(0, data.heading.length - italic.length).trimEnd()
      : data.heading;

  return (
    <section id="faq" style={{ background: p.bg, padding: "80px 0" }} className="lp-section">
      <div className="lp-faq-container">
        <div className="lp-faq-grid">
          <div>
            <SectionEyebrow color={p.accent}>{data.eyebrow}</SectionEyebrow>
            <h2
              style={{
                fontFamily: FONT.display,
                fontSize: 44,
                lineHeight: 1.05,
                fontWeight: 400,
                margin: "12px 0 18px",
                color: p.ink,
                letterSpacing: "-0.02em",
              }}
              className="lp-faq-h2"
            >
              {headBefore && <>{headBefore} </>}
              <em style={{ fontStyle: "italic", color: p.accent }}>{italic}</em>
            </h2>
            <p
              style={{
                fontFamily: FONT.body,
                fontSize: 14.5,
                color: p.inkSoft,
                lineHeight: 1.55,
              }}
            >
              {data.intro}
            </p>
          </div>
          <div>
            {data.items.map((it, i) => {
              const isOpen = open === i;
              return (
                <div key={it.q} style={{ borderTop: `1px solid ${p.rule}` }}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    style={{
                      width: "100%",
                      padding: "22px 0",
                      background: "transparent",
                      border: "none",
                      cursor: "pointer",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 16,
                      fontFamily: FONT.display,
                      fontSize: 20,
                      color: p.ink,
                      textAlign: "left",
                      fontWeight: 400,
                      letterSpacing: "-0.01em",
                    }}
                    aria-expanded={isOpen}
                  >
                    <span>{it.q}</span>
                    <IconPlus open={isOpen} />
                  </button>
                  <div
                    style={{
                      maxHeight: isOpen ? 280 : 0,
                      overflow: "hidden",
                      transition: "max-height .35s cubic-bezier(.2,.7,.3,1), padding .35s",
                      paddingBottom: isOpen ? 22 : 0,
                    }}
                  >
                    <p
                      style={{
                        fontFamily: FONT.body,
                        fontSize: 14.5,
                        color: p.inkSoft,
                        lineHeight: 1.6,
                        margin: 0,
                        maxWidth: 580,
                      }}
                    >
                      {it.a}
                    </p>
                  </div>
                </div>
              );
            })}
            <div style={{ borderTop: `1px solid ${p.rule}` }} />
          </div>
        </div>
      </div>
    </section>
  );
}
