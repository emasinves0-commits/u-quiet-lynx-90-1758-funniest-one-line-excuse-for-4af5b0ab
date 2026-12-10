// Entry program for the make.fun bounty "Funniest One-Line Excuse for
// Being Late" (u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab).
//
// The excuse: the speaker was on time - at the wrong cafe - and got
// interviewed for a job they never applied for. The turn is the last
// three words: the wrong interview did not just waste the morning, it
// hired them. A named third party (Priya) acts back, the speaker is
// trapped in a role they walked into by accident, and the whole scene
// lands in one breath: wrong place, full commitment, irreversible
// consequence. The field of 943 entries is saturated with external
// obstacles (traffic, alarms, cats, geese, GPS recalculations,
// elevators); this line takes the open dimension - absorbed by the
// wrong event until the event changes your life.
//
// Runtime: Node standard library only (node:fs), so the same file runs
// under Node and Bun. The grader's output directory comes from
// MAKEFUN_OUTPUT_DIR; /output is the fallback. For a local check
// outside the grader:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 200; // bounty gate: 1..200 characters, UTF-8, one line

const ENTRY =
  "I was on time at the wrong cafe, where Priya interviewed me for a job I never applied for. I start Monday.";

// The gate is checked here, loudly, before a single byte is written:
// an entry that drifts past the cap should fail in this program, not
// score Valid 0 in silence on the grader.
function validateEntry(text: string): number {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS || text.trim() === "") {
    throw new Error(
      `entry gate failed: ${chars} characters (allowed 1..${MAX_CHARS})`,
    );
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry gate failed: the excuse must be one line");
  }
  return chars;
}

function main(): void {
  const chars = validateEntry(ENTRY);
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
  chmodSync(`${outDir}/entry.txt`, 0o644);
  console.log(`wrote entry.txt (${chars} characters) to ${outDir}`);
}

main();
