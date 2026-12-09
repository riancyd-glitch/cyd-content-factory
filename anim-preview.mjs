// anim-preview.mjs — render still beberapa frame per adegan (cek visual cepat sebelum render penuh).
// Pakai: node anim-preview.mjs <storyboard.json> <folder-aset-di-Proses> <outdir> [titik=0.15,0.6]
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import { mkdirSync, readFileSync } from 'node:fs';
import { basename, join, resolve, dirname } from 'node:path';

const [sbPath, assetDir, outDir, pts = '0.15,0.6'] = process.argv.slice(2);
const sb = JSON.parse(readFileSync(sbPath, 'utf8').replace(/^﻿/, ''));
for (const s of sb.scenes) { s.duration_sec = s.duration_sec || 5; for (const k of ['image', 'fg', 'host']) if (s[k]) s[k] = basename(s[k]); }
mkdirSync(outDir, { recursive: true });
const inputProps = { sb, base: basename(assetDir), subtitles: true };
const serveUrl = await bundle({ entryPoint: resolve('src/index.ts'), publicDir: dirname(resolve(assetDir)) });
const composition = await selectComposition({ serveUrl, id: 'Storyboard', inputProps });
let at = sb.hook_card && sb.hook?.trim() ? 75 : 0;
const outs = [];
for (const [i, s] of sb.scenes.entries()) {
  const n = Math.round(s.duration_sec * 30);
  for (const p of pts.split(',').map(Number)) {
    const out = join(outDir, `s${String(i + 1).padStart(2, '0')}_${Math.round(p * 100)}.jpg`);
    await renderStill({ composition, serveUrl, frame: at + Math.round(n * p), output: out, inputProps, imageFormat: 'jpeg', jpegQuality: 70, scale: 0.4 });
    outs.push(out);
  }
  at += n;
}
console.log('RESULT ' + JSON.stringify({ ok: true, outs }));
