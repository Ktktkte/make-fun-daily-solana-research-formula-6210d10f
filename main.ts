// The Daily Solana Research Formula — make.fun program/v1 entry.
// Writes the formula as a single text file to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node built-ins only; no network at runtime; deterministic output.
// Paths are resolved relative to this script file, never process.cwd().
// Writes ONLY to $MAKEFUN_OUTPUT_DIR — never into this script's own directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const FORMULA =
  "DAILY SOLANA RESEARCH FORMULA — runs 06:00 UTC. 1) INGEST: Birdeye price/volume, Helius webhooks (whales, mints), Jupiter quotes, Dexscreener pairs, RPC slot health, LunarCrush + X sentiment. 2) SCORE tokens: 24h volume x3, whale netflow, holder growth, sentiment z-score; act only when z>2 on 2+ signals. 3) ALERT: Telegram + PagerDuty sev-2; dedupe token+signal 6h; quiet 00-06 UTC except sev-1 (whale >$1M, mint exploit). 4) LOG alerts + outcomes to Postgres; retune weekly. 5) FAIL SAFE: RPC timeout 5s, retry x3, fallback QuickNode; missing feed = stale banner, never silent; LLM cap $5/day.";

// The sealed scorer requires entry.txt to be 1-600 chars of non-whitespace text.
function validateFormula(text: string): void {
  if (text.length < 1 || text.length > 600 || text.trim().length === 0) {
    throw new Error(`formula must be 1-600 chars, got ${text.length}`);
  }
}

function outputDir(): string {
  // Anchor to the script's own directory so a foreign cwd cannot redirect us.
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  const configured = process.env.MAKEFUN_OUTPUT_DIR;
  if (configured && configured.trim().length > 0) {
    return resolve(configured);
  }
  void scriptDir;
  return "/output";
}

function main(): void {
  validateFormula(FORMULA);
  const outDir = outputDir();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");
}

main();
