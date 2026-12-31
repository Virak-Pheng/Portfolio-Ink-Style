/**
 * The brush engine from the Ink portfolio design. It turns a few points into a rough,
 * tapering stroke with split bristles, returned as SVG markup that paints itself in.
 *
 * Randomness is seeded, so a drawing looks the same on every visit.
 */

/** x, y and an optional pressure (1 = full width). */
export type Point = [x: number, y: number, pressure?: number];

export type StrokeOptions = {
  /** Thickness at the start and end of the stroke, 0 to 1. */
  s?: number;
  e?: number;
  /** How much the bristles split. */
  dry?: number;
  /** Fill colour. */
  c?: string;
  /** Seconds the stroke takes to paint. */
  t?: number;
  /** Pause before the next stroke starts. */
  gap?: number;
  /** Edge roughness. */
  ro?: number;
};

export const INK_RED = "#e3170f";
const TAU = Math.PI * 2;
const xy = (p: readonly number[]) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
const pressure = (p: Point) => p[2] ?? 1;

/** Catmull-Rom spline through the points, sampled about every `step` units. */
function sampleCurve(points: Point[], step: number): [number, number, number][] {
  const out: [number, number, number][] = [];
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[Math.max(0, i - 1)];
    const b = points[i];
    const c = points[i + 1];
    const d = points[Math.min(points.length - 1, i + 2)];
    const n = Math.max(3, Math.round(Math.hypot(c[0] - b[0], c[1] - b[1]) / step));
    for (let j = 0; j < n; j++) {
      const t = j / n;
      const at = (k: 0 | 1) =>
        0.5 *
        (2 * b[k] +
          (c[k] - a[k]) * t +
          (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t +
          (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t);
      out.push([at(0), at(1), pressure(b) * (1 - t) + pressure(c) * t]);
    }
  }
  const last = points[points.length - 1];
  out.push([last[0], last[1], pressure(last)]);
  return out;
}

export function createBrush(idPrefix: string, seed: number) {
  let state = seed;
  let nextId = 0;
  let clock = 0.15;
  const rnd = () => (state = (state * 16807) % 2147483647) / 2147483647;

  function stroke(points: Point[], width: number, options: StrokeOptions = {}): string {
    const { s = 0.35, e = 0, dry = 0.5, c = "#fff", t = 0.5, gap = 0.09, ro = 0.1 } = options;
    const path = sampleCurve(points, 7);
    const n = path.length;
    const left: [number, number][] = [];
    const right: [number, number][] = [];
    const normals: [number, number][] = [];
    let wobbleL = 0;
    let wobbleR = 0;
    let minX = 1e9;
    let minY = 1e9;
    let maxX = -1e9;
    let maxY = -1e9;

    const halfWidth = (i: number) => {
      const u = i / (n - 1);
      const start = Math.min(1, s + (1 - s) * Math.sqrt(u / 0.1));
      const end = u > 0.55 ? 1 - (1 - e) * ((u - 0.55) / 0.45) ** 1.9 : 1;
      return (width / 2) * path[i][2] * start * end;
    };

    for (let i = 0; i < n; i++) {
      const a = path[Math.max(0, i - 1)];
      const b = path[Math.min(n - 1, i + 1)];
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const nx = -(b[1] - a[1]) / len;
      const ny = (b[0] - a[0]) / len;
      normals.push([nx, ny]);
      wobbleL = wobbleL * 0.7 + (rnd() - 0.5) * ro;
      wobbleR = wobbleR * 0.7 + (rnd() - 0.5) * ro;
      const h = halfWidth(i);
      const l = h * (1 + wobbleL * 2) + (rnd() < 0.06 ? h * 0.12 : 0);
      const r = h * (1 + wobbleR * 2) + (rnd() < 0.06 ? h * 0.12 : 0);
      const [px, py] = path[i];
      left.push([px + nx * l, py + ny * l]);
      right.push([px - nx * r, py - ny * r]);
      minX = Math.min(minX, px - h * 1.8);
      minY = Math.min(minY, py - h * 1.8);
      maxX = Math.max(maxX, px + h * 1.8);
      maxY = Math.max(maxY, py + h * 1.8);
    }

    let d = `M${left.map(xy).join("L")}L${right.reverse().map(xy).join("L")}Z`;

    // Split bristles: thin gaps running along the stroke.
    const splits = Math.round((dry * width) / 6);
    for (let k = 0; k < splits; k++) {
      const offset = (rnd() * 2 - 1) * 0.86;
      const from = Math.floor(n * (0.3 + rnd() * 0.5));
      const to = Math.min(n - 1, from + Math.floor(n * (0.12 + rnd() * 0.34)));
      if (to - from < 4) continue;
      const near: [number, number][] = [];
      const far: [number, number][] = [];
      for (let i = from; i <= to; i++) {
        const h = halfWidth(i);
        const g =
          Math.sin(((i - from) / (to - from)) * Math.PI) *
          Math.min(2.6, width * 0.035) *
          (0.5 + rnd() * 0.7);
        const [nx, ny] = normals[i];
        near.push([path[i][0] + nx * (h * offset + g), path[i][1] + ny * (h * offset + g)]);
        far.push([path[i][0] + nx * (h * offset - g), path[i][1] + ny * (h * offset - g)]);
      }
      d += `M${near.map(xy).join("L")}L${far.reverse().map(xy).join("L")}Z`;
    }

    const at = clock;
    clock += gap;
    const id = `${idPrefix}${nextId++}`;
    const pad = width * 0.4;
    const spine = path.filter((_, i) => i % 3 === 0 || i === n - 1).map(xy).join("L");
    const maskWidth = width * 1.5 * Math.max(...points.map(pressure));
    // The mask is a thick line drawn along the spine; animating it paints the stroke.
    return (
      `<mask id="${id}" maskUnits="userSpaceOnUse" x="${(minX - pad).toFixed()}" y="${(minY - pad).toFixed()}" width="${(maxX - minX + pad * 2).toFixed()}" height="${(maxY - minY + pad * 2).toFixed()}">` +
      `<path class="rv" pathLength="1" d="M${spine}" stroke-width="${maskWidth.toFixed(1)}" style="--w:${at.toFixed(2)}s;--t:${t}s"/></mask>` +
      `<path mask="url(#${id})" fill-rule="evenodd" fill="${c}" d="${d}"/>`
    );
  }

  /** A line left empty inside the ink. */
  const cut = (points: Point[], width: number, options?: StrokeOptions) =>
    stroke(points, width, { c: "#000", dry: 0, ...options });

  /** A filled shape that appears at once. */
  function dab(d: string, fill = "#fff", gap = 0.05) {
    const at = clock;
    clock += gap;
    return `<path class="dab" d="${d}" fill="${fill}" style="--w:${at.toFixed(2)}s"/>`;
  }

  /** Outline of a rough round drop. */
  function drop(x: number, y: number, r: number) {
    let d = "";
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * TAU;
      const q = r * (0.8 + rnd() * 0.42);
      d += `${i ? "L" : "M"}${xy([x + Math.cos(a) * q, y + Math.sin(a) * q])}`;
    }
    return `${d}Z`;
  }

  function splat(x: number, y: number, size: number, count: number, ax = 1, ay = 1) {
    let d = "";
    for (let i = 0; i < count; i++) {
      const a = rnd() * TAU;
      const q = size * (0.2 + rnd() * rnd() * 1.5);
      const r = Math.max(1.2, size * 0.075 * rnd() * rnd() * 2 + 1);
      d += drop(x + Math.cos(a) * q * ax, y + Math.sin(a) * q * ay, r);
    }
    return dab(d);
  }

  /** Outline of a polygon with torn edges. */
  function poly(points: Point[], jitter = 3) {
    let d = "";
    points.forEach((a, i) => {
      const b = points[(i + 1) % points.length];
      const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 14));
      for (let k = 0; k < n; k++) {
        const t = k / n;
        d += `${d ? "L" : "M"}${xy([
          a[0] + (b[0] - a[0]) * t + (rnd() - 0.5) * jitter,
          a[1] + (b[1] - a[1]) * t + (rnd() - 0.5) * jitter,
        ])}`;
      }
    });
    return `${d}Z`;
  }

  return {
    rnd,
    stroke,
    cut,
    dab,
    drop,
    splat,
    poly,
    /** Let the next strokes start earlier, so they overlap the previous ones. */
    rewind: (seconds: number) => void (clock -= seconds),
  };
}

export type Brush = ReturnType<typeof createBrush>;
export const repeat = (n: number, f: (i: number) => string) =>
  Array.from({ length: n }, (_, i) => f(i)).join("");
