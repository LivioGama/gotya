import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#1A1A18",
          borderRadius: 36,
          fontFamily: "monospace",
        }}
      >
        <div
          style={{
            fontSize: 100,
            fontWeight: 700,
            color: "#F8F688",
          }}
        >
          K
        </div>
      </div>
    ),
    { ...size }
  );
}
