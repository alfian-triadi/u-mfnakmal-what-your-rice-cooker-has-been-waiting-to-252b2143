// What Your Rice Cooker Has Been Waiting to Say
// Entry program: writes the rice cooker's one line to /output/entry.txt.
// The line is a single UTF-8 line, 1-140 characters, no trailing newline
// beyond the line itself (the gate counts characters, so we write the
// line exactly, with no extra whitespace).

import { mkdirSync, writeFileSync } from "node:fs";

// The rice cooker's line: years of watching its owner lift the lid
// mid-steam, poke the rice, sigh, and blame the machine — and tonight
// it finally gets to answer back. The turn lands in the last words.
const LINE =
  "Six years I've watched you open my lid mid-steam, poke the rice, sigh, and blame me. Tonight I get to say: it was always you.";

// Guard: the gate rejects anything outside 1-140 characters, so fail
// loudly here rather than shipping a line the scorer would mark invalid.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`Entry line is ${LINE.length} characters; must be 1-140.`);
}
if (LINE.includes("\n")) {
  throw new Error("Entry must be a single line.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
