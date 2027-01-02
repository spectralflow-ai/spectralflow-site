import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "../../components/Reveal";
import { Body, Eyebrow, H2, Lead, PageHeader, Prose } from "../../components/kit";
import { rolesOpen } from "../../lib/careers";
import { CONTACT_EMAIL } from "../../lib/contact";
import { BRAND } from "../../lib/facts";
import { shareImage } from "../../lib/share-image";
import { languages } from "../../lib/i18n";

// The list of roles follows their closing date (app/lib/careers.ts).
export const revalidate = 21600;

/** Made by app/og/[lang]/[card]/route.tsx. */
const CARD = shareImage("en", "careers", "Careers at Spectral Flow: measure the first prototype, shape the next one.");
const PAGE_PATH = "/careers";
const DESCRIPTION =
  "Join Spectral Flow, a French company designing diamond quantum sensors, as it goes from a first prototype to a product. Open roles and how we recruit.";

export const metadata: Metadata = {
  title: "Careers",
  description: DESCRIPTION,
  alternates: { canonical: PAGE_PATH, languages: languages(PAGE_PATH) },
  openGraph: {
    images: [CARD],
    title: `Careers · ${BRAND}`,
    description: DESCRIPTION,
    url: PAGE_PATH,
    siteName: BRAND,
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    images: [CARD],
    card: "summary_large_image",
    title: `Careers · ${BRAND}`,
    description: DESCRIPTION,
  },
};

/* ----- Roles: the facts of each offer, word for word ---------------- */

const ROLES: { href: string; kind: string; title: string; text: string; facts: [string, string][] }[] = [
  {
    href: "/careers/research-scientist",
    kind: "Permanent position",
    title: "Research Scientist, Diamond Quantum Sensors",
    text: "Lead the measurements on our first prototype, find out what limits it, and define the next generation.",
    facts: [
      ["Start", "April 2027"],
      ["Location", "French Riviera or, to begin with, a laboratory near you; partly remote"],
      ["Salary", "€45,000 to €55,000 gross per year"],
    ],
  },
  {
    href: "/careers/industrialisation",
    kind: "40-day assignment",
    title: "Industrialisation Engineer, Quantum Sensors",
    text: "Work out how to design the sensor and its factory together, in Europe.",
    facts: [
      ["When", "May to July 2027"],
      ["Location", "Remote, with visits to manufacturers"],
      ["Pay", "€550 per day, excluding VAT"],
      ["Next step", "Salaried position, subject to results and funding"],
    ],
  },
];

/* ----- The problems behind the roles ---------------------------------- */

const QUESTIONS = [
  "On a moving vehicle, which noise sets the limit first: the laser, the microwaves, the electronics, the diamond or the vehicle itself?",
  "How do you compare two magnetometers fairly, under the same conditions?",
  "What should the next generation of the sensor improve first, and what can it do without?",
  "Starting from a blank page, how should this sensor and its factory be designed together, in Europe?",
];

/* ----- What you would join ------------------------------------------- */

const JOIN = [
  {
    t: "A prototype to measure",
    d: "Our first mobile prototype has been designed and is being assembled. Its first measurements are planned for the first half of 2027.",
  },
  {
    t: "A European project",
    d: "It was selected in December 2026 and its grant agreement is being prepared. Our first public funding is secured.",
  },
  {
    t: "Laboratories to work with",
    d: "We work with research laboratories in Europe on diamond growth, nanofabrication, photonics and spin physics.",
  },
  {
    t: "Room to decide",
    d: "You would be among the very first people to join, and work directly with the founder. Your results would shape what comes next.",
  },
];

const PROCESS = [
  {
    t: "You write to us",
    d: "Your CV, one piece of work you are proud of, and a few lines about a difficult problem you solved.",
  },
  { t: "A first call", d: "Twenty minutes by video with Alexandre Papa, founder." },
  {
    t: "A technical discussion",
    d: "About one of your own projects. Choose one you know well, including what went wrong.",
  },
  { t: "A visit", d: "Under a confidentiality agreement, to see the prototype and talk about the work." },
];

