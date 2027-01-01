import type { JobSection } from "../components/JobPage";
import type { Lang } from "./i18n";

/**
 * The full text of an offer as HTML, for the `description` of its JobPosting.
 * Google reads <p>, <ul> and <li> only, so headings are paragraphs. List titles
 * are kept: without them, what is essential and what is a plus read the same.
 */
export function jobDescriptionHtml(
  lang: Lang,
  intro: string,
  facts: [string, string][],
  sections: JobSection[],
): string {
  const colon = lang === "fr" ? "\u00A0: " : ": ";
  const text = (s: string) => s.replaceAll("**", "").replaceAll("&", "&amp;").replaceAll("<", "&lt;");
  const p = (s: string) => `<p>${text(s)}</p>`;
  const ul = (items: string[]) => `<ul>${items.map((i) => `<li>${text(i)}</li>`).join("")}</ul>`;
  const pairs = (rows: [string, string][]) => ul(rows.map((r) => r.join(colon)));

  return [
    p(intro),
    pairs(facts),
    ...sections.flatMap((s) => [
      p(s.heading),
      ...s.blocks.map((b) => {
        if (b.kind === "text") return p(b.text);
        if (b.kind === "rows") return pairs(b.rows);
        return (b.kind === "list" && b.title ? p(b.title) : "") + ul(b.items);
      }),
    ]),
  ].join("");
}
