// Standup Alibi Sprint — writes one excuse line to the output directory.
//
// Grader: MAKEFUN_OUTPUT_DIR=/output (its mount). Locally defaults to ./out.
// Never deletes the output directory itself — only clears its contents,
// because the grader's /output is a mount (deleting it -> EBUSY -> exit 1).
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry line, three beats: scene (treadmill desk) -> escalation
// (full sprint at 9 a.m.) -> punch (legs outlasted the meeting).
const LINE =
  "I took standup on the treadmill desk, hit a full sprint at 9 a.m., and my legs outlasted the meeting.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });

// Gate self-check: the sealed scorer requires 1–180 chars, not only
// whitespace, single line. Fail loudly instead of shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 180 || LINE.trim() === "" || LINE.includes("\n")) {
  console.error(`entry line fails gate: ${LINE.length} chars`);
  process.exit(1);
}

// Clear CONTENTS only, never the directory itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
