// fr-source: app/(en)/glossary/page.tsx sha256:05fcb3f869b5da49
// Généré par traduction de la page anglaise : corriger l'anglais ou le cahier, puis retraduire.
import type { Metadata } from "next";
import Link from "next/link";
import { Prose, Eyebrow, H2, Body, PageHeader } from "../../components/kit";
import { BRAND, SITE_URL, SHARE_IMAGE } from "../../lib/fr/facts";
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

const EN_PATH = "/glossary";
const PAGE_PATH = "/fr/glossary";
const DESCRIPTION = fr(
  "La navigation sans GPS et les capteurs quantiques à diamant, en mots simples : GNSS, brouillage, leurrage, cartes magnétiques, centres NV, borne d'erreur."
);

export const metadata: Metadata = {
  title: "Glossaire",
  description: DESCRIPTION,
  alternates: { canonical: PAGE_PATH, languages: languages(EN_PATH) },
  openGraph: {
    images: [SHARE_IMAGE],
    title: `Glossaire · ${BRAND}`,
    description: DESCRIPTION,
    url: PAGE_PATH,
    siteName: BRAND,
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    images: [SHARE_IMAGE.url],
    card: "summary_large_image",
    title: `Glossaire · ${BRAND}`,
    description: DESCRIPTION,
  },
};

/* ----- Terms --------------------------------------------------------- */

type Term = {
  /** Anchor, permanent once published; the same as on the English page. */
  id: string;
  term: string;
  /** Expansion of an abbreviation, or another common name. */
  alt?: string;
  /** Set when that expansion is in English, for screen readers. */
  altLang?: "en";
  /** Plain text: the same string feeds the page and the structured data. */
  def: string;
  /** Other terms on this page, by id. */
  see?: string[];
  /** Where the site uses the term. */
  more?: { href: string; label: string };
};

type Group = { id: string; label: string; title: string; terms: Term[] };

