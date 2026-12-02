// Standup Alibi Sprint — one excuse, one file.
//
// This little program exists to do a single job: take the alibi line
// below and drop it into entry.txt, ready for the judge to read. Before
// it writes anything it sanity-checks the line against the gate rules
// (a line has to be real text, no longer than 180 characters, and free
// of line breaks), and it tidies the output folder first so no stale
// file from an earlier run hangs around.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse itself. It runs in three beats, and each one earns its
// keep: the scene opens on the treadmill desk, so the reader pictures
// the setup at once; the middle escalates to a full sprint at 9 a.m.,
// which is where the absurdity lands; and the punchline flips the
// expectation — the legs outlast the meeting, not the other way round.
// One sentence, no detours, so the payoff arrives in a single breath.
const ALIBI =
  "I took standup on the treadmill desk, hit a full sprint at 9 a.m., and my legs outlasted the meeting.";

// Where the file goes. The grader points here with an env var; running
// it by hand drops the file into a local ./out folder instead.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";

// Gate check, done before anything is written: a blank line, a line
// stuffed with only spaces, one past the 180-character cap, or one
// smuggling a newline inside it is not a valid entry, so stop loudly
// rather than ship it.
if (
  ALIBI.trim().length === 0 ||
  ALIBI.length > 180 ||
  ALIBI.includes("\n")
) {
  console.error(
    "Entry line is not valid: it must be non-empty, at most 180 characters, and a single line.",
  );
  process.exit(1);
}

// Make sure the folder is there, then sweep out whatever it already
// holds. Only the contents go — the folder itself stays put, because
// the grader's output path is a mount and deleting it would break
// the run.
mkdirSync(outputDir, { recursive: true });
for (const item of readdirSync(outputDir)) {
  rmSync(join(outputDir, item), { recursive: true, force: true });
}

// The line, plus one trailing newline, as UTF-8.
writeFileSync(join(outputDir, "entry.txt"), ALIBI + "\n", "utf8");
console.log(`Wrote entry.txt to ${outputDir}`);
