// Entry program for the make.fun bounty "One Line: The Funniest Reason
// You Are Running Late Today"
// (u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c).
//
// The excuse: one small courtesy this morning - holding a door -
// absorbs the speaker into somebody else's tenancy. The listener is
// secretly the cause: it is their landlord, their deposit, and the
// speaker has now paid it. The last word, "Twice.", is the second
// beat that makes the mistake irreversible and retellable in one
// breath. The field is saturated with external obstacles (traffic,
// alarms, cats, elevators, GPS recalculations) and with absurd events
// that merely happen to the speaker; this line takes the open
// dimension - a polite trap, sprung today, that bills the speaker
// for the listener's life.
//
// Runtime: Node standard library only (node:fs), so the same file
// runs under Node and Bun. The grader's output directory comes from
// MAKEFUN_OUTPUT_DIR; /output is the fallback. For a local check:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 200; // bounty gate: 1..200 characters, UTF-8, one line
const OUTPUT_FILE = "entry.txt"; // the one file the judge reads

const ENTRY =
  "Sorry I'm late — I held the door for your landlord this morning, he mistook me for the new tenant, and I've now paid your deposit. Twice.";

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
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/${OUTPUT_FILE}`, ENTRY, "utf8");
  console.log(`wrote ${OUTPUT_FILE} (${chars} characters) to ${outDir}`);
}

main();
