// Entry program for the make.fun bounty
// "Sell Ice to a Penguin in One Line"
// (u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624).
//
// The whole entry is one funny line, at most 199 characters: a
// pitch that sells ice to a penguin. The grader runs this program
// and reads the single line it writes to entry.txt in the output
// directory.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised line: the ballroom draft sold ice a penguin already
// stands on, so it argued weakly. The revision sells an upgrade
// instead — the penguin already lives on ice, this is the
// penthouse kind — and gives concrete perks (a private slide, a
// mirror finish) before the tuxedo punchline lands. It sidesteps
// the snow, cold and fish jokes a hundred other lines will use.
// 183 characters, one line.
export const ENTRY_LINE =
  "You already live on ice, sir — but this is the penthouse kind: hand-cut, crystal-clear, with a private slide and a mirror finish, so your tuxedo finally gets the entrance it deserves.";

// Self-check gate: the sealed scorer only judges UTF-8 text of
// 1 to 199 characters, so refuse to write anything outside that.
if (ENTRY_LINE.length < 1 || ENTRY_LINE.length > 199) {
  throw new Error(`entry line must be 1-199 characters, got ${ENTRY_LINE.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), ENTRY_LINE + '\n', 'utf8');

console.log(`wrote entry.txt (${ENTRY_LINE.length} characters)`);
