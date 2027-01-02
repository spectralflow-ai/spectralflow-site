"use client";

/**
 * The one-minute film "How it works": a button that opens it in a dialog.
 * Nothing is fetched before the visitor asks for it. Portrait screens get the
 * portrait version. The film is silent and drawn by computer, from the same
 * relief as NavStory; its sentences are given as text under it.
 */

import { useEffect, useRef, useState } from "react";
import type { Lang } from "../lib/i18n";

const WORDS: Record<
  Lang,
  { open: string; length: string; title: string; close: string; inWords: string; note: string; lines: string[] }
> = {
  en: {
    open: "Watch the film",
    length: "1 min",
    title: "How it works, in one minute",
    close: "Close",
    inWords: "The film in words",
    note: "Silent film, drawn by computer on a synthetic map: an illustration, not data.",
    lines: [
      "Satellite navigation can be jammed, or faked. Without it, the position drifts, and the error keeps growing.",
      "The rocks below carry a magnetic signature. It changes from place to place, and magnetic surveys map it.",
      "We read it with atomic-scale defects in diamond. Green light in, red light out: the magnetic field moves the dips in the red glow.",
      "Motors, currents and steel add a field of their own. The instrument is designed to reject it on board.",
      "The reading is matched to the map, and the position is corrected.",
      "Every fix comes with its error bound: how wrong it can be, right now.",
    ],
  },
  fr: {
    open: "Voir le film",
    length: "1 min",
    title: "Le fonctionnement, en une minute",
    close: "Fermer",
    inWords: "Le film en mots",
    note: "Film muet, dessiné par ordinateur sur une carte synthétique\u00A0: une illustration, pas des données.",
    lines: [
      "La navigation par satellite peut être brouillée, ou leurrée. Sans elle, la position dérive, et l’erreur ne cesse de grandir.",
      "Les roches du sous-sol portent une signature magnétique. Elle change d’un endroit à l’autre, et des levés la cartographient.",
      "Nous la lisons avec des défauts du diamant à l’échelle de l’atome. Lumière verte, lueur rouge\u00A0: le champ magnétique déplace les creux de la lueur rouge.",
      "Moteurs, courants, acier\u00A0: le véhicule ajoute son propre champ. L’instrument est conçu pour le retirer de la mesure, à bord.",
      "La mesure est comparée à la carte, et la position est corrigée.",
      "Chaque recalage s’accompagne de sa borne d’erreur\u00A0: de combien il peut être faux, à cet instant.",
    ],
  },
};

const PORTRAIT = "(max-aspect-ratio: 1/1)";

export default function Film({ lang = "en" }: { lang?: Lang }) {
  const w = WORDS[lang];
  const dialog = useRef<HTMLDialogElement>(null);
  // null while the dialog is closed: the video exists only while it is open
  const [shown, setShown] = useState<{ tall: boolean; play: boolean } | null>(null);

  const open = () => {
    setShown({
      tall: window.matchMedia(PORTRAIT).matches,
      play: window.matchMedia("(prefers-reduced-motion: no-preference)").matches,
    });
    document.documentElement.style.overflow = "hidden";
    dialog.current?.showModal();
  };
  const closed = () => {
    document.documentElement.style.overflow = "";
    setShown(null);
  };

  // Back, or a link, can take the page away while the film is open: no close
  // event comes then, and the next page would stay locked.
  useEffect(
    () => () => {
      document.documentElement.style.overflow = "";
    },
    []
  );

  const file = `/film/how-it-works-${lang}${shown?.tall ? "-portrait" : ""}`;

  return (
    <>
      <button type="button" className="btn-ghost" onClick={open}>
        <svg width="11" height="12" viewBox="0 0 11 12" aria-hidden focusable="false">
          <path d="M1 1.2 L10 6 L1 10.8 Z" fill="var(--accent)" />
        </svg>
        {w.open}
        <span className="font-normal" style={{ color: "var(--muted)" }}>
          {w.length}
        </span>
      </button>

      <dialog
        ref={dialog}
        aria-label={w.title}
        className="film cinema"
        onClose={closed}
        // a click on the backdrop closes it, a click inside does not
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      >
        <div className="film-inner">
          <div className="flex items-center justify-between gap-6 mb-4">
            <p className="font-semibold text-[15px]">{w.title}</p>
            <button
              type="button"
              className="btn-ghost"
              style={{ padding: "0.45rem 1.1rem" }}
              onClick={() => dialog.current?.close()}
            >
              {w.close}
            </button>
          </div>
          {shown && (
            <video
              src={`${file}.mp4`}
              poster={`${file}.webp`}
              controls
              autoPlay={shown.play}
              playsInline
              width={shown.tall ? 1080 : 1920}
              height={shown.tall ? 1350 : 1080}
              className="film-video"
              style={{ aspectRatio: shown.tall ? "4 / 5" : "16 / 9" }}
            />
          )}
          <details className="mt-4 text-sm leading-6" style={{ color: "var(--text-secondary)" }}>
            <summary className="cursor-pointer w-fit">{w.inWords}</summary>
            <ol className="mt-3 flex flex-col gap-1.5 max-w-3xl">
              {w.lines.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ol>
          </details>
          <p className="mt-3 text-[13px] leading-5" style={{ color: "var(--muted)" }}>
            {w.note}
          </p>
        </div>
      </dialog>
    </>
  );
}
