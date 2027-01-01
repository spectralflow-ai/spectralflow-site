import type { MetadataRoute } from "next";
import { SITE_URL } from "./lib/facts";

// Pages under /r/ are unlisted: kept out of the sitemap, and out of search results by a noindex
// header (next.config.ts). They are not disallowed here: a crawler that may not open a page
// never reads its noindex.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
