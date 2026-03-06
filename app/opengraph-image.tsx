import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Jun Gu | 合同会社KoS";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #09090b 0%, #18181b 50%, #09090b 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui, sans-serif",
          position: "relative",
        }}
      >
        {/* Gradient orbs */}
        <div
          style={{
            position: "absolute",
            top: "10%",
            left: "15%",
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(99,102,241,0.3) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "15%",
            right: "20%",
            width: 250,
            height: 250,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(34,211,238,0.2) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />

        {/* Logo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 64,
            height: 64,
            borderRadius: 16,
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            marginBottom: 32,
            fontSize: 28,
            fontWeight: 800,
            color: "white",
          }}
        >
          K
        </div>

        {/* Name */}
        <div
          style={{
            fontSize: 72,
            fontWeight: 800,
            background: "linear-gradient(135deg, #f0f4ff 0%, #818cf8 50%, #22d3ee 100%)",
            backgroundClip: "text",
            color: "transparent",
            lineHeight: 1.1,
            marginBottom: 16,
          }}
        >
          Jun Gu
        </div>

        {/* Company */}
        <div
          style={{
            fontSize: 24,
            color: "#71717a",
            marginBottom: 24,
            letterSpacing: "0.1em",
          }}
        >
          KoS LLC
        </div>

        {/* Tagline */}
        <div
          style={{
            fontSize: 36,
            fontWeight: 700,
            color: "#fafafa",
            display: "flex",
            gap: 12,
          }}
        >
          <span>Ship fast.</span>
          <span
            style={{
              background: "linear-gradient(135deg, #6366f1, #8b5cf6, #f472b6)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Solve real problems.
          </span>
        </div>

        {/* URL */}
        <div
          style={{
            position: "absolute",
            bottom: 40,
            fontSize: 20,
            color: "#52525b",
          }}
        >
          dokos.dev
        </div>
      </div>
    ),
    { ...size }
  );
}
