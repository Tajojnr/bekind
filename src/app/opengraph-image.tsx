// src/app/opengraph-image.tsx
import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "AJ Academy — Master Arabic with Mr. AJ";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "60px 70px",
          background: "linear-gradient(135deg, #05140e 0%, #0c2b1d 60%, #061810 100%)",
          color: "white",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Subtle gold glow accent */}
        <div
          style={{
            position: "absolute",
            top: "-150px",
            right: "-150px",
            width: "500px",
            height: "500px",
            background: "radial-gradient(circle, rgba(217,119,6,0.25) 0%, transparent 70%)",
            borderRadius: "50%",
          }}
        />

        {/* Top Header Badge */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              padding: "8px 18px",
              background: "rgba(217, 119, 6, 0.15)",
              border: "1px solid rgba(245, 158, 11, 0.4)",
              borderRadius: "9999px",
              color: "#fbbf24",
              fontSize: "18px",
              fontWeight: 700,
              letterSpacing: "0.05em",
            }}
          >
            ★ NIGERIA &amp; GLOBAL ARABIC INSTITUTE
          </div>
          <span style={{ fontSize: "20px", color: "rgba(255,255,255,0.4)" }}>•</span>
          <span style={{ fontSize: "18px", color: "#a7f3d0", fontWeight: 600 }}>
            Mr. AJ Academy
          </span>
        </div>

        {/* Main Title & Value Prop */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "800px" }}>
          <h1
            style={{
              fontSize: "58px",
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              margin: 0,
              color: "#ffffff",
            }}
          >
            Speak &amp; Understand Arabic with Confidence.
          </h1>
          <p
            style={{
              fontSize: "24px",
              color: "#94a3b8",
              lineHeight: 1.4,
              margin: 0,
            }}
          >
            Interactive online lessons, AI teacher conversation drills &amp; live weekend clinics.
          </p>
        </div>

        {/* Footer Pill Badges */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: "14px" }}>
            <div
              style={{
                background: "rgba(255, 255, 255, 0.08)",
                padding: "8px 20px",
                borderRadius: "12px",
                fontSize: "16px",
                fontWeight: 600,
                color: "#e2e8f0",
              }}
            >
              🎯 Free Placement Test
            </div>
            <div
              style={{
                background: "rgba(255, 255, 255, 0.08)",
                padding: "8px 20px",
                borderRadius: "12px",
                fontSize: "16px",
                fontWeight: 600,
                color: "#e2e8f0",
              }}
            >
              🎙️ Live Clinic
            </div>
            <div
              style={{
                background: "rgba(255, 255, 255, 0.08)",
                padding: "8px 20px",
                borderRadius: "12px",
                fontSize: "16px",
                fontWeight: 600,
                color: "#e2e8f0",
              }}
            >
              📜 Verified Certificate
            </div>
          </div>
          <div
            style={{
              fontSize: "20px",
              fontWeight: 800,
              color: "#fbbf24",
              letterSpacing: "0.02em",
            }}
          >
            ajacademy.ng →
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}