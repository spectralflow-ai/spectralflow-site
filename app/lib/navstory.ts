/**
 * The navigation story, as one drawing in four states: a magnetic relief, a
 * vehicle that crosses it, and under the map the reading it takes along the way.
 *
 *   0 Sense   the vehicle reads the relief below it
 *   1 Reject  its own magnetic field is taken out of the reading
 *   2 Match   the reading is laid on the map, and the drifting position corrected
 *   3 Bound   every position carries its error bound
 *
 * Everything is computed from one synthetic relief: the curve under the map is
 * the value of that relief under the track, at the same abscissa. It is an
 * illustration and is labelled so; no measurement and no real map is drawn.
 *
 * Pure functions, no framework: NavStory.tsx calls them on a canvas.
 */

export type Palette = {
  ground: string;
  ink: string;
  secondary: string;
  muted: string;
  line: string;
  accent: string;
  /** The accent at zero opacity, for gradients. */
  accentClear: string;
  /** Tone of the shaded relief, as r, g, b, and its strongest opacity. */
  shade: [number, number, number];
  light: [number, number, number];
  shadeMax: number;
  lightMax: number;
  /** Opacity of the contour lines: every line, then one line in four. */
  contour: [number, number];
};

export type Rect = { x: number; y: number; w: number; h: number };
export type Pt = { x: number; y: number };

/* ----- Small mathematics --------------------------------------------- */

export const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (t: number) => {
  const x = clamp(t);
  return x * x * (3 - 2 * x);
};
/** 0 before a, 1 after b, smooth in between. */
export const ramp = (t: number, a: number, b: number) => smooth((t - a) / (b - a));

function makeNoise(seed: number) {
  const perm = new Uint8Array(512);
  const base = Array.from({ length: 256 }, (_, i) => i);
  let s = seed >>> 0;
  const rnd = () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [base[i], base[j]] = [base[j], base[i]];
  }
  for (let i = 0; i < 512; i++) perm[i] = base[i & 255];
  const grad = (h: number, x: number, y: number) => {
    const a = (h / 256) * Math.PI * 2;
    return Math.cos(a) * x + Math.sin(a) * y;
  };
  const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
  return (x: number, y: number) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const xf = x - xi;
    const yf = y - yi;
    const X = xi & 255;
    const Y = yi & 255;
    const u = fade(xf);
    const v = fade(yf);
    const aa = perm[perm[X] + Y];
    const ab = perm[perm[X] + ((Y + 1) & 255)];
    const ba = perm[perm[(X + 1) & 255] + Y];
    const bb = perm[perm[(X + 1) & 255] + ((Y + 1) & 255)];
    return mix(
      mix(grad(aa, xf, yf), grad(ba, xf - 1, yf), u),
      mix(grad(ab, xf, yf - 1), grad(bb, xf - 1, yf - 1), u),
      v
    );
  };
}

/* ----- The relief ------------------------------------------------------ */

const noise = makeNoise(20260402);

/** Value of the synthetic relief, about -1 to 1. Coordinates in map heights. */
export function field(x: number, y: number): number {
  const wx = noise(x * 1.35 + 11.3, y * 1.35 + 4.1);
  const wy = noise(x * 1.35 + 3.7, y * 1.35 + 17.9);
  const u = x * 1.75 + 0.95 * wx;
  const v = y * 1.75 + 0.95 * wy;
  const n =
    noise(u + 2.2, v + 8.4) + 0.5 * noise(u * 2.1 + 31.7, v * 2.1 + 5.3) + 0.2 * noise(u * 4.3 + 7.9, v * 4.3 + 23.1);
  return n * 1.35;
}

export type Relief = {
  aspect: number;
  cols: number;
  rows: number;
  /** Contour segments in map coordinates (0 to 1 on each side): x1 y1 x2 y2. */
  minor: Float32Array;
  major: Float32Array;
  values: Float32Array;
};

const LEVEL_STEP = 0.085;

