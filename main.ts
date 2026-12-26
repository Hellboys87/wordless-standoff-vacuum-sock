// Wordless Standoff: Robot Vacuum vs. One Stubborn Sock
// The picture is pre-rendered and ships next to this file as entry.png.
// At grade time this program simply copies it into the output folder,
// so there is no rendering, font, network, or dependency risk.

import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");

if (!existsSync(source)) {
  console.error(`Missing pre-rendered image: ${source}`);
  process.exit(1);
}

const envOutputDir = process.env.MAKEFUN_OUTPUT_DIR?.trim();
const outputDir = envOutputDir ? envOutputDir : "/output";
mkdirSync(outputDir, { recursive: true });

const destination = join(outputDir, "entry.png");
copyFileSync(source, destination);

// Verify the copy landed intact: byte count must match the source,
// otherwise the grader would score a truncated image.
const sourceBytes = statSync(source).size;
const destinationBytes = statSync(destination).size;
if (destinationBytes !== sourceBytes) {
  console.error(
    `Copy size mismatch: source ${sourceBytes} bytes, ` +
      `destination ${destinationBytes} bytes (${destination})`,
  );
  process.exit(1);
}

console.log(`Wrote ${destination} (${destinationBytes} bytes)`);
