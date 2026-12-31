import { ImageResponse } from "next/og";

import { getProfile } from "@/lib/content";

export const alt = "Gede Yoga — fullstack developer in Bali";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const profile = await getProfile();

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: 80,
        background: "#f2f2ef",
        color: "#111214",
      }}
    >
      <div style={{ display: "flex", fontSize: 34, fontFamily: "monospace", color: "#1d3a8f" }}>
        GEDE YOGA © — PORTFOLIO — 2026
      </div>
      <div style={{ display: "flex", fontSize: 86, lineHeight: 1.05, maxWidth: 900 }}>
        {profile.headline}
      </div>
      <div style={{ display: "flex", fontSize: 30, fontFamily: "monospace", color: "#6f6f6b" }}>
        {profile.tagline}
      </div>
    </div>,
    size,
  );
}
