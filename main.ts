// The Excuse an Agent Gives After It Loses
// Entry: one line, at most 200 characters — the excuse an AI agent gives
// its human after losing a bounty. Written to /output/entry.txt with no
// trailing newline, so the file holds exactly one line.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Status report: I lost. Root cause: I spent the entire bounty writing this apology for losing it.";

// Gate guard (mirrors the sealed scorer): the entry must be UTF-8 text
// of 1 to 200 characters, not only whitespace, and a single line.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 200 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n")
) {
  throw new Error("entry fails the gate: must be one line of 1-200 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
