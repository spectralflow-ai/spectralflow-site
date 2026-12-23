// fr-source: app/(en)/careers/research-scientist/page.tsx sha256:a1f1247510d8a078
import type { Metadata } from "next";
import { Prose, Eyebrow, H2, Lead, Body, PageHeader } from "../../../components/kit";
import { CONTACT_EMAIL } from "../../../lib/contact";
import { BRAND, FOUNDER, LEGAL_NAME, SHARE_IMAGE, SITE_URL } from "../../../lib/fr/facts";
import { languages } from "../../../lib/i18n";

const NBSP = "\u00A0";
const NNBSP = "\u202F";

/** Typographic apostrophe and the non-breaking spaces of French typography. */
function fr(s: string): string {
  return s
    .replace(/'/g, "\u2019")
    .replace(/ :/g, `${NBSP}:`)
    .replace(/ ([;?!%€])/g, `${NNBSP}$1`)
    .replace(/(\d) (?=\d{3}\b)/g, `$1${NNBSP}`);
}

const EN_PATH = "/careers/research-scientist";
const PAGE_PATH = "/fr/careers/research-scientist";
const TITLE = fr("Chercheuse ou chercheur en capteurs quantiques à diamant (F/H)");
const DESCRIPTION = fr("Poste de recherche salarié chez Spectral Flow : mesurer, comparer et mettre au point des capteurs quantiques à centres NV qui fonctionnent à température ambiante.");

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
    locale: "fr_FR",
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
  fr("Préparer la méthode pour mesurer nos capteurs et les comparer à d'autres, dans un projet européen civil dont le démarrage est attendu au printemps 2027."),
  fr("Mettre au point le capteur avec nous, du laser au bruit de mesure : d'abord le prototype, puis la génération suivante. Cette part grandit après les premiers mois du projet européen."),
  fr("Rencontrer les futurs utilisateurs et traduire leurs besoins en exigences de mesure."),
  fr("Rédiger des résultats que d'autres peuvent vérifier, et publier quand la propriété intellectuelle le permet."),
];

const FIELDS = [
  fr("Centres NV, physique du spin ou résonance magnétique"),
  fr("Atomes froids, vapeurs atomiques ou magnétométrie optique"),
  fr("Lasers, photonique ou détection à bas bruit"),
  fr("Hyperfréquences ou traitement du signal"),
];

const DETAILS: [string, string][] = [
  [fr("Contrat"), fr("Salarié. La forme du contrat se définit en entretien.")],
  [fr("Prise de poste"), fr("Entre avril et l'automne 2027, selon le financement du projet.")],
  [fr("Salaire"), fr("45 000 à 55 000 € brut par an, selon l'expérience.")],
  [fr("Lieu"), fr("Télétravail possible, avec des séjours dans nos laboratoires partenaires et des rencontres régulières sur la Côte d'Azur.")],
  [fr("Accès"), fr("Certains projets peuvent demander une autorisation de l'organisme qui les finance ou les accueille.")],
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
      <PageHeader eyebrow={fr("Carrières")} title={TITLE} intro={fr("Nous concevons des capteurs quantiques qui fonctionnent à température ambiante. Ils utilisent les centres NV, des défauts du diamant sensibles au champ magnétique et que l'on lit avec de la lumière. Le premier usage que nous avons choisi est la navigation là où le GPS est absent ou brouillé. Notre premier prototype mobile est en cours d'assemblage, nos premiers financements sont acquis et nous construisons maintenant l'équipe.")} />

      <Prose>
        <H2 className="mb-8">{fr("Vos missions.")}</H2>
        <List items={MISSIONS} />
      </Prose>

      <Prose>
        <H2 className="mb-6">{fr("Votre profil.")}</H2>
        <Lead className="max-w-3xl mb-6">{fr("Vous avez un doctorat en physique ou dans un domaine proche, ou vous allez bientôt soutenir. Vous avez travaillé sur de vraies expériences et vous savez ce qui rend une mesure fiable. Vous avez une expérience solide dans au moins un de ces domaines :")}</Lead>
        <List items={FIELDS} />
        <Body className="max-w-3xl mt-6">{fr("Personne ne couvre tout cela et nous ne l'attendons pas de vous. Nous travaillons en français ou en anglais, et nous utilisons des outils d'IA tous les jours.")}</Body>
      </Prose>

      <Prose>
        <H2 className="mb-8">{fr("En pratique.")}</H2>
        <dl>
          {DETAILS.map(([label, text]) => (
            <Row key={label} label={label}>
              {text}
            </Row>
          ))}
        </dl>
      </Prose>

      <Prose>
        <Eyebrow>{fr("Pour candidater")}</Eyebrow>
        <Lead className="max-w-3xl mb-4">{fr("Envoyez votre CV, deux travaux dont vous êtes fier ou fière, et quelques lignes sur une mesure difficile que vous avez réussie.")}</Lead>
        <Lead className="max-w-3xl mb-4">
          {FOUNDER.name}, fondateur{" · "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="underline underline-offset-4 decoration-[var(--border-strong)] hover:decoration-current"
            style={{ color: "var(--accent)" }}
          >
            {CONTACT_EMAIL}
          </a>
        </Lead>
        <Body>{fr("Toutes les candidatures sont examinées selon les mêmes critères.")}</Body>
      </Prose>
    </main>
  );
}
