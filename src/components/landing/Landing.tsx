import landing from "../../../content/landing.json";
import { FONT, IconArrow, Logo, PALETTE, PhotoTile, SectionEyebrow } from "./atoms";
import Sourcing from "./Sourcing";
import Recipes from "./Recipes";
import FAQ from "./FAQ";
import "./landing.css";

const p = PALETTE;

function TopBar() {
  const t = landing.topBar;
  const k = landing.site;
  return (
    <div style={{ background: p.brandDark, color: p.bg, fontFamily: FONT.body }} className="lp-topbar">
      <div className="lp-topbar-inner">
        <span style={{ opacity: 0.9, display: "inline-flex", alignItems: "center", gap: 10 }}>
          <span style={{ color: p.accentSoft, fontWeight: 500, letterSpacing: "0.04em" }}>
            {t.campaign}
          </span>
          <span className="lp-topbar-dot" style={{ opacity: 0.5 }}>·</span>
          <span className="lp-topbar-tagline-desktop">{t.tagline}</span>
          <span className="lp-topbar-tagline-mobile" style={{ opacity: 0.6 }}>· {t.mobileTagline}</span>
        </span>
        <div className="lp-topbar-meta">
          <span>WhatsApp · {k.whatsapp}</span>
          <span>·</span>
          <span>EN · KSh</span>
        </div>
      </div>
    </div>
  );
}

