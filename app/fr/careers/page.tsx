// fr-source: app/(en)/careers/page.tsx sha256:e7cca656b42bc053
// Généré par traduction de la page anglaise : corriger l'anglais ou le cahier, puis retraduire.
import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "../../components/Reveal";
import { Body, Eyebrow, H2, Lead, PageHeader, Prose } from "../../components/kit";
import { rolesOpen } from "../../lib/careers";
import { CONTACT_EMAIL } from "../../lib/contact";
import { BRAND } from "../../lib/fr/facts";
import { shareImage } from "../../lib/share-image";
import { frHref, languages } from "../../lib/i18n";

// La liste des postes suit leur date de clôture (app/lib/careers.ts).
export const revalidate = 21600;

const EN_PATH = "/careers";
/** Made by app/og/[lang]/[card]/route.tsx. */
const CARD = shareImage("fr", "careers", "Carrières chez Spectral Flow\u00A0: mesurer le premier prototype, dessiner le suivant.");
const PAGE_PATH = "/fr/careers";
const DESCRIPTION =
  "Rejoignez Spectral Flow, société française qui conçoit des capteurs quantiques à diamant, entre le premier prototype et le produit. Postes ouverts et étapes du recrutement.";

export const metadata: Metadata = {
  title: "Carrières",
  description: DESCRIPTION,
  alternates: { canonical: PAGE_PATH, languages: languages(EN_PATH) },
  openGraph: {
    images: [CARD],
    title: `Carrières · ${BRAND}`,
    description: DESCRIPTION,
    url: PAGE_PATH,
    siteName: BRAND,
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    images: [CARD],
    card: "summary_large_image",
    title: `Carrières · ${BRAND}`,
    description: DESCRIPTION,
  },
};

/* ----- Roles: the facts of each offer, word for word ---------------- */

const ROLES: { href: string; kind: string; title: string; text: string; facts: [string, string][] }[] = [
  {
    href: frHref("/careers/research-scientist"),
    kind: "CDI",
    title: "Chercheuse ou chercheur, capteurs quantiques à diamant",
    text: "Mener les mesures sur notre premier prototype, trouver ce qui le limite, et définir la prochaine génération.",
    facts: [
      ["Début", "Avril 2027"],
      ["Lieu", "Côte d’Azur ou, pour commencer, un laboratoire près de chez vous ; télétravail partiel"],
      ["Salaire", "45 000 à 55 000 € brut par an"],
    ],
  },
  {
    href: frHref("/careers/industrialisation"),
    kind: "Mission de 40 jours",
    title: "Ingénieure ou ingénieur d’industrialisation, capteurs quantiques",
    text: "Imaginer comment dessiner ensemble le capteur et l’usine qui le fabriquera, en Europe.",
    facts: [
      ["Période", "De mai à juillet 2027"],
      ["Lieu", "À distance, avec des visites de fabricants"],
      ["Tarif", "550\u00A0€ HT par jour"],
      ["Ensuite", "Poste salarié, selon les résultats et le financement"],
    ],
  },
];

/* ----- The problems behind the roles ---------------------------------- */

const QUESTIONS = [
  "Sur un véhicule en mouvement, quel bruit fixe la limite en premier : le laser, les micro-ondes, l’électronique, le diamant ou le véhicule lui-même ?",
  "Comment comparer équitablement deux magnétomètres, dans les mêmes conditions ?",
  "Que doit améliorer en premier la prochaine génération du capteur, et de quoi peut-elle se passer ?",
  "En partant d’une feuille blanche, comment dessiner ensemble ce capteur et son usine, en Europe ?",
];

/* ----- What you would join ------------------------------------------- */

