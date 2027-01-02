"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A sequence from the mission demo, as it plays on the Instrument page: real
 * frames of the simulation, not a drawing. It is fetched and played when it
 * comes on screen, and stops when it leaves. A button lets the visitor stop it
 * (WCAG 2.2.2). Reduced motion or data saving: it waits for that button.
 * Small screens see the error panel alone, which stays readable there.
 */

const TEXT = {
  en: {
    label:
      "A sequence from the mission demo. Noise is injected into the flight: the instrument withholds several position fixes, marked with crosses, then accepts a fix again. The inertial-only error keeps growing.",
    caption:
      "A sequence from our mission demo. Grey dashes: the inertial unit alone. Blue line: with magnetic fixes. Dotted steps: the error bound, the only one of the three known in flight. Crosses: fixes the instrument withholds while noise is injected. A simulation on a synthetic map, model-derived.",
    play: "Play the sequence",
    pause: "Pause the sequence",
  },
  fr: {
    label:
      "Une séquence de la mission de démonstration. Un bruit est injecté dans le vol\u00A0: l’instrument retient plusieurs recalages, marqués d’une croix, puis en accepte un de nouveau. L’erreur de la seule centrale inertielle continue de croître.",
    caption:
      "Une séquence de notre mission de démonstration, en anglais. Tirets gris\u00A0: la centrale inertielle seule. Trait bleu\u00A0: avec les recalages magnétiques. Pointillés\u00A0: la borne d’erreur, la seule des trois connue en vol. Croix\u00A0: les recalages mis de côté pendant le bruit injecté. Simulation sur une carte synthétique, issue du modèle.",
    play: "Lancer la séquence",
    pause: "Mettre la séquence en pause",
  },
} as const;

export default function DemoClip({ lang = "en" }: { lang?: keyof typeof TEXT }) {
  const t = TEXT[lang];
  const ref = useRef<HTMLVideoElement>(null);
  // what the visitor asked for; until then, the page decides
  const asked = useRef<"play" | "pause" | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const still =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    let visible = false;
    const update = () => {
      const wanted = asked.current ? asked.current === "play" : !still;
      if (visible && !document.hidden && wanted) v.play().catch(() => undefined);
      else v.pause();
    };
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.intersectionRatio >= 0.35;
        update();
      },
      { threshold: [0, 0.35] }
    );
    io.observe(v);
    document.addEventListener("visibilitychange", update);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    asked.current = v.paused ? "play" : "pause";
    if (v.paused) v.play().catch(() => undefined);
    else v.pause();
  };

  return (
    <figure className="card overflow-hidden">
      <video
        ref={ref}
        className="block w-full h-auto max-sm:aspect-[1033/906] max-sm:object-cover max-sm:object-right"
        width={1920}
        height={906}
        src="/video/mission-demo.mp4"
        poster="/video/mission-demo.webp"
        preload="none"
        muted
        loop
        playsInline
        aria-label={t.label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <figcaption className="px-6 md:px-8 py-4 flex items-center justify-between gap-6 text-sm leading-6" style={{ color: "var(--muted)" }}>
        <span>{t.caption}</span>
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? t.pause : t.play}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--text-primary)] print:hidden"
        >
          <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden focusable="false">
            {playing ? (
              <path d="M2.4 1.6h2.4v8.8H2.4zM7.2 1.6h2.4v8.8H7.2z" fill="currentColor" />
            ) : (
              <path d="M3 1.6v8.8L10.2 6z" fill="currentColor" />
            )}
          </svg>
        </button>
      </figcaption>
    </figure>
  );
}
