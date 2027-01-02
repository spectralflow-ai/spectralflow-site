import {
  ADDRESS,
  BRAND,
  DESCRIPTOR,
  FACTS_AS_OF,
  FOUNDER,
  LEGAL_NAME,
  PATENT_DETAIL,
  PATENT_LINE,
  RCS,
  REGISTERED_LABEL,
  SITE_URL,
  STAGE_LINE,
} from "../lib/facts";
import { CONTACT_EMAIL } from "../lib/contact";
import { NAV } from "../lib/nav";
import { SUPPORTERS } from "../lib/supporters";
import { POSTS } from "../lib/news";
import { EVENTS } from "../lib/events";

// A curated map for AI crawlers and answer engines (llmstxt.org convention).
// Served at /llms.txt. Built from the same sources as the pages.
export const dynamic = "force-static";
/** Rebuilt daily, so that the open positions leave the file when they close. */
export const revalidate = 86400;

const BASE = SITE_URL;

export function GET() {
  const applications = NAV.find((s) => s.label === "Applications")?.links ?? [];
  const applicationLines = applications
    .map((l) => `- [${l.label}](${BASE}${l.href}): ${l.blurb ?? ""}`.trimEnd())
    .join("\n");

  const supportLines = SUPPORTERS.map((s) => `- ${s.statement}.`).join("\n");
  const newsLines = POSTS.slice(0, 6)
    .map((p) => `- [${p.title}](${BASE}/news/${p.slug}) (${p.dateLabel}): ${p.excerpt}`)
    .join("\n");
  const eventLines = EVENTS.map(
    (e) => `- ${e.name}, ${e.city}, ${e.dateLabel}: ${e.role.toLowerCase()}.`
  ).join("\n");

  const today = new Date().toISOString().slice(0, 10);
  // The offers close on 24 January 2027: remove this block, and the two pages, the day after.
  const careers =
    today <= "2027-01-24"
      ? `## Open positions (applications until 24 January 2027)
- [Research Scientist, Diamond Quantum Sensors](${BASE}/careers/research-scientist): permanent contract under French law from April 2027, €45,000 to €55,000 gross per year, near Nice or, to begin with, in a laboratory near the applicant. French is not required.
- [Industrialisation Engineer, Quantum Sensors](${BASE}/careers/industrialisation): a 40-day assignment from May to July 2027, €550 per day excluding VAT, remote with visits to manufacturers, intended to lead to a salaried position.
- To apply: ${CONTACT_EMAIL}. Both pages also exist in French, under /fr/careers/.

`
      : "";

  const body = `# ${BRAND}

> ${BRAND} (${LEGAL_NAME}) designs ${DESCRIPTOR.toLowerCase()}: magnetometers based on nitrogen-vacancy (NV) centres in diamond. Its first application is navigation you can trust without GPS: the instrument is designed to read the Earth's magnetic field, match it to a magnetic map and return each position with its error bound.

The sensor is designed to work at room temperature and to read a full magnetic vector from the four crystal axes of diamond. It is passive: it reads the Earth's own field and needs no external signal. It complements an inertial unit; it does not replace it. A magnetic source placed nearby can disturb any magnetometer; the instrument is designed to detect that and say so.

Design work starts in simulation. The simulation is checked against a register of more than 100 published experimental results; quantitative validation covers the subset whose experimental conditions are documented well enough. Figures from the simulation are model-derived: still to be calibrated against hardware, and useful in relative terms.

## Key facts (as of ${FACTS_AS_OF})
- ${STAGE_LINE} Its first measurements are planned for the first half of 2027.
- ${PATENT_DETAIL}
- First public funding secured in October 2026. This project was funded by the French State as part of France 2030.
- A European project was selected in December 2026; its grant agreement is being prepared. It is purely civilian: measurements on the first prototype, a technical roadmap with users and manufacturers, and a plan to produce the sensor in Europe.
- ${LEGAL_NAME}, registered on ${REGISTERED_LABEL}, ${RCS}, ${ADDRESS.locality}, ${ADDRESS.country}.
- ${FOUNDER.role}: ${FOUNDER.name}. Background: twenty-five years in finance and operations.
- Research partners: European laboratories in diamond growth and nanofabrication, photonics and spin physics. Their names are available on request.
- Contact: ${CONTACT_EMAIL}.

## Support and memberships
${supportLines}

${careers}## Core pages
- [Home](${BASE}/): diamond quantum sensors; first, navigation you can trust without GPS.
- [Navigation](${BASE}/applications/navigation): the problem, the error bound, how magnetic navigation works, situations and FAQ.
- [Technology](${BASE}/technology): the principle, why diamond, simulation first.
- [Applications](${BASE}/applications): one diamond platform, many instruments.
- [Company](${BASE}/company): vision, where we stand, team, support and memberships, careers.
- [Careers](${BASE}/careers): open roles, and how we recruit.
- [Tools](${BASE}/tools): the mission demos, expert simulation sessions and the model-derived datasheet.
- [News](${BASE}/news): milestones, events and insights.
- [Events](${BASE}/events): where to meet us.
- [Glossary](${BASE}/glossary): the terms of quantum navigation, explained.
- [Press kit](${BASE}/press): facts, boilerplate, logos and contact.
- [Mission demos](${BASE}/instrument): fly a simulated mission in the browser; every figure is model-derived.
- [Site en français](${BASE}/fr): every page in French, except the mission demos.
- [Contact](${BASE}/contact): programme partners, laboratories, press.

## Applications
${applicationLines}

## Recent news
${newsLines}

## Events attended in 2026
${eventLines}

## Notes for citation
- The name is "${BRAND}", in two words. Descriptor: "${DESCRIPTOR}".
- Not to be confused with "spectral flow", a concept in mathematics and theoretical physics: ${BRAND} is a company.
- Stage: designing and developing. Figures from the simulation are model-derived.
- Intellectual property: "${PATENT_LINE.toLowerCase()}".
- Navigation is the first application of a diamond sensing platform.
- No measured performance figure is published. The mission demos run in simulation: their figures are model-derived, not measurements, and should not be quoted as the performance of the instrument. Model-derived design targets are shared privately on request.
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
