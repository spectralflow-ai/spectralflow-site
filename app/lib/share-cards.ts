import type { Lang } from "./i18n";
import { DESCRIPTOR, PATENT_LINE } from "./facts";
import { DESCRIPTOR as DESCRIPTOR_FR, PATENT_LINE as PATENT_LINE_FR } from "./fr/facts";
import { POSTS, type PostTag } from "./news";
import { POSTS as POSTS_FR } from "./fr/news";

/** Text of every share card, in both languages. The layout is in app/og/[lang]/[card]/route.tsx. */
export type ShareCard = {
  /** Small line above the headline. */
  kicker?: string;
  /** No full stop: the card adds the blue one. */
  headline: string;
  sub?: string;
  pills: string[];
};

export const CARD_DESCRIPTOR: Record<Lang, string> = { en: DESCRIPTOR, fr: DESCRIPTOR_FR };

const CARDS: Record<Lang, Record<string, ShareCard>> = {
  en: {
    home: {
      headline: "Diamond quantum sensors",
      sub: "First, navigation you can trust without GPS.",
      pills: ["Member of NVIDIA Inception", PATENT_LINE],
    },
    navigation: {
      kicker: "Navigation without GPS",
      headline: "Navigation that knows how wrong it can be",
      sub: "Diamond quantum magnetometers for navigation where satellite positioning cannot be trusted.",
      pills: ["Member of NVIDIA Inception", PATENT_LINE],
    },
    news: {
      headline: "News and milestones",
      pills: ["spectralflow.ai/news"],
    },
    careers: {
      kicker: "Careers",
      headline: "Measure the first prototype, shape the next one",
      sub: "Join a French company designing diamond quantum sensors.",
      pills: ["spectralflow.ai/careers"],
    },
    "research-scientist": {
      kicker: "Open position · apply by 24 January 2027",
      headline: "Research Scientist, diamond quantum sensors",
      sub: "From April 2027, near Nice or, to begin with, in a laboratory near you.",
      pills: ["Permanent contract, full time", "€45,000 to €55,000 gross per year"],
    },
    industrialisation: {
      kicker: "Open assignment · apply by 24 January 2027",
      headline: "Industrialisation Engineer, quantum sensors",
      sub: "40 days, May to July 2027, intended to lead to a salaried position.",
      pills: ["Remote, with visits to manufacturers", "€550 per day, excluding VAT"],
    },
  },
  fr: {
    home: {
      headline: "Capteurs quantiques à diamant",
      sub: "D’abord, une navigation fiable sans GPS.",
      pills: ["Membre de NVIDIA Inception", PATENT_LINE_FR],
    },
    navigation: {
      kicker: "Navigation sans GPS",
      headline: "La navigation qui sait de combien elle peut se tromper",
      sub: "Des magnétomètres quantiques à diamant, là où le positionnement par satellite n’est pas digne de confiance.",
      pills: ["Membre de NVIDIA Inception", PATENT_LINE_FR],
    },
    news: {
      headline: "Actualités et étapes",
      pills: ["spectralflow.ai/fr/news"],
    },
    careers: {
      kicker: "Carrières",
      headline: "Mesurer le premier prototype, dessiner le suivant",
      sub: "Rejoignez une société française qui conçoit des capteurs quantiques à diamant.",
      pills: ["spectralflow.ai/fr/careers"],
    },
    "research-scientist": {
      kicker: "Poste ouvert · candidatures jusqu’au 24 janvier 2027",
      headline: "Chercheuse ou chercheur, capteurs quantiques à diamant",
      sub: "Dès avril 2027, près de Nice ou, pour commencer, dans un laboratoire près de chez vous.",
      pills: ["CDI, temps plein", "45\u202F000 à 55\u202F000\u00A0€ brut par an"],
    },
    industrialisation: {
      kicker: "Mission ouverte · candidatures jusqu’au 24 janvier 2027",
      headline: "Ingénieure ou ingénieur d’industrialisation",
      sub: "40 jours, de mai à juillet 2027, avec vocation à devenir un poste salarié.",
      pills: ["À distance, avec des visites de fabricants", "550\u00A0€ HT par jour"],
    },
  },
};

const TAG_FR: Record<PostTag, string> = {
  Milestone: "Étape",
  Event: "Événement",
  Research: "Recherche",
  Insight: "Analyse",
};

export function cardKeys(lang: Lang): string[] {
  return [...Object.keys(CARDS[lang]), ...(lang === "fr" ? POSTS_FR : POSTS).map((p) => p.slug)];
}

export function getCard(lang: Lang, key: string): ShareCard | undefined {
  const card = CARDS[lang][key];
  if (card) return card;
  const post = (lang === "fr" ? POSTS_FR : POSTS).find((p) => p.slug === key);
  if (!post) return undefined;
  const tag = lang === "fr" ? TAG_FR[post.tag] : post.tag;
  return {
    kicker: `${tag} · ${post.dateLabel}`,
    headline: post.title,
    pills: [lang === "fr" ? "spectralflow.ai/fr/news" : "spectralflow.ai/news"],
  };
}
