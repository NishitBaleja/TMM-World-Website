import { ImageResponse } from "next/og";

// Social share image (WhatsApp, LinkedIn, X, Facebook, Google Discover) for every page.
export const alt = "TMMWORLD – Brand Building & Web Development Agency in Jamnagar";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 8, color: "#908e8b" }}>
          TMM-WORLD
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", fontSize: 76, lineHeight: 1.1 }}>
            We build brand prominence.
          </div>
          <div style={{ display: "flex", fontSize: 32, color: "#d4c3b3" }}>
            Brand Building · Web Development · Social Media
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#908e8b" }}>
          <span>Jamnagar, Gujarat, India</span>
          <span>tmm-world.com</span>
        </div>
      </div>
    ),
    size
  );
}
