import Image from "next/image";
import type { Lang } from "../lib/i18n";

/**
 * One computed picture per application, in the same language: the contour
 * lines of a calculated field, and one blue element.
 *
 *   navigation         a synthetic magnetic relief, a route, a position and its bound
 *   life-sciences      the field of a few spins, drawn as small magnets, in cells
 *   semiconductors     the field above a current path (Biot and Savart)
 *   quantum-computing  a driven spin: time runs down, detuning runs across
 *
 * They are calculations, not measurements; where one is shown large, its
 * caption says so.
 */

type Words = { alt: string; caption: string };

const WORDS: Record<Lang, Record<string, Words>> = {
  en: {
    navigation: {
      alt: "Contour lines of a magnetic relief, crossed by a route that ends in a position and its dashed error bound.",
      caption: "A magnetic relief, a route, a position and its error bound. Computed, not measured.",
    },
    "life-sciences": {
      alt: "Contour lines of the magnetic field of a few small magnets placed in the outlines of cells.",
      caption: "The magnetic field of a few spins in cells, each one a tiny magnet. Computed, not measured.",
    },
    semiconductors: {
      alt: "Contour lines of the magnetic field above a winding current path.",
      caption: "The magnetic field above a current path, as a sensor would see it. Computed, not measured.",
    },
    "quantum-computing": {
      alt: "Chevron pattern of a spin driven by microwaves, with one oscillation drawn in blue.",
      caption:
        "A spin driven by microwaves. Time reads from top to bottom, the offset from resonance from left to right. Computed, not measured.",
    },
  },
  fr: {
    navigation: {
      alt: "Lignes de niveau d’un relief magnétique, traversées par une trajectoire qui aboutit à une position et à sa borne d’erreur en pointillés.",
      caption: "Un relief magnétique, une trajectoire, une position et sa borne d’erreur. Un calcul, pas une mesure.",
    },
    "life-sciences": {
      alt: "Lignes de niveau du champ magnétique de quelques petits aimants placés dans des contours de cellules.",
      caption: "Le champ magnétique de quelques spins dans des cellules, chacun un minuscule aimant. Un calcul, pas une mesure.",
    },
    semiconductors: {
      alt: "Lignes de niveau du champ magnétique au-dessus d’un chemin de courant sinueux.",
      caption: "Le champ magnétique au-dessus d’un chemin de courant, tel que le verrait un capteur. Un calcul, pas une mesure.",
    },
    "quantum-computing": {
      alt: "Motif en chevrons d’un spin commandé par des micro-ondes, avec une oscillation tracée en bleu.",
      caption:
        "Un spin commandé par des micro-ondes\u00A0: le temps s’écoule de haut en bas, l’écart à la résonance se lit de gauche à droite. Un calcul, pas une mesure.",
    },
  },
};

export default function FieldImage({
  slug,
  lang = "en",
  dark = false,
  captioned = false,
  rounded = false,
  priority = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  className = "",
}: {
  slug: string;
  lang?: Lang;
  /** The version for a dark (cinema) section. */
  dark?: boolean;
  /** Shown as a figure, with its text and caption. Without it the picture is decorative: the card around it has its own words. */
  captioned?: boolean;
  rounded?: boolean;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  const words = WORDS[lang][slug];
  if (!words) return null;
  const image = (
    <div className={`relative overflow-hidden aspect-[4/3] ${rounded ? "rounded-[var(--radius)]" : ""}`}>
      <Image
        src={`/img/fields/${slug}-${dark ? "dark" : "light"}.webp`}
        alt={captioned ? words.alt : ""}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    </div>
  );
  if (!captioned) return <div className={className}>{image}</div>;
  return (
    <figure className={className}>
      {image}
      <figcaption className="mt-3.5 text-sm leading-6" style={{ color: "var(--muted)" }}>
        {words.caption}
      </figcaption>
    </figure>
  );
}
