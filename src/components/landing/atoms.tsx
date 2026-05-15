import type { CSSProperties } from "react";

export const PALETTE = {
  bg: "#FBF7F0",
  surface: "#F2EADE",
  surfaceWarm: "#E8D5BE",
  ink: "#1F1A14",
  inkSoft: "#5C4F3F",
  brand: "#2A4A18",
  brandDark: "#1A300E",
  accent: "#C04A2E",
  accentSoft: "#E8B86E",
  gold: "#B8860B",
  honey: "#E8B86E",
  rule: "rgba(31, 26, 20, 0.12)",
} as const;

export const FONT = {
  display: "var(--font-instrument-serif), 'Cormorant Garamond', Georgia, serif",
  body: "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
  mono: "var(--font-geist-mono), ui-monospace, monospace",
} as const;

export function IconArrow({ size = 16, rotate = -45 }: { size?: number; rotate?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      style={{ transform: `rotate(${rotate}deg)` }}
      aria-hidden="true"
    >
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconPlus({ open }: { open: boolean }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <line x1="2" y1="7" x2="12" y2="7" stroke="currentColor" strokeWidth="1.4" />
      <line
        x1="7"
        y1="2"
        x2="7"
        y2="12"
        stroke="currentColor"
        strokeWidth="1.4"
        style={{
          transformOrigin: "center",
          transform: open ? "rotate(90deg)" : "rotate(0deg)",
          transition: "transform .3s",
        }}
      />
    </svg>
  );
}

export function Logo({ color = PALETTE.ink, size = "md" }: { color?: string; size?: "sm" | "md" }) {
  const big = size === "md";
  return (
    <div
      style={{
        display: "flex",
        alignItems: "baseline",
        gap: 6,
        color,
        fontFamily: FONT.display,
      }}
    >
      <span style={{ fontSize: big ? 28 : 22, fontWeight: 400, letterSpacing: "-0.02em" }}>
        Kaputei
      </span>
      <span
        style={{
          fontSize: big ? 10 : 9,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          fontFamily: FONT.body,
          fontWeight: 500,
          opacity: 0.7,
        }}
      >
        Farm
      </span>
    </div>
  );
}

export function SectionEyebrow({ children, color }: { children: React.ReactNode; color?: string }) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        fontFamily: FONT.mono,
        fontSize: 11,
        letterSpacing: "0.14em",
        textTransform: "uppercase",
        color: color || "currentColor",
      }}
    >
      <span style={{ width: 22, height: 1, background: "currentColor", opacity: 0.5 }} />
      {children}
    </div>
  );
}

export function PhotoTile({
  src,
  alt,
  label,
  caption,
  aspect = "4/5",
  style = {},
}: {
  src: string;
  alt?: string;
  label?: string;
  caption?: string;
  aspect?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      style={{
        position: "relative",
        aspectRatio: aspect,
        borderRadius: 12,
        overflow: "hidden",
        background: "#1a1a1a",
        ...style,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt || label || ""}
        loading="lazy"
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
      />
      {label && (
        <div
          style={{
            position: "absolute",
            left: 12,
            top: 12,
            background: "rgba(255,255,255,0.9)",
            color: PALETTE.ink,
            padding: "5px 10px",
            borderRadius: 999,
            fontFamily: FONT.mono,
            fontSize: 10,
            letterSpacing: "0.08em",
          }}
        >
          {label}
        </div>
      )}
      {caption && (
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
          {caption}
        </div>
      )}
    </div>
  );
}
