// make.fun entry: "Sell a Comb to a Bald Man in One Line".
// Writes one sales line (1 to 199 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const LINE =
  'Extended warranty, $4.99, for your pet rock: it has run flawlessly for four billion years, sir, which is exactly when things go.';

const length = [...LINE].length;
if (length < 1 || length > 199 || LINE.includes('\n')) {
  throw new Error(`entry must be one line of 1 to 199 characters, got ${length}`);
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', LINE, 'utf8');
