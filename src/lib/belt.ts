/** A wheel the belt runs around. `turn` is 1 for clockwise, -1 for counter-clockwise. */
export type Wheel = { x: number; y: number; r: number; turn: 1 | -1 };

/**
 * The SVG path of a closed belt that visits the wheels in order. Each straight
 * run is the common tangent of two neighbours: outer when both turn the same
 * way, crossing between them when they don't.
 */
export function beltPath(wheels: Wheel[]): string {
  const n = wheels.length;
  // Angle of the tangent's normal between wheel i and the next one.
  const normals = wheels.map((a, i) => {
    const b = wheels[(i + 1) % n];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const c = (a.turn * a.r - b.turn * b.r) / Math.hypot(dx, dy);
    return Math.atan2(dy, dx) - Math.acos(Math.min(1, Math.max(-1, c)));
  });
  const touch = (w: Wheel, normal: number) => ({
    x: w.x + w.turn * w.r * Math.cos(normal),
    y: w.y + w.turn * w.r * Math.sin(normal),
  });

  let d = "";
  for (let i = 0; i < n; i++) {
    const w = wheels[i];
    const into = normals[(i - 1 + n) % n];
    const out = normals[i];
    const start = touch(w, into);
    const end = touch(w, out);
    const full = Math.PI * 2;
    const sweep = (((out - into) * w.turn) % full + full) % full;
    d += `${i ? "L" : "M"}${start.x.toFixed(2)} ${start.y.toFixed(2)}`;
    d += `A${w.r} ${w.r} 0 ${sweep > Math.PI ? 1 : 0} ${w.turn === 1 ? 1 : 0} ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
  }
  return d + "Z";
}

/** Wheel positions for a hero of the given size. */
export function layoutWheels(width: number, height: number): { wheels: Wheel[]; tile: number } {
  const wheel = (x: number, y: number, r: number, turn: 1 | -1 = 1): Wheel => ({ x: x * width, y: y * height, r, turn });
  if (width < 700) {
    const u = Math.min(width * 0.16, height * 0.2);
    return {
      tile: Math.round(Math.min(58, width * 0.145)),
      wheels: [
        wheel(0.27, 0.4, u * 1.1),
        wheel(0.53, 0.3, u * 0.45, -1),
        wheel(0.77, 0.36, u * 0.8),
        wheel(0.78, 0.78, u * 0.7),
        wheel(0.45, 0.66, u * 0.45, -1),
        wheel(0.2, 0.83, u * 0.5),
      ],
    };
  }
  const u = Math.min(width * 0.1, height * 0.3);
  return {
    tile: Math.round(Math.min(92, width * 0.062)),
    wheels: [
      wheel(0.135, 0.44, u * 0.95),
      wheel(0.295, 0.3, u * 0.42, -1),
      wheel(0.45, 0.32, u * 0.62),
      wheel(0.64, 0.22, u * 0.36, -1),
      wheel(0.855, 0.45, u * 1.05),
      wheel(0.68, 0.84, u * 0.42),
      wheel(0.5, 0.76, u * 0.34, -1),
      wheel(0.29, 0.83, u * 0.48),
    ],
  };
}