export default function CareersPage() {
  const open = rolesOpen();
  return (
    <main>
      <PageHeader
        eyebrow="Careers"
        title={<>Measure the first prototype. Shape the next one.</>}
        intro={
          open
            ? "Our first mobile prototype is being assembled, and its first measurements are planned for the first half of 2027. Two roles are open: one to measure it, one to work out how the sensor will be made in Europe."
            : "Our first mobile prototype is being assembled, and its first measurements are planned for the first half of 2027. No role is open at the moment. We read every message we receive."
        }
      />

      {open && (
        <Prose id="roles">
          <Reveal>
            <Eyebrow>Open roles</Eyebrow>
            <H2 className="mb-10">Two roles, until 24 January 2027.</H2>
          </Reveal>
          <ul>
            {ROLES.map((r) => (
              <Reveal key={r.href} as="li">
                <div className="hairline py-10 md:py-12 grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-8 lg:gap-16">
                  <div>
                    <p className="figure-label is-plain mb-3">{r.kind}</p>
                    <h3
                      className="display text-2xl md:text-3xl font-semibold tracking-tight mb-4"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {r.title}
                    </h3>
                    <p className="text-[17px] leading-7 max-w-lg mb-7" style={{ color: "var(--text-secondary)" }}>
                      {r.text}
                    </p>
                    <Link href={r.href} className="btn-primary" aria-label={`Read the description: ${r.title}`}>
                      Read the description <span aria-hidden>→</span>
                    </Link>
                  </div>
                  <dl className="self-start">
                    {r.facts.map(([label, value]) => (
                      <div key={label} className="grid grid-cols-[6.5rem_1fr] gap-4 py-3 hairline">
                        <dt className="text-[15px] leading-6" style={{ color: "var(--muted)" }}>
                          {label}
                        </dt>
                        <dd className="text-[15px] leading-6 font-medium" style={{ color: "var(--text-primary)" }}>
                          {value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>
            ))}
          </ul>
        </Prose>
      )}

      <Prose id="questions">
        <Reveal>
          <Eyebrow>The work itself</Eyebrow>
          <H2 className="mb-10 md:mb-12">The questions you would work on.</H2>
        </Reveal>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-16">
          {QUESTIONS.map((q, i) => (
            <Reveal key={q} as="li" delay={(i % 2) * 80}>
              <p
                className="hairline py-7 md:py-9 text-xl md:text-[1.4rem] leading-snug font-medium tracking-tight text-pretty"
                style={{ color: "var(--text-primary)" }}
              >
                {q}
              </p>
            </Reveal>
          ))}
        </ul>
      </Prose>

      <Prose id="join">
        <Reveal>
          <Eyebrow>What you would join</Eyebrow>
          <H2 className="max-w-3xl mb-12">A young company whose first instrument is being assembled.</H2>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16">
          {JOIN.map((p, i) => (
            <Reveal key={p.t} delay={(i % 2) * 80}>
              <div className="hairline py-7">
                <h3 className="text-xl font-semibold display mb-2" style={{ color: "var(--text-primary)" }}>
                  {p.t}
                </h3>
                <Body className="max-w-md">{p.d}</Body>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="flex flex-wrap gap-x-8 gap-y-3 mt-8">
            <Link href="/technology" className="textlink">
              The technology <span aria-hidden>→</span>
            </Link>
            <Link href="/company#where-we-stand" className="textlink">
              Where we stand <span aria-hidden>→</span>
            </Link>
          </div>
        </Reveal>
      </Prose>

      <Prose id="process">
        <Reveal>
          <Eyebrow>How we recruit</Eyebrow>
          <H2 className="mb-4">Four steps, and a reply to everyone.</H2>
          {open && (
            <Lead className="max-w-2xl">For the roles above, we decide by <span className="whitespace-nowrap">mid-February</span> 2027.</Lead>
          )}
        </Reveal>
        <ol className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PROCESS.map((p, i) => (
            <Reveal key={p.t} as="li" delay={i * 70}>
              <p className="display text-4xl font-semibold mb-4" style={{ color: "var(--accent)" }} aria-hidden>
                {i + 1}
              </p>
              <h3 className="font-semibold mb-1.5" style={{ color: "var(--text-primary)" }}>
                {p.t}
              </h3>
              <Body>{p.d}</Body>
            </Reveal>
          ))}
        </ol>
      </Prose>

      <Prose id="write">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-8 lg:gap-16 items-end">
            <div>
              <Eyebrow>Students and researchers</Eyebrow>
              <H2 className="mb-5">Working in a related field? Write to us.</H2>
              <Body className="max-w-xl">
                We also welcome applications for internships, and from researchers and postdocs whose work is
                close to ours: diamond growth and nanofabrication, spin physics, photonics and magnetic
                navigation. We use your data only to consider your application:{" "}
                <Link
                  href="/privacy"
                  className="underline underline-offset-4 decoration-[var(--border-strong)] hover:decoration-current"
                >
                  your rights
                </Link>
                .
              </Body>
            </div>
            <div className="lg:justify-self-end">
              <a href={`mailto:${CONTACT_EMAIL}`} className="btn-ghost">
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>
        </Reveal>
      </Prose>
    </main>
  );
}
