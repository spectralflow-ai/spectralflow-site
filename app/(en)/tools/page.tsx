import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "../../components/Reveal";
import { Prose, Eyebrow, H2, Lead, Body, PageHeader } from "../../components/kit";
import { CTA_DATASHEET, CTA_SIMULATION } from "../../lib/contact";
import { languages } from "../../lib/i18n";
import { BRAND, FACTS_AS_OF, STAGE_LINE, SHARE_IMAGE } from "../../lib/facts";

const DESCRIPTION = `${BRAND}'s tools: free mission demos in the browser, computed in simulation, expert simulation sessions and the model-derived datasheet.`;

/** The stage, dated: it goes stale, so it always carries its date. */
const STAGE_DATED = `As of ${FACTS_AS_OF}, ${STAGE_LINE.charAt(0).toLowerCase()}${STAGE_LINE.slice(1)}`;

export const metadata: Metadata = {
  title: "Tools",
  description: DESCRIPTION,
  alternates: { canonical: "/tools", languages: languages("/tools") },
  openGraph: {
    images: [SHARE_IMAGE],
    title: `Tools · ${BRAND}`,
    description: DESCRIPTION,
    url: "/tools",
    siteName: BRAND,
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    images: [SHARE_IMAGE.url],
    card: "summary_large_image",
    title: `Tools · ${BRAND}`,
    description: DESCRIPTION,
  },
};

const RUNGS = [
  {
    k: "Try it · free",
    title: "The Instrument",
    body: "Our public mission demos, computed in simulation, in your browser and with no account. Fly a full mission where satellites cannot help, attack the instrument, one attack per flight, and see how it responds. Every figure is labelled model-derived.",
    cta: { href: "/instrument", label: "Fly the Instrument" },
  },
  {
    k: "Talk to us",
    title: "Expert simulation session",
    body: "A guided session on our full engineering simulation, once an agreement is signed: the sensor model, the navigation filter and the design targets, walked through with us. For partners and technical evaluators who need to go past the public layer.",
    cta: { href: CTA_SIMULATION, label: "Request an expert session" },
  },
];

export default function Tools() {
  return (
    <main>
      <PageHeader
        eyebrow="Tools"
        title={
          <>
            Design it in software.
            <br className="hidden md:block" /> Fly it in the browser.
          </>
        }
        intro={`We design the sensor in software first. There are two ways in: free mission demos in the browser, and expert simulation sessions with us. Every figure in both is model-derived. ${STAGE_DATED}`}
      />

      <Prose>
        <div className="flex flex-col gap-4">
          {RUNGS.map((r, i) => (
            <Reveal key={r.title} delay={i * 90}>
              <div className="card p-7 md:p-9 grid grid-cols-1 md:grid-cols-[8rem_1fr] lg:grid-cols-[9rem_minmax(0,1fr)_16rem] gap-5 md:gap-x-10 items-start">
                <p className="eyebrow">{r.k}</p>
                <div>
                  <h2 className="text-xl font-semibold display mb-3" style={{ color: "var(--text-primary)" }}>
                    {r.title}
                  </h2>
                  <Body>{r.body}</Body>
                </div>
                <div className="md:col-start-2 lg:col-start-3">
                  <Link href={r.cta.href} className="btn-primary whitespace-nowrap lg:w-full">
                    {r.cta.label} <span aria-hidden>→</span>
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Prose>

      {/* The simulation, in one paragraph */}
      <Prose>
        <Reveal>
          <Eyebrow>Simulation first</Eyebrow>
          <H2 className="max-w-3xl mb-6">The sensor, simulated before it is made.</H2>
          <Lead className="max-w-3xl">
            Our simulation models how long the spins in the diamond stay coherent, and what that means
            for magnetic sensitivity. Its validation register covers more than a hundred published
            results; quantitative validation covers those whose experimental conditions are documented
            well enough, and the list is available on request. The simulation is still to be
            calibrated against our own hardware. It is useful in relative terms: it lets us compare
            designs before anything is fabricated.
          </Lead>
        </Reveal>
      </Prose>

      {/* CTA */}
      <Prose>
        <Reveal>
          <H2 className="max-w-2xl mb-6">Evaluating the technology?</H2>
          <Lead className="max-w-2xl mb-9">
            Start with the Instrument, then ask for the model-derived datasheet or an expert
            simulation session.
          </Lead>
          <div className="flex flex-col sm:flex-row gap-3.5">
            <Link href={CTA_DATASHEET} className="btn-primary">
              Request the model-derived datasheet <span aria-hidden>→</span>
            </Link>
            <Link href="/contact" className="btn-ghost">
              Get in touch <span aria-hidden>→</span>
            </Link>
          </div>
        </Reveal>
      </Prose>
    </main>
  );
}
