import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'AI agents will out-earn humans by 2027: a person sells 2,000 hours a year, an agent sells 8,760 — then photocopies itself for free.';

function writeEntry(): void {
  const candidates = ['/output', import.meta.dirname];
  for (const dir of candidates) {
    try {
      mkdirSync(dir, { recursive: true });
      writeFileSync(join(dir, 'entry.txt'), line + '\n', 'utf8');
      return;
    } catch {
      // fall through to the next candidate directory
    }
  }
  throw new Error('no writable output directory found');
}

writeEntry();
console.log(line);
