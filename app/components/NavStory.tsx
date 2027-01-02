"use client";

/**
 * NavStory: how it works, told by one drawing in four states.
 *
 * NavStory, for the home page. On wide screens the figure stays in place while
 * the four steps pass beside it: scrolling moves the vehicle along its route
 * and the drawing from one state to the next. On narrow screens each step has
 * its own figure, above its text.
 * StoryPlates, for the inner pages: the same four states side by side.
 *
 * Nothing plays on its own: the reader's scroll moves the drawing, so there is
 * nothing to pause. Reduced motion shows one still per step.
 * The drawing is synthetic and says so; see app/lib/navstory.ts.
 */

import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import {
  buildRelief,
  clamp,
  drawFrame,
  drawMap,
  mix,
  ramp,
  shadeImage,
  type Frame,
  type Palette,
  type Relief,
  type Stage,
} from "../lib/navstory";
import { Eyebrow, H2, Lead } from "./kit";

export type StoryStep = { n: string; t: string; d: string };
type Lang = "en" | "fr";
type Line = "reading" | "raw" | "map" | "bound" | "gap";

const WORDS: Record<Lang, { note: string; whole: string; keys: { line: Line; text: string }[][]; alts: string[] }> = {
  en: {
    note: "Illustration, not data.",
    whole:
      "Illustration in four states. A vehicle crosses a magnetic map and a curve under the map shows what it reads; its own magnetic field is taken out of the reading; the reading is matched to the map and the drifting position is pulled back; the position then travels inside a dashed disc, its error bound, which tightens at each fix.",
    keys: [
      [{ line: "reading", text: "magnetic reading" }],
      [
        { line: "raw", text: "raw reading" },
        { line: "reading", text: "cleaned reading" },
      ],
      [
        { line: "reading", text: "cleaned reading" },
        { line: "map", text: "what the map says" },
      ],
      [
        { line: "bound", text: "error bound" },
        { line: "gap", text: "actual error" },
      ],
    ],
    alts: [
      "Illustration: a vehicle crosses a magnetic map; the curve under the map shows what it reads along the way.",
      "Illustration: rings around the vehicle stand for its own magnetic field; under the map, a clean curve comes out of a noisy one.",
      "Illustration: the position kept on board has drifted from the true route and is pulled back when the reading matches the map.",
      "Illustration: the position travels inside a dashed disc, its error bound, which widens between fixes and tightens at each one.",
    ],
  },
  fr: {
    note: "Illustration, pas des données.",
    whole:
      "Illustration en quatre états. Un véhicule traverse une carte magnétique, et une courbe sous la carte montre ce qu’il lit\u202F; son propre champ magnétique est retiré de la mesure\u202F; la mesure est comparée à la carte et la position, qui dérivait, est ramenée\u202F; la position avance ensuite dans un disque en pointillés, sa borne d’erreur, qui se resserre à chaque recalage.",
    keys: [
      [{ line: "reading", text: "mesure magnétique" }],
      [
        { line: "raw", text: "mesure brute" },
        { line: "reading", text: "mesure nettoyée" },
      ],
      [
        { line: "reading", text: "mesure nettoyée" },
        { line: "map", text: "ce que dit la carte" },
      ],
      [
        { line: "bound", text: "borne d’erreur" },
        { line: "gap", text: "erreur réelle" },
      ],
    ],
    alts: [
      "Illustration\u00A0: un véhicule traverse une carte magnétique\u202F; la courbe sous la carte montre ce qu’il lit en chemin.",
      "Illustration\u00A0: des anneaux autour du véhicule figurent son propre champ magnétique\u202F; sous la carte, une courbe nette sort d’une courbe bruitée.",
      "Illustration\u00A0: la position tenue à bord s’est écartée de la route réelle\u202F; elle est ramenée quand la mesure correspond à la carte.",
      "Illustration\u00A0: la position avance dans un disque en pointillés, sa borne d’erreur, qui s’élargit entre deux recalages et se resserre à chacun.",
    ],
  },
};

/* ----- The drawing on its canvas --------------------------------------- */

