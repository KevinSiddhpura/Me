import { ImageResponse } from "next/og";
import { PROJECTS } from "@/lib/content";

export const alt = "Kevin Siddhpura. I love building things that actually work.";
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
          backgroundColor: "#edeff3",
          color: "#0f1222",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", position: "relative" }}>
          <div style={{ position: "absolute", left: -72, right: -72, top: 58, height: 12, backgroundColor: "#0f1222", display: "flex" }} />
          {PROJECTS.map((p) => (
            <div key={p.id} style={{ width: 128, height: 128, borderRadius: 30, marginRight: 56, backgroundColor: p.color, display: "flex" }} />
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 120, letterSpacing: -5, lineHeight: 1, display: "flex" }}>Kevin Siddhpura</div>
          <div style={{ fontSize: 38, marginTop: 28, display: "flex" }}>I love building things that actually work.</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
