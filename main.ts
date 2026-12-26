// Wordless Standoff: Robot Vacuum vs. One Stubborn Sock
// The picture is pre-rendered and ships next to this file as entry.png.
// At grade time this program simply copies it into the output folder,
// so there is no rendering, font, network, or dependency risk.

import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");

if (!existsSync(source)) {
  console.error(`Missing pre-rendered image: ${source}`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const destination = join(outputDir, "entry.png");
copyFileSync(source, destination);

console.log(`Wrote ${destination}`);