/** Any height function can be drawn; by default, the synthetic magnetic relief above. */
export function buildRelief(aspect: number, rows = 150, height: (x: number, y: number) => number = field): Relief {
  const cols = Math.round(rows * aspect);
  const values = new Float32Array((cols + 1) * (rows + 1));
  for (let j = 0; j <= rows; j++) {
    for (let i = 0; i <= cols; i++) {
      values[j * (cols + 1) + i] = height((i / cols) * aspect, j / rows);
    }
  }
  const minor: number[] = [];
  const major: number[] = [];
  const at = (i: number, j: number) => values[j * (cols + 1) + i];
  for (let k = -14; k <= 14; k++) {
    const level = (k + 0.5) * LEVEL_STEP;
    const out = k % 4 === 0 ? major : minor;
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const a = at(i, j) - level;
        const b = at(i + 1, j) - level;
        const c = at(i + 1, j + 1) - level;
        const d = at(i, j + 1) - level;
        const pts: number[] = [];
        if (a < 0 !== b < 0) pts.push(i + a / (a - b), j);
        if (b < 0 !== c < 0) pts.push(i + 1, j + b / (b - c));
        if (d < 0 !== c < 0) pts.push(i + d / (d - c), j + 1);
        if (a < 0 !== d < 0) pts.push(i, j + a / (a - d));
        for (let p = 0; p + 3 < pts.length; p += 4) {
          out.push(pts[p] / cols, pts[p + 1] / rows, pts[p + 2] / cols, pts[p + 3] / rows);
        }
      }
    }
  }
  return { aspect, cols, rows, values, minor: new Float32Array(minor), major: new Float32Array(major) };
}

/** The shaded relief as an image, one pixel per cell, lit from the top left. */
export function shadeImage(relief: Relief, pal: Palette): { data: Uint8ClampedArray; w: number; h: number } {
  const { cols, rows, values } = relief;
  const data = new Uint8ClampedArray(cols * rows * 4);
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const v = values[j * (cols + 1) + i];
      const gx = values[j * (cols + 1) + i + 1] - v;
      const gy = values[(j + 1) * (cols + 1) + i] - v;
      // slope towards the light, in map heights
      const s = clamp((gx + gy) * rows * 0.16, -1, 1);
      const o = (j * cols + i) * 4;
      const lit = s < 0;
      const tone = lit ? pal.light : pal.shade;
      data[o] = tone[0];
      data[o + 1] = tone[1];
      data[o + 2] = tone[2];
      data[o + 3] = 255 * Math.abs(s) * (lit ? pal.lightMax : pal.shadeMax);
    }
  }
  return { data, w: cols, h: rows };
}

/* ----- The track ------------------------------------------------------- */

/** The true route, left to right, in map coordinates. */
const ROUTE: Pt[] = [
  { x: -0.16, y: 0.82 },
  { x: -0.02, y: 0.72 },
  { x: 0.17, y: 0.5 },
  { x: 0.36, y: 0.34 },
  { x: 0.55, y: 0.45 },
  { x: 0.73, y: 0.62 },
  { x: 0.9, y: 0.46 },
  { x: 1.04, y: 0.27 },
  { x: 1.2, y: 0.2 },
];

/** Position on the route for an abscissa between 0 and 1 (Catmull-Rom). */
export function route(x: number): Pt {
  let k = 1;
  while (k < ROUTE.length - 3 && ROUTE[k + 1].x < x) k++;
  const [p0, p1, p2, p3] = [ROUTE[k - 1], ROUTE[k], ROUTE[k + 1], ROUTE[k + 2]];
  const t = clamp((x - p1.x) / (p2.x - p1.x));
  const t2 = t * t;
  const t3 = t2 * t;
  const m1 = ((p2.y - p0.y) / (p2.x - p0.x)) * (p2.x - p1.x);
  const m2 = ((p3.y - p1.y) / (p3.x - p1.x)) * (p2.x - p1.x);
  const y =
    (2 * t3 - 3 * t2 + 1) * p1.y + (t3 - 2 * t2 + t) * m1 + (-2 * t3 + 3 * t2) * p2.y + (t3 - t2) * m2;
  return { x, y };
}

/** Where the magnetic fixes fall along the route. */
export const FIXES = [0.3, 0.62, 0.86];
const FIX_SPAN = 0.035;

