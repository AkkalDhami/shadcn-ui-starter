import { ImageResponse } from "next/og"

import { siteConfig } from "@/lib/seo"

export const alt = `Components documentation | ${siteConfig.name}`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        color: "#fafafa",
        background:
          "radial-gradient(circle at 85% 15%, #27272a 0, #09090b 48%, #09090b 100%)",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 56,
            height: 56,
            borderRadius: 14,
            background: "#fafafa",
          }}
        >
          <svg width="34" height="34" viewBox="0 0 24 24" fill="#09090b">
            <path d="M22.219 11.784 11.784 22.219c-.407.407-.407 1.068 0 1.476.407.407 1.068.407 1.476 0L23.695 13.26c.407-.408.407-1.069 0-1.476-.408-.407-1.069-.407-1.476 0ZM20.132.305.305 20.132c-.407.407-.407 1.068 0 1.476.408.407 1.069.407 1.476 0L21.608 1.781c.407-.407.407-1.068 0-1.476-.408-.407-1.069-.407-1.476 0Z" />
          </svg>
        </div>
        <div style={{ display: "flex", fontSize: 30, fontWeight: 600 }}>
          {siteConfig.name}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div
          style={{
            display: "flex",
            maxWidth: 980,
            fontSize: 72,
            fontWeight: 700,
            letterSpacing: -3,
            lineHeight: 1.05,
          }}
        >
          Components
        </div>
        <div
          style={{
            display: "flex",
            maxWidth: 900,
            color: "#a1a1aa",
            fontSize: 30,
            lineHeight: 1.4,
          }}
        >
          Explore the components available in the library.
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          color: "#a1a1aa",
          fontSize: 22,
        }}
      >
        <div style={{ display: "flex" }}>Documentation</div>
        <div style={{ display: "flex" }}>{siteConfig.author.name}</div>
      </div>
    </div>,
    size
  )
}
