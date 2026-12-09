import { ImageResponse } from "next/og";

// Shared 1200x630 share image in the site's palette, used by the root and by
// every location page and guide (WhatsApp, LinkedIn, X, Facebook previews).
export const OG_SIZE = { width: 1200, height: 630 };

export function renderOg({
  kicker = "TMM-WORLD",
  title,
  subtitle,
  footerLeft = "Ahmedabad · Jamnagar · Worldwide",
}) {
  const fontSize = title.length > 60 ? 58 : title.length > 40 ? 66 : 76;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background: "linear-gradient(135deg, #080808 0%, #1a1917 100%)",
          color: "#e6e4e2",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 8, color: "#908e8b" }}>{kicker}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", fontSize, lineHeight: 1.1, maxWidth: 1000 }}>{title}</div>
          {subtitle && <div style={{ display: "flex", fontSize: 30, color: "#d4c3b3", maxWidth: 1000 }}>{subtitle}</div>}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#908e8b" }}>
          <span>{footerLeft}</span>
          <span>tmm-world.com</span>
        </div>
      </div>
    ),
    OG_SIZE
  );
}
