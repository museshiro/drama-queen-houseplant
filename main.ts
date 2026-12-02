// Drama Queen Houseplant — writes one dramatic line in the voice of an
// unwatered houseplant to /output/entry.txt.
// The line: a dying plant revises its will — its owner's fingerprints go
// to the police, its last green leaf to the neighbour who owns a can.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I've revised my will to leave your fingerprints to the police and my last green leaf to the neighbor who owns a watering can.";

// Fail loudly rather than silently shipping a line the gate would reject.
if (LINE.length < 1 || LINE.length > 140 || !LINE.trim()) {
  throw new Error(`entry line is ${LINE.length} chars; gate requires 1-140 non-blank chars`);
}

const outDir = "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {
  // /output may already exist (grader mounts it); continue regardless.
}
try {
  writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
} catch (err) {
  // Fall back to a relative output dir if /output is not writable.
  try {
    mkdirSync("output", { recursive: true });
    writeFileSync("output/entry.txt", LINE, "utf8");
  } catch {
    throw err;
  }
}
