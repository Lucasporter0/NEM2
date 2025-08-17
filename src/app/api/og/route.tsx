
import { ImageResponse } from "next/og"

export const runtime = "edge"
export const alt = "Natural Edge Media"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#0f0e0e",
          color: "#F7F5F2",
          padding: "64px",
        }}
      >
        <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.1 }}>
          Natural Edge Media
        </div>
        <div style={{ marginTop: 16, fontSize: 28, opacity: 0.85 }}>
          Data-driven growth for sustainable brands.
        </div>
      </div>
    ),
    { ...size }
  )
}
