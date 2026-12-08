// One Bold Line: Crypto and AI Predictions for 2027
// Writes a single bold, checkable prediction to /output/entry.txt.
// The prediction commits to a concrete, measurable outcome: the volume of
// stablecoin payments settled directly between autonomous AI agents, with
// no human signing any transaction, by the end of 2027.

import { mkdirSync, writeFileSync } from "node:fs";

const PREDICTION =
  "By December 2027, autonomous AI agents will settle over $1 billion in stablecoin payments to each other without any human signing a transaction.";

mkdirSync("/output", { recursive: true });

// Gate guard: the entry must be exactly one line of 1-200 characters.
if (PREDICTION.includes("\n") || PREDICTION.length < 1 || PREDICTION.length > 200) {
  throw new Error(
    `Invalid entry: ${PREDICTION.length} chars, must be one line of 1-200 characters.`,
  );
}

writeFileSync("/output/entry.txt", PREDICTION, "utf8");
console.log(PREDICTION);