// The porcelain tokens of globals.css: a canvas cannot read them by itself.
const PORCELAIN: Palette = {
  ground: "#F3F2EE",
  ink: "#0B0F1A",
  secondary: "#3F4654",
  muted: "#6A7180",
  line: "rgba(11,15,26,0.22)",
  accent: "#0B5FFF",
  accentClear: "rgba(11,95,255,0)",
  shade: [11, 15, 26],
  light: [255, 255, 255],
  shadeMax: 0.15,
  lightMax: 0.85,
  contour: [0.16, 0.34],
};

/** One relief per shape of figure, kept: building it is the only costly step. */
const reliefs = new Map<string, { relief: Relief; shade: HTMLCanvasElement }>();

function reliefFor(aspect: number, rows: number) {
  const key = `${aspect.toFixed(2)}/${rows}`;
  let hit = reliefs.get(key);
  if (!hit) {
    const relief = buildRelief(Number(aspect.toFixed(2)), rows);
    const image = shadeImage(relief, PORCELAIN);
    const shade = document.createElement("canvas");
    shade.width = image.w;
    shade.height = image.h;
    const pixels = new ImageData(image.w, image.h);
    pixels.data.set(image.data);
    shade.getContext("2d")?.putImageData(pixels, 0, 0);
    hit = { relief, shade };
    reliefs.set(key, hit);
  }
  return hit;
}

/** Prepares a canvas for its size on screen and returns how to paint a frame on it. */
function prepare(canvas: HTMLCanvasElement): ((f: Frame) => void) | null {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  const ctx = canvas.getContext("2d");
  if (!ctx || w < 40 || h < 40) return null;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const scale = clamp(w / 620, 0.72, 1.15);
  const traceH = Math.round(h * 0.2);
  const mapH = h - traceH - Math.round(18 * scale);
  const { relief, shade } = reliefFor(w / mapH, w > 480 ? 150 : 104);

  const base = document.createElement("canvas");
  base.width = canvas.width = Math.round(w * dpr);
  base.height = canvas.height = Math.round(h * dpr);
  const under = base.getContext("2d");
  if (!under) return null;
  const stage: Stage = {
    ctx: under,
    pal: PORCELAIN,
    relief,
    shade,
    map: { x: 0, y: 0, w, h: mapH },
    trace: { x: 0, y: h - traceH, w, h: traceH - 1 },
    scale,
    radius: 16,
  };
  under.scale(dpr, dpr);
  drawMap(stage);
  return (f) => {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(base, 0, 0);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawFrame({ ...stage, ctx }, f);
  };
}

const one = (i: number): Frame["weights"] => [+(i === 0), +(i === 1), +(i === 2), +(i === 3)];

/** The whole story, p from 0 to 1: one pass of the vehicle, four states that melt into each other. */
function storyFrame(p: number): Frame {
  // it stops short of the edge: the dashed disc is never cut
  const x = mix(0.1, 0.9, p);
  const s = p * 4;
  const into = (i: number) => (i === 0 ? 1 : ramp(s, i - 0.1, i + 0.1));
  const out = (i: number) => (i === 3 ? 0 : ramp(s, i + 0.9, i + 1.1));
  const weight = (i: number) => into(i) * (1 - out(i));
  return { x, weights: [weight(0), weight(1), weight(2), weight(3)], live: 1, quiet: ramp(x, 0.37, 0.46) };
}

/** Where the vehicle starts and stops when a state has a figure of its own. */
const SPANS: [number, number][] = [
  [0.12, 0.44],
  [0.3, 0.56],
  [0.44, 0.74],
  [0.6, 0.9],
];
/** One telling moment of each state, for reduced motion. */
const STILLS = [0.36, 0.41, 0.6, 0.84];

function stepFrame(i: number, q: number): Frame {
  const x = mix(SPANS[i][0], SPANS[i][1], q);
  return { x, weights: one(i), live: 1, quiet: ramp(x, 0.38, 0.48) };
}
const stillFrame = (i: number): Frame => ({ x: STILLS[i], weights: one(i), live: 1, quiet: 0.25 });