const GROUPS: Group[] = [
  {
    id: "satellites",
    label: "Positionnement",
    title: "Quand on ne peut pas se fier aux satellites.",
    terms: [
      {
        id: "gnss",
        term: "GNSS",
        alt: "Systèmes mondiaux de navigation par satellite",
        def: fr(
          "Les systèmes mondiaux de positionnement par satellite : GPS (États-Unis), Galileo (Europe), GLONASS (Russie) et BeiDou (Chine). Un récepteur calcule sa position en chronométrant les signaux émis par plusieurs satellites. Ces signaux arrivent au sol très affaiblis ; c'est pourquoi on peut les noyer ou les imiter. Dans le langage courant, « GPS » désigne souvent l'ensemble de ces systèmes."
        ),
        see: ["jamming", "spoofing", "pnt"],
      },
      {
        id: "pnt",
        term: "PNT",
        alt: "Positionnement, navigation et temps",
        def: fr(
          "Les trois services que rend à la fois un système de navigation par satellite : où l'on est, comment on se déplace et quelle heure il est. On appelle PNT alternatif les moyens qui maintiennent ces services quand les satellites ne sont pas utilisables."
        ),
        see: ["gnss", "magnetic-navigation"],
      },
      {
        id: "jamming",
        term: "Brouillage",
        def: fr(
          "Émission volontaire d'un bruit radio sur les fréquences de la navigation par satellite. Ce bruit noie le signal des satellites : le récepteur perd sa position et, en général, il sait qu'il l'a perdue. Un bruit radio involontaire peut avoir le même effet ; le mot interférence couvre les deux."
        ),
        see: ["spoofing", "gnss"],
        more: { href: frHref("/applications/navigation#problem"), label: "Le problème" },
      },
      {
        id: "spoofing",
        term: "Leurrage",
        def: fr(
          "Émission de faux signaux de navigation par satellite, destinés à prendre la place des vrais. Le récepteur calcule une position qui paraît juste mais qui est fausse, et il n'a pas toujours le moyen de s'en apercevoir."
        ),
        see: ["jamming", "integrity"],
        more: { href: frHref("/applications/navigation#problem"), label: "Le problème" },
      },
      {
        id: "inertial-navigation",
        term: "Navigation inertielle",
        alt: "Centrale inertielle (INS)",
        def: fr(
          "Navigation à l'aide d'accéléromètres et de gyromètres, qui mesurent le mouvement propre du véhicule. Elle n'a besoin d'aucun signal extérieur et donne une estimation lisse et continue, mais ses petites erreurs s'accumulent : plus le temps passe, plus la position s'écarte de la réalité."
        ),
        see: ["drift", "map-matching"],
      },
      {
        id: "drift",
        term: "Dérive",
        def: fr(
          "Erreur qu'une centrale inertielle accumule tant qu'aucune référence extérieure ne la corrige. Un recalage venu d'une autre source, satellitaire ou magnétique, la réduit. Notre instrument est conçu pour compléter la centrale inertielle, pas pour la remplacer."
        ),
        see: ["inertial-navigation", "magnetic-navigation"],
      },
    ],
  },
  {
    id: "field",
    label: "Le champ de la Terre",
    title: "Une carte que la Terre porte déjà.",
    terms: [
      {
        id: "earth-magnetic-field",
        term: "Champ magnétique terrestre",
        alt: "Champ géomagnétique",
        def: fr(
          "Champ produit pour l'essentiel par le noyau externe liquide de la Terre, auquel s'ajoutent les contributions plus faibles des roches aimantées de la croûte et des courants électriques de la haute atmosphère et de l'espace proche. Il est présent partout, de jour comme de nuit, en mer et sous l'eau, sans aucun émetteur. Pendant une tempête magnétique, provoquée par le Soleil, il varie rapidement, ce qui limite toute forme de navigation magnétique."
        ),
        see: ["magnetic-anomaly", "magnetometer"],
      },
      {
        id: "magnetic-anomaly",
        term: "Anomalie magnétique",
        def: fr(
          "Part du champ mesuré qui vient des roches aimantées de la croûte terrestre, une fois retiré le champ du noyau. Elle change d'un endroit à l'autre et reste stable au fil des ans, ce qui en fait une empreinte du sous-sol."
        ),
        see: ["magnetic-anomaly-map", "earth-magnetic-field"],
        more: { href: frHref("/technology#principle"), label: "Le principe" },
      },
      {
        id: "magnetic-anomaly-map",
        term: fr("Carte d'anomalies magnétiques"),
        def: fr(
          "Carte de l'anomalie magnétique, établie à partir de levés aéroportés, marins et satellitaires. Son niveau de détail et son exactitude varient d'une région à l'autre. En navigation magnétique, c'est la carte, plus que le capteur, qui fait la valeur d'un recalage."
        ),
        see: ["magnetic-anomaly", "map-matching"],
      },
      {
        id: "map-matching",
        term: "Recalage sur carte",
        def: fr(
          "Méthode qui situe un véhicule en comparant ce qu'il mesure le long de sa trajectoire à une carte de référence de la même grandeur. Elle s'emploie avec l'altitude du terrain, avec la gravité et avec l'anomalie magnétique."
        ),
        see: ["magnetic-navigation", "magnetic-anomaly-map"],
      },
      {
        id: "magnetic-navigation",
        term: "Navigation magnétique",
        alt: "Navigation par recalage sur carte magnétique, MagNav",
        def: fr(
          "Navigation qui compare l'anomalie magnétique mesurée à bord à une carte d'anomalies, et se sert de chaque recalage pour corriger la dérive de la centrale inertielle. Elle est passive : elle lit le champ propre de la Terre et n'a besoin d'aucun signal extérieur. Une source magnétique placée à proximité peut perturber un magnétomètre. Notre instrument est conçu pour le détecter et le dire."
        ),
        see: ["map-matching", "platform-magnetic-field", "error-bound"],
        more: { href: frHref("/applications/navigation#how"), label: "Le fonctionnement" },
      },
      {
        id: "platform-magnetic-field",
        term: "Champ magnétique propre du véhicule",
        alt: "Perturbations magnétiques du porteur",
        def: fr(
          "Champ magnétique que le véhicule produit lui-même, par son acier, ses moteurs et ses courants électriques. Il change quand le véhicule tourne et quand ses équipements s'allument ou s'éteignent, et il faut l'écarter avant de pouvoir lire le champ de la Terre. Notre instrument est conçu pour retirer ce champ parasite de la mesure, à bord, en temps réel."
        ),
        see: ["magnetic-navigation", "vector-magnetometer"],
      },
    ],
  },
  {
    id: "sensor",
    label: "Le capteur",
    title: "Un capteur quantique dans le diamant.",
    terms: [
      {
        id: "magnetometer",
        term: "Magnétomètre",
        def: fr(
          "Instrument qui mesure un champ magnétique. Certains magnétomètres n'en mesurent que l'intensité ; un magnétomètre vectoriel en mesure aussi la direction."
        ),
        see: ["vector-magnetometer", "quantum-sensing"],
      },
      {
        id: "vector-magnetometer",
        term: "Magnétomètre vectoriel",
        def: fr(
          "Magnétomètre qui mesure les trois composantes du champ, donc sa direction en plus de son intensité. Dans un capteur à diamant, le vecteur complet peut venir du réseau cristallin lui-même."
        ),
        see: ["nv-centre", "diamond-lattice"],
        more: { href: frHref("/technology#diamond"), label: "Pourquoi le diamant" },
      },
      {
        id: "quantum-sensing",
        term: "Capteur quantique",
        def: fr(
          "Capteur dont la sonde est un système quantique, par exemple le spin d'un électron, qui se comporte comme un minuscule aimant. Un capteur quantique à diamant déduit le champ d'une fréquence de résonance, celle d'un défaut du cristal : plus le champ est fort le long de l'axe de ce défaut, plus cette fréquence se déplace."
        ),
        see: ["nv-centre", "odmr"],
      },
      {
        id: "nv-centre",
        term: "Centre NV",
        alt: "Centre azote-lacune (nitrogen-vacancy)",
        def: fr(
          "Défaut du cristal de diamant : un atome d'azote à côté d'une lacune, c'est-à-dire d'un site où manque un atome de carbone. Il porte un spin électronique qui se comporte comme une minuscule boussole que l'on lit avec de la lumière, à température ambiante. Les centres NV sont orientés selon les quatre axes cristallins du diamant : ensemble, ils donnent le vecteur complet du champ."
        ),
        see: ["odmr", "spin-coherence", "diamond-lattice"],
        more: { href: frHref("/technology#principle"), label: "Le principe" },
      },
      {
        id: "diamond-lattice",
        term: "Réseau cristallin du diamant",
        def: fr(
          "Arrangement régulier des atomes de carbone dans le diamant, chacun lié à quatre voisins. Le cristal est rigide, ce qui aide un centre NV à garder son spin cohérent à température ambiante, et transparent, ce qui permet de lire ce centre avec de la lumière visible. Les directions des liaisons fixent les quatre orientations possibles d'un centre NV."
        ),
        see: ["nv-centre", "vector-magnetometer"],
        more: { href: frHref("/technology#diamond"), label: "Pourquoi le diamant" },
      },
      {
        id: "odmr",
        term: "Résonance magnétique détectée optiquement (ODMR)",
        alt: "Optically detected magnetic resonance",
        altLang: "en",
        def: fr(
          "Méthode de lecture d'un centre NV. Une lumière verte met son spin dans un état connu et fait émettre au centre une lueur rouge. On balaie la fréquence d'un champ micro-onde : à chaque résonance, la lueur rouge faiblit. Le champ magnétique déplace ces fréquences de résonance, si bien que les mesurer revient à mesurer le champ. C'est de la résonance magnétique, comme en IRM, lue avec de la lumière."
        ),
        see: ["nv-centre", "spin-coherence"],
        more: { href: frHref("/technology#principle"), label: "Le principe" },
      },
      {
        id: "spin-coherence",
        term: "Cohérence de spin",
        def: fr(
          "Durée pendant laquelle un spin garde un rythme régulier, avant que les perturbations qui l'entourent ne le brouillent. Elle est limitée surtout par le bruit magnétique des autres spins, dans le cristal et à sa surface. Plus la cohérence dure, plus la mesure du champ est fine."
        ),
        see: ["nv-centre", "diamond-lattice"],
      },
      {
        id: "room-temperature",
        term: "Température ambiante",
        def: fr(
          "Un capteur à température ambiante fonctionne à la température du milieu qui l'entoure. Les centres NV du diamant y conservent leurs propriétés de spin : le capteur n'a besoin ni de refroidissement cryogénique ni de consommable, ce qui convient à un instrument embarqué sur un véhicule."
        ),
        see: ["nv-centre", "diamond-lattice"],
        more: { href: frHref("/technology#diamond"), label: "Pourquoi le diamant" },
      },
    ],
  },
  {
    id: "trust",
    label: "Confiance",
    title: fr("Jusqu'où se fier à une position."),
    terms: [
      {
        id: "error-bound",
        term: fr("Borne d'erreur"),
        def: fr(
          "Limite, calculée avec chaque recalage, que l'erreur de position ne devrait pas dépasser, à un niveau de confiance annoncé. Elle ne donne pas la précision du système un bon jour : elle dit de combien il peut se tromper à cet instant. Notre instrument est conçu pour que chaque recalage s'accompagne de sa borne d'erreur."
        ),
        see: ["integrity", "drift"],
        more: { href: frHref("/applications/navigation#bound"), label: fr("La borne d'erreur") },
      },
      {
        id: "integrity",
        term: "Intégrité",
        def: fr(
          "Capacité d'un système de navigation à prévenir à temps lorsqu'il ne faut pas se fier à ce qu'il indique. En aviation, c'est une exigence à part entière, au même titre que la précision, la continuité et la disponibilité. Notre instrument est conçu pour dire quand il ne faut pas s'y fier."
        ),
        see: ["error-bound", "spoofing"],
        more: { href: frHref("/applications/navigation#bound"), label: fr("La borne d'erreur") },
      },
    ],
  },
  {
    id: "method",
    label: "Notre méthode",
    title: fr("La simulation d'abord."),
    terms: [
      {
        id: "simulation",
        term: "Simulation",
        def: fr(
          "Modèle informatique du capteur, du véhicule, de la carte et de la chaîne de navigation, qui sert à comparer des conceptions et à piloter des missions avant que le matériel n'existe. Pour la physique du capteur, notre registre compte plus de cent résultats expérimentaux publiés ; la comparaison quantitative porte sur ceux dont les conditions expérimentales sont assez bien documentées. Le modèle reste à calibrer sur notre propre matériel, et il est utile en valeurs relatives : pour comparer des options, pas pour promettre un chiffre."
        ),
        see: ["model-derived", "mission-demo"],
        more: { href: frHref("/technology#simulation"), label: fr("La simulation d'abord") },
      },
      {
        id: "model-derived",
        term: "Issu du modèle",
        def: fr(
          "Se dit d'un chiffre qui vient de la simulation, et non d'une mesure sur le matériel. Tous les chiffres de notre mission de démonstration sont issus du modèle."
        ),
        see: ["simulation", "mission-demo"],
      },
      {
        id: "mission-demo",
        term: "Mission de démonstration",
        def: fr(
          "Mission simulée que l'on pilote dans son navigateur : le véhicule, le relief magnétique, les perturbations et la chaîne de navigation y sont calculés en simulation, et chaque position est donnée avec sa borne d'erreur."
        ),
        see: ["simulation", "error-bound"],
        more: { href: "/instrument", label: "Piloter une mission (en anglais)" },
      },
    ],
  },
];

