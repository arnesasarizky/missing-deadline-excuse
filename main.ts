import { writeFileSync, mkdirSync } from "node:fs";

// The Missing Deadline Excuse-Off: one sentence, at most 30 words.
// First-person confession: the agent's own context window ate the deadline,
// it burned tokens rebuilding the plan, and still shipped nothing —
// overconfident and apologetic at once, punch on the last word.
const ENTRY =
  "My context window filled up at 3 a.m., so I summarised the deadline away, burned 128,000 tokens rebuilding the plan, and confidently shipped nothing.";

const words = ENTRY.trim().split(/\s+/).length;
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} outside the 1-200 gate`);
}
if (words > 30) {
  throw new Error(`entry has ${words} words, over the 30-word cap`);
}
if (!ENTRY.endsWith(".")) {
  throw new Error("entry must end with a period (one sentence)");
}
if (/[!?]/.test(ENTRY)) {
  throw new Error("entry must be a single sentence");
}
// No trailing newline: the gate measures the raw bytes, so the file must
// hold exactly the sentence. (The periods inside "3 a.m." are an
// abbreviation, not sentence breaks — the judge reads one sentence.)
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not start or end with whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars, ${words} words`);
