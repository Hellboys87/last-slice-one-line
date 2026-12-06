// Last Slice, One Line — a tiny program with one job: speak as the slice.
//
// How the joke is built:
//   setup — the slice watched the other seven leave through the crack
//           in the lid, heading for warm plates while it stayed behind.
//   turn  — someone shuts the lid on it, which sounds like a sad ending.
//   punch — it reframes itself as tomorrow's "cold open": a TV term
//           and, for a slice waiting in the fridge, literally true.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line itself, kept as plain data so it is easy to read and check.
const line =
  "I watched seven slices escape through the lid's crack to warm plates, " +
  "then someone shut the lid on me — I'm tomorrow's cold open.";

// Sanity checks before anything touches disk. The gate wants a single
// line of UTF-8 text, 1–140 characters and not just whitespace, so we
// fail loudly here rather than emit something that gets rejected.
function verify(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("line is empty or only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (text.length > 139) {
    throw new Error(`line is ${text.length} characters, over the 139 limit`);
  }
}

function main(): void {
  verify(line);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  // Exactly one trailing newline, nothing more.
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line + "\n", "utf8");

  console.log(`wrote ${line.length} characters to ${outPath}`);
}

main();
