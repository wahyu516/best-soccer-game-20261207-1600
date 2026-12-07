// Garuda Kickoff: copy game/ and screenshots/ to the output directory and
// write the dossier make.fun's own library builds from them.
// Paths resolve beside this file, not the process working directory: the
// grader may launch main.ts from anywhere, and a bare 'game' would ENOENT.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
// Safety guard: never write into the repo itself or the filesystem root.
if (out === resolve(here) || out === resolve('/')) {
  throw new Error(`Refusing unsafe output directory: ${out}`);
}
mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
writeFileSync(join(out, 'dossier.json'), buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
}));
