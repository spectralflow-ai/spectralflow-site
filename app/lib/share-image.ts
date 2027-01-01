import type { Lang } from "./i18n";

/**
 * Address and alternative text of a share card (app/og/[lang]/[card]/route.tsx).
 * `card` is a key of CARDS in share-cards.ts, or the slug of an article.
 */
export function shareImage(lang: Lang, card: string, alt: string) {
  return { url: `/og/${lang}/${card}`, width: 1200, height: 630, alt, type: "image/png" };
}
