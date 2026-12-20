import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "linear-gradient(135deg, #2C1B12 0%, #4A2816 55%, #B84A14 100%)",
          color: "#FAF5EC",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              fontSize: "22px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#DFB160",
              fontFamily: "sans-serif",
              fontWeight: 600,
            }}
          >
            <span>Radhe Radhe</span>
            <span>•</span>
            <span>Braj Pilgrimage &amp; Travel</span>
          </div>
          <div
            style={{
              fontSize: "22px",
              color: "#FAF5EC",
              opacity: 0.85,
              fontFamily: "sans-serif",
            }}
          >
            {siteConfig.domain}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "74px",
              lineHeight: 1.05,
              fontWeight: 700,
              color: "#FFFCF7",
              maxWidth: "980px",
            }}
          >
            {siteConfig.name}
          </div>
          <div
            style={{
              fontSize: "30px",
              lineHeight: 1.35,
              color: "#F1E7D6",
              maxWidth: "900px",
              fontFamily: "sans-serif",
            }}
          >
            {siteConfig.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "24px",
            fontSize: "20px",
            color: "#DFB160",
            fontFamily: "sans-serif",
            fontWeight: 600,
          }}
        >
          <span>9 Sacred Destinations</span>
          <span>•</span>
          <span>10 Temple Guides</span>
          <span>•</span>
          <span>Live Timings &amp; Itineraries</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
