"use client";

/**
 * Instrument: the mission chooser plus the flight deck. Reads ?profile=
 * for deep-linked audience sends; otherwise shows the neutral chooser.
 */
import { Suspense, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { PROFILES, PROFILE_ORDER, type ProfileKey } from "./profiles";

const FlightDeck = dynamic(() => import("./FlightDeck"), {
  ssr: false,
  loading: () => (
    <div
      className="card"
      style={{
        minHeight: "60vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <p className="figure-label">Preparing the mission</p>
    </div>
  ),
});

type Address = { q: string | null; live: boolean };

/**
 * Reads ?profile= and ?live=, and draws nothing. useSearchParams leaves out of
 * the served HTML whatever is rendered with it: kept apart, it leaves the
 * chooser in the page, which then neither jumps nor is drawn twice.
 */
function ReadAddress({ onRead }: { onRead: (a: Address) => void }) {
  const sp = useSearchParams();
  const q = sp.get("profile");
  // expert sessions: the mission is computed by the API instead of the files
  const live = sp.get("live") === "1";
  useEffect(() => onRead({ q, live }), [q, live, onRead]);
  return null;
}

/** The chooser, as served; a deep link opens its mission once the page is live. */
export default function Instrument() {
  const [address, setAddress] = useState<Address>({ q: null, live: false });
  return (
    <>
      <Suspense fallback={null}>
        <ReadAddress onRead={setAddress} />
      </Suspense>
      <InstrumentBody {...address} />
    </>
  );
}

function InstrumentBody({ q, live }: Address) {
  // the address is the state: back and forward move between missions
  const profile: ProfileKey | null =
    q === "defence" || q === "space" || q === "geo" ? q : null;
  // true once the visitor picks a mission here: the deck then takes focus
  const [chosen, setChosen] = useState(false);
  // back to the chooser: the keyboard focus lands on the first mission
  const chooserRef = useRef<HTMLDivElement>(null);
  const leaving = useRef(false);
  useEffect(() => {
    if (profile || !leaving.current) return;
    leaving.current = false;
    chooserRef.current?.querySelector("button")?.focus();
  }, [profile]);

  if (!profile) {
    return (
      <div>
        <h2
          className="figure-label"
          style={{ color: "var(--muted)", marginBottom: "1.5rem" }}
        >
          Choose your mission · the physics is the same, the story is yours
        </h2>
        <div
          ref={chooserRef}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
            gap: "1rem",
          }}
        >
          {PROFILE_ORDER.map((k) => {
            const p = PROFILES[k];
            return (
              <button
                key={k}
                className="card"
                onClick={() => {
                  setChosen(true);
                  const url = new URL(window.location.href);
                  url.searchParams.set("profile", k);
                  window.history.pushState(null, "", url);
                }}
                style={{
                  textAlign: "left",
                  padding: "1.6rem",
                  cursor: "pointer",
                }}
              >
                <span
                  className="figure-label block"
                  style={{ color: "var(--accent)" }}
                >
                  {p.chooserKicker}
                </span>
                <span
                  className="block"
                  style={{
                    fontSize: "1.4rem",
                    fontWeight: 600,
                    margin: "0.4rem 0 0.6rem",
                    color: "var(--text-primary)",
                  }}
                >
                  {p.chooserTitle}
                </span>
                <span
                  className="block"
                  style={{
                    color: "var(--text-secondary)",
                    fontSize: "0.92rem",
                    lineHeight: 1.55,
                  }}
                >
                  {p.chooserBody}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginBottom: "0.5rem",
          flexWrap: "wrap",
          gap: "0.5rem",
        }}
      >
        <p className="figure-label" style={{ color: "var(--muted)", margin: 0 }}>
          {PROFILES[profile].chooserTitle} · mission demo ·{" "}
          {live ? "computed live in simulation" : "computed in simulation"}
        </p>
        <button
          className="textlink"
          onClick={() => {
            const url = new URL(window.location.href);
            url.searchParams.delete("profile");
            leaving.current = true;
            window.history.pushState(null, "", url);
          }}
          style={{ background: "none", border: "none", cursor: "pointer" }}
        >
          <span>⇄</span>
          <span>Change mission</span>
        </button>
      </div>
      <FlightDeck key={profile} profile={profile} focusOnOpen={chosen} live={live} />
    </div>
  );
}
