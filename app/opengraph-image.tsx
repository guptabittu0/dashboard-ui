// app/opengraph-image.tsx
// Generates the default OG image at /opengraph-image
// Used automatically by Next.js for all pages that don't have their own OG image

import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Nexus Admin — Free Next.js + shadcn/ui Dashboard";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0f0c1a 0%, #1a1030 50%, #0c1826 100%)",
          fontFamily: "system-ui, sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background orbs */}
        <div
          style={{
            position: "absolute",
            top: "-100px",
            left: "-100px",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background: "rgba(109, 40, 217, 0.15)",
            filter: "blur(80px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-80px",
            right: "-80px",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background: "rgba(14, 165, 233, 0.1)",
            filter: "blur(80px)",
          }}
        />

        {/* Grid pattern overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />

        {/* Logo + Badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "32px",
          }}
        >
          {/* Logo mark */}
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "12px",
              background: "linear-gradient(135deg, #7c3aed, #6366f1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
            }}
          >
            ✦
          </div>
          <span
            style={{
              fontSize: "28px",
              fontWeight: "700",
              color: "rgba(255,255,255,0.9)",
              letterSpacing: "-0.5px",
            }}
          >
            Nexus Admin
          </span>
          <div
            style={{
              background: "rgba(109, 40, 217, 0.3)",
              border: "1px solid rgba(109, 40, 217, 0.5)",
              borderRadius: "100px",
              padding: "4px 14px",
              fontSize: "14px",
              color: "#a78bfa",
              fontWeight: "600",
            }}
          >
            Free & Open Source
          </div>
        </div>

        {/* Main heading */}
        <h1
          style={{
            fontSize: "64px",
            fontWeight: "800",
            textAlign: "center",
            margin: "0 0 16px 0",
            lineHeight: "1.1",
            letterSpacing: "-2px",
            background: "linear-gradient(135deg, #ffffff 0%, #a78bfa 50%, #67e8f9 100%)",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          Premium Dashboard
          <br />
          UI Kit — Free
        </h1>

        {/* Subtitle */}
        <p
          style={{
            fontSize: "22px",
            color: "rgba(255,255,255,0.5)",
            textAlign: "center",
            margin: "0 0 40px 0",
            maxWidth: "700px",
          }}
        >
          Built with Next.js 16 · Tailwind CSS v4 · shadcn/ui
        </p>

        {/* Tech pills */}
        <div
          style={{
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {["30+ Pages", "6 Auth Variants", "Dark Mode", "TypeScript", "MIT License"].map(
            (tag) => (
              <div
                key={tag}
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "100px",
                  padding: "8px 20px",
                  fontSize: "16px",
                  color: "rgba(255,255,255,0.7)",
                  fontWeight: "500",
                }}
              >
                {tag}
              </div>
            )
          )}
        </div>

        {/* Bottom URL */}
        <p
          style={{
            position: "absolute",
            bottom: "28px",
            fontSize: "16px",
            color: "rgba(255,255,255,0.25)",
            letterSpacing: "0.5px",
          }}
        >
          nexus-admin.vercel.app
        </p>
      </div>
    ),
    { ...size }
  );
}
