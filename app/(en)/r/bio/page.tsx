import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "../../../components/Reveal";
import { Prose, Cinema, Eyebrow, H2, Lead, Body, PageHeader } from "../../../components/kit";
import { CONTACT_EMAIL, CTA_LAB } from "../../../lib/contact";
import { FACTS_AS_OF } from "../../../lib/facts";

// Unlisted leave-behind for research conversations (life sciences).
// Not in the nav, not in the sitemap, noindex. Reachable only by its URL / QR.
export const metadata: Metadata = {
  title: "Life sciences",
  description:
    "NV centres in diamond, read two ways in biology: molecular binding by surface NMR, and free-radical activity by relaxometry. A research direction we are developing. All figures model-derived.",
  robots: { index: false, follow: false },
};

/* Two small schematics, drawn in the house palette (ink strokes, one blue). */
function NmrGlyph() {
  return (
    <svg viewBox="0 0 220 96" role="img" aria-label="Shallow NV reading a fluorinated molecule on the diamond surface" style={{ width: "100%", height: "auto" }}>
      <line x1="12" y1="66" x2="208" y2="66" style={{ stroke: "var(--text-primary)" }} strokeWidth="1.5" />
      <polygon points="72,66 84,78 72,90 60,78" fill="none" style={{ stroke: "var(--text-primary)" }} strokeWidth="1.5" />
      <circle cx="72" cy="78" r="2.4" style={{ fill: "var(--accent)" }} />
      <circle cx="134" cy="32" r="10" fill="none" style={{ stroke: "var(--text-primary)" }} strokeWidth="1.5" />
      <text x="134" y="36" fontSize="10" textAnchor="middle" style={{ fill: "var(--text-primary)" }}>F</text>
      <line x1="134" y1="42" x2="86" y2="72" style={{ stroke: "var(--accent)" }} strokeWidth="1.4" strokeDasharray="3 3" />
      <path d="M152 24 q10 8 0 16" fill="none" style={{ stroke: "var(--accent)" }} strokeWidth="1.3" />
    </svg>
  );
}

function RelaxGlyph() {
  return (
    <svg viewBox="0 0 220 96" role="img" aria-label="A nanodiamond inside a cell, its T1 shortened by nearby radicals" style={{ width: "100%", height: "auto" }}>
      <circle cx="66" cy="48" r="40" fill="none" style={{ stroke: "var(--text-primary)" }} strokeWidth="1.5" />
      <polygon points="62,44 70,52 62,60 54,52" fill="none" style={{ stroke: "var(--text-primary)" }} strokeWidth="1.5" />
      <circle cx="62" cy="52" r="1.9" style={{ fill: "var(--accent)" }} />
      <circle cx="86" cy="30" r="2.2" style={{ fill: "var(--text-primary)" }} />
      <circle cx="46" cy="34" r="2.2" style={{ fill: "var(--text-primary)" }} />
      <circle cx="92" cy="62" r="2.2" style={{ fill: "var(--text-primary)" }} />
      <circle cx="44" cy="66" r="2.2" style={{ fill: "var(--text-primary)" }} />
      <line x1="126" y1="30" x2="126" y2="80" style={{ stroke: "var(--text-primary)" }} strokeWidth="1" />
      <line x1="126" y1="80" x2="206" y2="80" style={{ stroke: "var(--text-primary)" }} strokeWidth="1" />
      <path d="M126 30 C150 30 150 78 204 78" fill="none" style={{ stroke: "var(--accent)" }} strokeWidth="1.6" />
      <text x="168" y="24" fontSize="9" style={{ fill: "var(--muted)" }}>T1</text>
    </svg>
  );
}

const WINDOWS = [
  {
    tag: "Surface NMR",
    title: "Read a molecule bind",
    body: "A shallow NV reads the nuclear spins of a fluorinated molecule sitting on the surface. The aim is to follow binding and relaxation in mass-limited samples, where a conventional coil cannot reach. NV detection of nuclear spins has been demonstrated in the literature down to single proteins (Lovchinsky et al., Science, 2016).",
    label: "¹⁹F · surface · mass-limited",
    glyph: <NmrGlyph />,
  },
  {
    tag: "Intracellular relaxometry",
    title: "Follow free-radical activity",
    body: "A fluorescent nanodiamond inside a living cell has its spin relaxation time shortened by the magnetic noise of nearby radicals. This follows reactive-oxygen-species activity over time, without consuming a probe. The reading is a relative change near the sensor; it is not an absolute concentration.",
    label: "Free radicals · T1 · intracellular",
    glyph: <RelaxGlyph />,
  },
];

