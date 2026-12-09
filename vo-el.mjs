// vo-el.mjs — buat VO per adegan dengan suara clone Bos (ElevenLabs multilingual_v2). Pakai: node vo-el.mjs <vo.json> <outDir>
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path'; import { homedir } from 'node:os';
const [, , voPath, outDir] = process.argv;
const el = JSON.parse(readFileSync(join(homedir(), '.cyd', 'elevenlabs.json'), 'utf8').replace(/^﻿/, ''));
if (!el.key || !el.voice_id) throw new Error('elevenlabs.json belum lengkap');
const vo = JSON.parse(readFileSync(voPath, 'utf8'));
mkdirSync(outDir, { recursive: true });
let chars = 0;
for (let i = 0; i < vo.length; i++) {
  const s = vo[i], f = join(outDir, s.id + '.mp3');
  if (existsSync(f)) { console.log('skip', s.id); continue; }
  const text = s.text.replace(/@([A-Za-z0-9_.]+)/g, 'at $1'); // read social handles naturally
  const body = { text, model_id: 'eleven_multilingual_v2', voice_settings: { stability: 0.45, similarity_boost: 0.85, style: 0.35, use_speaker_boost: true },
    previous_text: vo[i - 1]?.text, next_text: vo[i + 1]?.text };
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${el.voice_id}?output_format=mp3_44100_128`, { method: 'POST', headers: { 'xi-api-key': el.key, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  if (!r.ok) throw new Error(`ElevenLabs ${r.status} ${(await r.text()).slice(0, 200)}`);
  writeFileSync(f, Buffer.from(await r.arrayBuffer())); chars += text.length; console.log('ok', s.id, text.length);
}
console.log('TOTAL_CHARS', chars);
