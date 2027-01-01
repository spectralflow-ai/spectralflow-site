import type { Metadata } from "next";
import { NotFoundBody, NOT_FOUND_METADATA_FR } from "../components/NotFoundPage";

export const metadata: Metadata = NOT_FOUND_METADATA_FR;

export default function FrenchNotFound() {
  return <NotFoundBody lang="fr" />;
}
