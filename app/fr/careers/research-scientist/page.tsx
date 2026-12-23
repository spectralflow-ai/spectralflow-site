// fr-source: app/(en)/careers/research-scientist/page.tsx sha256:16e2183d7abd3a7b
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
const DESCRIPTION = fr("Poste de recherche en CDI chez Spectral Flow : mettre au point, mesurer et comparer des capteurs quantiques à centres NV qui fonctionnent à température ambiante.");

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

const STAND: [string, string][] = [
  [fr("Ce qui existe"), fr("Un premier prototype mobile, conçu et en cours d'assemblage ; une simulation confrontée à plus de cent résultats expérimentaux publiés ; des laboratoires de recherche européens partenaires ; de premiers financements ; un projet européen remporté en décembre, convention en préparation.")],
  [fr("Ce qui n'existe pas encore"), fr("Une mesure sur notre propre diamant.")],
  [fr("L'équipe"), fr("Un fondateur venu de l'entreprise, et des chercheurs partenaires en croissance du diamant, nanofabrication, photonique et physique du spin. Les premiers recrutements sont prévus en 2027. Sur la mesure, votre avis comptera dès le premier jour.")],
];

const MISSIONS = [
  fr("Mettre au point le capteur, du laser au bruit de mesure : d'abord le prototype, puis la génération suivante."),
  fr("Établir ce qu'il mesure vraiment, et comment le comparer loyalement à d'autres capteurs."),
  fr("Rencontrer les futurs utilisateurs et traduire leurs besoins en exigences de mesure."),
  fr("Publier quand la propriété intellectuelle le permet."),
];

const FIELDS = [
  fr("Centres NV, physique du spin ou résonance magnétique"),
  fr("Atomes froids, vapeurs atomiques ou magnétométrie optique"),
  fr("Lasers, photonique ou détection à bas bruit"),
  fr("Hyperfréquences ou traitement du signal"),
];

const DETAILS: [string, string][] = [
  [fr("Contrat"), fr("CDI, à temps plein.")],
  [fr("Prise de poste"), fr("Entre avril et l'automne 2027, selon votre calendrier et celui du projet.")],
  [fr("Salaire"), fr("45 000 à 55 000 € brut par an, selon l'expérience.")],
  [fr("Lieu"), fr("Sur la Côte d'Azur et dans nos laboratoires partenaires quand vous mesurez, en télétravail quand vous analysez.")],
  [fr("Au quotidien"), fr("En français ou en anglais, avec des outils d'IA.")],
  [fr("Accès"), fr("Certains laboratoires ou projets demandent une autorisation, préparée avec vous.")],
  [fr("Publiée le"), fr("4 janvier 2027")],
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
      <PageHeader eyebrow={fr("Carrières")} title={TITLE} intro={fr("Éclairez en vert certains défauts d'un diamant : ils répondent en rouge, et ce rouge varie avec le champ magnétique. C'est un capteur quantique, et il fonctionne à température ambiante. Ensuite, tout se joue dans le bruit. Nous cherchons quelqu'un qui a envie de s'y attaquer.")} />

      <Prose>
        <Lead className="max-w-3xl mb-12">{fr("Spectral Flow conçoit des capteurs à centres NV. Nous avons commencé par l'usage le plus exigeant : se repérer sans GPS en lisant le champ magnétique de la Terre, depuis un véhicule qui est lui-même un aimant bien plus fort que ce que l'on cherche à lire.")}</Lead>
        <H2 className="mb-8">{fr("Où nous en sommes.")}</H2>
        <dl>
          {STAND.map(([label, text]) => (
            <Row key={label} label={label}>
              {text}
            </Row>
          ))}
        </dl>
      </Prose>

      <Prose>
        <H2 className="mb-8">{fr("Ce que vous ferez.")}</H2>
        <List items={MISSIONS} />
        <Body className="max-w-3xl mt-6">{fr("Les six premiers mois vont surtout au projet européen, qui est civil : protocole de mesure, campagnes sur le prototype, feuille de route avec les utilisateurs et les fournisseurs. La part du capteur grandit ensuite.")}</Body>
      </Prose>

      <Prose>
        <H2 className="mb-6">{fr("Vous.")}</H2>
        <Lead className="max-w-3xl mb-6">{fr("Vous avez un doctorat en physique ou dans un domaine proche, ou vous allez bientôt soutenir. Vous avez monté des expériences de vos mains et vous savez ce que coûte une mesure propre. Vous êtes à l'aise dans l'un de ces domaines, et un seul suffit :")}</Lead>
        <List items={FIELDS} />
        <Body className="max-w-3xl mt-6">{fr("Vous n'avez jamais travaillé sur le diamant ? Cela s'apprend.")}</Body>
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
        <Lead className="max-w-3xl mb-4">{fr("Joignez votre CV et deux travaux dont vous êtes fier ou fière, et racontez-moi en quelques lignes une mesure difficile que vous avez réussie.")}</Lead>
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
        <Body>{fr("Je réponds à chaque candidature.")}</Body>
      </Prose>
    </main>
  );
}
