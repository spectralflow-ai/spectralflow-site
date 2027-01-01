import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/** The compute API of the expert sessions (app/lib/mission-live.ts). */
const INSTRUMENT_API =
  process.env.NEXT_PUBLIC_INSTRUMENT_API ??
  (isDev ? "http://127.0.0.1:8611" : "https://instrument-api-612035519476.europe-west1.run.app");

/*
 * Every page is static: Next.js writes inline scripts into the HTML at build
 * time, so a nonce would force each page to be rendered on request. Inline
 * scripts are therefore allowed; scripts from any other origin are not.
 */
const CSP = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${INSTRUMENT_API}`.trim(),
  "font-src 'self'",
  "media-src 'self'",
  `connect-src 'self' ${INSTRUMENT_API}${isDev ? " ws:" : ""}`,
  "frame-src https://gpsjam.org",
  "worker-src 'self'",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: CSP },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  {
    key: "Permissions-Policy",
    value:
      "accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=()",
  },
];

/** A file under these folders never changes under the same name: a new version gets a new name. */
const LONG_CACHE = [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }];
/** Logos and press files keep their name when they are replaced. */
const DAY_CACHE = [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }];

const nextConfig: NextConfig = {
  experimental: {
    // Two root layouts, app/(en) and app/fr, so that each language is served
    // with its own <html lang>: an address that matches no page is then served
    // app/global-not-found.tsx (no layout sits above both languages).
    globalNotFound: true,
  },
  images: {
    // Optimised images stay 31 days in the cache (default: 4 hours).
    minimumCacheTTL: 2678400,
  },
  async headers() {
    return [
      { source: "/:path*", headers: SECURITY_HEADERS },
      { source: "/video/:path*", headers: LONG_CACHE },
      { source: "/film/:path*", headers: LONG_CACHE },
      { source: "/img/:path*", headers: LONG_CACHE },
      { source: "/logos/:path*", headers: DAY_CACHE },
      { source: "/press/:file(.+\\.(?:svg|png))", headers: DAY_CACHE },
      // Unlisted pages and their files: out of search results.
      { source: "/r/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
  // A renamed article keeps its old address; a few addresses people type lead to the right page.
  async redirects() {
    const typed: [string, string][] = [
      ["/jobs", "/careers"],
      ["/career", "/careers"],
      ["/join", "/careers"],
      ["/fr/jobs", "/fr/careers"],
      ["/fr/career", "/fr/careers"],
      ["/carrieres", "/fr/careers"],
      ["/fr/carrieres", "/fr/careers"],
      ["/about", "/company"],
      ["/fr/about", "/fr/company"],
      ["/team", "/company#team"],
      ["/fr/team", "/fr/company#team"],
      ["/fr/equipe", "/fr/company#team"],
      ["/navigation", "/applications/navigation"],
      ["/fr/navigation", "/fr/applications/navigation"],
      ["/en", "/"],
      ["/mentions-legales", "/fr/legal"],
      ["/fr/instrument", "/instrument"],
      ["/fr/presse", "/fr/press"],
      ["/fr/glossaire", "/fr/glossary"],
      ["/fr/outils", "/fr/tools"],
    ];
    // Articles whose address used to carry a number.
    const renamedPosts = [
      ["sixteen-patent-applications", "patent-applications-july-2026"],
      ["seventeen-patent-applications", "patent-applications-september-2026"],
      ["eighteen-patent-applications", "patent-applications-september-2026"],
    ];
    return [
      ...typed.map(([source, destination]) => ({ source, destination, permanent: false })),
      ...renamedPosts.flatMap(([from, to]) =>
        ["", "/fr"].map((lang) => ({
          source: `${lang}/news/${from}`,
          destination: `${lang}/news/${to}`,
          permanent: true,
        })),
      ),
    ];
  },
};

export default nextConfig;
