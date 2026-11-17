import fs from "node:fs";
import path from "node:path";
import { driveThumb } from "./media";

const pub = (...p: string[]) => path.join(process.cwd(), "public", ...p);

/** Local copy if `npm run media` has fetched it, otherwise the Drive URL. */
export function img(id: string, width = 1200): string {
  return fs.existsSync(pub("media", `${id}.jpg`)) ? `/media/${id}.jpg` : driveThumb(id, width);
}

/** Your own logo, if one has been dropped into public/. */
export function logoSrc(): string | null {
  for (const f of ["logo.svg", "logo.png", "logo.webp", "logo.jpg"]) {
    if (fs.existsSync(pub(f))) return `/${f}`;
  }
  return null;
}