const ALL_TERMS = GROUPS.flatMap((g) => g.terms);
const TERM_BY_ID = new Map(ALL_TERMS.map((t) => [t.id, t]));
/** French alphabetical order: accents do not change a letter's place. */
const INDEX = [...ALL_TERMS].sort((a, b) => a.term.localeCompare(b.term, "fr"));

/** The link goes to a page in English. */
const hrefLangOf = (href: string) => (href.startsWith("/fr") || href.startsWith("#") ? undefined : "en");

/* ----- Structured data ----------------------------------------------- */

const SET_ID = `${SITE_URL}${PAGE_PATH}#terms`;

const GLOSSARY_JSONLD = {
  "@context": "https://schema.org",
  "@type": "DefinedTermSet",
  "@id": SET_ID,
  name: `Glossaire de ${BRAND}`,
  description: DESCRIPTION,
  url: `${SITE_URL}${PAGE_PATH}`,
  inLanguage: "fr",
  publisher: { "@id": `${SITE_URL}/#org` },
  hasDefinedTerm: ALL_TERMS.map((t) => ({
    "@type": "DefinedTerm",
    "@id": `${SITE_URL}${PAGE_PATH}#${t.id}`,
    name: t.term,
    ...(t.alt ? { alternateName: t.alt } : {}),
    description: t.def,
    url: `${SITE_URL}${PAGE_PATH}#${t.id}`,
    inDefinedTermSet: { "@id": SET_ID },
  })),
};