const JOIN = [
  {
    t: "Un prototype à mesurer",
    d: "Notre premier prototype mobile est conçu et en cours d’assemblage. Ses premières mesures sont prévues au premier semestre 2027.",
  },
  {
    t: "Un projet européen",
    d: "Il a été retenu en décembre 2026 et sa convention de subvention est en préparation. Notre premier financement public est acquis dans le cadre de France 2030.",
  },
  {
    t: "Des laboratoires avec qui travailler",
    d: "Nous travaillons avec des laboratoires de recherche en Europe sur la croissance du diamant, la nanofabrication, la photonique et la physique du spin.",
  },
  {
    t: "De la place pour décider",
    d: "Vous seriez parmi les toutes premières personnes à nous rejoindre, et travailleriez directement avec le fondateur. Vos résultats orienteraient la suite.",
  },
];

const PROCESS = [
  {
    t: "Vous nous écrivez",
    d: "Votre CV, un travail dont vous êtes fier ou fière, et quelques lignes sur un problème difficile que vous avez résolu.",
  },
  { t: "Un premier appel", d: "Vingt minutes en vidéo avec Alexandre Papa, fondateur." },
  {
    t: "Une discussion technique",
    d: "Sur l’un de vos projets. Choisissez-en un que vous connaissez bien, y compris ce qui n’a pas marché.",
  },
  { t: "Une visite", d: "Sous accord de confidentialité, pour voir le prototype et parler du travail." },
];

export default function CarrieresPage() {
  const open = rolesOpen();
  return (
    <main>
      <PageHeader
        eyebrow="Carrières"
        title={<>Mesurer le premier prototype. Dessiner le suivant.</>}
        intro={
          open
            ? "Notre premier prototype mobile est en cours d’assemblage, et ses premières mesures sont prévues au premier semestre 2027. Deux postes sont ouverts : l’un pour le mesurer, l’autre pour définir comment le capteur sera fabriqué en Europe."
            : "Notre premier prototype mobile est en cours d’assemblage, et ses premières mesures sont prévues au premier semestre 2027. Aucun poste n’est ouvert en ce moment. Nous lisons tous les messages que nous recevons."
        }
      />

      {open && (
        <Prose id="roles">
          <Reveal>
            <Eyebrow>Postes ouverts</Eyebrow>
            <H2 className="mb-10">Deux postes, jusqu’au 24 janvier 2027.</H2>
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
                    <Link href={r.href} className="btn-primary" aria-label={`Lire l’offre : ${r.title}`}>
                      Lire l’offre <span aria-hidden>→</span>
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
          <Eyebrow>Le travail lui-même</Eyebrow>
          <H2 className="mb-10 md:mb-12">Les questions sur lesquelles vous travailleriez.</H2>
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
          <Eyebrow>Ce que vous rejoignez</Eyebrow>
          <H2 className="max-w-3xl mb-12">Une jeune société, au moment où son premier instrument s’assemble.</H2>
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
            <Link href={frHref("/technology")} className="textlink">
              La technologie <span aria-hidden>→</span>
            </Link>
            <Link href={frHref("/company#where-we-stand")} className="textlink">
              Où nous en sommes <span aria-hidden>→</span>
            </Link>
          </div>
        </Reveal>
      </Prose>

      <Prose id="process">
        <Reveal>
          <Eyebrow>Comment nous recrutons</Eyebrow>
          <H2 className="mb-4">Quatre étapes, et une réponse à chaque candidature.</H2>
          {open && (
            <Lead className="max-w-2xl">Pour les postes ci-dessus, notre décision sera prise au plus tard à la <span className="whitespace-nowrap">mi-février</span> 2027.</Lead>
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
              <Eyebrow>Étudiants et chercheurs</Eyebrow>
              <H2 className="mb-5">Vos travaux touchent aux nôtres ? Écrivez-nous.</H2>
              <Body className="max-w-xl">
                Nous accueillons aussi les demandes de stage et les candidatures de chercheurs et de
                postdoctorants dont les travaux sont proches des nôtres : croissance et nanofabrication du
                diamant, physique du spin, photonique et navigation magnétique. Comment nous
                utilisons vos données, et{" "}
                <Link
                  href={frHref("/privacy")}
                  className="underline underline-offset-4 decoration-[var(--border-strong)] hover:decoration-current"
                >
                  vos droits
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