function Nav() {
  return (
    <header
      style={{
        background: p.bg,
        borderBottom: `1px solid ${p.rule}`,
        position: "relative",
        zIndex: 5,
      }}
    >
      <div className="lp-nav-inner">
        <Logo color={p.ink} />
        <nav className="lp-nav-links" style={{ fontFamily: FONT.body, color: p.ink }}>
          {landing.nav.map((n) => (
            <a key={n.label} href={n.href} className="lp-nav-link">
              {n.label}
            </a>
          ))}
        </nav>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <a
            href="#range"
            className="lp-nav-cta"
            style={{
              background: p.brand,
              color: p.bg,
              fontFamily: FONT.body,
            }}
          >
            <span>Discover the range</span>
            <span className="lp-only-desktop"><IconArrow size={13} /></span>
          </a>
          <button
            type="button"
            aria-label="Menu"
            className="lp-nav-burger"
            style={{ color: p.ink }}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const h = landing.hero;
  return (
    <section style={{ background: p.bg, color: p.ink, position: "relative", overflow: "hidden" }}>
      <div className="lp-hero-inner">
        <div className="lp-hero-grid">
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontFamily: FONT.mono,
                fontSize: 11,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: p.accent,
                marginBottom: 32,
              }}
              className="lp-hero-eyebrow"
            >
              <span style={{ width: 22, height: 1, background: p.accent }} />
              {h.eyebrow}
            </div>
            <h1
              style={{
                fontFamily: FONT.display,
                fontWeight: 400,
                lineHeight: 1.02,
                letterSpacing: "-0.025em",
                margin: 0,
                color: p.ink,
              }}
              className="lp-hero-h1"
            >
              {h.headline[0]}
              <br />
              <em style={{ fontStyle: "italic", color: p.brand }}>{h.headline[1]}</em>
            </h1>
            <p
              style={{
                fontFamily: FONT.body,
                lineHeight: 1.55,
                color: p.inkSoft,
                maxWidth: 480,
              }}
              className="lp-hero-sub"
            >
              {h.sub}
            </p>
            <div className="lp-hero-ctas">
              <a
                href={h.primaryCta.href}
                className="lp-btn-primary"
                style={{ background: p.ink, color: p.bg, fontFamily: FONT.body }}
              >
                {h.primaryCta.label} <IconArrow size={14} />
              </a>
              <a
                href={h.secondaryCta.href}
                className="lp-btn-ghost"
                style={{ color: p.ink, fontFamily: FONT.body, border: `1px solid ${p.rule}` }}
              >
                {h.secondaryCta.label}
              </a>
            </div>

            <div
              className="lp-hero-mini"
              style={{ borderTop: `1px solid ${p.rule}`, fontFamily: FONT.body }}
            >
              {h.miniStats.map((s) => (
                <div key={s.l}>
                  <div
                    className="lp-hero-mini-v"
                    style={{
                      fontFamily: FONT.display,
                      fontStyle: "italic",
                      color: p.ink,
                      lineHeight: 1,
                      fontWeight: 400,
                    }}
                  >
                    {s.v}
                  </div>
                  <div style={{ color: p.inkSoft, marginTop: 6, letterSpacing: "0.04em" }} className="lp-hero-mini-l">
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lp-hero-collage">
            <div
              className="lp-collage-1"
              style={{
                position: "absolute",
                borderRadius: 14,
                overflow: "hidden",
                background: p.surface,
                boxShadow: "0 8px 28px rgba(0,0,0,0.08)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={h.images[0].src}
                alt={h.images[0].alt}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 12,
                  bottom: 12,
                  background: p.bg,
                  padding: "6px 10px",
                  borderRadius: 999,
                  fontFamily: FONT.mono,
                  fontSize: 10,
                  color: p.ink,
                  letterSpacing: "0.04em",
                }}
              >
                {h.images[0].tag}
              </div>
            </div>
            <div
              className="lp-collage-2"
              style={{ position: "absolute", borderRadius: 14, overflow: "hidden", boxShadow: "0 8px 28px rgba(0,0,0,0.08)" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={h.images[1].src}
                alt={h.images[1].alt}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <div
              className="lp-collage-3"
              style={{ position: "absolute", borderRadius: 14, overflow: "hidden", boxShadow: "0 8px 28px rgba(0,0,0,0.08)" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={h.images[2].src}
                alt={h.images[2].alt}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <div
              className="lp-collage-chip"
              style={{
                position: "absolute",
                background: p.bg,
                padding: "8px 14px 8px 10px",
                borderRadius: 999,
                display: "flex",
                alignItems: "center",
                gap: 8,
                boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
                fontFamily: FONT.mono,
                fontSize: 11,
                color: p.ink,
                letterSpacing: "0.04em",
              }}
            >
              <span style={{ width: 6, height: 6, borderRadius: 99, background: p.accent }} />
              #TASTEKENYA
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pillars() {
  const data = landing.pillars;
  return (
    <section style={{ background: p.brand, color: p.bg }} className="lp-pillars-section">
      <div className="lp-container">
        <div style={{ marginBottom: 48, maxWidth: 720 }} className="lp-pillars-head">
          <SectionEyebrow color="rgba(255,255,255,0.7)">{data.eyebrow}</SectionEyebrow>
          <h2
            style={{
              fontFamily: FONT.display,
              lineHeight: 1.08,
              fontWeight: 400,
              margin: "12px 0 0",
              letterSpacing: "-0.02em",
              color: p.bg,
            }}
            className="lp-pillars-h2"
          >
            Made the <em style={{ fontStyle: "italic", color: p.accentSoft }}>{data.headingItalic}</em>
          </h2>
        </div>
        <div className="lp-pillars-grid" style={{ borderTop: "1px solid rgba(255,255,255,0.15)" }}>
          {data.items.map((it, i) => (
            <div
              key={it.kicker}
              className="lp-pillar"
              data-last={i === data.items.length - 1 ? "true" : "false"}
            >
              <div
                style={{
                  fontFamily: FONT.mono,
                  fontSize: 11,
                  opacity: 0.55,
                  letterSpacing: "0.1em",
                  marginBottom: 14,
                }}
              >
                — {it.kicker}
              </div>
              <h3
                style={{
                  fontFamily: FONT.display,
                  lineHeight: 1.15,
                  fontWeight: 400,
                  margin: "0 0 10px",
                  letterSpacing: "-0.01em",
                }}
                className="lp-pillar-h3"
              >
                {it.title}
              </h3>
              <p
                style={{
                  fontFamily: FONT.body,
                  fontSize: 13.5,
                  lineHeight: 1.55,
                  opacity: 0.78,
                  margin: 0,
                }}
              >
                {it.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Range() {
  const r = landing.range;
  const featured = r.categories[0];
  const rest = r.categories.slice(1);

  return (
    <section id="range" style={{ background: p.bg }} className="lp-range-section">
      <div className="lp-container">
        <div style={{ marginBottom: 56, maxWidth: 720 }} className="lp-range-head">
          <SectionEyebrow color={p.accent}>{r.eyebrow}</SectionEyebrow>
          <h2
            style={{
              fontFamily: FONT.display,
              lineHeight: 1.03,
              fontWeight: 400,
              margin: "12px 0 0",
              color: p.ink,
              letterSpacing: "-0.025em",
            }}
            className="lp-range-h2"
          >
            Five categories,{" "}
            <em style={{ fontStyle: "italic", color: p.accent }}>{r.headingItalic}</em>
          </h2>
          <p
            style={{
              fontFamily: FONT.body,
              color: p.inkSoft,
              marginTop: 18,
              lineHeight: 1.5,
              maxWidth: 580,
            }}
            className="lp-range-sub"
          >
            {r.sub}
          </p>
        </div>

        <div
          className="lp-range-featured"
          style={{
            background: p.surface,
            borderRadius: 16,
            overflow: "hidden",
            padding: 28,
          }}
        >
          <div className="lp-range-featured-img-wrap" style={{ background: p.surfaceWarm }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={featured.feature}
              alt={featured.label}
              className="lp-range-featured-img"
            />
            <div
              style={{
                position: "absolute",
                left: 14,
                top: 14,
                background: p.bg,
                color: p.ink,
                padding: "5px 11px",
                borderRadius: 999,
                fontFamily: FONT.mono,
                fontSize: 10,
                letterSpacing: "0.08em",
              }}
            >
              {featured.kicker}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <h3
              style={{
                fontFamily: FONT.display,
                lineHeight: 1,
                fontWeight: 400,
                color: p.ink,
                letterSpacing: "-0.025em",
                margin: 0,
              }}
              className="lp-range-featured-h3"
            >
              <em style={{ fontStyle: "italic" }}>{featured.label}</em>
            </h3>
            <p
              style={{
                fontFamily: FONT.body,
                color: p.inkSoft,
                marginTop: 14,
                marginBottom: 22,
                lineHeight: 1.55,
                maxWidth: 420,
              }}
              className="lp-range-featured-blurb"
            >
              {featured.blurb}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {featured.whats.map((w) => (
                <span
                  key={w}
                  style={{
                    background: p.bg,
                    color: p.ink,
                    padding: "6px 12px",
                    borderRadius: 999,
                    fontFamily: FONT.body,
                    fontSize: 12.5,
                    border: `1px solid ${p.rule}`,
                  }}
                >
                  {w}
                </span>
              ))}
            </div>
            <div
              style={{
                marginTop: 24,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 16,
                flexWrap: "wrap",
              }}
            >
              <span
                style={{
                  fontFamily: FONT.mono,
                  fontSize: 11,
                  color: p.accent,
                  letterSpacing: "0.05em",
                }}
              >
                {featured.note.toUpperCase()}
              </span>
              <a
                href="#"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  fontFamily: FONT.body,
                  fontSize: 14,
                  color: p.ink,
                  textDecoration: "none",
                  borderBottom: `1px solid ${p.ink}`,
                  paddingBottom: 3,
                }}
              >
                Discover {featured.label.toLowerCase()} <IconArrow size={13} />
              </a>
            </div>
          </div>
        </div>

        <div className="lp-range-grid">
          {rest.map((cat) => (
            <a
              key={cat.id}
              href="#"
              className="lp-range-card"
              style={{
                background: p.surface,
                borderRadius: 16,
                padding: 24,
                textDecoration: "none",
                color: "inherit",
                display: "block",
                transition: "transform .25s",
              }}
            >
              <div className="lp-range-card-row">
                <div className="lp-range-card-img-wrap" style={{ background: p.surfaceWarm }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={cat.feature} alt={cat.label} className="lp-range-card-img" />
                </div>
                <div
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    minWidth: 0,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: FONT.mono,
                        fontSize: 10.5,
                        color: p.inkSoft,
                        letterSpacing: "0.1em",
                        marginBottom: 8,
                      }}
                    >
                      {cat.kicker}
                    </div>
                    <h3
                      style={{
                        fontFamily: FONT.display,
                        lineHeight: 1.05,
                        fontWeight: 400,
                        color: p.ink,
                        letterSpacing: "-0.02em",
                        margin: "0 0 8px",
                      }}
                      className="lp-range-card-h3"
                    >
                      {cat.label}
                    </h3>
                    <p
                      style={{
                        fontFamily: FONT.body,
                        fontSize: 13.5,
                        color: p.inkSoft,
                        margin: 0,
                        lineHeight: 1.5,
                      }}
                    >
                      {cat.blurb}
                    </p>
                  </div>
                  <div style={{ marginTop: 14, display: "flex", flexWrap: "wrap", gap: 5 }}>
                    {cat.whats.slice(0, 4).map((w) => (
                      <span
                        key={w}
                        style={{
                          background: p.bg,
                          color: p.inkSoft,
                          padding: "4px 9px",
                          borderRadius: 999,
                          fontFamily: FONT.body,
                          fontSize: 11.5,
                          border: `1px solid ${p.rule}`,
                        }}
                      >
                        {w}
                      </span>
                    ))}
                    {cat.whats.length > 4 && (
                      <span
                        style={{
                          padding: "4px 9px",
                          fontFamily: FONT.mono,
                          fontSize: 11,
                          color: p.accent,
                        }}
                      >
                        +{cat.whats.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Lifestyle() {
  const l = landing.lifestyle;
  return (
    <section style={{ background: p.bg, padding: "80px 0" }} className="lp-section">
      <div className="lp-container">
        <div style={{ marginBottom: 48, maxWidth: 760 }}>
          <SectionEyebrow color={p.accent}>{l.eyebrow}</SectionEyebrow>
          <h2
            style={{
              fontFamily: FONT.display,
              lineHeight: 1.03,
              fontWeight: 400,
              margin: "12px 0 0",
              color: p.ink,
              letterSpacing: "-0.025em",
            }}
            className="lp-lifestyle-h2"
          >
            {l.heading[0]}
            <br />
            <em style={{ fontStyle: "italic", color: p.brand }}>{l.heading[1]}</em>
          </h2>
          <p
            style={{
              fontFamily: FONT.body,
              color: p.inkSoft,
              marginTop: 18,
              lineHeight: 1.55,
              maxWidth: 560,
            }}
            className="lp-lifestyle-sub"
          >
            {l.sub}
          </p>
        </div>
        <div className="lp-lifestyle-grid">
          <div className="lp-life-1">
            <PhotoTile src={l.photos[0].src} label={l.photos[0].label} caption={l.photos[0].caption} aspect="3/4" />
          </div>
          <div className="lp-life-2">
            <PhotoTile src={l.photos[1].src} label={l.photos[1].label} caption={l.photos[1].caption} aspect="1/1" />
          </div>
          <div className="lp-life-3">
            <PhotoTile src={l.photos[2].src} label={l.photos[2].label} caption={l.photos[2].caption} aspect="1/1" />
          </div>
          <div className="lp-life-4">
            <PhotoTile src={l.photos[3].src} label={l.photos[3].label} caption={l.photos[3].caption} aspect="1/1" />
          </div>
          <div className="lp-life-5">
            <PhotoTile src={l.photos[4].src} label={l.photos[4].label} caption={l.photos[4].caption} aspect="1/1" />
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  const a = landing.about;
  return (
    <section
      id="about"
      style={{ background: p.bg, padding: "80px 0", borderTop: `1px solid ${p.rule}` }}
      className="lp-section"
    >
      <div className="lp-about-container">
        <div className="lp-about-grid">
          <div style={{ position: "relative" }} className="lp-about-photo-wrap">
            <div
              style={{
                position: "relative",
                aspectRatio: "4/5",
                borderRadius: 12,
                overflow: "hidden",
                background: "#1a1a1a",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/lifestyle/IMG_3982.jpg"
                alt={a.imageLabel}
                loading="lazy"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 12,
                  top: 12,
                  background: "rgba(255,255,255,0.9)",
                  color: p.ink,
                  padding: "5px 10px",
                  borderRadius: 999,
                  fontFamily: FONT.mono,
                  fontSize: 10,
                  letterSpacing: "0.08em",
                }}
              >
                {a.imageLabel}
              </div>
              <div
                style={{
                  position: "absolute",
                  left: 12,
                  right: 12,
                  bottom: 12,
                  color: "#fff",
                  fontFamily: FONT.display,
                  fontStyle: "italic",
                  fontSize: 16,
                  lineHeight: 1.3,
                  textShadow: "0 2px 12px rgba(0,0,0,0.5)",
                }}
              >
                {a.imageCaption}
              </div>
            </div>
            <div
              style={{
                position: "absolute",
                left: -16,
                bottom: -16,
                background: p.accent,
                color: p.bg,
                padding: "12px 16px",
                borderRadius: 8,
                fontFamily: FONT.display,
                fontStyle: "italic",
                fontSize: 17,
                maxWidth: 220,
                lineHeight: 1.25,
              }}
              className="lp-about-stamp"
            >
              {a.stamp[0]}
              <br />
              {a.stamp[1]}
            </div>
          </div>
          <div>
            <SectionEyebrow color={p.accent}>{a.eyebrow}</SectionEyebrow>
            <h2
              style={{
                fontFamily: FONT.display,
                lineHeight: 1.05,
                fontWeight: 400,
                margin: "12px 0 28px",
                color: p.ink,
                letterSpacing: "-0.025em",
              }}
              className="lp-about-h2"
            >
              {a.heading[0]}
              <br />
              <em style={{ fontStyle: "italic", color: p.brand }}>{a.heading[1]}</em>
            </h2>
            {a.paragraphs.map((para, i) => (
              <p
                key={i}
                style={{
                  fontFamily: FONT.body,
                  fontSize: 16,
                  lineHeight: 1.65,
                  color: p.inkSoft,
                  margin: "0 0 18px",
                }}
              >
                {para}
              </p>
            ))}
            <blockquote
              style={{
                fontFamily: FONT.display,
                fontStyle: "italic",
                fontSize: 28,
                lineHeight: 1.3,
                color: p.ink,
                margin: "32px 0 12px",
                paddingLeft: 18,
                borderLeft: `2px solid ${p.accent}`,
              }}
              className="lp-about-quote"
            >
              {a.pullquote}
            </blockquote>
            <div
              style={{
                fontFamily: FONT.mono,
                fontSize: 12,
                color: p.inkSoft,
                letterSpacing: "0.04em",
              }}
            >
              {a.signature}
            </div>
            <a
              href={a.cta.href}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                marginTop: 28,
                color: p.ink,
                fontFamily: FONT.body,
                fontSize: 14,
                fontWeight: 500,
                textDecoration: "none",
                borderBottom: `1px solid ${p.ink}`,
                paddingBottom: 4,
              }}
            >
              {a.cta.label} <IconArrow size={13} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Campaign() {
  const c = landing.campaign;
  return (
    <section
      id="campaign"
      style={{
        background: p.brandDark,
        color: p.bg,
        padding: "80px 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div className="lp-container" style={{ position: "relative", zIndex: 2 }}>
        <div className="lp-campaign-grid">
          <div>
            <SectionEyebrow color="rgba(255,255,255,0.7)">{c.eyebrow}</SectionEyebrow>
            <h2
              style={{
                fontFamily: FONT.display,
                lineHeight: 1,
                fontWeight: 400,
                margin: "12px 0 0",
                letterSpacing: "-0.03em",
                color: p.accentSoft,
              }}
              className="lp-campaign-hashtag"
            >
              {c.hashtag}
            </h2>
            <h3
              style={{
                fontFamily: FONT.display,
                lineHeight: 1.15,
                fontWeight: 400,
                margin: "20px 0 0",
                letterSpacing: "-0.015em",
                color: p.bg,
              }}
              className="lp-campaign-h3"
            >
              <em style={{ fontStyle: "italic" }}>{c.heading}</em>
            </h3>
            <p
              style={{
                fontFamily: FONT.body,
                fontSize: 17,
                opacity: 0.78,
                marginTop: 18,
                lineHeight: 1.55,
                maxWidth: 480,
              }}
              className="lp-campaign-sub"
            >
              {c.sub}
            </p>

            <div
              className="lp-campaign-stats"
              style={{ borderTop: "1px solid rgba(255,255,255,0.15)" }}
            >
              {c.stats.map((s) => (
                <div key={s.l}>
                  <div
                    style={{
                      fontFamily: FONT.display,
                      lineHeight: 1,
                      fontWeight: 400,
                      color: p.accentSoft,
                    }}
                    className="lp-campaign-stat-v"
                  >
                    {s.v}
                  </div>
                  <div
                    style={{
                      fontFamily: FONT.body,
                      fontSize: 12.5,
                      opacity: 0.7,
                      marginTop: 8,
                      letterSpacing: "0.04em",
                    }}
                  >
                    {s.l}
                  </div>
                </div>
              ))}
            </div>

            <div className="lp-campaign-ctas">
              <a
                href={c.primaryCta.href}
                className="lp-btn-primary"
                style={{
                  background: p.accentSoft,
                  color: p.brandDark,
                  fontFamily: FONT.body,
                }}
              >
                {c.primaryCta.label} <IconArrow size={13} />
              </a>
              <a
                href={c.secondaryCta.href}
                className="lp-btn-ghost"
                style={{
                  color: p.bg,
                  fontFamily: FONT.body,
                  border: "1px solid rgba(255,255,255,0.25)",
                }}
              >
                {c.secondaryCta.label}
              </a>
            </div>
          </div>

          <div className="lp-campaign-collage">
            <div className="lp-camp-1">
              <PhotoTile src={c.lifestyle[0].src} label={c.lifestyle[0].label} aspect="9/16" />
            </div>
            <div className="lp-camp-2">
              <PhotoTile src={c.lifestyle[1].src} label={c.lifestyle[1].label} aspect="9/16" />
            </div>
            <div className="lp-camp-3">
              <PhotoTile src={c.lifestyle[2].src} label={c.lifestyle[2].label} aspect="9/16" />
            </div>
          </div>
        </div>

        <div
          className="lp-campaign-stroke"
          style={{
            fontFamily: FONT.display,
            fontStyle: "italic",
            lineHeight: 0.85,
            color: "transparent",
            WebkitTextStroke: `1px ${p.accentSoft}`,
            opacity: 0.16,
            letterSpacing: "-0.04em",
            textAlign: "center",
            userSelect: "none",
            whiteSpace: "nowrap",
            overflow: "hidden",
          }}
        >
          #TasteKenya
        </div>
      </div>
    </section>
  );
}

function Instagram() {
  const ig = landing.instagram;
  return (
    <section
      id="instagram"
      style={{ background: p.surface, padding: "80px 0" }}
      className="lp-section"
    >
      <div className="lp-container">
        <div className="lp-instagram-head">
          <div>
            <SectionEyebrow color={p.accent}>{ig.eyebrow}</SectionEyebrow>
            <h2
              style={{
                fontFamily: FONT.display,
                fontSize: 44,
                lineHeight: 1.05,
                fontWeight: 400,
                margin: "12px 0 0",
                color: p.ink,
                letterSpacing: "-0.025em",
              }}
              className="lp-instagram-h2"
            >
              <em style={{ fontStyle: "italic" }}>{ig.heading}</em>
            </h2>
            <p
              style={{
                fontFamily: FONT.body,
                fontSize: 15,
                color: p.inkSoft,
                marginTop: 10,
                lineHeight: 1.5,
              }}
            >
              {ig.sub}
            </p>
          </div>
          <a
            href={ig.ctaHref}
            style={{
              fontFamily: FONT.body,
              fontSize: 14,
              color: p.ink,
              textDecoration: "none",
              borderBottom: `1px solid ${p.ink}`,
              paddingBottom: 3,
              display: "inline-flex",
              gap: 8,
              alignItems: "center",
            }}
          >
            {ig.ctaLabel} <IconArrow size={13} />
          </a>
        </div>
        <div className="lp-instagram-grid">
          {ig.posts.map((post, i) => (
            <a
              key={i}
              href="#"
              style={{
                display: "block",
                aspectRatio: "1/1",
                borderRadius: 8,
                overflow: "hidden",
                position: "relative",
              }}
              className="lp-ig-tile"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.img}
                alt={post.caption}
                loading="lazy"
                style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform .4s" }}
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function FooterSection() {
  const f = landing.footer;
  const k = landing.site;
  return (
    <footer style={{ background: p.ink, color: p.bg, padding: "72px 0 28px" }}>
      <div className="lp-container">
        <div
          className="lp-newsletter"
          style={{
            background: p.brand,
            borderRadius: 16,
            padding: "56px 64px",
          }}
        >
          <div>
            <h3
              style={{
                fontFamily: FONT.display,
                lineHeight: 1.05,
                fontWeight: 400,
                margin: "0 0 12px",
                letterSpacing: "-0.02em",
                color: p.bg,
              }}
              className="lp-newsletter-h3"
            >
              <em style={{ fontStyle: "italic", color: p.accentSoft }}>{f.signup.headingItalic}</em>{" "}
              from the workshop.
            </h3>
            <p
              style={{
                fontFamily: FONT.body,
                fontSize: 14.5,
                opacity: 0.78,
                margin: 0,
                lineHeight: 1.5,
                color: p.bg,
              }}
            >
              {f.signup.sub}
            </p>
          </div>
          <form className="lp-newsletter-form">
            <input
              type="email"
              placeholder={f.signup.placeholder}
              style={{
                padding: "14px 18px",
                borderRadius: 999,
                border: "none",
                background: "rgba(255,255,255,0.12)",
                color: p.bg,
                fontFamily: FONT.body,
                fontSize: 14,
                outline: "none",
              }}
            />
            <button
              type="submit"
              style={{
                padding: "14px 22px",
                borderRadius: 999,
                border: "none",
                background: p.bg,
                color: p.brand,
                fontFamily: FONT.body,
                fontSize: 14,
                fontWeight: 500,
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              {f.signup.submit}
            </button>
          </form>
        </div>

        <div
          className="lp-footer-cols"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.12)" }}
        >
          <div className="lp-footer-brand">
            <Logo color={p.bg} />
            <p
              style={{
                fontFamily: FONT.body,
                fontSize: 13.5,
                opacity: 0.6,
                marginTop: 14,
                lineHeight: 1.55,
                maxWidth: 280,
              }}
            >
              {f.tagline}
            </p>
            <div
              style={{
                marginTop: 20,
                fontFamily: FONT.mono,
                fontSize: 11.5,
                opacity: 0.6,
                lineHeight: 1.7,
              }}
            >
              <div>{f.address}</div>
              <div>{k.email}</div>
              <div>WhatsApp · {k.whatsapp}</div>
            </div>
          </div>
          {f.columns.map((col) => (
            <div key={col.title}>
              <div
                style={{
                  fontFamily: FONT.mono,
                  fontSize: 11,
                  opacity: 0.55,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  marginBottom: 16,
                }}
              >
                {col.title}
              </div>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      style={{
                        color: p.bg,
                        fontFamily: FONT.body,
                        fontSize: 13.5,
                        opacity: 0.78,
                        textDecoration: "none",
                      }}
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="lp-footer-bottom"
          style={{ fontFamily: FONT.mono, fontSize: 11, opacity: 0.5 }}
        >
          <span>{f.legal}</span>
          <span style={{ display: "flex", gap: 18 }}>
            {f.social.map((s) => (
              <a key={s} href="#" style={{ color: "inherit", textDecoration: "none" }}>
                {s}
              </a>
            ))}
          </span>
        </div>

        <div
          className="lp-footer-wordmark"
          style={{
            fontFamily: FONT.display,
            lineHeight: 0.85,
            color: "transparent",
            WebkitTextStroke: `1px ${p.bg}`,
            opacity: 0.18,
            fontStyle: "italic",
            letterSpacing: "-0.04em",
            textAlign: "center",
            userSelect: "none",
          }}
        >
          {f.wordmark}
        </div>
      </div>
    </footer>
  );
}

export default function Landing() {
  return (
    <div
      style={{
        background: p.bg,
        color: p.ink,
        fontFamily: FONT.body,
        minHeight: "100%",
      }}
      className="lp-root"
    >
      <TopBar />
      <Nav />
      <Hero />
      <Pillars />
      <Range />
      <Sourcing data={landing.sourcing} />
      <Lifestyle />
      <About />
      <Campaign />
      <Recipes data={landing.recipes} />
      <Instagram />
      <FAQ data={landing.faq} />
      <FooterSection />
    </div>
  );
}
