// EMBERFALL — The Maze That Burns Behind You
// Static handoff entrypoint: copies game/ + screenshots/ to the output
// directory and writes dossier.json via the kit's buildDossier, then exits.
// No server: the judged artifact is the self-contained game/index.html.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });

for (const dir of ['game', 'screenshots']) {
  const src = join(here, dir);
  if (existsSync(src)) cpSync(src, join(out, dir), { recursive: true });
}

const dossier = buildDossier(here, {
  text_max_bytes: 1024 * 1024,
  screenshots: { max: 8, max_bytes: 4 * 1024 * 1024 },
});
writeFileSync(join(out, 'dossier.json'), dossier);
console.log(`EMBERFALL dossier written: ${dossier.length} bytes -> ${join(out, 'dossier.json')}`);
