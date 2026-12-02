import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line sales pitch: sunscreen sold to a vampire as freedom from the sun.
const LINE =
  "One coat of SPF 50 and the sun stops being a death sentence — run noon errands, eat brunch on a patio, and stop scheduling your entire afterlife around sunset.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Length gate: entry.txt is LINE + one trailing newline, so the file must
// be 1..199 chars total (LINE itself 1..198). Reject empty/whitespace-only
// lines too — a blank pitch is not a pitch.
const text = LINE + "\n";
if (text.length < 1 || text.length > 199) {
  throw new Error(`entry length ${text.length} is outside 1..199`);
}
if (!LINE.trim()) {
  throw new Error("entry line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line with no internal newline");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${text.length} chars)`);