/* ----- Page ---------------------------------------------------------- */

function TermEntry({ t }: { t: Term }) {
  const related = (t.see ?? [])
    .map((id) => TERM_BY_ID.get(id))
    .filter((x): x is Term => !!x);

  return (
    <div id={t.id} className="hairline py-8 grid grid-cols-1 md:grid-cols-[0.75fr_1.25fr] gap-3 md:gap-12">
      <dt>
        <a
          href={`#${t.id}`}
          className="font-semibold text-lg display transition-colors text-[color:var(--text-primary)] hover:text-[color:var(--accent)]"
        >
          {t.term}
        </a>
        {t.alt && (
          <span lang={t.altLang} className="block text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
            {t.alt}
          </span>
        )}
      </dt>
      <dd className="max-w-2xl">
        <Body>{t.def}</Body>
        {(related.length > 0 || t.more) && (
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
            {related.length > 0 && (
              <p className="text-sm" style={{ color: "var(--muted)" }}>
                {fr("Voir aussi :")}{" "}
                {related.map((r, i) => (
                  <span key={r.id}>
                    {i > 0 && ", "}
                    <a
                      href={`#${r.id}`}
                      className="underline underline-offset-2 decoration-[color:var(--border-strong)] transition-colors hover:text-[color:var(--text-primary)]"
                    >
                      {r.term}
                    </a>
                  </span>
                ))}
              </p>
            )}
            {t.more && (
              <Link href={t.more.href} hrefLang={hrefLangOf(t.more.href)} className="textlink">
                {t.more.label} <span aria-hidden>→</span>
              </Link>
            )}
          </div>
        )}
      </dd>
    </div>
  );
}

