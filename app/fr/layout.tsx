import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import SiteShell, { SITE_METADATA, SITE_VIEWPORT } from "../components/SiteShell";
import { BRAND, DESCRIPTOR, SHARE_IMAGE } from "../lib/fr/facts";

const TITLE = `${BRAND} · ${DESCRIPTOR} pour la navigation`;
const DESCRIPTION =
  "Spectral Flow conçoit des capteurs quantiques à diamant. La première application est une navigation fiable sans GPS\u00A0: un instrument conçu pour lire le champ magnétique de la Terre et donner chaque position avec sa borne d’erreur.";

/** The site's metadata, in French: what a page under /fr inherits when it does not set its own. */
export const metadata: Metadata = {
  ...SITE_METADATA,
  title: { default: TITLE, template: `%s · ${BRAND}` },
  description: DESCRIPTION,
  keywords: [
    "capteurs quantiques à diamant",
    "centres NV du diamant",
    "magnétomètre quantique",
    "navigation magnétique",
    "navigation sans GPS",
    "navigation sans GNSS",
    "capteurs quantiques",
  ],
  openGraph: {
    images: [SHARE_IMAGE],
    title: TITLE,
    description: DESCRIPTION,
    url: "/fr",
    siteName: BRAND,
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    images: [SHARE_IMAGE],
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};
export const viewport: Viewport = SITE_VIEWPORT;

/** Root layout of every page under /fr: the whole document is declared French. */
export default function FrenchRootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <SiteShell lang="fr">{children}</SiteShell>;
}
