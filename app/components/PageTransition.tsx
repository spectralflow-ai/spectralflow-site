"use client";

/**
 * Page transitions : app-router template remounts on each navigation,
 * giving every page a quiet, confident entrance: fade + lift. The very
 * first document load renders plain (no hidden-at-SSR content, no LCP
 * cost); only client-side navigations animate. Plain CSS, so that the
 * animation library is not loaded by every page; the global rule of
 * globals.css removes the animation under prefers-reduced-motion.
 */

import { useEffect, useState, type ReactNode } from "react";

let navigated = false;

export default function Template({ children }: { children: ReactNode }) {
  // Decided once, when the page mounts: a later render never replays it.
  const [animate] = useState(() => navigated);

  useEffect(() => {
    navigated = true;
  }, []);

  return <div className={animate ? "page-in" : undefined}>{children}</div>;
}
