// u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b:
// "The End Is Nigh: Funniest Doomsday Prediction".
//
// The entry is one line naming the day the world ends and a short
// funny reason for it. The date fits the joke: March 14 is Pi Day, and
// the world ends over pie — the group chat finally agrees on a
// restaurant, and the waiter is out of pie. One idea, not two halves.
//
// The program writes that line to the grader's output directory.
// The kit's competition.yaml names the output file /output/entry.txt,
// so the program writes entry.txt and also prints the line to stdout.
// No network, no randomness, Node 22 stdlib only.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "March 14, 2027: on Pi Day, the world ends when the group chat finally agrees on a restaurant \u2014 and the waiter says, \u201cSorry, we\u2019re out of pie.\u201d";

// Guard: the gate rejects entries over 200 characters, so fail loudly
// here rather than shipping an invalid entry.
if ([...TEXT].length > 200) {
  throw new Error(`entry is ${[...TEXT].length} chars, over the 200 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n");
console.log("wrote entry.txt");
console.log(TEXT);
