// fr-source: app/(en)/tools/page.tsx sha256:8ce9bfbd56a44f5c
// Généré par traduction de la page anglaise : corriger l'anglais ou le cahier, puis retraduire.
import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "../../components/Reveal";
import { Prose, Eyebrow, H2, Lead, Body, PageHeader } from "../../components/kit";
import { CTA_DATASHEET, CTA_SIMULATION } from "../../lib/fr/contact";
import { BRAND, FACTS_AS_OF, STAGE_LINE, SHARE_IMAGE } from "../../lib/fr/facts";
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

const EN_PATH = "/tools";
const PAGE_PATH = "/fr/tools";
const DESCRIPTION = fr(
  `Les outils de ${BRAND} : missions de démonstration gratuites dans le navigateur, sessions de simulation expertes et fiche technique issue du modèle.`
);

/** The stage, dated: it goes stale, so it always carries its date. */
const STAGE_DATED = `En ${FACTS_AS_OF}, ${STAGE_LINE.charAt(0).toLowerCase()}${STAGE_LINE.slice(1)}`;

export const metadata: Metadata = {
  title: "Outils",
  description: DESCRIPTION,
  alternates: { canonical: PAGE_PATH, languages: languages(EN_PATH) },
  openGraph: {
    images: [SHARE_IMAGE],
    title: `Outils · ${BRAND}`,
    description: DESCRIPTION,
    url: PAGE_PATH,
    siteName: BRAND,
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    images: [SHARE_IMAGE.url],
    card: "summary_large_image",
    title: `Outils · ${BRAND}`,
    description: DESCRIPTION,
  },
};

const RUNGS = [
  {
    k: "Accès gratuit",
    title: "L'Instrument",
    body: "Nos missions de démonstration publiques (en anglais), calculées en simulation, dans votre navigateur et sans créer de compte. Pilotez une mission complète là où les satellites ne sont d'aucun secours, attaquez l'instrument, une attaque par vol, et voyez comment il réagit. Chaque chiffre porte la mention « issu du modèle ».",
    cta: { href: "/instrument", label: "Piloter l'Instrument" },
  },
  {
    k: "Sur demande",
    title: "Session de simulation experte",
    body: "Une session guidée sur notre simulation d'ingénierie complète, une fois un accord signé. Nous parcourons avec vous le modèle du capteur, le filtre de navigation et les objectifs de conception. Pour les partenaires et les évaluateurs techniques qui ont besoin d'aller plus loin que la partie publique.",
    cta: { href: CTA_SIMULATION, label: "Demander une session" },
  },
];

/** The link goes to a page in English. */
const hrefLangOf = (href: string) => (href.startsWith("/fr") || href.startsWith("#") ? undefined : "en");

export default function Tools() {
  return (
    <main>
      <PageHeader
        eyebrow="Outils"
        title={
          <>
            Conçu en simulation.
            <br className="hidden md:block" /> Piloté dans votre navigateur.
          </>
        }
        intro={fr(
          `Nous concevons le capteur d'abord en simulation. Vous pouvez y accéder de deux façons : par des missions de démonstration gratuites, dans votre navigateur, ou par des sessions de simulation expertes, avec nous. Dans les deux cas, chaque chiffre est issu du modèle. ${STAGE_DATED}`
        )}
      />

      <Prose>
        <div className="flex flex-col gap-4">
          {RUNGS.map((r, i) => (
            <Reveal key={r.title} delay={i * 90}>
              <div className="card p-7 md:p-9 grid grid-cols-1 md:grid-cols-[8rem_1fr] lg:grid-cols-[9rem_minmax(0,1fr)_16rem] gap-5 md:gap-x-10 items-start">
                <p className="eyebrow">{r.k}</p>
                <div>
                  <h2 className="text-xl font-semibold display mb-3" style={{ color: "var(--text-primary)" }}>
                    {fr(r.title)}
                  </h2>
                  <Body>{fr(r.body)}</Body>
                </div>
                <div className="md:col-start-2 lg:col-start-3">
                  {/* The card says it is in English: the full label would not fit the column. */}
                  <Link href={r.cta.href} hrefLang={hrefLangOf(r.cta.href)} className="btn-primary whitespace-nowrap lg:w-full">
                    <span>
                      {fr(r.cta.label)}
                      {hrefLangOf(r.cta.href) && <span className="sr-only"> (en anglais)</span>}
                    </span>{" "}
                    <span aria-hidden>→</span>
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
          <Eyebrow>{fr("La simulation d'abord")}</Eyebrow>
          <H2 className="max-w-3xl mb-6">{fr("Le capteur, simulé avant d'être fabriqué.")}</H2>
          <Lead className="max-w-3xl">
            {fr(
              "Notre simulation modélise la durée pendant laquelle les spins du diamant restent cohérents, et ce qu'il en résulte pour la sensibilité magnétique. Son registre de validation compte plus de cent résultats publiés ; la validation quantitative porte sur ceux dont les conditions expérimentales sont assez bien documentées, et la liste est disponible sur demande. La simulation reste à calibrer sur notre propre matériel. Elle est utile en valeurs relatives : elle nous permet de comparer des conceptions avant que rien ne soit fabriqué."
            )}
          </Lead>
        </Reveal>
      </Prose>

      {/* CTA */}
      <Prose>
        <Reveal>
          <H2 className="max-w-2xl mb-6">{fr("Vous évaluez cette technologie ?")}</H2>
          <Lead className="max-w-2xl mb-9">
            {fr(
              "Commencez par l'Instrument, puis demandez la fiche technique issue du modèle ou une session de simulation experte."
            )}
          </Lead>
          <div className="flex flex-col sm:flex-row gap-3.5">
            <Link href={CTA_DATASHEET} className="btn-primary">
              {fr("Demander la fiche technique issue du modèle")} <span aria-hidden>→</span>
            </Link>
            <Link href={frHref("/contact")} className="btn-ghost">
              Nous contacter <span aria-hidden>→</span>
            </Link>
          </div>
        </Reveal>
      </Prose>
    </main>
  );
}
