import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NOT_FOUND_METADATA_FR } from "../../components/NotFoundPage";

/**
 * Any address under /fr that matches no page. Without this route it would be
 * served app/global-not-found.tsx, which is in English; here it reaches
 * app/fr/not-found.tsx, inside the French document.
 */
export const metadata: Metadata = NOT_FOUND_METADATA_FR;

export default function UnknownFrenchPage() {
  notFound();
}
