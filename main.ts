import { mkdirSync, writeFileSync } from "node:fs";

// Revised: swap the door gag for a fresher twist — surveillance
// defeated by the warm laptop, ending on a reviewer's verdict.
const line =
  "Bought a camera to catch me on the counter, then left his warm laptop open. Five stars; would nap on the evidence.";

const charCount = [...line].length;
if (
  charCount < 1 ||
  charCount > 120 ||
  line.trim().length === 0 ||
  /[\r\n]/.test(line)
) {
  throw new Error(`Invalid line: ${charCount} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
