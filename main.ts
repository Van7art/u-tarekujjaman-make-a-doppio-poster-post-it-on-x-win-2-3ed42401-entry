// Doppio poster entry for make.fun (Node 22, standard library only).
//
// The entry is the X post itself: the poster (poster.png) is posted on X
// from a public account with the caption the bounty asks for, and POST.json
// names that post. This program copies the entry's files from the
// repository into the grader's output directory, where the house reads
// POST.json and writes its own reading of the post's counts.
// No network, no wall clock, no files outside this repository; two runs
// of this program write the same bytes.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
for (const name of ['POST.json', 'poster.png']) {
  copyFileSync(join(BOT_DIR, name), join(OUTPUT_DIR, name));
}