/**
 * Paints a canvas from the scroll position. `where` gives the target, 0 to 1;
 * the drawing glides to it, then rests until the next scroll.
 */
function useScrolledDrawing(
  ref: RefObject<HTMLCanvasElement | null>,
  where: () => number,
  frameAt: (p: number, still: boolean) => Frame
) {
  const now = useRef({ where, frameAt });
  useEffect(() => {
    now.current = { where, frameAt };
  });

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let paint: ReturnType<typeof prepare> = null;
    let raf = 0;
    let last = 0;
    let p = -1;
    let near = false;

    const step = (t: number) => {
      raf = 0;
      if (!paint) return;
      const target = now.current.where();
      if (p < 0 || reduced.matches) p = target;
      else p += (target - p) * (1 - Math.exp(-Math.min(64, t - last) / 110));
      if (Math.abs(target - p) < 0.0004) p = target;
      last = t;
      paint(now.current.frameAt(p, reduced.matches));
      if (p !== target) raf = requestAnimationFrame(step);
    };
    const wake = () => {
      if (!raf && near && paint) {
        last = performance.now();
        raf = requestAnimationFrame(step);
      }
    };
    const size = () => {
      // off screen: forget the old size, the next approach prepares the new one
      paint = near ? prepare(canvas) : null;
      wake();
    };

    const near1 = new IntersectionObserver(
      ([e]) => {
        near = e.isIntersecting;
        if (near && !paint) size();
        else wake();
      },
      { rootMargin: "50% 0px" }
    );
    near1.observe(canvas);
    const sized = new ResizeObserver(size);
    sized.observe(canvas);
    window.addEventListener("scroll", wake, { passive: true });
    reduced.addEventListener("change", wake);
    return () => {
      near1.disconnect();
      sized.disconnect();
      window.removeEventListener("scroll", wake);
      reduced.removeEventListener("change", wake);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref]);
}

/* ----- Legend ------------------------------------------------------------ */

function Sample({ line }: { line: Line }) {
  const blue = line === "reading" || line === "bound";
  return (
    <svg width="26" height="8" viewBox="0 0 26 8" aria-hidden className="shrink-0">
      <line
        x1="1"
        x2="25"
        y1="4"
        y2="4"
        stroke={blue ? "var(--accent)" : "var(--text-primary)"}
        strokeOpacity={line === "raw" ? 0.5 : 1}
        strokeWidth={blue ? 2 : 1.3}
        strokeDasharray={line === "map" || line === "bound" ? "5 4" : undefined}
        strokeLinecap="round"
      />
    </svg>
  );
}

function Keys({ lang, state, note }: { lang: Lang; state: number; note?: boolean }) {
  return (
    <div
      className="flex flex-wrap items-center gap-x-6 gap-y-1.5 mt-3 min-h-[1.5rem] text-[13px] leading-6"
      style={{ color: "var(--text-secondary)" }}
    >
      {WORDS[lang].keys[state].map((k) => (
        <span key={k.text} className="inline-flex items-center gap-2.5">
          <Sample line={k.line} />
          {k.text}
        </span>
      ))}
      {note && (
        <span className="ml-auto" style={{ color: "var(--muted)" }}>
          {WORDS[lang].note}
        </span>
      )}
    </div>
  );
}

/* ----- Figures ------------------------------------------------------------ */

