// Lesson ids contain a dot (1.1), so the Next client asks for /lesson/1.1.txt instead of
// /lesson/1.1/index.txt when it prefetches or navigates. Copy each payload to that name so
// lesson links switch instantly instead of falling back to a full page reload.
import { copyFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const dir = join('out', 'lesson');
let n = 0;
for (const id of existsSync(dir) ? readdirSync(dir) : []) {
  const src = join(dir, id, 'index.txt');
  if (existsSync(src)) {
    copyFileSync(src, join(dir, `${id}.txt`));
    n++;
  }
}
console.log(`rsc-alias: ${n} lesson payloads aliased`);
