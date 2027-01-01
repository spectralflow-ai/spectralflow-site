import { ImageResponse } from "next/og";
import { BRAND } from "../../../lib/facts";
import type { Lang } from "../../../lib/i18n";
import { CARD_DESCRIPTOR, cardKeys, getCard } from "../../../lib/share-cards";
import { geist } from "../../../lib/share-fonts";

/** Share images, one per page family and per article, in both languages. Built once, at build time. */
export const dynamic = "force-static";
export const dynamicParams = false;

const LANGS: Lang[] = ["en", "fr"];

export function generateStaticParams() {
  return LANGS.flatMap((lang) => cardKeys(lang).map((card) => ({ lang, card })));
}

export async function GET(_: Request, { params }: { params: Promise<{ lang: string; card: string }> }) {
  const { lang: l, card: key } = await params;
  const lang: Lang = l === "fr" ? "fr" : "en";
  const card = getCard(lang, key);
  if (!card) return new Response("Not found", { status: 404 });

  // One span per word, so that the blue full stop wraps with the last word; "à" stays with the word after it.
  const words = card.headline.replaceAll(" à ", " à\u00A0").split(" ");
  const fontSize = card.headline.length > 60 ? 60 : card.headline.length > 30 ? 70 : card.headline.length > 24 ? 74 : 84;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "68px 72px",
          backgroundColor: "#FAFAF8",
          color: "#0B0F1A",
          fontFamily: "Geist",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="38" height="38" viewBox="0 0 20 20">
            <rect x="4.4" y="4.4" width="11.2" height="11.2" rx="2.8" transform="rotate(45 10 10)" fill="#0B0F1A" />
            <circle cx="10" cy="10" r="2.1" fill="#0B5FFF" />
          </svg>
          <div style={{ display: "flex", fontSize: 32, fontWeight: 600, letterSpacing: -0.5 }}>{BRAND}</div>
          {card.headline !== CARD_DESCRIPTOR[lang] && (
            <div style={{ display: "flex", fontSize: 26, color: "#6A7180" }}>{CARD_DESCRIPTOR[lang]}</div>
          )}
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {card.kicker && (
            <div style={{ display: "flex", fontSize: 27, fontWeight: 600, color: "#0B5FFF", marginBottom: 20 }}>
              {card.kicker}
            </div>
          )}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize,
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: -2.5,
              maxWidth: 1056,
            }}
          >
            {words.map((w, i) => (
              <span key={i} style={{ display: "flex", marginRight: i < words.length - 1 ? fontSize * 0.25 : 0 }}>
                {w}
                {i === words.length - 1 && <span style={{ color: "#0B5FFF" }}>.</span>}
              </span>
            ))}
          </div>
          {card.sub && (
            <div
              style={{
                display: "flex",
                fontSize: 34,
                lineHeight: 1.3,
                color: "#3F4654",
                marginTop: 24,
                maxWidth: 1040,
                textWrap: "balance",
              }}
            >
              {card.sub}
            </div>
          )}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 25 }}>
          {card.pills.map((text) => (
            <div
              key={text}
              style={{
                display: "flex",
                padding: "9px 20px",
                borderRadius: 999,
                border: "1px solid rgba(11,15,26,0.16)",
                color: "#3F4654",
                background: "#FFFFFF",
              }}
            >
              {text}
            </div>
          ))}
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: await geist() },
  );
}
