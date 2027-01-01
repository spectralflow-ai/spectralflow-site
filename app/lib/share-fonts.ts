import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** Geist for share images: the image renderer reads TTF files, not the web font of the pages. */
export async function geist() {
  const read = (file: string) => readFile(join(process.cwd(), "app/fonts", file));
  const [regular, semibold] = await Promise.all([read("Geist-Regular.ttf"), read("Geist-SemiBold.ttf")]);
  return [
    { name: "Geist", data: regular, weight: 400 as const, style: "normal" as const },
    { name: "Geist", data: semibold, weight: 600 as const, style: "normal" as const },
  ];
}
