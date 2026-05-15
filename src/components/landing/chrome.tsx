import Link from "next/link";
import landing from "../../../content/landing.json";
import { FONT, IconArrow, Logo, PALETTE } from "./atoms";

const p = PALETTE;

export function TopBar() {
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

export function Nav({ activeHref }: { activeHref?: string } = {}) {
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
        <Link href="/" aria-label="Kaputei home" style={{ textDecoration: "none" }}>
          <Logo color={p.ink} />
        </Link>
        <nav className="lp-nav-links" style={{ fontFamily: FONT.body, color: p.ink }}>
          {landing.nav.map((n) => {
            const href = n.href.startsWith("#") ? `/${n.href}` : n.href;
            const isActive = activeHref === n.href;
            return (
              <a
                key={n.label}
                href={href}
                className="lp-nav-link"
                style={isActive ? { borderBottom: `1px solid ${p.ink}` } : undefined}
              >
                {n.label}
              </a>
            );
          })}
        </nav>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Link
            href="/products"
            className="lp-nav-cta"
            style={{ background: p.brand, color: p.bg, fontFamily: FONT.body }}
          >
            <span>Shop the range</span>
            <span className="lp-only-desktop"><IconArrow size={13} /></span>
          </Link>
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

export function FooterSection() {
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
