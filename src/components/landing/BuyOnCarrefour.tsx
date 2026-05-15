import { FONT, IconArrow, PALETTE } from "./atoms";

interface Props {
  keyword: string;
  size?: "lg" | "md" | "sm";
  variant?: "solid" | "outline";
  base?: string;
  label?: string;
}

const CARREFOUR_DEFAULT_BASE = "https://www.carrefour.ke/mafken/en/search?keyword=";

export default function BuyOnCarrefour({
  keyword,
  size = "md",
  variant = "solid",
  base = CARREFOUR_DEFAULT_BASE,
  label,
}: Props) {
  const p = PALETTE;
  const url = `${base}${encodeURIComponent(keyword)}`;

  const padding =
    size === "lg" ? "16px 28px" : size === "sm" ? "9px 14px" : "12px 22px";
  const fontSize = size === "lg" ? 15 : size === "sm" ? 12.5 : 14;

  const solidStyle = {
    background: p.accent,
    color: "#fff",
    border: `1px solid ${p.accent}`,
  };
  const outlineStyle = {
    background: "transparent",
    color: p.accent,
    border: `1px solid ${p.accent}`,
  };
  const stylePack = variant === "outline" ? outlineStyle : solidStyle;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        padding,
        borderRadius: 999,
        fontFamily: FONT.body,
        fontSize,
        fontWeight: 500,
        textDecoration: "none",
        letterSpacing: "0.01em",
        whiteSpace: "nowrap",
        ...stylePack,
      }}
    >
      <span
        aria-hidden="true"
        style={{
          display: "inline-flex",
          width: size === "sm" ? 16 : 18,
          height: size === "sm" ? 16 : 18,
          borderRadius: "50%",
          background: variant === "outline" ? p.accent : "#fff",
          color: variant === "outline" ? "#fff" : p.accent,
          alignItems: "center",
          justifyContent: "center",
          fontFamily: FONT.display,
          fontStyle: "italic",
          fontSize: size === "sm" ? 11 : 13,
          fontWeight: 600,
          letterSpacing: 0,
          flex: "0 0 auto",
        }}
      >
        C
      </span>
      {label || "Buy on Carrefour"}
      <IconArrow size={size === "sm" ? 11 : 13} />
    </a>
  );
}
