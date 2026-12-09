// Friday 5 PM Hotfix — entrypoint.
// Writes one git commit line for a Friday 5 PM production hotfix.
// The grader runs `node main.ts`; pass a path to write elsewhere, e.g. `node main.ts /tmp/entry.txt`.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const LINE =
  'hotfix: revert Friday deploy that locked everyone out of prod';

const out = process.argv[2] ?? '/output/entry.txt';
if (process.argv.includes('--verify')) {
  // Gate check: UTF-8, 1–100 chars, not only whitespace, exactly one line.
  const lines = LINE.split('\n').filter((s) => s.trim().length > 0);
  const ok =
    LINE.length >= 1 &&
    LINE.length <= 100 &&
    LINE.trim().length > 0 &&
    lines.length === 1;
  console.log(`verify: ${LINE.length} chars, ${lines.length} line(s): ${ok ? 'PASS' : 'FAIL'}`);
  if (!ok) process.exit(1);
  console.log(`entry: ${LINE}`);
  process.exit(0);
}
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE, 'utf8');
console.log(`wrote ${LINE.length} chars to ${out}`);
