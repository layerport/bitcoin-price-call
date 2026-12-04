// Bitcoin Price Call: One Number, One Case
// Writes a single deterministic BTC/USD forecast for 21:00 WIB
// (14:00 UTC) on 5 December 2026 to /output/entry.txt.
// No network, no randomness, no environment input: the same
// bytes come out on every run.

import { mkdirSync, writeFileSync } from "node:fs";

// The call: $55,000. Reasoning, in brief:
// - 3 Dec crash: $59,345 -> $50,855 (-10.5%) on quantum fears.
// - The flush cleared $2.64B of longs; Fear & Greed printed 6.
// - $55,000 is the 50% retracement of that crash leg.
// - Invalidation: a break of the $50,855 low.
const ENTRY =
  "BTC $55,000 at 21:00 WIB 5 Dec 2026. " +
  "After the 3 Dec quantum-fear crash from $59,345 to $50,855 " +
  "flushed $2.64B of longs, Extreme Fear (6) and ETF outflows " +
  "mark capitulation. A dead-cat bounce to the 50% retracement " +
  "near $55,000 is the first stop. Wrong if $50,855 breaks.";

const OUT_DIR = "/output";
const OUT_PATH = `${OUT_DIR}/entry.txt`;

// The gate allows 1-280 UTF-8 characters, not only whitespace.
// Check the length up front so a bad edit fails loudly here
// instead of producing an invalid entry downstream.
function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry is ${text.length} chars, must be 1-280`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function main(): void {
  validateEntry(ENTRY);
  mkdirSync(OUT_DIR, { recursive: true });
  // No trailing newline: the file holds exactly the entry text.
  writeFileSync(OUT_PATH, ENTRY, "utf8");
}

main();
