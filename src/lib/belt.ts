/** A wheel the belt runs around. `turn` is 1 for clockwise, -1 for counter-clockwise. */
export type Wheel = { x: number; y: number; r: number; turn: 1 | -1 };

export type Belt = {
  path: string;
  length: number;
  /** The point `s` px along the belt, and the direction it runs there. Takes 0 to `length`. */
  at: (s: number) => { x: number; y: number; angle: number };
  /** How far along the belt the point closest to x, y is. */
  nearest: (x: number, y: number) => number;
};

/**
 * A closed belt that visits the wheels in order. Each straight
 * run is the common tangent of two neighbours: outer when both turn the same
 * way, crossing between them when they don't.
 */
export function makeBelt(wheels: Wheel[]): Belt {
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
  let length = 0;
  // Each wheel's arc, then the straight run to the next wheel. Working points
  // out from these is far cheaper than getPointAtLength on every frame.
  const parts: { from: number; at: (s: number) => { x: number; y: number; angle: number } }[] = [];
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

    parts.push({
      from: length,
      at: (s) => {
        const normal = into + (w.turn * s) / w.r;
        return { ...touch(w, normal), angle: normal + Math.PI / 2 };
      },
    });
    length += sweep * w.r;
    const next = touch(wheels[(i + 1) % n], out);
    const angle = Math.atan2(next.y - end.y, next.x - end.x);
    parts.push({
      from: length,
      at: (s) => ({ x: end.x + s * Math.cos(angle), y: end.y + s * Math.sin(angle), angle }),
    });
    length += Math.hypot(next.x - end.x, next.y - end.y);
  }

  const at = (s: number) => {
    let i = parts.length - 1;
    while (i > 0 && parts[i].from > s) i--;
    return parts[i].at(s - parts[i].from);
  };
  const nearest = (x: number, y: number) => {
    let best = 0;
    let least = Infinity;
    for (let s = 0; s < length; s += 4) {
      const p = at(s);
      const gap = Math.hypot(p.x - x, p.y - y);
      if (gap < least) [best, least] = [s, gap];
    }
    return best;
  };
  return { path: d + "Z", length, at, nearest };
}

/**
 * Wheel positions for a hero of the given size. On a phone the machine sits
 * above the text; on wider screens the belt runs all the way around it. `drive`
 * is the wheel the motor turns.
 */
export function layoutWheels(width: number, height: number, tiles: number): { wheels: Wheel[]; tile: number; drive: number } {
  const wheel = (x: number, y: number, r: number, turn: 1 | -1 = 1): Wheel => ({ x: x * width, y: y * height, r, turn });
  if (width < 760) {
    // Too narrow to show every tile without crowding. The belt runs off the
    // right edge instead, as long as it takes to keep the tiles well apart.
    const gap = Math.min(190, Math.max(110, width * 0.33));
    const tile = Math.round(Math.min(72, width * 0.135));
    const motor = wheel(0, 0.54, height * 0.275);
    motor.x = Math.max(width * 0.27, motor.r + tile * 0.6);
    const far = wheel(0, 0.54, height * 0.25);
    far.x = Math.max(width + far.r + gap / 2, motor.x + (tiles * gap - Math.PI * (motor.r + far.r)) / 2);
    const support = wheel(0.76, 0, height * 0.11);
    support.y = motor.y - motor.r + support.r - 10;
    return {
      tile,
      drive: 0,
      wheels: [motor, support, far, idler(far, motor, height * 0.07, (motor.x + far.x) / 2 - width * 0.62)],
    };
  }
  if (width < 900) {
    const u = Math.min(width * 0.16, height * 0.2);
    return {
      tile: Math.round(Math.min(72, width * 0.135)),
      drive: 0,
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
  const u = Math.min(width * 0.07, height * 0.12);
  const topLeft = wheel(0.125, 0.23, u * 1.05);
  const top = wheel(0.5, 0.14, u * 0.5);
  const topRight = wheel(0.87, 0.25, u * 1.25);
  const bottomRight = wheel(0.875, 0.8, u * 0.8);
  const bottom = wheel(0.38, 0.86, u * 0.5);
  const bottomLeft = wheel(0.13, 0.77, u * 1.1);
  return {
    tile: Math.round(Math.min(88, width * 0.06)),
    drive: 9,
    wheels: [
      topLeft,
      idler(topLeft, top, u * 0.36),
      top,
      idler(top, topRight, u * 0.32),
      topRight,
      idler(topRight, bottomRight, u * 0.4),
      bottomRight,
      idler(bottomRight, bottom, u * 0.36),
      bottom,
      bottomLeft,
      idler(bottomLeft, topLeft, u * 0.34),
    ],
  };
}

/**
 * A small wheel that presses the belt inward from outside, halfway between two
 * others or `shift` px further on. Placed from the belt's own line, so the belt
 * never loops around it.
 */
function idler(a: Wheel, b: Wheel, r: number, shift = 0): Wheel {
  const length = Math.hypot(b.x - a.x, b.y - a.y);
  // The side of a clockwise belt that faces away from the wheels.
  const nx = (b.y - a.y) / length;
  const ny = -(b.x - a.x) / length;
  const out = (a.r + b.r) / 2 + r - 12;
  return {
    x: (a.x + b.x) / 2 + nx * out + ((b.x - a.x) / length) * shift,
    y: (a.y + b.y) / 2 + ny * out + ((b.y - a.y) / length) * shift,
    r,
    turn: -1,
  };
}
