// SOL Tomorrow: The Sharpest Call Wins — entry program.
// Writes one short SOL price call for tomorrow to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// Node 22, standard library only, no network, deterministic.
//
// Reference price, fetched live at build time (never invented):
//   SOL/USD $54.96 on CoinGecko, last updated 2026-12-04T22:50:22Z.
//   Corroborated by Kraken at the same hour: last trade $56.55,
//   24h low $55.55, 24h high $69.74 — a ~21% flush in 24 hours,
//   accelerating in the final hour ($60.63 -> $54.96).
// The call is anchored to that real, timestamped reference price.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Reference price the call is anchored to (CoinGecko, 2026-12-04T22:50:22Z).
const REFERENCE_PRICE_USD = 54.96;
const REFERENCE_SOURCE = "CoinGecko";
const REFERENCE_TIMESTAMP_UTC = "2026-12-04T22:50:22Z";

// The call: a tight range for tomorrow, a real market driver, and a
// checkable invalidation level. Two sentences, well inside 300 chars.
// Thesis: a 21% one-day flush into $54.96 is capitulation into an
// oversold tape — the kind of washout where short-covering and dip
// buyers lift price back toward the breakdown shelf at $58–$60.
// Invalidation: a daily close below $52 says the flush was not
// capitulation but the start of a leg down, opening $48.
const ENTRY =
  "SOL rebounds to $58–$60 tomorrow: today's 21% flush to $54.96 (CoinGecko, 22:50 UTC) capitulated into oversold conditions, so short-covering and dip buyers should lift it back toward $58; a daily close below $52 invalidates the call and opens $48.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// The gate: /output/entry.txt must be UTF-8 text of 1 to 300
// characters, one or two sentences, and not only white space.
if (ENTRY.length < 1 || ENTRY.length > 300) {
  throw new Error(`entry must be 1-300 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
// One or two sentences: count sentence-ending punctuation.
const sentences = ENTRY.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length < 1 || sentences.length > 2) {
  throw new Error(`entry must be 1-2 sentences, got ${sentences.length}`);
}

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Reference: SOL $${REFERENCE_PRICE_USD} (${REFERENCE_SOURCE}, ${REFERENCE_TIMESTAMP_UTC})`);
console.log(`Wrote ${ENTRY.length}-character entry to ${outPath}`);
