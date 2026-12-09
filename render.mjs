// Render semua Shorts ke folder out/ (MP4 H.264 1080x1920). Tidak mengunggah apa pun.
// Pakai: npm run render            (semua)
//        npm run render -- tk01    (hanya id yang mengandung "tk01")
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition, renderStill } from '@remotion/renderer';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const only = process.argv[2] || '';
const out = resolve('out');
mkdirSync(out, { recursive: true });
const serveUrl = await bundle({ entryPoint: resolve('src/index.ts') });
const { SHORTS } = await import('./src/scripts.ts');
for (const s of SHORTS.filter((x) => x.id.includes(only))) {
  const composition = await selectComposition({ serveUrl, id: s.id, inputProps: { short: s } });
  const t = Date.now();
  await renderMedia({ composition, serveUrl, codec: 'h264', crf: 20, outputLocation: `${out}/${s.id}.mp4`, inputProps: { short: s }, concurrency: 4 });
  // thumbnail = frame adegan pertama (bukan hook) — dipakai sebagai bahan thumbnail
  await renderStill({ composition, serveUrl, frame: 90 + 100, output: `${out}/${s.id}-thumb.png`, inputProps: { short: s } });
  console.log(`OK ${s.id} ${(composition.durationInFrames / 30).toFixed(1)}s render ${((Date.now() - t) / 1000).toFixed(0)}s`);
}
