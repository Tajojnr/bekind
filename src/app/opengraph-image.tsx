import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Be-Kind English Academy — Learn. Speak. Communicate.";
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
          padding: "55px 70px",
          background:
            "linear-gradient(135deg, #05070c 0%, #0f1422 45%, #182032 75%, #080b12 100%)",
          color: "white",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-120px",
            right: "-120px",
            width: "500px",
            height: "500px",
            background:
              "radial-gradient(circle, rgba(203, 213, 225, 0.18) 0%, transparent 70%)",
            borderRadius: "50%",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              padding: "8px 20px",
              background: "rgba(255, 255, 255, 0.08)",
              border: "1px solid rgba(226, 232, 240, 0.3)",
              borderRadius: "9999px",
              color: "#f8fafc",
              fontSize: "17px",
              fontWeight: 800,
              letterSpacing: "0.12em",
            }}
          >
            ★ LEARN • SPEAK • COMMUNICATE ★
          </div>
          <span style={{ fontSize: "20px", color: "rgba(255,255,255,0.4)" }}>
            •
          </span>
          <span
            style={{
              fontSize: "18px",
              color: "#cbd5e1",
              fontWeight: 700,
              letterSpacing: "0.05em",
            }}
          >
            BE-KIND ENGLISH ACADEMY
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "14px",
            maxWidth: "880px",
          }}
        >
          <h1
            style={{
              fontSize: "56px",
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              margin: 0,
              color: "#ffffff",
            }}
          >
            Master Foundation English From Scratch.
          </h1>
          <p
            style={{
              fontSize: "23px",
              color: "#94a3b8",
              lineHeight: 1.4,
              margin: 0,
            }}
          >
            3-Month Foundation Programme • 24 Structured Lessons • Phonics,
            Vocabulary &amp; Spoken Fluency with Teacher Mustapha.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", gap: "12px" }}>
            <div
              style={{
                background: "rgba(255, 255, 255, 0.06)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                padding: "8px 18px",
                borderRadius: "12px",
                fontSize: "16px",
                fontWeight: 700,
                color: "#e2e8f0",
              }}
            >
              🎯 Free Level Test
            </div>
            <div
              style={{
                background: "rgba(255, 255, 255, 0.06)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                padding: "8px 18px",
                borderRadius: "12px",
                fontSize: "16px",
                fontWeight: 700,
                color: "#e2e8f0",
              }}
            >
              🎙️ Audio Drills
            </div>
            <div
              style={{
                background: "rgba(255, 255, 255, 0.06)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                padding: "8px 18px",
                borderRadius: "12px",
                fontSize: "16px",
                fontWeight: 700,
                color: "#e2e8f0",
              }}
            >
              📜 Certificate of Completion
            </div>
          </div>

          <div
            style={{
              fontSize: "20px",
              fontWeight: 800,
              color: "#f8fafc",
              letterSpacing: "0.02em",
            }}
          >
            bekindacademy.com →
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
