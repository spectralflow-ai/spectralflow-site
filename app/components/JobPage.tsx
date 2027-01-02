import type { ReactNode } from "react";
import { PageHeader, Strong } from "./kit";
import Link from "next/link";
import { rolesOpen } from "../lib/careers";
import { CONTACT_EMAIL } from "../lib/contact";
import type { Lang } from "../lib/i18n";

/**
 * One job or assignment, in either language. The pages under careers/ hold
 * the text; this file holds the layout: a band of facts, then one row per
 * section, heading on the left and content on the right.
 */

export type JobBlock =
  | { kind: "text"; text: string }
  | { kind: "list"; title?: string; items: string[] }
  | { kind: "steps"; items: string[] }
  | { kind: "rows"; rows: [string, string][] };

export type JobSection = { heading: string; blocks: JobBlock[] };

const CONTAINER = "max-w-6xl mx-auto px-6 md:px-8";

/** **bold** and the contact address are the only inline marks. */
function Inline({ text }: { text: string }): ReactNode {
  return text.split(/(\*\*[^*]+\*\*)/).map((part, i) => {
    if (!part.startsWith("**")) return <span key={i}>{part}</span>;
    const inner = part.slice(2, -2);
    if (inner !== CONTACT_EMAIL) return <Strong key={i}>{inner}</Strong>;
    return (
      <a
        key={i}
        href={`mailto:${CONTACT_EMAIL}`}
        className="underline underline-offset-4 decoration-[var(--border-strong)] hover:decoration-current"
        style={{ color: "var(--accent)" }}
      >
        {CONTACT_EMAIL}
      </a>
    );
  });
}

function Block({ block }: { block: JobBlock }) {
  if (block.kind === "text") {
    return (
      <p>
        <Inline text={block.text} />
      </p>
    );
  }
  if (block.kind === "rows") {
    return (
      <dl>
        {block.rows.map(([label, text]) => (
          <div key={label} className="grid grid-cols-1 sm:grid-cols-[170px_1fr] gap-1 sm:gap-6 py-3 hairline">
            <dt>
              <Strong>{label}</Strong>
            </dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    );
  }
  const items = block.items.map((i) => (
    <li key={i}>
      <Inline text={i} />
    </li>
  ));
  if (block.kind === "steps") return <ol className="list-decimal pl-5 flex flex-col gap-2">{items}</ol>;
  return (
    <div>
      {block.title && (
        <h3 className="font-semibold mb-2" style={{ color: "var(--accent)" }}>
          {block.title}
        </h3>
      )}
      <ul className="list-disc pl-5 flex flex-col gap-2">{items}</ul>
    </div>
  );
}

export function JobPage({
  eyebrow,
  title,
  intro,
  facts,
  sections,
  jsonLd,
  lang = "en",
}: {
  lang?: Lang;
  eyebrow: string;
  title: string;
  intro: string;
  facts: [string, string][];
  sections: JobSection[];
  /** schema.org JobPosting, read by job search engines. */
  jsonLd: object;
}) {
  // The pages are revalidated, so the offer closes by itself (app/lib/careers.ts).
  const open = rolesOpen();
  return (
    <main>
      {open && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      )}
      <PageHeader eyebrow={eyebrow} title={title} intro={intro} />
      {!open && (
        <section className="hairline">
          <p className={`${CONTAINER} py-8 text-lg font-semibold`} style={{ color: "var(--text-primary)" }}>
            {lang === "fr"
              ? "Cette offre est close depuis le 24 janvier 2027. Nous ne prenons plus de candidatures. "
              : "This offer closed on 24 January 2027. We no longer take applications for it. "}
            <Link href={lang === "fr" ? "/fr/careers" : "/careers"} className="textlink">
              {lang === "fr" ? "Carrières" : "Careers"} <span aria-hidden>→</span>
            </Link>
          </p>
        </section>
      )}
      <section className="hairline">
        <dl className={`${CONTAINER} py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6`}>
          {facts.map(([label, text]) => (
            <div key={label}>
              <dt className="figure-label mb-1" style={{ textTransform: "none", letterSpacing: "0.04em" }}>
                {label}
              </dt>
              <dd className="text-[15px] leading-6">
                <Strong>{text}</Strong>
              </dd>
            </div>
          ))}
        </dl>
      </section>
      {sections.map((s) => (
        <section key={s.heading} className="hairline">
          <div className={`${CONTAINER} py-10 md:py-14 grid grid-cols-1 md:grid-cols-[260px_1fr] gap-5 md:gap-10`}>
            <h2 className="display text-2xl font-semibold tracking-tight" style={{ color: "var(--text-primary)" }}>
              {s.heading}
            </h2>
            <div
              className="max-w-3xl flex flex-col gap-5 text-[15px] leading-7"
              style={{ color: "var(--text-secondary)" }}
            >
              {s.blocks.map((b, i) => (
                <Block key={i} block={b} />
              ))}
            </div>
          </div>
        </section>
      ))}
    </main>
  );
}
