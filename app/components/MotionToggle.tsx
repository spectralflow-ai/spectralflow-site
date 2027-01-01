"use client";

import { usePathname } from "next/navigation";
import { langOf } from "../lib/i18n";

/** Small pause and play control for a motion that loops (WCAG 2.2.2), drawn like the hero's. */
export default function MotionToggle({
  paused,
  onToggle,
  subject,
  className = "",
}: {
  paused: boolean;
  onToggle: () => void;
  /** What moves, read after the action so that several controls stay distinct. */
  subject?: string;
  className?: string;
}) {
  const fr = langOf(usePathname()) === "fr";
  const action = fr
    ? paused
      ? "Reprendre l’animation"
      : "Mettre l’animation en pause"
    : paused
      ? "Play the animation"
      : "Pause the animation";
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={subject ? `${action}${fr ? "\u00A0: " : ": "}${subject}` : action}
      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 motion-reduce:hidden print:hidden ${className}`}
    >
      <svg width="11" height="11" viewBox="0 0 12 12" aria-hidden focusable="false">
        {paused ? (
          <path d="M3 1.6v8.8L10.2 6z" fill="currentColor" />
        ) : (
          <path d="M2.4 1.6h2.4v8.8H2.4zM7.2 1.6h2.4v8.8H7.2z" fill="currentColor" />
        )}
      </svg>
    </button>
  );
}
