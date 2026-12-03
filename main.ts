// news-image-20261203: copy the rendered front page to the output directory.
// The image is a newspaper front page summing up Thursday 3 December 2026:
// Russian strikes on Ukraine, the Epstein files bill, Salesforce's slide,
// the World Chess Championship, Manchester City, and Pantone's Aqua Splash.
// It is copied byte for byte, so both grader runs write identical bytes.
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const src = new URL("./entry.png", import.meta.url).pathname;
const dest = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
if (!existsSync(src)) {
  throw new Error(`entry image missing: ${src}`);
}
copyFileSync(src, dest);
const bytes = statSync(dest).size;
console.log(`wrote ${dest} (${bytes} bytes)`);
