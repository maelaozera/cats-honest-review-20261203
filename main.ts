import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The cat's honest review of its human: one line, 114 characters.
// Food service, closed doors, the warm laptop, and the 3am zoomies,
// folded into a single verdict.
const REVIEW =
  "You open cans like a pro and doors like a coward. " +
  "The laptop is warm, the zoomies are non-negotiable. Three stars.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, REVIEW, "utf8");