const LAYERS = [
  {
    tag: "The material",
    title: "A nanodiamond specified for coherence",
    body: "A passivated nanodiamond whose coherence targets come from our simulation, which is still to be calibrated and is useful in relative terms. Its validation register covers more than a hundred published results, and the list is available on request. A better sensing element lifts every measurement above it: the dynamic range of relaxometry, the molecular floor of surface NMR. Model-derived targets.",
  },
  {
    tag: "The readout",
    title: "An inference layer for noisy traces",
    body: "The hard part of relaxometry is pulling a reliable signal out of a noisy trace. Our estimation stack is designed to turn that trace into a reading with its uncertainty, and to flag a trace unlike those it was calibrated on.",
  },
  {
    tag: "The proof, in design",
    title: "An NV measurement of a binding constant",
    body: "We are designing a first experiment: the NV-NMR measurement of a fluorinated fragment’s dissociation constant on a protein, compared against the literature.",
  },
];

export default function BioLeaveBehind() {
  return (
    <main>
      <PageHeader
        eyebrow="Life sciences"
        title={
          <>
            Two quantum reads
            <br className="hidden md:block" /> of biology.
          </>
        }
        intro="NV centres, the defects in diamond at the heart of our navigation sensor, can also read biology, in two ways: one reads chemistry at a surface, the other follows free-radical activity inside a cell. This is a research direction, and we are looking for research partners."
      />

      {/* Two windows */}
      <Prose>
        <Reveal>
          <Eyebrow>One defect, two windows</Eyebrow>
          <H2 className="max-w-3xl mb-6">Molecular binding, and the noise of living cells.</H2>
          <Lead className="max-w-2xl mb-14">
            Two distinct measurements, the same defect in diamond. For each, we say what it can read and what
            it cannot.
          </Lead>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {WINDOWS.map((w, i) => (
            <Reveal key={w.tag} delay={i * 90}>
              <div className="card h-full p-6 md:p-8 flex flex-col gap-4">
                <p className="eyebrow">{w.tag}</p>
                <div className="plate p-4">{w.glyph}</div>
                <p className="text-xl font-semibold display" style={{ color: "var(--text-primary)" }}>
                  {w.title}
                </p>
                <Body>{w.body}</Body>
                <p className="figure-label mt-auto">{w.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={160}>
          <Body className="mt-8 max-w-2xl">
            Relaxometry senses magnetic noise near the sensor. That noise reflects radical activity;
            it is not a chemical assay.
          </Body>
        </Reveal>
      </Prose>

      {/* The opening : cinema band */}
      <Cinema>
        <Reveal>
          <Eyebrow>The opening</Eyebrow>
          <H2 className="max-w-3xl mb-6">A different kind of nanodiamond.</H2>
          <Lead className="max-w-2xl">
            Most published nanodiamond results use milled HPHT material. We are interested in
            nanodiamonds nanofabricated from CVD diamond, with an engineered surface.
          </Lead>
        </Reveal>
      </Cinema>

      {/* What we are developing */}
      <Prose>
        <Reveal>
          <Eyebrow>What we are developing</Eyebrow>
          <H2 className="max-w-3xl mb-6">Two layers, designed together.</H2>
          <Lead className="max-w-2xl mb-14">
            We bring the sensing element, the readout and an experiment that can be checked against
            the literature.
          </Lead>
        </Reveal>
        <div className="flex flex-col">
          {LAYERS.map((b, i) => (
            <Reveal key={b.tag} delay={i * 80}>
              <div className="hairline py-9 grid grid-cols-1 md:grid-cols-[0.9fr_1.4fr] gap-5 md:gap-12">
                <div>
                  <p className="eyebrow mb-2">{b.tag}</p>
                  <p className="text-xl font-semibold display" style={{ color: "var(--text-primary)" }}>
                    {b.title}
                  </p>
                </div>
                <div>
                  <Body>{b.body}</Body>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Prose>

      {/* Collaboration */}
      <Prose>
        <Reveal>
          <Eyebrow>Built with the research ecosystem</Eyebrow>
          <H2 className="max-w-3xl mb-6">We design; partners fabricate and measure.</H2>
          <Lead className="max-w-2xl mb-8">
            The strongest version of this is collaborative. We bring the simulation and the
            inference layer; academic partners in diamond fabrication, NV science and structural NMR
            bring the cleanroom, the surface chemistry and the biological ground truth. The result is
            a shared, publishable record and hardware measured in the laboratory. The recipes and
            the simulation stay ours; the science is joint.
          </Lead>
          <Link href={`${CTA_LAB}#message`} className="btn-primary">
            Talk to us about a bio collaboration <span>→</span>
          </Link>
          <p className="hidden print:block figure-label mt-6">
            spectralflow.ai/r/bio · {CONTACT_EMAIL}
          </p>
        </Reveal>
      </Prose>

      {/* Honest footer */}
      <section className="hairline">
        <div className="max-w-6xl mx-auto px-6 md:px-8 py-10">
          <p style={{ color: "var(--muted)", fontSize: "0.85rem", maxWidth: "42rem", lineHeight: 1.6 }}>
            As of {FACTS_AS_OF}, our first mobile prototype, for
            navigation, has been designed and is being assembled. The life-sciences
            work on this page is a research direction: every target here is model-derived, and what
            each method can read is taken from the published literature.
          </p>
        </div>
      </section>
    </main>
  );
}