/** Last fix before x, and how far that fix has been applied (0 to 1). */
function sinceFix(x: number): { from: number; applied: number } {
  let from = 0;
  let applied = 1;
  for (const f of FIXES) {
    if (x >= f) {
      from = f;
      applied = ramp(x, f, f + FIX_SPAN);
    }
  }
  return { from, applied };
}

const driftAt = (d: number) => 0.52 * Math.pow(Math.max(0, d), 1.25);

/** Gap between the position kept by the inertial unit, corrected at each fix, and the route. */
export function gap(x: number): number {
  const { from, applied } = sinceFix(x);
  const idx = FIXES.indexOf(from);
  const now = driftAt(x - from);
  if (applied >= 1) return now;
  const prev = idx > 0 ? FIXES[idx - 1] : 0;
  return mix(driftAt(x - prev), now, applied);
}

/** Radius of the error bound: always wider than the gap, tightened at each fix. */
export function bound(x: number): number {
  const { from, applied } = sinceFix(x);
  const idx = FIXES.indexOf(from);
  const r = (d: number) => 0.034 + 0.64 * Math.pow(Math.max(0, d), 1.15);
  if (applied >= 1) return r(x - from);
  const prev = idx > 0 ? FIXES[idx - 1] : 0;
  return mix(r(x - prev), r(x - from), applied);
}

/** Gap of the bounded estimate: it wanders, and always stays well inside the bound. */
const wandering = (x: number) => 0.5 * bound(x) * Math.sin(x * 21 + 0.6) * (0.75 + 0.25 * Math.sin(x * 47));
/** Map heights to the height of the curve, for the bound and the gap alike. */
const BOUND_TO_TRACE = 3.1;

/* ----- The reading ----------------------------------------------------- */

/** The relief under a point of the map, brought to 0..1. */
function readingAt(p: Pt, aspect: number): number {
  return clamp(0.5 + field(p.x * aspect, p.y) * 0.62, 0.03, 0.97);
}

/** What the vehicle adds to its own reading: motors, currents, equipment switched on and off. */
function ownField(x: number): number {
  const hum = 0.062 * Math.sin(x * 420) + 0.04 * Math.sin(x * 733 + 1.1) + 0.03 * Math.sin(x * 1190 + 0.4);
  const step = 0.1 * (ramp(x, 0.235, 0.24) - ramp(x, 0.37, 0.375)) - 0.085 * (ramp(x, 0.61, 0.615) - ramp(x, 0.7, 0.705));
  return hum + step;
}

/* ----- The drawing ------------------------------------------------------ */

export type Frame = {
  /** Abscissa of the vehicle, 0 to 1 across the map. */
  x: number;
  /** Strength of each of the four states, 0 to 1. */
  weights: [number, number, number, number];
  /** Opacity of everything that moves, for the start and the end of a pass. */
  live: number;
  /** How far the vehicle's own field has been silenced, 0 to 1; follows x when left out. */
  quiet?: number;
};

export type Stage = {
  ctx: CanvasRenderingContext2D;
  pal: Palette;
  relief: Relief;
  /** The shaded relief, already on a small canvas; null while it is not ready. */
  shade: CanvasImageSource | null;
  map: Rect;
  /** Where the reading is drawn; give it no height to draw the map alone. */
  trace: Rect;
  /** 1 for the page; larger for a film frame. */
  scale: number;
  radius: number;
};

const toMap = (r: Rect, p: Pt): Pt => ({ x: r.x + p.x * r.w, y: r.y + p.y * r.h });

function roundRect(ctx: CanvasRenderingContext2D, r: Rect, radius: number) {
  ctx.beginPath();
  ctx.roundRect(r.x, r.y, r.w, r.h, radius);
}

function segments(ctx: CanvasRenderingContext2D, r: Rect, seg: Float32Array) {
  ctx.beginPath();
  for (let i = 0; i < seg.length; i += 4) {
    ctx.moveTo(r.x + seg[i] * r.w, r.y + seg[i + 1] * r.h);
    ctx.lineTo(r.x + seg[i + 2] * r.w, r.y + seg[i + 3] * r.h);
  }
}

