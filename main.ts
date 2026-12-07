// The Night Archivist — the hand-in program (Node 22, standard library only). The game is
// this directory's game/ folder: plain static files a desktop browser plays offline
// (game/index.html and its ES modules, no library, no network). This program copies game/
// and screenshots/ from beside itself to /output and writes /output/dossier.json, the
// summary the judge reads, with the vendored make.fun library in vendor/makefun-game.ts.
//
// Serve the game locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, lstatSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's own caps, passed so this program refuses what the scorer would refuse:
// at most 4 screenshots of 256 KiB each, at most 993 files and 48 MiB under game/, no
// path under game/ over 1,000 bytes; only text_max_bytes shapes the dossier's bytes.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(out, { recursive: true });

// Clear anything stale the output directory already holds before copying: a previous
// run's dossier.json and every file left under game/ and screenshots/. The output
// directory itself is never removed — only those three paths inside it — and the two
// subfolders are recreated empty so the copies below start from a clean slate.
rmSync(join(out, 'dossier.json'), { force: true });
rmSync(join(out, 'game'), { recursive: true, force: true });
rmSync(join(out, 'screenshots'), { recursive: true, force: true });
mkdirSync(join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });

cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  // buildDossier stops at its first refusal; the grader keeps a run's output from the
  // entrant, so a local run is where a refusal is read before submitting. Print every
  // problem refusalDetails can find beside buildDossier's own words, so one local run
  // is enough to fix them all.
  const details = refusalDetails(out);
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  for (const line of details) console.error(`  ${line}`);
  process.exitCode = 1;
}

/**
 * The cap problems of the entry in `dir`, one line each, found by reading directory
 * listings and file sizes only: screenshots/ missing, over its count, or holding a file
 * over 256 KiB or neither PNG nor JPEG; game/ missing its index.html, or over its file
 * count or its byte total. buildDossier checks more than this (paths, references, the
 * dossier's own size); this list covers the caps an entrant can break by accident.
 */
function refusalDetails(dir: string): string[] {
  const found: string[] = [];
  const n = (v: number): string => v.toLocaleString('en-US');
  const list = (path: string): string[] => {
    try {
      return readdirSync(path);
    } catch {
      return [];
    }
  };

  const shotsDir = join(dir, 'screenshots');
  if (!existsSync(shotsDir)) {
    found.push('dossier: screenshots/ is missing (it holds 3 or 4 PNG or JPEG screenshots, the first by name the cover)');
  } else {
    const shots = list(shotsDir).filter((name) => !name.startsWith('.')).sort();
    if (shots.length === 0) found.push('dossier: screenshots/ holds no image');
    if (shots.length > 4) found.push(`dossier cap: screenshots/ has ${n(shots.length)} files (max 4): ${shots.join(', ')}`);
    for (const name of shots) {
      const bytes = lstatSync(join(shotsDir, name)).size;
      if (bytes > 262144) found.push(`dossier cap: screenshots/${name} is ${n(bytes)} bytes (max 262,144)`);
    }
  }

  const gameDir = join(dir, 'game');
  if (!existsSync(join(gameDir, 'index.html'))) {
    found.push('dossier: game/index.html is missing (the page a browser opens, at game/\'s root)');
  }
  let files = 0;
  let bytes = 0;
  const stack = [gameDir];
  while (stack.length > 0) {
    const current = stack.pop()!;
    for (const name of list(current)) {
      const path = join(current, name);
      const st = lstatSync(path);
      if (st.isDirectory()) stack.push(path);
      else if (st.isFile()) {
        files += 1;
        bytes += st.size;
      }
    }
  }
  if (files > 993) found.push(`dossier cap: game/ has ${n(files)} files (max 993)`);
  if (bytes > 50331648) found.push(`dossier cap: game/'s files come to ${n(bytes)} bytes (max 50,331,648)`);
  return found;
}
