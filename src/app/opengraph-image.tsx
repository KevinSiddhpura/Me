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
          backgroundColor: "#141415",
          color: "#ededed",
          fontFamily: "monospace",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
          <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#3fb950", display: "flex" }} />
          <div style={{ fontSize: 28, color: "#85858b", display: "flex" }}>Mission control</div>
        </div>
        <div style={{ fontSize: 72, fontWeight: 500, display: "flex" }}>
          <span style={{ color: "#3fb950", marginRight: 24 }}>$</span>
          <span>Kevin Siddhpura</span>
        </div>
        <div style={{ fontSize: 28, color: "#a1a1a6", marginTop: 20, display: "flex" }}>
          Developer · Builder · Creator
        </div>
      </div>
    ),
    { ...size }
  );
}