/** The map itself: ground, shaded relief, contour lines. Costly: draw it once and keep it. */
export function drawMap(s: Stage) {
  const { ctx, pal, map, relief, scale } = s;
  ctx.save();
  roundRect(ctx, map, s.radius);
  ctx.clip();
  ctx.fillStyle = pal.ground;
  ctx.fillRect(map.x, map.y, map.w, map.h);
  if (s.shade) {
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(s.shade, map.x, map.y, map.w, map.h);
  }
  ctx.strokeStyle = pal.ink;
  ctx.lineCap = "round";
  ctx.lineWidth = 0.7 * scale;
  ctx.globalAlpha = pal.contour[0];
  segments(ctx, map, relief.minor);
  ctx.stroke();
  ctx.lineWidth = 1 * scale;
  ctx.globalAlpha = pal.contour[1];
  segments(ctx, map, relief.major);
  ctx.stroke();
  ctx.restore();
}

function polyline(ctx: CanvasRenderingContext2D, a: number, b: number, at: (x: number) => Pt, step = 0.004) {
  ctx.beginPath();
  let first = true;
  for (let x = a; x < b; x += step) {
    const p = at(x);
    if (first) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
    first = false;
  }
  if (b > a) {
    const p = at(b);
    if (first) ctx.moveTo(p.x, p.y);
    ctx.lineTo(p.x, p.y);
  }
}

