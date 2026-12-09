// Pratinjau still per adegan (skala 0.5) ke folder preview/. Tidak mengunggah apa pun.
import { bundle } from '@remotion/bundler';
import { selectComposition, renderStill } from '@remotion/renderer';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
const only = process.argv[2] || '';
const out = resolve('preview'); mkdirSync(out, { recursive: true });
const serveUrl = await bundle({ entryPoint: resolve('src/index.ts') });
const { SHORTS } = await import('./src/scripts.ts');
for (const s of SHORTS.filter((x) => x.id.includes(only))) {
  const composition = await selectComposition({ serveUrl, id: s.id, inputProps: { short: s } });
  for (let i = 0; i < s.scenes.length; i++) {
    await renderStill({ composition, serveUrl, frame: 90 + i * 150 + 100, output: `${out}/${s.id}-s${i}.png`, inputProps: { short: s }, scale: 0.5 });
  }
  console.log('OK', s.id);
}
