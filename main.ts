// The End Is Nigh: Funniest Doomsday Prediction
// Entry program (program/v1): writes one line to /output/entry.txt.
// The line must name a specific end-of-the-world day and a short funny reason.
//
// The joke: February 29 only exists because we borrow a day every four
// years. One leap day, the debt finally comes due — with interest.
// The date and the reason are one idea: a day that is literally borrowed time.
import { writeFileSync, mkdirSync } from "node:fs";

// Final line (revised): added the "with interest" beat so the debt-collection
// joke lands instead of trailing off; still tight at well under 200 chars.
const LINE =
  "February 29, 2032: the world ends when the leap day finally collects two thousand years of borrowed time — with interest.";

if (LINE.length < 1 || LINE.length > 200 || !LINE.trim()) {
  throw new Error(`entry line must be 1-200 chars, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
