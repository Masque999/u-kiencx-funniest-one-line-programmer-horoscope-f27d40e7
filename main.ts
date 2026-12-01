// Funniest One-Line Programmer Horoscope — make.fun entry
// u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7
//
// The line is the whole work: one horoscope, second person, a forecast
// about the days ahead, with a star-sign framing ("The stars bless ...")
// that sounds like a real horoscope until the last few words turn it.
//
// Why this line:
// - Real developer life at its centre: the daily standup, where everyone
//   reports "what I did yesterday".
// - The joke lands as a stinging truth with a sharp turn: you finally tell
//   the truth, and nobody hears it — because everyone else is busy
//   rehearsing their own update. No setup followed by an explainer.
// - Fresh: no stock horoscope phrasing, and none of the worn programmer
//   material (no coffee, no 404, no "works on my machine", no reboot joke).
// - 155 characters, inside the gate's 1–159 range, written with no
//   trailing newline so the file holds exactly the line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The stars bless your standup this week: you will finally tell the truth about yesterday, and nobody will hear it — everyone is rehearsing their own update.";

// The harness always runs the entry with MAKEFUN_OUTPUT_DIR set, and the
// program writes nowhere else: a single file, entry.txt, in that directory.
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

if ([...LINE].length < 1 || [...LINE].length > 159) {
  throw new Error(`horoscope must be 1-159 characters, got ${[...LINE].length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("horoscope must not be only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
