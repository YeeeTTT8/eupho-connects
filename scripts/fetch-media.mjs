// Copies every image the site uses from Google Drive into public/media/,
// so the site serves its own files instead of loading them from Drive.
// Usage: npm run media
import fs from "node:fs";
import path from "node:path";

const src = fs.readFileSync(path.join("src", "lib", "media.ts"), "utf8");
const ids = [...new Set([...src.matchAll(/"([\w-]{25,})"/g)].map((m) => m[1]))];
const out = path.join("public", "media");
fs.mkdirSync(out, { recursive: true });

let ok = 0;
for (const id of ids) {
  const file = path.join(out, `${id}.jpg`);
  if (fs.existsSync(file)) { ok++; continue; }
  try {
    const res = await fetch(`https://drive.google.com/thumbnail?id=${id}&sz=w1600`);
    const type = res.headers.get("content-type") ?? "";
    if (!res.ok || !type.startsWith("image/")) throw new Error(`${res.status} ${type}`);
    fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
    ok++;
    console.log("saved", id);
  } catch (e) {
    console.log("FAILED", id, String(e.message ?? e));
  }
}
console.log(`\n${ok}/${ids.length} images in ${out}`);
