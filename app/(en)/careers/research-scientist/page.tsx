import type { Metadata } from "next";
import { Prose, Eyebrow, H2, Lead, Body, PageHeader } from "../../../components/kit";
import { CONTACT_EMAIL } from "../../../lib/contact";
import { BRAND, FOUNDER, LEGAL_NAME, SHARE_IMAGE, SITE_URL } from "../../../lib/facts";
import { languages } from "../../../lib/i18n";

const EN_PATH = "/careers/research-scientist";
const PAGE_PATH = "/careers/research-scientist";
const TITLE = "Research scientist, diamond quantum sensors (F/M)";
const DESCRIPTION = "Permanent research position at Spectral Flow: develop, measure and compare room-temperature quantum sensors based on NV centres in diamond.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_PATH, languages: languages(EN_PATH) },
  openGraph: {
    images: [SHARE_IMAGE],
    title: `${TITLE} · ${BRAND}`,
    description: DESCRIPTION,
    url: PAGE_PATH,
    siteName: BRAND,
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    images: [SHARE_IMAGE.url],
    card: "summary_large_image",
    title: `${TITLE} · ${BRAND}`,
    description: DESCRIPTION,
  },
};

const STAND: [string, string][] = [
  ["What exists", "A first mobile prototype, designed and now being assembled; a simulation checked against more than a hundred published experimental results; partner research laboratories in Europe; first funding secured, and a European project won in December, with the grant agreement in preparation."],
  ["What does not exist yet", "A measurement on our own diamond."],
  ["The team", "A founder from business, and partner researchers in diamond growth, nanofabrication, photonics and spin physics. The first hires are planned for 2027. On measurement, your judgement will count from day one."],
];

const MISSIONS = [
  "Develop the sensor, from the laser to the measurement noise: first the prototype, then the next generation.",
  "Establish what it really measures, and how to compare it fairly with other sensors.",
  "Meet future users and turn what they need into measurement requirements.",
  "Publish when intellectual property allows it.",
];

const FIELDS = [
  "NV centres, spin physics or magnetic resonance",
  "Cold atoms, atomic vapours or optical magnetometry",
  "Lasers, photonics or low-noise detection",
  "Microwave electronics or signal processing",
];

const DETAILS: [string, string][] = [
  ["Contract", "Permanent contract (CDI), full time."],
  ["Start", "Between April and autumn 2027, depending on your schedule and the project's."],
  ["Salary", "€45,000 to €55,000 gross per year, depending on experience."],
  ["Place", "On the French Riviera and in our partner laboratories when you measure, remote when you analyse."],
  ["Daily work", "In English or French, with AI tools."],
  ["Access", "Some laboratories or projects require an authorisation, which we prepare with you."],
  ["Published", "4 January 2027"],
];

/** Read by job search engines. */
const JOB_JSONLD = {
  "@context": "https://schema.org",
  "@type": "JobPosting",
  title: TITLE,
  description: [DESCRIPTION, ...MISSIONS, ...FIELDS].map((p) => `<p>${p}</p>`).join(""),
  datePosted: "2027-01-04",
  employmentType: "FULL_TIME",
  hiringOrganization: { "@type": "Organization", name: LEGAL_NAME, sameAs: SITE_URL },
  jobLocation: {
    "@type": "Place",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Villefranche-sur-Mer",
      postalCode: "06230",
      addressCountry: "FR",
    },
  },
  baseSalary: {
    "@type": "MonetaryAmount",
    currency: "EUR",
    value: { "@type": "QuantitativeValue", minValue: 45000, maxValue: 55000, unitText: "YEAR" },
  },
};

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-6 py-3 hairline">
      <dt className="figure-label" style={{ textTransform: "none", letterSpacing: "0.04em" }}>
        {label}
      </dt>
      <dd className="text-[15px] leading-7" style={{ color: "var(--text-secondary)" }}>
        {children}
      </dd>
    </div>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul
      className="list-disc pl-5 max-w-3xl flex flex-col gap-2 text-[15px] leading-7"
      style={{ color: "var(--text-secondary)" }}
    >
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}

export default function ResearchScientist() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JOB_JSONLD).replace(/</g, "\\u003c") }}
      />
      <PageHeader eyebrow={"Careers"} title={TITLE} intro={"Shine green light on certain defects in a diamond and they answer in red. That red changes with the magnetic field. This is a quantum sensor, and it works at room temperature. After that, everything comes down to noise. We are looking for someone who wants to take it on."} />

      <Prose>
        <Lead className="max-w-3xl mb-12">{"Spectral Flow is designing sensors based on NV centres. We started with the most demanding use: finding your position without GPS by reading the Earth's magnetic field, from a vehicle that is itself a much stronger magnet than the signal you are after."}</Lead>
        <H2 className="mb-8">{"Where we stand."}</H2>
        <dl>
          {STAND.map(([label, text]) => (
            <Row key={label} label={label}>
              {text}
            </Row>
          ))}
        </dl>
      </Prose>

      <Prose>
        <H2 className="mb-8">{"What you will do."}</H2>
        <List items={MISSIONS} />
        <Body className="max-w-3xl mt-6">{"The first six months go mainly to the European project, which is civil: you set the measurement protocol, run the campaigns on the prototype, and contribute to the roadmap with users and suppliers. The share of sensor work grows after that."}</Body>
      </Prose>

      <Prose>
        <H2 className="mb-6">{"You."}</H2>
        <Lead className="max-w-3xl mb-6">{"You have a PhD in physics or a related field, or you are about to defend. You have built experiments with your own hands and you know what a clean measurement costs. You are at home in one of these areas, and one is enough:"}</Lead>
        <List items={FIELDS} />
        <Body className="max-w-3xl mt-6">{"Never worked with diamond? That can be learned."}</Body>
      </Prose>

      <Prose>
        <H2 className="mb-8">{"Practical details."}</H2>
        <dl>
          {DETAILS.map(([label, text]) => (
            <Row key={label} label={label}>
              {text}
            </Row>
          ))}
        </dl>
      </Prose>

      <Prose>
        <Eyebrow>{"How to apply"}</Eyebrow>
        <Lead className="max-w-3xl mb-4">{"Attach your CV and two pieces of work you are proud of, and tell me in a few lines about a difficult measurement you made work."}</Lead>
        <Lead className="max-w-3xl mb-4">
          {FOUNDER.name}, founder{" · "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="underline underline-offset-4 decoration-[var(--border-strong)] hover:decoration-current"
            style={{ color: "var(--accent)" }}
          >
            {CONTACT_EMAIL}
          </a>
        </Lead>
        <Body>{"I reply to every application."}</Body>
      </Prose>
    </main>
  );
}
