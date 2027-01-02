// fr-source: app/(en)/press/page.tsx sha256:65dfcc6c5c717c6e
// Généré par traduction de la page anglaise : corriger l'anglais ou le cahier, puis retraduire.
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Reveal from "../../components/Reveal";
import DuotonePhoto from "../../components/DuotonePhoto";
import NewsCard from "../../components/NewsCard";
import { Prose, Eyebrow, H2, Lead, Body, PageHeader } from "../../components/kit";
import { CONTACT_EMAIL, CTA_PRESS } from "../../lib/fr/contact";
import {
  ADDRESS,
  BRAND,
  DESCRIPTOR,
  FACTS_AS_OF,
  FOUNDER,
  LEGAL_NAME,
  LINKEDIN_URL,
  PATENT_DETAIL,
  RCS,
  REGISTERED_LABEL,
  SITE_URL,
  STAGE_LINE,
  SHARE_IMAGE,
} from "../../lib/fr/facts";
import { latestPosts } from "../../lib/fr/news";
import {
  RESEARCH_PARTNERS_LINE,
  SUPPORTERS,
  SUPPORTER_KINDS,
  supportersByKind,
  type SupporterKind,
} from "../../lib/fr/supporters";
import { frHref, languages } from "../../lib/i18n";

/* ----- French typography --------------------------------------------- */

const NBSP = "\u00A0";
const NNBSP = "\u202F";

/**
 * Typographic apostrophe, and the non-breaking spaces French typography
 * puts before : ; ? ! and %, inside guillemets and between thousands.
 * Source strings are written with plain spaces and apostrophes.
 */
