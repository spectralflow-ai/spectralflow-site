import type { Metadata } from "next";
import { Prose, Eyebrow, H2, Lead, Body, PageHeader } from "../../../components/kit";
import { CONTACT_EMAIL } from "../../../lib/contact";
import { BRAND, FOUNDER, LEGAL_NAME, SHARE_IMAGE, SITE_URL } from "../../../lib/facts";
import { languages } from "../../../lib/i18n";

const EN_PATH = "/careers/research-scientist";
const PAGE_PATH = "/careers/research-scientist";
const TITLE = "Research scientist, diamond quantum sensors (F/M)";
const DESCRIPTION = "Salaried research position at Spectral Flow: measure, compare and tune room-temperature quantum sensors based on NV centres in diamond.";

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

const MISSIONS = [
  "Prepare the method for measuring our sensors and comparing them with others, within a civil European project expected to start in spring 2027.",
  "Tune the sensor with us, from the laser to the measurement noise: first the prototype, then the next generation. This part grows after the first months of the European project.",
  "Meet future users and turn what they need into measurement requirements.",
  "Write results that others can check, and publish when intellectual property allows it.",
];

const FIELDS = [
  "NV centres, spin physics or magnetic resonance",
  "Cold atoms, atomic vapours or optical magnetometry",
  "Lasers, photonics or low-noise detection",
  "Microwave electronics or signal processing",
];

const DETAILS: [string, string][] = [
  ["Contract", "Employee. The type of contract is discussed at the interview."],
  ["Start", "Between April and autumn 2027, depending on project funding."],
  ["Salary", "€45,000 to €55,000 gross per year, depending on experience."],
  ["Place", "Remote work is possible, with stays in our partner laboratories and regular meetings on the French Riviera."],
  ["Access", "Some projects may require an authorisation from the organisation that funds or hosts them."],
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
      <PageHeader eyebrow={"Careers"} title={TITLE} intro={"We design quantum sensors that work at room temperature. They use NV centres, defects in diamond that respond to magnetic fields and can be read with light. The first use we chose is navigation where satellite positioning is absent or jammed. Our first mobile prototype is being assembled, our first funding is secured, and we are now building the team."} />

      <Prose>
        <H2 className="mb-8">{"What you will do."}</H2>
        <List items={MISSIONS} />
      </Prose>

      <Prose>
        <H2 className="mb-6">{"Who we are looking for."}</H2>
        <Lead className="max-w-3xl mb-6">{"You have a PhD in physics or a related field, or you are about to defend. You have worked on real experiments and you know what makes a measurement reliable. You have solid experience in at least one of these areas:"}</Lead>
        <List items={FIELDS} />
        <Body className="max-w-3xl mt-6">{"Nobody covers all of this, and we do not expect you to. We work in English or French, and we use AI tools every day."}</Body>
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
        <Lead className="max-w-3xl mb-4">{"Send your CV, two pieces of work you are proud of, and a few lines about a difficult measurement you made work."}</Lead>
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
        <Body>{"All applications are assessed on the same criteria."}</Body>
      </Prose>
    </main>
  );
}
