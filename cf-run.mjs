// cf-run.mjs — Render 1 paket storyboard ChatGPT menjadi video. Lokal di PC, gratis, tanpa upload.
// Pakai (dari folder render):  node cf-run.mjs <SB_id>            render paket Inbox\<SB_id>
//                              node cf-run.mjs --list             daftar paket di Inbox + status
//                              node cf-run.mjs <SB_id> --force    render walau status.json bukan "ready" (tidak disarankan)
// Hasil: C:\CYD-Content\Selesai\<SB_id>\{video.mp4, thumbnail.png, caption.txt, storyboard.json, render.json, paket\}
// Baris terakhir stdout selalu: RESULT {json}
import { bundle } from '@remotion/bundler';
import { renderMedia, renderStill, selectComposition } from '@remotion/renderer';
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const ROOT = process.env.CYD_CONTENT_ROOT || 'C:\\CYD-Content';
const INBOX = join(ROOT, 'Inbox'), PROSES = join(ROOT, 'Proses'), SELESAI = join(ROOT, 'Selesai');
const args = process.argv.slice(2);
const force = args.includes('--force');
const id = args.find((a) => !a.startsWith('--')) || '';
const readJson = (p) => JSON.parse(readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));
const result = (o) => { console.log('RESULT ' + JSON.stringify(o)); process.exitCode = o.ok ? 0 : 1; };

if (args.includes('--list')) {
  const rows = existsSync(INBOX) ? readdirSync(INBOX).filter((d) => d.startsWith('SB_') && statSync(join(INBOX, d)).isDirectory()) : [];
  result({ ok: true, inbox: rows.map((d) => {
    const st = existsSync(join(INBOX, d, 'status.json')) ? readJson(join(INBOX, d, 'status.json')) : { status: 'unknown' };
    let itemId = '';
    try { itemId = readJson(join(INBOX, d, 'storyboard.json')).itemId || ''; } catch { /* */ }
    return { id: d, status: st.status, errors: st.errors || [], itemId };
  }) });
  process.exit();
}
if (!/^SB_[a-z0-9-]+_\d{8}_[a-z0-9-]+$/.test(id)) { result({ ok: false, error: 'ID paket tidak valid: ' + id }); process.exit(); }

// Paket bisa di Inbox (baru) atau Proses (render sebelumnya terhenti). Versi -v2 dst. diambil yang terbaru.
const candidates = [INBOX, PROSES].flatMap((dir) => (existsSync(dir) ? readdirSync(dir) : [])
  .filter((d) => d === id || d.startsWith(id + '-v')).map((d) => join(dir, d)))
  .sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs);
if (!candidates.length) { result({ ok: false, id, error: 'Paket belum ada di Inbox. Pastikan ZIP/JSON dari ChatGPT sudah diunduh ke Downloads dengan nama ' + id }); process.exit(); }
const src = candidates[0];

const status = existsSync(join(src, 'status.json')) ? readJson(join(src, 'status.json')) : { status: 'unknown', errors: ['status.json tidak ada'] };
if (status.status !== 'ready' && !force) { result({ ok: false, id, error: 'Paket belum valid: ' + (status.errors || []).join('; ') }); process.exit(); }
const sb = readJson(join(src, 'storyboard.json'));
const missing = [];
for (const s of sb.scenes || []) {
  if (s.fg && !existsSync(join(src, s.fg))) {
    // ChatGPT tidak berhasil membuat lapisan objek → turunkan ke 1 lapis, jangan gagal total.
    missing.push(s.fg); delete s.fg;
  }
  if (s.type === 'footage' && s.video && !existsSync(join(src, s.video))) { missing.push(s.video); delete s.video; }
}
const voice = readdirSync(src).find((f) => /^(voice|narasi|narration)\.(mp3|m4a|wav)$/i.test(f));
if (voice) sb.audio = voice;
const footageGaps = (sb.scenes || []).filter((s) => s.type === 'footage' && !s.video).length;

const work = join(PROSES, id);
const out = join(SELESAI, id);
const t0 = Date.now();
try {
  mkdirSync(PROSES, { recursive: true });
  if (src !== work) { if (existsSync(work)) throw new Error('Folder Proses sudah ada: ' + work); renameSync(src, work); }
  mkdirSync(out, { recursive: true });
  const inputProps = { sb, base: id, subtitles: true };
  const serveUrl = await bundle({ entryPoint: resolve('src/index.ts'), publicDir: PROSES });
  const composition = await selectComposition({ serveUrl, id: 'Storyboard', inputProps });
  await renderMedia({ composition, serveUrl, codec: 'h264', crf: 20, outputLocation: join(out, 'video.mp4'), inputProps, concurrency: 4 });
  const hook = sb.hook_card && sb.hook?.trim() ? 75 : 0;
  const first = Math.round((Number(sb.scenes?.[0]?.duration_sec) || 4) * 30);
  await renderStill({ composition, serveUrl, frame: Math.min(composition.durationInFrames - 1, hook + Math.round(first * 0.7)), output: join(out, 'thumbnail.png'), inputProps });
  const tags = (sb.hashtags || []).join(' ');
  writeFileSync(join(out, 'caption.txt'), '\uFEFF' + [
    'JUDUL:', sb.title || '', '',
    'DESKRIPSI (YouTube):', sb.description || '', '', tags, '',
    'CAPTION PENDEK (Reels/TikTok):', (sb.caption || sb.title || '') + ' ' + tags, '',
    'KOMENTAR SEMATAN:', sb.pinned_comment || '', '',
    'TEKS THUMBNAIL:', sb.thumbnail_text || '', '',
    'SUMBER:', ...(sb.sources || []).map((s) => `- ${s.title || s.claim || ''} ${s.url}`),
  ].join('\r\n'), 'utf8');
  writeFileSync(join(out, 'storyboard.json'), JSON.stringify(sb, null, 2), 'utf8');
  const info = { ok: true, id, itemId: sb.itemId || '', outputDir: out, video: join(out, 'video.mp4'), seconds: +(composition.durationInFrames / 30).toFixed(1),
    width: composition.width, height: composition.height, scenes: sb.scenes.length, voice: voice ? 'file:' + voice : 'tanpa suara', missingLayers: missing, footageGaps,
    renderSec: Math.round((Date.now() - t0) / 1000), at: new Date().toISOString() };
  writeFileSync(join(out, 'render.json'), JSON.stringify(info, null, 2), 'utf8');
  renameSync(work, join(out, 'paket'));
  result(info);
} catch (e) {
  // Kembalikan paket ke Inbox agar bisa diperbaiki & dijalankan ulang.
  try { if (existsSync(work) && !existsSync(join(INBOX, id))) renameSync(work, join(INBOX, id)); } catch { /* */ }
  try { writeFileSync(join(existsSync(join(INBOX, id)) ? join(INBOX, id) : out, 'render-error.txt'), String(e?.stack || e), 'utf8'); } catch { /* */ }
  result({ ok: false, id, itemId: sb.itemId || '', error: String(e?.message || e).slice(0, 400) });
}