export default function GlossaryPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(GLOSSARY_JSONLD) }}
      />

      <PageHeader
        eyebrow="Glossaire"
        title="Les termes de la navigation quantique."
        intro={fr(
          "Du brouillage du GPS au spin d'un défaut du diamant : les mots que nous employons, définis simplement. Chaque entrée renvoie aux termes voisins et, quand elle existe, à la page du site qui l'explique."
        )}
      />

      {/* Index */}
      <nav aria-label="Termes du glossaire" className="hairline">
        <div className="max-w-6xl mx-auto px-6 md:px-8 py-6">
          <p className="figure-label mb-3">Tous les termes, de A à Z</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {INDEX.map((t) => (
              <li key={t.id}>
                <a
                  href={`#${t.id}`}
                  className="text-sm transition-colors text-[var(--muted)] hover:text-[var(--text-primary)]"
                >
                  {t.term}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {GROUPS.map((g) => (
        <Prose id={g.id} key={g.id}>
          <div className="mb-6">
            <Eyebrow>{g.label}</Eyebrow>
            <H2 className="max-w-3xl">{g.title}</H2>
          </div>
          <dl>
            {g.terms.map((t) => (
              <TermEntry key={t.id} t={t} />
            ))}
          </dl>
        </Prose>
      ))}

      <Prose>
        <div className="max-w-2xl">
          <Eyebrow>{fr("Il manque un terme ?")}</Eyebrow>
          <Body className="mb-5">
            Dites-nous sur quel mot vous avez buté, et nous l’ajouterons.
          </Body>
          <Link href={frHref("/contact")} className="textlink">
            Nous écrire <span aria-hidden>→</span>
          </Link>
        </div>
      </Prose>
    </main>
  );
}
