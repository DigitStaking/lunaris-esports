import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          background: "linear-gradient(180deg, #070809 0%, #0d1014 100%)",
          color: "white",
          fontFamily: "Arial, sans-serif",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at top left, rgba(213,24,42,0.22), transparent 32%), radial-gradient(circle at bottom right, rgba(255,255,255,0.06), transparent 28%)",
          }}
        />

        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "42px 42px",
            opacity: 0.15,
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 28,
            padding: "32px 48px",
            border: "1px solid rgba(255,255,255,0.08)",
            background: "rgba(255,255,255,0.03)",
            boxShadow: "0 0 60px rgba(0,0,0,0.35)",
          }}
        >
          <img
            src="https://lunarisesports.com/images/logo/lunaris-logo.png"
            width={120}
            height={120}
            alt="Lunaris Esports"
            style={{
              objectFit: "contain",
            }}
          />

          <div
            style={{
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                fontSize: 64,
                fontWeight: 900,
                letterSpacing: 6,
                textTransform: "uppercase",
                lineHeight: 1,
              }}
            >
              Lunaris
            </div>

            <div
              style={{
                marginTop: 12,
                fontSize: 30,
                letterSpacing: 12,
                textTransform: "uppercase",
                color: "#d8d8d8",
              }}
            >
              Esports
            </div>

            <div
              style={{
                marginTop: 26,
                fontSize: 24,
                color: "#d5182a",
                textTransform: "uppercase",
                letterSpacing: 4,
              }}
            >
              Competitive esports organization
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}