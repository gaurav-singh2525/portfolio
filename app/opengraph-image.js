import { ImageResponse } from "next/og";
import { heroMetrics, siteConfig } from "@/lib/data";

export const alt = siteConfig.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Rendered at build time into a static PNG used for link previews.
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
          padding: "72px 80px",
          background: "#08090B",
          color: "#ECEEF1",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, color: "#3DDC97" }}>
          <div
            style={{
              display: "flex",
              width: 56,
              height: 56,
              borderRadius: 12,
              border: "2px solid #2C3139",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
            }}
          >
            GS
          </div>
          {siteConfig.education.short} · B.Tech 2028
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -3 }}>{siteConfig.name}</div>
          <div style={{ fontSize: 40, color: "#A3A9B3", marginTop: 8 }}>{siteConfig.role}</div>
        </div>
        <div style={{ display: "flex", gap: 56 }}>
          {heroMetrics.map((m) => (
            <div key={m.label} style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 44, fontWeight: 700 }}>{m.value}</div>
              <div style={{ fontSize: 20, color: "#6E7581", maxWidth: 230 }}>{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
