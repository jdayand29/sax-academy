import { ImageResponse } from "next/og";

export const alt = "Sax Academy — Aprende Saxofón de forma visual e interactiva";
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
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#0a0908",
          backgroundImage:
            "radial-gradient(circle at 15% 20%, rgba(219,166,72,0.25), transparent 55%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            marginBottom: 40,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 64,
              height: 64,
              borderRadius: 32,
              background: "#dba648",
              color: "#14120f",
              fontSize: 32,
              fontWeight: 700,
            }}
          >
            ♪
          </div>
          <div style={{ fontSize: 32, fontWeight: 600, color: "#f3efe7" }}>
            Sax Academy
          </div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 64,
            fontWeight: 700,
            color: "#f3efe7",
            lineHeight: 1.1,
            maxWidth: 900,
          }}
        >
          Aprende Saxofón de forma visual e interactiva
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 32,
            fontSize: 28,
            color: "#dba648",
          }}
        >
          Escalas · Digitación · Afinador · Metrónomo
        </div>
      </div>
    ),
    { ...size }
  );
}