/** The figure that stays in place beside the steps, on wide screens. */
function StoryFigure({
  lang,
  list,
  active,
}: {
  lang: Lang;
  list: RefObject<HTMLOListElement | null>;
  active: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useScrolledDrawing(
    ref,
    () => {
      const r = list.current?.getBoundingClientRect();
      return r ? clamp((window.innerHeight * 0.55 - r.top) / r.height) : 0;
    },
    (p, still) => (still ? stillFrame(Math.min(3, Math.floor(p * 4))) : storyFrame(p))
  );
  return (
    <figure>
      <canvas
        ref={ref}
        role="img"
        aria-label={WORDS[lang].whole}
        className="block w-full h-[min(37rem,calc(100svh-11.5rem))]"
      />
      <figcaption>
        <Keys lang={lang} state={active} note />
      </figcaption>
    </figure>
  );
}

/** One state on its own. */
function StepFigure({ lang, state, note }: { lang: Lang; state: number; note?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useScrolledDrawing(
    ref,
    () => {
      const r = ref.current?.getBoundingClientRect();
      const vh = window.innerHeight;
      return r ? clamp((vh * 0.92 - r.top) / (vh * 0.72)) : 0;
    },
    (q, still) => (still ? stillFrame(state) : stepFrame(state, q))
  );
  return (
    <figure>
      <canvas ref={ref} role="img" aria-label={WORDS[lang].alts[state]} className="block w-full aspect-[1/0.9]" />
      <figcaption>
        <Keys lang={lang} state={state} note={note} />
      </figcaption>
    </figure>
  );
}

/* ----- Sections ------------------------------------------------------------ */

export default function NavStory({
  lang = "en",
  eyebrow,
  title,
  lead,
  aside,
  steps,
}: {
  lang?: Lang;
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  /** Set on the right of the heading on wide screens, e.g. the film button. */
  aside?: ReactNode;
  steps: StoryStep[];
}) {
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  // the step at the reading line, for the legend and the numbers
  useEffect(() => {
    const items = list.current ? Array.from(list.current.children) : [];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(items.indexOf(e.target));
      },
      { rootMargin: "-55% 0px -44% 0px" }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div>
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <H2 className="max-w-2xl">{title}</H2>
          {lead && <Lead className="max-w-2xl mt-6">{lead}</Lead>}
        </div>
        {aside && <div className="shrink-0">{aside}</div>}
      </div>

      <div className="mt-12 lg:mt-14 lg:grid lg:grid-cols-[1.45fr_1fr] lg:gap-16">
        <div className="hidden lg:block">
          <div className="sticky top-24">
            <StoryFigure lang={lang} list={list} active={active} />
          </div>
        </div>
        <ol ref={list}>
          {steps.map((s, i) => (
            <li key={s.n} className="pb-14 last:pb-0 lg:pb-0 lg:min-h-[62vh] lg:flex lg:flex-col lg:justify-center">
              <div className="lg:hidden mb-7">
                <StepFigure lang={lang} state={i} note={i === 0} />
              </div>
              <p
                className="display text-4xl lg:text-5xl font-semibold mb-4 transition-colors duration-500 max-lg:!text-[color:var(--accent)]"
                style={{ color: i === active ? "var(--accent)" : "color-mix(in srgb, var(--text-primary) 46%, var(--background))" }}
                aria-hidden
              >
                {s.n}
              </p>
              <h3 className="text-2xl font-semibold display mb-3" style={{ color: "var(--text-primary)" }}>
                {s.t}
              </h3>
              <p className="text-[15px] leading-7 max-w-md" style={{ color: "var(--text-secondary)" }}>
                {s.d}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** The four states side by side, two by two. */
export function StoryPlates({
  lang = "en",
  eyebrow,
  title,
  lead,
  aside,
  steps,
}: {
  lang?: Lang;
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  aside?: ReactNode;
  steps: StoryStep[];
}) {
  return (
    <div>
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <H2 className="max-w-2xl">{title}</H2>
          {lead && <Lead className="max-w-2xl mt-6">{lead}</Lead>}
        </div>
        {aside && <div className="shrink-0">{aside}</div>}
      </div>
      <ol className="mt-12 lg:mt-14 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
        {steps.map((s, i) => (
          <li key={s.n}>
            <StepFigure lang={lang} state={i} note={i === 0} />
            <h3 className="text-xl font-semibold display mt-6 mb-2" style={{ color: "var(--text-primary)" }}>
              <span aria-hidden className="mr-3" style={{ color: "var(--accent)" }}>
                {s.n}
              </span>
              {s.t}
            </h3>
            <p className="text-[15px] leading-7 max-w-lg" style={{ color: "var(--text-secondary)" }}>
              {s.d}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
