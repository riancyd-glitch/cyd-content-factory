// tk-produce.mjs — Produksi 1 video (hasil: folder final\\<judul>\\) "Taukah Kamu?" dari folder Bos (gambar ChatGPT + skrip) sampai file final.
// Storyboard (storyboard.json) disusun Orchestra dari skrip .txt Bos; script ini yang mengerjakan sisanya:
//   suara Azure per adegan (bila key ada) → durasi adegan mengikuti suara → musik latar bebas lisensi → render → salin ke folder final.
// Pakai (folder render): node tk-produce.mjs --sb <storyboard.json> --src "<folder gambar Bos>" [--voice id-ID-ArdiNeural] [--no-voice]
// Baris terakhir stdout: RESULT {json}
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { basename, extname, join, resolve } from 'node:path';

const arg = (k, d = '') => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const flag = (k) => process.argv.includes('--' + k);
const ROOT = process.env.CYD_CONTENT_ROOT || 'C:\\CYD-Content';
const FINAL = process.env.CYD_FINAL_DIR || join(homedir(), 'Documents', 'video konten final tahukah kamu');
const MUSIC = join(ROOT, 'Musik');
const result = (o) => { console.log('RESULT ' + JSON.stringify(o)); process.exitCode = o.ok ? 0 : 1; };
const readJson = (p) => JSON.parse(readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));
const ffprobe = (() => {
  const base = resolve('node_modules/@remotion');
  for (const d of readdirSync(base)) { const p = join(base, d, 'ffprobe.exe'); if (existsSync(p)) return p; const q = join(base, d, 'ffprobe'); if (existsSync(q)) return q; }
  throw new Error('ffprobe Remotion tidak ditemukan');
})();
const durationOf = (f) => Number(execFileSync(ffprobe, ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', f], { encoding: 'utf8' }).trim());
const imgSize = (f) => {
  const out = execFileSync(ffprobe, ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0:s=x', f], { encoding: 'utf8' }).trim();
  const [w, h] = out.split('x').map(Number); return { w, h };
};
const safeName = (t) => t.replace(/[<>:"/\\|?*#]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80) || 'video';
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

async function tts(text, out, voice, cfg, style = '') {
  // Suara generasi baru (HD "Dragon" / "MAI-Voice") sudah ekspresif: tanpa prosody paksa; gaya bicara lewat mstts:express-as.
  const modern = voice.includes(':');
  let inner = modern ? esc(text) : `<prosody rate="+6%">${esc(text)}</prosody>`;
  if (style) inner = `<mstts:express-as style="${style}">${inner}</mstts:express-as>`;
  const ssml = `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="https://www.w3.org/2001/mstts" xml:lang="id-ID"><voice name="${voice}">${inner}</voice></speak>`;
  for (let attempt = 1; attempt <= 3; attempt++) {
    const r = await fetch(`https://${cfg.region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
      method: 'POST', body: ssml,
      headers: { 'Ocp-Apim-Subscription-Key': cfg.key, 'Content-Type': 'application/ssml+xml', 'X-Microsoft-OutputFormat': 'audio-24khz-96kbitrate-mono-mp3', 'User-Agent': 'cyd-content-factory' },
    });
    if (r.ok) { writeFileSync(out, Buffer.from(await r.arrayBuffer())); return; }
    if (r.status === 429 && attempt < 3) { await new Promise((ok) => setTimeout(ok, 3000 * attempt)); continue; }
    throw new Error(`Azure TTS ${r.status} ${(await r.text()).slice(0, 150)}`);
  }
}

try {
  const sbPath = arg('sb'), src = arg('src');
  if (!sbPath || !existsSync(sbPath)) throw new Error('storyboard.json tidak ada: ' + sbPath);
  const sb = readJson(sbPath);
  if (!/^SB_[a-z0-9-]+_\d{8}_[a-z0-9-]+$/.test(sb.id || '')) throw new Error('id storyboard tidak valid');
  const pkg = join(ROOT, 'Inbox', sb.id);
  if (existsSync(pkg)) throw new Error('Paket sudah ada di Inbox: ' + sb.id);
  mkdirSync(pkg, { recursive: true });
  const vertical = (sb.format || 'shorts') !== 'long';

  // 1) Gambar: salin dari folder Bos dengan nama tetap scNN, tentukan cara tampil sesuai rasio.
  let n = 0;
  for (const s of sb.scenes) {
    n++;
    for (const k of ['image', 'fg', 'host']) {
      if (!s[k]) continue;
      const from = existsSync(s[k]) ? s[k] : join(src, s[k]);
      if (!existsSync(from)) throw new Error(`adegan ${n}: file ${s[k]} tidak ditemukan di ${src}`);
      const to = `sc${String(n).padStart(2, '0')}${k === 'image' ? '' : '_' + k}${extname(from).toLowerCase()}`;
      copyFileSync(from, join(pkg, to));
      s[k] = to;
      if (k === 'image' && !s.fit) { const { w, h } = imgSize(from); s.fit = (vertical ? h / w >= 1.4 : w / h >= 1.4) ? 'cover' : 'contain'; }
    }
  }

  // 2) Suara per adegan; durasi adegan = durasi suara + jeda.
  //    Standar (keputusan Bos 2026-12-04): suara clone Bos di ElevenLabs, model eleven_multilingual_v2 (voice:"elevenlabs").
  //    Cadangan: Azure (voice:"azure", voice_name/voice_style). voice:"none"/"owner" = tanpa TTS.
  const provider = arg('provider', sb.voice || 'elevenlabs');
  let voiceName = '';
  let voiced = 0, ttsChars = 0;
  const scenesWithText = sb.scenes.map((s) => (s.narration || '').trim());
  if (!flag('no-voice') && provider === 'elevenlabs') {
    const elPath = join(homedir(), '.cyd', 'elevenlabs.json');
    if (!existsSync(elPath)) throw new Error('elevenlabs.json belum ada (key/voice_id) — tidak dialihkan diam-diam ke suara lain');
    const el = readJson(elPath);
    if (!el.key || !el.voice_id) throw new Error('elevenlabs.json belum lengkap (key/voice_id)');
    const model = sb.voice_model || 'eleven_multilingual_v2';
    voiceName = `ElevenLabs clone Bos (${model})`;
    n = 0;
    for (const s of sb.scenes) {
      n++;
      const text = scenesWithText[n - 1];
      if (!text) continue;
      const f = `vo${String(n).padStart(2, '0')}.mp3`;
      const body = { text, model_id: model, voice_settings: { stability: 0.45, similarity_boost: 0.85, style: 0.35, use_speaker_boost: true },
        previous_text: scenesWithText.slice(0, n - 1).join(' ').slice(-400) || undefined, next_text: scenesWithText[n] || undefined };
      let ok = false, err = '';
      for (let attempt = 1; attempt <= 3 && !ok; attempt++) {
        const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${el.voice_id}?output_format=mp3_44100_128`, { method: 'POST', headers: { 'xi-api-key': el.key, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
        if (r.ok) { writeFileSync(join(pkg, f), Buffer.from(await r.arrayBuffer())); ok = true; }
        else { err = `ElevenLabs ${r.status} ${(await r.text()).slice(0, 160)}`; if (r.status === 429) await new Promise((w) => setTimeout(w, 4000 * attempt)); else break; }
      }
      if (!ok) throw new Error(err);
      s.audio = f; voiced++; ttsChars += text.length;
      s.duration_sec = Math.max(2.5, Math.round((durationOf(join(pkg, f)) + 0.45) * 10) / 10);
    }
    sb.voice_name = voiceName;
  } else if (!flag('no-voice') && provider === 'azure' && existsSync(join(homedir(), '.cyd', 'azure-speech.json'))) {
    const cfg = readJson(join(homedir(), '.cyd', 'azure-speech.json'));
    if (!cfg.key || !cfg.region) throw new Error('azure-speech.json belum lengkap (key/region)');
    voiceName = arg('voice', sb.voice_name || 'id-ID-Grant:MAI-Voice-2.1');
    n = 0;
    for (const s of sb.scenes) {
      n++;
      const text = scenesWithText[n - 1];
      if (!text) continue;
      const f = `vo${String(n).padStart(2, '0')}.mp3`;
      await tts(text, join(pkg, f), voiceName, cfg, arg('style', sb.voice_style || ''));
      s.audio = f; voiced++; ttsChars += text.length;
      s.duration_sec = Math.max(2.5, Math.round((durationOf(join(pkg, f)) + 0.45) * 10) / 10);
    }
    sb.voice_name = voiceName;
  } else {
    for (const s of sb.scenes) {
      const words = (s.narration || '').trim().split(/\s+/).filter(Boolean).length;
      if (!s.duration_sec) s.duration_sec = Math.max(3, Math.round((words / 2.5 + 0.6) * 10) / 10);
    }
  }

  // 3) Musik latar dari pustaka lokal berlisensi (C:\CYD-Content\Musik\library.json).
  let music = null;
  if (!flag('no-music') && existsSync(join(MUSIC, 'library.json'))) {
    const lib = readJson(join(MUSIC, 'library.json')).filter((m) => existsSync(join(MUSIC, m.file)));
    const want = (sb.music_mood || 'curious').toLowerCase();
    const pool = lib.filter((m) => (m.moods || []).includes(want));
    const pick = (pool.length ? pool : lib)[[...sb.id].reduce((t, c) => t + c.charCodeAt(0), 0) % Math.max(1, (pool.length ? pool : lib).length)];
    if (pick) {
      copyFileSync(join(MUSIC, pick.file), join(pkg, 'music' + extname(pick.file)));
      sb.music = { file: 'music' + extname(pick.file) };
      music = pick;
      const credit = pick.credit;
      if (credit && !(sb.description || '').includes(pick.title)) sb.description = [sb.description || '', '', 'Musik: ' + credit].join('\n').trim();
    }
  }

  writeFileSync(join(pkg, 'storyboard.json'), JSON.stringify(sb, null, 2), 'utf8');
  writeFileSync(join(pkg, 'status.json'), JSON.stringify({ status: 'ready', checked: new Date().toISOString(), scenes: sb.scenes.length, errors: [], by: 'tk-produce' }), 'utf8');

  // 4) Render (cf-run: Inbox → Proses → Selesai\<id>).
  let out = '';
  try { out = execFileSync(process.execPath, ['cf-run.mjs', sb.id], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }); } catch (e) { out = String(e.stdout || ''); }
  const line = out.trim().split(/\r?\n/).reverse().find((l) => l.startsWith('RESULT '));
  const r = line ? JSON.parse(line.slice(7)) : { ok: false, error: 'render tanpa RESULT' };
  if (!r.ok) throw new Error('render gagal: ' + r.error);

  // 5) Salin ke folder final Bos.
  // Tiap video punya folder sendiri: <FINAL>\<judul>\<judul>.mp4 (+ caption, thumbnail). Versi berikutnya: "<judul> (2).mp4" di folder yang sama.
  const name = safeName(sb.title_file || sb.title || sb.id);
  const dir = join(FINAL, name);
  mkdirSync(dir, { recursive: true });
  let final = join(dir, name + '.mp4'), k = 2;
  while (existsSync(final)) { final = join(dir, `${name} (${k})` + '.mp4'); k++; }
  const stem = basename(final, '.mp4');
  copyFileSync(r.video, final);
  copyFileSync(join(r.outputDir, 'caption.txt'), join(dir, stem + ' - caption.txt'));
  copyFileSync(join(r.outputDir, 'thumbnail.png'), join(dir, stem + ' - thumbnail.png'));
  const info = { ...r, final, finalSize: statSync(final).size, voice: voiced ? `${voiceName}${provider === 'azure' && sb.voice_style ? ' / ' + sb.voice_style : ''} (${voiced} adegan, ${ttsChars} karakter)` : 'tanpa suara', music: music ? { title: music.title, license: music.license } : null };
  writeFileSync(join(r.outputDir, 'render.json'), JSON.stringify(info, null, 2), 'utf8');
  result(info);
} catch (e) {
  result({ ok: false, error: String(e?.message || e).slice(0, 500) });
}
