// fr-source: app/(en)/applications/[vertical]/page.tsx sha256:b5e33a8afd46a297
// Généré par traduction de la page anglaise : corriger l'anglais ou le cahier, puis retraduire.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "../../../components/Reveal";
import { Prose, Plate, Strip, Eyebrow, H2, Lead, Body, Strong, PageHeader } from "../../../components/kit";
import FieldImage from "../../../components/FieldImage";
import VerticalGlyph from "../../../components/VerticalGlyph";
import VerticalIcon from "../../../components/VerticalIcon";
import {
  ADJACENT_VERTICALS,
  VERTICALS_ORDERED,
  getVertical,
  verticalHref,
} from "../../../lib/fr/verticals";
import { BRAND, SHARE_IMAGE, SITE_URL } from "../../../lib/fr/facts";
import { languages } from "../../../lib/i18n";

/**
 * Navigation has a static route of its own (app/fr/applications/navigation),
 * so only the other applications are generated here, and any other slug
 * is a 404.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return ADJACENT_VERTICALS.map((v) => ({ vertical: v.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ vertical: string }>;
}): Promise<Metadata> {
  const { vertical } = await params;
  const v = getVertical(vertical);
  if (!v) return {};
  const url = verticalHref(v.slug);
  const shareTitle = `${v.metaTitle} · ${BRAND}`;
  // The site's share image: the one made for each application is in English.
  const ogImage = SHARE_IMAGE;
  return {
    title: v.metaTitle,
    description: v.metaDescription,
    alternates: { canonical: url, languages: languages(`/applications/${v.slug}`) },
    openGraph: {
      images: [ogImage],
      title: shareTitle,
      description: v.metaDescription,
      url,
      siteName: BRAND,
      locale: "fr_FR",
      type: "website",
    },
    twitter: {
      images: [ogImage],
      card: "summary_large_image",
      title: shareTitle,
      description: v.metaDescription,
    },
  };
}

export default async function VerticalPage({
  params,
}: {
  params: Promise<{ vertical: string }>;
}) {
  const { vertical } = await params;
  const v = getVertical(vertical);
  if (!v) notFound();

  const others = VERTICALS_ORDERED.filter((o) => o.slug !== v.slug);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: v.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_URL}/fr` },
      { "@type": "ListItem", position: 2, name: "Applications", item: `${SITE_URL}/fr/applications` },
      { "@type": "ListItem", position: 3, name: v.navLabel, item: `${SITE_URL}${verticalHref(v.slug)}` },
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <PageHeader
        eyebrow={v.eyebrow}
        title={v.title}
        intro={v.intro}
        figure={
          <FieldImage
            slug={v.slug}
            lang="fr"
            captioned
            rounded
            priority
            sizes="(min-width: 1024px) 44vw, 100vw"
          />
        }
      />

      {/* Where this application stands, before anything else */}
      <Strip>
        <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8">
          <p className="figure-label shrink-0">Où nous en sommes</p>
          <p className="text-[15px] leading-7" style={{ color: "var(--text-secondary)" }}>
            <Strong>{v.horizon.label}.</Strong> {v.horizon.note}
          </p>
        </div>
      </Strip>

      {/* The domain, with its engraving */}
      <Prose>
        <Reveal>
          <Eyebrow>{v.teach.eyebrow}</Eyebrow>
          <H2 className="max-w-3xl mb-6">{v.teach.h}</H2>
          <Lead className="max-w-3xl mb-5">{v.teach.lead}</Lead>
          <Body className="max-w-3xl">{v.teach.body}</Body>
        </Reveal>
        <Reveal delay={120}>
          <div className="mt-12 max-w-3xl">
            <Plate caption={v.glyphCaption}>
              <VerticalGlyph slug={v.slug} lang="fr" />
            </Plate>
          </div>
        </Reveal>
      </Prose>

      {/* Why NV centres in diamond */}
      <Prose>
        <Reveal>
          <Eyebrow>{v.whyNV.eyebrow}</Eyebrow>
          <H2 className="max-w-3xl mb-12">{v.whyNV.h}</H2>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
          {v.whyNV.points.map((c, i) => (
            <Reveal key={c.h} delay={i * 80}>
              <div className="hairline pt-6 h-full">
                <h3 className="font-semibold mb-2.5" style={{ color: "var(--text-primary)" }}>
                  {c.h}
                </h3>
                <Body>{c.p}</Body>
              </div>
            </Reveal>
          ))}
        </div>
      </Prose>

      {/* What carries over, and how the work would be done */}
      <Prose>
        {v.proof ? (
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-16 items-start">
            <Reveal>
              <Eyebrow>{v.approach.eyebrow}</Eyebrow>
              <H2 className="mb-6">{v.approach.h}</H2>
              <Lead>{v.approach.body}</Lead>
            </Reveal>
            <Reveal delay={100}>
              <div className="card p-6 md:p-8 flex flex-col gap-3">
                <p className="figure-label">{v.proof.eyebrow}</p>
                <h3
                  className="display text-xl font-semibold"
                  style={{ color: "var(--text-primary)" }}
                >
                  {v.proof.h}
                </h3>
                <Body>{v.proof.body}</Body>
                {v.proof.cta && (
                  <Link href={v.proof.cta.href} className="textlink pt-1">
                    {v.proof.cta.label} <span aria-hidden>→</span>
                  </Link>
                )}
              </div>
            </Reveal>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-16 items-end">
            <Reveal>
              <Eyebrow>{v.approach.eyebrow}</Eyebrow>
              <H2>{v.approach.h}</H2>
            </Reveal>
            <Reveal delay={100}>
              <Lead>{v.approach.body}</Lead>
            </Reveal>
          </div>
        )}
      </Prose>

      {/* Questions, also published as FAQPage data */}
      <Prose id="faq">
        <Reveal>
          <Eyebrow>Questions</Eyebrow>
          <H2 className="max-w-3xl mb-12">Les réponses, pour commencer.</H2>
        </Reveal>
        <div className="flex flex-col">
          {v.faq.map((f, i) => (
            <Reveal key={f.q} delay={i * 60}>
              <div className="hairline py-8 grid grid-cols-1 md:grid-cols-[0.9fr_1.4fr] gap-3 md:gap-12">
                <h3 className="text-lg font-semibold display" style={{ color: "var(--text-primary)" }}>
                  {f.q}
                </h3>
                <Body>{f.a}</Body>
              </div>
            </Reveal>
          ))}
        </div>
      </Prose>

      {/* Call to action */}
      <Prose>
        <Reveal>
          <H2 className="max-w-2xl mb-6">{v.cta.h}</H2>
          <Lead className="max-w-2xl mb-9">{v.cta.body}</Lead>
          <Link href="/fr/contact" className="btn-primary">
            Nous écrire <span aria-hidden>→</span>
          </Link>
        </Reveal>
      </Prose>

      {/* The other applications of the same platform */}
      <Prose>
        <Reveal>
          <Eyebrow>Une plateforme diamant</Eyebrow>
          <H2 className="max-w-3xl mb-10">Les autres applications du même diamant.</H2>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {others.map((o, i) => (
            <Reveal key={o.slug} delay={i * 70} className="h-full">
              <Link
                href={verticalHref(o.slug)}
                className="card p-6 h-full flex flex-col gap-2.5 group"
              >
                <div className="flex items-center gap-2.5">
                  <VerticalIcon slug={o.slug} />
                  <h3 className="eyebrow">{o.navLabel}</h3>
                </div>
                <p className="font-semibold" style={{ color: "var(--text-primary)" }}>
                  {o.tagline}
                </p>
                <p className="figure-label mt-auto pt-3">{o.horizon.label}</p>
                <span className="textlink" style={{ color: "var(--text-primary)" }}>
                  Découvrir <span aria-hidden>→</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal delay={200}>
          <div className="mt-10">
            <Link href="/fr/applications" className="textlink">
              Toutes les applications <span aria-hidden>→</span>
            </Link>
          </div>
        </Reveal>
      </Prose>
    </main>
  );
}
