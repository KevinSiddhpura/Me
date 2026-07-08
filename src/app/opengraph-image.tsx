import { ImageResponse } from "next/og";

export const alt = "Kevin Siddhpura | Mission Control";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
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
          backgroundColor: "#0d1117",
          color: "#c9d1d9",
          fontFamily: "monospace",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
          <div style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: "#3fb950", display: "flex" }} />
          <div style={{ fontSize: 28, letterSpacing: 4, color: "#8b949e", display: "flex" }}>MISSION CONTROL</div>
        </div>
        <div style={{ fontSize: 72, fontWeight: 700, display: "flex" }}>
          <span>Kevin</span>
          <span style={{ color: "#58a6ff", marginLeft: 16 }}>Siddhpura</span>
        </div>
        <div style={{ fontSize: 28, color: "#8b949e", marginTop: 20, display: "flex" }}>
          Developer · Builder · Creator
        </div>
      </div>
    ),
    { ...size }
  );
}
