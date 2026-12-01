import { ImageResponse } from "next/og";
import { profile } from "@/lib/content";

export const alt = `${profile.name}: ${profile.headline}`;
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
          background: "#0d1626",
          color: "#f1efea",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#9aa3b2" }}>
          {profile.name} · Full-stack, Backend & AI, Infrastructure
        </div>
        <div style={{ display: "flex", fontSize: 92, fontWeight: 800, lineHeight: 0.95, letterSpacing: -2, textTransform: "uppercase", maxWidth: 980 }}>
          {profile.headline}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: "#9aa3b2" }}>
          <div style={{ width: 12, height: 12, borderRadius: 12, background: "#6fd3a4" }} />
          {profile.location}
        </div>
      </div>
    ),
    size
  );
}
