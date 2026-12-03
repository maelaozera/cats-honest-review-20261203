import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The cat's honest review of its human: one line, 114 characters.
// Food service, closed doors, the warm laptop, and the 3am zoomies,
// folded into a single verdict.

const OUTPUT_PATH = "/output/entry.txt";
const MIN_LENGTH = 1;
const MAX_LENGTH = 120;

// Each clause of the review is a named part so the line is built
// from pieces instead of one literal string.
const REVIEW_PARTS: readonly string[] = [
  "You open cans like a pro and doors like a coward.",
  "The laptop is warm, the zoomies are non-negotiable.",
  "Three stars.",
];

// Join the named parts into the single review line. Each part is
// trimmed first so stray whitespace in a part can never produce a
// double space or change the line's length.
function buildReview(parts: readonly string[]): string {
  return parts.map((part) => part.trim()).join(" ");
}

// The competition gate: one line, 1-120 characters, no trailing newline.
function validateReview(review: string): void {
  if (review.length < MIN_LENGTH || review.length > MAX_LENGTH) {
    throw new Error(
      `Review must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${review.length}`,
    );
  }
  if (review.includes("\n")) {
    throw new Error("Review must be a single line");
  }
}

const REVIEW = buildReview(REVIEW_PARTS);
validateReview(REVIEW);

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, REVIEW, "utf8");
