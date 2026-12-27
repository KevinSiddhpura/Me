import { ImageResponse } from "next/og";
import { PROJECTS } from "@/lib/content";

export const alt = "Kevin Siddhpura. I build things that actually work.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          backgroundColor: "#eef1ed",
          color: "#10170f",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", position: "relative" }}>
          {PROJECTS.slice(0, 6).map((p) => (
            <div key={p.id} style={{ width: 128, height: 128, borderRadius: 30, marginRight: 56, backgroundColor: p.color, display: "flex" }} />
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 120, letterSpacing: -5, lineHeight: 1, display: "flex" }}>Kevin Siddhpura</div>
          <div style={{ fontSize: 38, marginTop: 28, display: "flex" }}>I build things that actually work.</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
