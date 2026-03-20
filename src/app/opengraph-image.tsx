import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "KiloCaptcha — Proof of Humanity";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#1A1A18",
          fontFamily: "monospace",
          padding: "60px",
        }}
      >
        <div
          style={{
            fontSize: 80,
            fontWeight: 700,
            color: "#F8F688",
            marginBottom: 24,
            letterSpacing: "-0.02em",
          }}
        >
          KiloCaptcha
        </div>
        <div
          style={{
            fontSize: 32,
            color: "#a0a0a0",
          }}
        >
          Enter the same password twice to prove you're human.
        </div>
        <div
          style={{
            marginTop: 48,
            padding: "16px 32px",
            border: "2px solid rgba(248, 246, 136, 0.3)",
            borderRadius: 12,
            background: "rgba(255,255,255,0.05)",
            color: "#F8F688",
            fontSize: 24,
          }}
        >
          $ ./verify-human.sh
        </div>
      </div>
    ),
    { ...size }
  );
}
