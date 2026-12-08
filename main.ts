// One-Shot TypeScript Prompt Formula — make.fun entry
// program/v1: writes the reusable prompt formula to /output/entry.txt.
// Runs with no args and no env; output is a fixed constant, fully deterministic.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 1000;

const FORMULA_LINES: string[] = [
  "ONE-SHOT TS FORMULA — paste as-is, fill [BRACKETS], ship.",
  "ROLE: senior staff engineer. Build [APP] ([ONE-LINE GOAL]) in TypeScript, zero-bug, in one pass.",
  "HARD RULES: strict mode. No any, no as-casts, no @ts-ignore, no !. Every function fully typed; every branch handled; no dead code, no TODOs, no stubs.",
  "ERRORS: every failure returns a typed error or throws with context. Never swallow, never empty-catch, never log-and-continue.",
  "TESTS: write tests for [CORE BEHAVIOURS] first, watch them fail, then make them pass. Nothing ships untested.",
  "SHIP GATE (non-negotiable): npm run build && npm run lint && npm test — all green, zero warnings. Then show proof: build log, lint log, test count, one smoke run.",
  "If any gate fails, fix it and re-run all three. Never call it done on a red gate.",
  "REUSE: [BRACKETS] are the only per-project edits. Drop what doesn't apply; the gates never drop.",
];

const FORMULA: string = FORMULA_LINES.join("\n");

// The sealed gate accepts 1-1000 non-blank chars: refuse to write anything else.
if (FORMULA.length < 1 || FORMULA.length > MAX_CHARS || !/\S/.test(FORMULA)) {
  throw new Error(`formula must be 1-${MAX_CHARS} non-blank chars, got ${FORMULA.length}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, FORMULA, "utf8");
const written: string = readFileSync(OUTPUT_PATH, "utf8");
if (written !== FORMULA) {
  throw new Error("round-trip check failed: entry.txt differs from the formula");
}
console.log(`wrote ${OUTPUT_PATH} (${FORMULA.length} chars)`);