function fr(s: string): string {
  return s
    .replace(/'/g, "\u2019")
    .replace(/ :/g, `${NBSP}:`)
    .replace(/ ([;?!%])/g, `${NNBSP}$1`)
    .replace(/\u00AB /g, `\u00AB${NBSP}`)
    .replace(/ \u00BB/g, `${NBSP}\u00BB`)
    .replace(/(\d) (?=\d{3}\b)/g, `$1${NNBSP}`);
}

/* ----- Metadata ------------------------------------------------------ */

const EN_PATH = "/press";
const PAGE_PATH = "/fr/press";
const DESCRIPTION = fr(
  "Dossier de presse de Spectral Flow, capteurs quantiques à diamant : faits datés, textes à citer, biographie du fondateur, logos et contact presse."
);

export const metadata: Metadata = {
  title: "Dossier de presse",
  description: DESCRIPTION,
  alternates: { canonical: PAGE_PATH, languages: languages(EN_PATH) },
  openGraph: {
    images: [SHARE_IMAGE],
    title: `Dossier de presse · ${BRAND}`,
    description: DESCRIPTION,
    url: PAGE_PATH,
    siteName: BRAND,
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    images: [SHARE_IMAGE.url],
    card: "summary_large_image",
    title: `Dossier de presse · ${BRAND}`,
    description: DESCRIPTION,
  },
};

/* ----- Texts to quote ------------------------------------------------ */

const ONE_LINE = fr(
  `${BRAND} conçoit des capteurs quantiques à diamant, avec pour première application une navigation fiable sans GPS.`
);

const STAGE_THIRD_PERSON = STAGE_LINE.replace(/^Notre/, "Son");

/** About 50 words. */
const BOILERPLATE_SHORT = fr(
  `${BRAND} conçoit des capteurs quantiques à diamant. Sa première application est une navigation fiable sans GPS : un instrument conçu pour lire le champ magnétique de la Terre, le comparer à une carte et donner chaque position avec sa borne d'erreur. ${STAGE_THIRD_PERSON}`
);

/** About 150 words. */
const BOILERPLATE_LONG = [
  `${BRAND} conçoit des capteurs quantiques à diamant. Ils lisent les champs magnétiques grâce aux centres azote-lacune (NV), des défauts du diamant à l'échelle de l'atome, qui se comportent comme de minuscules boussoles que l'on lit avec de la lumière, à température ambiante.`,
  "La première application est une navigation fiable sans GPS. L'instrument est conçu pour lire le champ magnétique de la Terre, le comparer à une carte d'anomalies magnétiques et donner chaque position avec sa borne d'erreur. Il complète la centrale inertielle du véhicule, il ne la remplace pas. La même plateforme diamant ouvre la voie à des applications dans les sciences du vivant, les semi-conducteurs et l'informatique quantique.",
  `${LEGAL_NAME}, dont le siège est à ${ADDRESS.locality}, en ${ADDRESS.country}, a été immatriculée le ${REGISTERED_LABEL}. ${STAGE_THIRD_PERSON} La société est qualifiée Deeptech par Bpifrance et membre de NVIDIA Inception.`,
].map(fr);

const FOUNDER_ONE_LINE = fr(
  `${FOUNDER.name} est fondateur et président de ${BRAND}, qui conçoit des capteurs quantiques à diamant pour la navigation sans GPS.`
);

const FOUNDER_BIO = fr(
  `${FOUNDER.name} est fondateur et président de ${BRAND}. Il a passé vingt-cinq ans dans la finance et les opérations : adjoint au directeur financier d'un groupe de 11 000 personnes, puis directeur financier de transition de sociétés plus petites. Il part d'une question : que peut-on faire avec le quantique sans avoir à tout refroidir près du zéro absolu ? En novembre 2025, il lit ses premiers articles sur les capteurs quantiques à diamant, qui fonctionnent à température ambiante. La navigation est le premier usage choisi. Il fonde ${BRAND} à ${ADDRESS.locality}, et la société est immatriculée le ${REGISTERED_LABEL}.`
);

/* ----- Facts --------------------------------------------------------- */

/** The French home page, as printed and as linked. */
const SITE_FR = `${SITE_URL}${frHref("/")}`;
const siteHost = SITE_FR.replace(/^https?:\/\//, "");

const FACT_LABEL: Record<SupporterKind, string> = {
  Recognised: "Qualification",
  "Supported by": "Accompagnement",
  "Member of": "Adhésions",
  "Selected for": "Sélection",
};

const FACTS: { k: string; v: ReactNode }[] = [
  {
    k: "Nom",
    v: fr(`${BRAND}, en deux mots. Dénomination sociale : ${LEGAL_NAME}.`),
  },
  {
    k: "Activité",
    v: fr(`${DESCRIPTOR}. Première application : une navigation fiable sans GPS.`),
  },
  { k: "Immatriculée le", v: REGISTERED_LABEL },
  { k: "Siège social", v: `${ADDRESS.locality}, ${ADDRESS.country}` },
  { k: "Registre du commerce", v: fr(RCS) },
  { k: FOUNDER.role, v: FOUNDER.name },
  { k: "Avancement", v: fr(STAGE_LINE) },
  { k: "Demandes de brevet", v: fr(PATENT_DETAIL) },
  ...SUPPORTER_KINDS.filter((kind) => supportersByKind(kind).length > 0).map((kind) => ({
    k: FACT_LABEL[kind],
    v: (
      <ul className="flex flex-col gap-2.5">
        {supportersByKind(kind).map((s) => (
          <li key={s.name}>
            {fr(s.statement)}
          </li>
        ))}
      </ul>
    ),
  })),
  { k: "Laboratoires de recherche", v: fr(RESEARCH_PARTNERS_LINE) },
  {
    k: "En ligne",
    v: (
      <>
        <a href={SITE_FR} className="underline underline-offset-2 hover:text-[color:var(--text-primary)]">
          {siteHost}
        </a>
        {" · "}
        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-[color:var(--text-primary)]"
        >
          LinkedIn
          <span className="sr-only">{fr(" (s'ouvre dans un nouvel onglet)")}</span>
        </a>
      </>
    ),
  },
];

/* ----- Files and usage ----------------------------------------------- */

type PressFile = {
  label: string;
  note: string;
  files: { href: string; kind: "SVG" | "PNG" }[];
};

const FILES: PressFile[] = [
  {
    label: "Logo complet, pour fonds clairs",
    note: "Le symbole et le nom. SVG, ou PNG de 2400\u00A0px de large, fond transparent.",
    files: [
      { href: "/press/spectral-flow-lockup.svg", kind: "SVG" },
      { href: "/press/spectral-flow-lockup.png", kind: "PNG" },
    ],
  },
  {
    label: "Logo complet, pour fonds sombres",
    note: "Le symbole et le nom. SVG, ou PNG de 2400\u00A0px de large, fond transparent.",
    files: [
      { href: "/press/spectral-flow-lockup-dark.svg", kind: "SVG" },
      { href: "/press/spectral-flow-lockup-dark.png", kind: "PNG" },
    ],
  },
  {
    label: "Symbole, pour fonds clairs",
    note: "SVG, ou PNG de 1024 × 1024\u00A0px, fond transparent.",
    files: [
      { href: "/press/spectral-flow-mark-transparent.svg", kind: "SVG" },
      { href: "/press/spectral-flow-mark-transparent.png", kind: "PNG" },
    ],
  },
  {
    label: "Symbole, pour fonds sombres",
    note: "SVG, ou PNG de 1024 × 1024\u00A0px, fond transparent.",
    files: [
      { href: "/press/spectral-flow-mark-transparent-dark.svg", kind: "SVG" },
      { href: "/press/spectral-flow-mark-transparent-dark.png", kind: "PNG" },
    ],
  },
  {
    label: fr("Icône d'application"),
    note: "Le symbole sur son carré porcelaine. SVG, ou PNG de 1024\u00A0×\u00A01024\u00A0px.",
    files: [
      { href: "/press/spectral-flow-mark.svg", kind: "SVG" },
      { href: "/press/spectral-flow-mark-1024.png", kind: "PNG" },
    ],
  },
];

/** Intrinsic size of the lockup files, for the previews. */
const LOCKUP = { width: 1200, height: 201 };

const PALETTE = [
  { name: "Porcelaine", hex: "#FAFAF8" },
  { name: "Encre", hex: "#0B0F1A" },
  { name: "Bleu", hex: "#0B5FFF" },
];

/** Statements cleared for reuse by the press. */
const QUOTABLE = SUPPORTERS.filter((s) => s.name !== "Google for Startups Cloud Program");

const USAGE: { t: string; d: ReactNode }[] = [
  {
    t: "Le nom",
    d: fr(
      `${BRAND}, en deux mots, avec une majuscule à chacun. La dénomination sociale est ${LEGAL_NAME}. Si une précision est utile : ${BRAND}, ${DESCRIPTOR.toLowerCase()}.`
    ),
  },
  {
    t: "Qualification, adhésions et sélections",
    d: (
      <>
        {fr("Merci de citer chaque mention telle qu'elle est écrite :")}
        <ul className="mt-3 flex flex-col gap-1.5">
          {QUOTABLE.map((s) => (
            <li key={s.name} style={{ color: "var(--text-primary)" }}>
              {fr(`« ${s.statement} »`)}
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    t: "Avancement",
    d: fr(
      `${STAGE_LINE} Notre mission de démonstration fonctionne en simulation : ses chiffres sont issus du modèle, ce ne sont pas des mesures. Merci de ne pas les présenter comme les performances de notre instrument.`
    ),
  },
  {
    t: "Demandes de brevet",
    d: fr(
      `${PATENT_DETAIL} Ce décompte est arrêté en ${FACTS_AS_OF}. Merci de toujours parler de « demandes de brevet ».`
    ),
  },
  {
    t: "Fichiers du logo",
    d: fr(
      "Utilisez les fichiers tels quels : le logo complet, ou le symbole avec le nom écrit à côté. Merci de ne pas en changer les couleurs, de ne pas les étirer ni les redessiner, et de laisser un espace libre autour."
    ),
  },
];

/* ----- Page ---------------------------------------------------------- */

const SECTIONS = [
  { id: "facts", label: "Faits" },
  { id: "boilerplate", label: "Présentation" },
  { id: "founder", label: "Fondateur" },
  { id: "visuals", label: "Visuels" },
  { id: "usage", label: "Bon usage" },
  { id: "contact", label: "Contact presse" },
  { id: "news", label: "Actualités" },
];

function TextBlock({ label, note, children }: { label: string; note?: string; children: ReactNode }) {
  return (
    <figure className="card p-6 md:p-8 h-full flex flex-col">
      <figcaption className="flex items-baseline justify-between gap-4 mb-5">
        <span className="eyebrow">{label}</span>
        {note && <span className="figure-label is-plain">{note}</span>}
      </figcaption>
      <div className="flex flex-col gap-4 text-[15px] leading-7" style={{ color: "var(--text-secondary)" }}>
        {children}
      </div>
    </figure>
  );
}

export default function PressPage() {
  const news = latestPosts(3);
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Demande presse")}`;

  return (
    <main>
      <PageHeader
        eyebrow="Dossier de presse"
        title="Des faits et des textes pour la presse."
        intro={fr(
          `${BRAND} conçoit des capteurs quantiques à diamant, avec pour première application une navigation fiable sans GPS. Ci-dessous : les faits, à jour en ${FACTS_AS_OF}, des textes à citer tels quels, les fichiers du logo et un contact presse.`
        )}
      />

      {/* On this page */}
      <nav aria-label="Sur cette page" className="hairline">
        <div className="max-w-6xl mx-auto px-6 md:px-8 py-5">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="text-sm transition-colors text-[var(--muted)] hover:text-[var(--text-primary)]"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Facts */}
      <Prose id="facts">
        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16 items-start">
          <Reveal className="lg:sticky lg:top-28">
            <Eyebrow>Faits</Eyebrow>
            <H2 className="mb-6">{fr("La fiche d'identité de la société.")}</H2>
            <Lead>
              {fr(
                "Ce que les journalistes et les organisateurs d'événements demandent le plus souvent, au même endroit."
              )}
            </Lead>
            <p className="figure-label is-plain mt-6">Situation en {FACTS_AS_OF}</p>
          </Reveal>

          <Reveal delay={100}>
            <dl>
              {FACTS.map((f) => (
                <div
                  key={f.k}
                  className="hairline py-5 grid grid-cols-1 sm:grid-cols-[0.55fr_1.45fr] gap-1 sm:gap-8"
                >
                  <dt className="figure-label is-plain pt-1">{f.k}</dt>
                  <dd className="text-[15px] leading-7" style={{ color: "var(--text-secondary)" }}>
                    {f.v}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Prose>

      {/* Boilerplate */}
      <Prose id="boilerplate">
        <Reveal>
          <Eyebrow>Présentation</Eyebrow>
          <H2 className="max-w-3xl mb-4">{fr(`À propos de ${BRAND} : des textes prêts à citer.`)}</H2>
          <Body className="max-w-2xl mb-12">
            Reprenez ces textes tels quels, ou raccourcissez-les. Merci de ne modifier ni les faits,
            ni la phrase sur l’avancement du prototype.
          </Body>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-6">
          <Reveal className="flex flex-col gap-6">
            <TextBlock label="En une ligne">
              <p>{ONE_LINE}</p>
            </TextBlock>
            <TextBlock label="Version courte" note="Environ 50 mots">
              <p>{BOILERPLATE_SHORT}</p>
            </TextBlock>
          </Reveal>
          <Reveal delay={100}>
            <TextBlock label="Version longue" note="Environ 150 mots">
              {BOILERPLATE_LONG.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </TextBlock>
          </Reveal>
        </div>
      </Prose>

      {/* Founder */}
      <Prose id="founder">
        <Reveal>
          <Eyebrow>Fondateur</Eyebrow>
          <H2 className="max-w-3xl mb-12">{FOUNDER.name}, {FOUNDER.role.toLowerCase()}.</H2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-8 md:gap-12 items-start">
          <Reveal>
            <DuotonePhoto
              src="/founder-alexandre-papa.jpg"
              alt={`${FOUNDER.name}, fondateur de ${BRAND}`}
              width={170}
              height={170}
              sizes="144px"
              className="w-36"
            />
          </Reveal>

          <Reveal delay={100} className="grid grid-cols-1 gap-6 max-w-3xl">
            <TextBlock label="En une ligne">
              <p>{FOUNDER_ONE_LINE}</p>
            </TextBlock>
            <TextBlock label="Biographie" note="Environ 100 mots">
              <p>{FOUNDER_BIO}</p>
            </TextBlock>
          </Reveal>
        </div>
      </Prose>

      {/* Visuals */}
      <Prose id="visuals">
        <Reveal>
          <Eyebrow>Visuels</Eyebrow>
          <H2 className="max-w-3xl mb-4">Le logo complet et le symbole.</H2>
          <Body className="max-w-2xl mb-12">
            {fr(
              "Notre symbole est un losange couleur encre, avec un point bleu en son centre. Le logo complet le place à côté du nom, en deux mots, composé en Geist, notre police de caractères, sans empattement et sous licence libre. En icône d'application, le symbole est posé sur un carré porcelaine."
            )}
          </Body>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Reveal>
            <figure>
              <div className="plate p-6 sm:p-10 md:p-14 min-h-40 flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element -- the file offered for download, shown as is */}
                <img
                  src="/press/spectral-flow-lockup.svg"
                  alt={`Logo complet de ${BRAND}, pour fonds clairs`}
                  width={LOCKUP.width}
                  height={LOCKUP.height}
                  className="w-full max-w-[20rem] h-auto"
                />
              </div>
              <figcaption className="figure-label is-plain mt-3">Sur fond porcelaine ou blanc</figcaption>
            </figure>
          </Reveal>
          <Reveal delay={80} className="print:hidden">
            <figure>
              <div
                className="cinema p-6 sm:p-10 md:p-14 min-h-40 flex items-center justify-center rounded-[calc(var(--radius)+8px)]"
                style={{ border: "1px solid var(--border)" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- the file offered for download, shown as is */}
                <img
                  src="/press/spectral-flow-lockup-dark.svg"
                  alt={`Logo complet de ${BRAND}, pour fonds sombres`}
                  width={LOCKUP.width}
                  height={LOCKUP.height}
                  className="w-full max-w-[20rem] h-auto"
                />
              </div>
              <figcaption className="figure-label is-plain mt-3">Sur fond encre ou sur photographie sombre</figcaption>
            </figure>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 mt-14">
          <Reveal>
            <h3 className="eyebrow mb-4">Télécharger</h3>
            <ul>
              {FILES.map((f) => (
                <li key={f.label} className="hairline py-4 flex items-center justify-between gap-4">
                  <span className="text-[15px]" style={{ color: "var(--text-primary)" }}>
                    {f.label}
                    <span className="block text-sm" style={{ color: "var(--muted)" }}>
                      {f.note}
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-5">
                    {f.files.map((file) => (
                      <a key={file.href} href={file.href} download className="textlink">
                        {file.kind}
                        <span className="sr-only">, {f.label}</span>
                        <span aria-hidden>↓</span>
                      </a>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
            <Body className="mt-5">
              Les photographies suivront l’assemblage de notre premier prototype mobile. Pour un
              autre format, écrivez-nous.
            </Body>
          </Reveal>

          <Reveal delay={80}>
            <h3 className="eyebrow mb-4">Couleurs</h3>
            <ul>
              {PALETTE.map((c) => (
                <li key={c.hex} className="hairline py-4 flex items-center gap-4">
                  <span
                    aria-hidden
                    className="inline-block w-9 h-9 rounded-lg shrink-0"
                    style={{ background: c.hex, border: "1px solid var(--border-strong)" }}
                  />
                  <span className="text-[15px]" style={{ color: "var(--text-primary)" }}>
                    {c.name}
                  </span>
                  <span className="figure-label is-plain ml-auto">{c.hex}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Prose>

      {/* Usage */}
      <Prose id="usage">
        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16 items-start">
          <Reveal className="lg:sticky lg:top-28">
            <Eyebrow>Bon usage</Eyebrow>
            <H2 className="mb-6">Quelques mots à employer tels quels.</H2>
            <Lead>Notre avancement, les demandes de brevet et nos adhésions ont une formulation précise.</Lead>
          </Reveal>

          <div>
            {USAGE.map((u, i) => (
              <Reveal key={u.t} delay={i * 60}>
                <div className="hairline py-7 grid grid-cols-1 sm:grid-cols-[0.55fr_1.45fr] gap-2 sm:gap-8">
                  <h3 className="font-semibold" style={{ color: "var(--text-primary)" }}>
                    {u.t}
                  </h3>
                  <div className="text-[15px] leading-7" style={{ color: "var(--muted)" }}>
                    {u.d}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Prose>

      {/* Press contact */}
      <Prose id="contact">
        <Reveal>
          <div className="max-w-2xl">
            <Eyebrow>Contact presse</Eyebrow>
            <H2 className="mb-6">Écrivez-nous.</H2>
            <Lead className="mb-8">
              Pour un entretien, un fait à vérifier ou un fichier dans un autre format. Nous
              répondons en français ou en anglais.
            </Lead>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
              <Link href={CTA_PRESS} className="btn-primary self-start">
                Envoyer une demande presse <span aria-hidden>→</span>
              </Link>
              <a href={mailto} className="textlink">
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>
        </Reveal>
      </Prose>

      {/* Latest news */}
      {news.length > 0 && (
        <Prose id="news">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
              <div>
                <Eyebrow>Actualités</Eyebrow>
                <H2>Dernières annonces.</H2>
              </div>
              <Link href={frHref("/news")} className="textlink">
                Toutes les actualités <span aria-hidden>→</span>
              </Link>
            </div>
          </Reveal>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {news.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={i * 80}>
                <NewsCard post={p} lang="fr" />
              </Reveal>
            ))}
          </ul>
        </Prose>
      )}
    </main>
  );
}
