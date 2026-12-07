import fs from "node:fs";
import path from "node:path";
import type { ImageRef } from "@/features/landing/content";
import { v2PhotoAlts, type V2PhotoKey } from "./content";

/** Server-only: returns the photo if public/images/v2/<key>.webp exists, else null (page never breaks). */
export function v2Photo(key: V2PhotoKey): ImageRef | null {
  const rel = `images/v2/${key}.webp`;
  if (!fs.existsSync(path.join(process.cwd(), "public", rel))) return null;
  return { src: `/images/v2/${key}.webp`, alt: v2PhotoAlts[key] };
}