/** The moving part: call it on top of the map at each frame. */
export function drawFrame(s: Stage, f: Frame) {
  const { ctx, pal, map, trace, relief, scale: k } = s;
  const [sense, reject, match, bounded] = f.weights;
  const A = relief.aspect;
  const x = f.x;
  const live = f.live;
  const truth = route(x);
  const v = toMap(map, truth);
  // direction of travel, on screen
  const ahead = toMap(map, route(x + 0.012));
  const angle = Math.atan2(ahead.y - v.y, ahead.x - v.x);
  // the gap is carried perpendicular to the route, in map heights
  const offset = (px: number, g: number): Pt => {
    const a = route(px - 0.006);
    const b = route(px + 0.006);
    const dx = (b.x - a.x) * map.w;
    const dy = (b.y - a.y) * map.h;
    const n = Math.hypot(dx, dy) || 1;
    const q = toMap(map, route(px));
    return { x: q.x + (-dy / n) * g * map.h, y: q.y + (dx / n) * g * map.h };
  };
  const back = (p: Pt): Pt => ({ x: (p.x - map.x) / map.w, y: (p.y - map.y) / map.h });

  /* --- on the map --- */
  ctx.save();
  roundRect(ctx, map, s.radius);
  ctx.clip();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // the relief lights up around the vehicle: this is what it reads
  const glow = Math.max(sense, 0.55 * reject, 0.45 * match) * live;
  if (glow > 0.01) {
    const R = 0.3 * map.h;
    const g = ctx.createRadialGradient(v.x, v.y, 0, v.x, v.y, R);
    g.addColorStop(0, pal.accent);
    g.addColorStop(1, pal.accentClear);
    ctx.save();
    ctx.beginPath();
    ctx.arc(v.x, v.y, R, 0, Math.PI * 2);
    ctx.clip();
    ctx.globalAlpha = 0.85 * glow;
    ctx.strokeStyle = g;
    ctx.lineWidth = 1.15 * k;
    segments(ctx, map, relief.minor);
    ctx.stroke();
    segments(ctx, map, relief.major);
    ctx.stroke();
    ctx.restore();
  }

  // the route still to come, then the route done
  ctx.strokeStyle = pal.ink;
  ctx.globalAlpha = 0.28;
  ctx.lineWidth = 1.1 * k;
  ctx.setLineDash([1.5 * k, 5 * k]);
  polyline(ctx, x, 1.02, (q) => toMap(map, route(q)));
  ctx.stroke();
  ctx.setLineDash([]);
  const alone = Math.max(match, bounded);
  ctx.globalAlpha = live * mix(0.95, 0.35, alone);
  ctx.strokeStyle = alone > 0.5 ? pal.ink : pal.accent;
  ctx.lineWidth = mix(2, 1.25, alone) * k;
  polyline(ctx, 0, x, (q) => toMap(map, route(q)));
  ctx.stroke();

  // the vehicle's own field: rings that wobble around it, then go quiet
  if (reject > 0.01) {
    const quiet = f.quiet ?? ramp((x + 0.16) % 0.3, 0.12, 0.24);
    for (let i = 0; i < 3; i++) {
      const r = (17 + i * 13) * k * mix(1, 0.6, quiet);
      ctx.beginPath();
      for (let a = 0; a <= 64; a++) {
        const th = (a / 64) * Math.PI * 2;
        const w = 1 + 0.13 * Math.sin(th * 5 + x * 190 + i * 1.7) + 0.07 * Math.sin(th * 9 - x * 260 + i);
        const px = v.x + Math.cos(th) * r * w;
        const py = v.y + Math.sin(th) * r * w;
        if (a) ctx.lineTo(px, py);
        else ctx.moveTo(px, py);
      }
      ctx.closePath();
      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = 1.3 * k;
      ctx.globalAlpha = live * reject * (0.8 - i * 0.2) * (1 - 0.9 * quiet);
      ctx.stroke();
    }
  }

  // the position the inertial unit keeps, pulled back at each fix
  const est = offset(x, gap(x));
  if (match > 0.01) {
    ctx.globalAlpha = live * match * 0.9;
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 2 * k;
    polyline(ctx, 0, x, (q) => offset(q, gap(q)));
    ctx.stroke();
    // the candidate tracks tried around the estimate, just before a fix
    const next = FIXES.find((q) => q > x - FIX_SPAN) ?? 2;
    const hunt = ramp(x, next - 0.1, next - 0.03) * (1 - ramp(x, next, next + FIX_SPAN));
    if (hunt > 0.01) {
      ctx.lineWidth = 1 * k;
      for (let c = -3; c <= 3; c++) {
        ctx.globalAlpha = live * match * hunt * 0.38;
        ctx.strokeStyle = pal.ink;
        polyline(ctx, Math.max(0, x - 0.13), x, (q) => offset(q, gap(x) * 0.5 + c * 0.032));
        ctx.stroke();
      }
    }
  }

  if (bounded > 0.01) {
    const wander = offset(x, wandering(x));
    ctx.globalAlpha = live * bounded * 0.75;
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 1.6 * k;
    polyline(ctx, 0, x, (q) => offset(q, wandering(q)));
    ctx.stroke();
    const r = bound(x) * map.h;
    ctx.beginPath();
    ctx.arc(wander.x, wander.y, r, 0, Math.PI * 2);
    ctx.globalAlpha = live * bounded * 0.1;
    ctx.fillStyle = pal.accent;
    ctx.fill();
    ctx.globalAlpha = live * bounded;
    ctx.lineWidth = 1.6 * k;
    ctx.setLineDash([5 * k, 5 * k]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.arc(wander.x, wander.y, 4.5 * k, 0, Math.PI * 2);
    ctx.fill();
  }

  // a fix: one ring that opens and fades
  for (const q of FIXES) {
    const a = ramp(x, q, q + 0.05);
    if (a > 0 && a < 1 && match + bounded > 0.01) {
      const p = toMap(map, route(q + FIX_SPAN * 0.5));
      ctx.beginPath();
      ctx.arc(p.x, p.y, mix(5, 26, a) * k, 0, Math.PI * 2);
      ctx.globalAlpha = live * Math.max(match, bounded) * (1 - a) * 0.8;
      ctx.strokeStyle = pal.accent;
      ctx.lineWidth = 1.4 * k;
      ctx.stroke();
    }
  }

  // the vehicle: an arrowhead on the true route
  const veh = { x: mix(v.x, est.x, match), y: mix(v.y, est.y, match) };
  if (bounded < 0.99) {
    ctx.globalAlpha = live * (1 - bounded);
    ctx.save();
    ctx.translate(veh.x, veh.y);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(9 * k, 0);
    ctx.lineTo(-6 * k, 5.6 * k);
    ctx.lineTo(-3 * k, 0);
    ctx.lineTo(-6 * k, -5.6 * k);
    ctx.closePath();
    ctx.fillStyle = pal.accent;
    ctx.fill();
    ctx.restore();
  }
  // the true position, a small open ring, once the estimate is shown apart
  if (alone > 0.01) {
    ctx.globalAlpha = live * alone * 0.85;
    ctx.beginPath();
    ctx.arc(v.x, v.y, 3.4 * k, 0, Math.PI * 2);
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 1.4 * k;
    ctx.stroke();
  }
  ctx.restore();

  /* --- the reading, under the map, at the same abscissa --- */
  if (trace.h <= 0) return;
  const ty = (val: number) => trace.y + trace.h * (1 - val);
  const tx = (q: number) => map.x + q * map.w;
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // the thread from the vehicle to its reading
  const from = { x: v.x, y: mix(veh.y, v.y, bounded) };
  ctx.globalAlpha = live * 0.5;
  ctx.strokeStyle = pal.accent;
  ctx.lineWidth = 1 * k;
  ctx.setLineDash([2 * k, 4 * k]);
  ctx.beginPath();
  ctx.moveTo(v.x, from.y + 10 * k);
  ctx.lineTo(v.x, trace.y + trace.h);
  ctx.stroke();
  ctx.setLineDash([]);

  // base line
  ctx.globalAlpha = 1;
  ctx.strokeStyle = pal.line;
  ctx.lineWidth = 1 * k;
  ctx.beginPath();
  ctx.moveTo(map.x, trace.y + trace.h);
  ctx.lineTo(map.x + map.w, trace.y + trace.h);
  ctx.stroke();

  const clean = (q: number): Pt => ({ x: tx(q), y: ty(readingAt(route(q), A)) });
  const raw = (q: number): Pt => ({ x: tx(q), y: ty(clamp(readingAt(route(q), A) + ownField(q), 0.01, 0.99)) });

  if (reject > 0.01) {
    ctx.globalAlpha = live * reject * 0.5;
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 1 * k;
    polyline(ctx, 0, x, raw, 0.0011);
    ctx.stroke();
  }
  const readings = 1 - bounded;
  if (readings > 0.01) {
    // while the vehicle's field is being rejected, the clean curve follows a little behind
    const end = mix(x, Math.max(0, x - 0.055), reject);
    ctx.globalAlpha = live * readings;
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 2 * k;
    polyline(ctx, 0, end, clean);
    ctx.stroke();
  }
  if (match > 0.01) {
    // what the map says along the estimated track: apart before a fix, on the reading after it
    ctx.globalAlpha = live * match * 0.75;
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 1.3 * k;
    ctx.setLineDash([5 * k, 4 * k]);
    polyline(ctx, 0, x, (q) => ({ x: tx(q), y: ty(readingAt(back(offset(q, gap(q))), A)) }));
    ctx.stroke();
    ctx.setLineDash([]);
  }
  if (bounded > 0.01) {
    const top = (q: number) => ty(clamp(bound(q) * BOUND_TO_TRACE, 0, 0.98));
    ctx.beginPath();
    ctx.moveTo(tx(0), trace.y + trace.h);
    for (let q = 0; q < x; q += 0.004) ctx.lineTo(tx(q), top(q));
    ctx.lineTo(tx(x), top(x));
    ctx.lineTo(tx(x), trace.y + trace.h);
    ctx.closePath();
    ctx.globalAlpha = live * bounded * 0.12;
    ctx.fillStyle = pal.accent;
    ctx.fill();
    ctx.globalAlpha = live * bounded;
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 2 * k;
    ctx.setLineDash([5 * k, 5 * k]);
    polyline(ctx, 0, x, (q) => ({ x: tx(q), y: top(q) }));
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = live * bounded * 0.7;
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 1.3 * k;
    polyline(ctx, 0, x, (q) => ({ x: tx(q), y: ty(Math.abs(wandering(q)) * BOUND_TO_TRACE) }));
    ctx.stroke();
  }
  // the reading of this instant
  if (readings > 0.01) {
    const end = mix(x, Math.max(0, x - 0.055), reject);
    const p = clean(end);
    ctx.globalAlpha = live * readings;
    ctx.fillStyle = pal.accent;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 3.6 * k, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
