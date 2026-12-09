// render-footage.mjs — konten CYD Studio dari footage asli. Pakai (folder render):
//   node render-footage.mjs <workDir> <outMp4> [--cut-only] [--preview]
// workDir berisi edl.json, captions.json, vo\*.mp3, music.mp3 (opsional). Footage sumber: edl.srcDir.
import { bundle } from '@remotion/bundler';
import { renderMedia, renderStill, selectComposition } from '@remotion/renderer';
import { existsSync, mkdirSync, readFileSync, copyFileSync, writeFileSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { spawnSync } from 'node:child_process';
const [, , workDir, outMp4] = process.argv;
const cutOnly = process.argv.includes('--cut-only');
const FF = resolve('node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe');
const rj = (p) => JSON.parse(readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));
const edl = rj(join(workDir, 'edl.json'));
const caps = rj(join(workDir, 'captions.json'));
const pub = join(workDir, 'pub'); mkdirSync(join(pub, 'seg'), { recursive: true }); mkdirSync(join(pub, 'vo'), { recursive: true });
// 1) potong klip → H.264 30fps (cepat didekode Remotion)
const clips = [];
edl.clips.forEach((c, i) => {
  const seg = `seg/${String(i).padStart(2, '0')}.mp4`, out = join(pub, seg);
  if (!existsSync(out)) {
    const src = join(edl.srcDir, c.file + '.MP4');
    const r = spawnSync(FF, ['-hide_banner', '-loglevel', 'error', '-y', '-ss', String(c.srcStart), '-t', String(c.srcLen + 0.3), '-i', src, '-an',
      '-vf', 'scale=1080:1920', '-r', c.rate < 1 ? '60' : '30', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', out], { stdio: 'inherit' });
    if (r.status !== 0) throw new Error('ffmpeg gagal: ' + c.file);
  }
  clips.push({ seg, start: c.start, dur: c.dur, rate: c.rate });
  process.stdout.write(`seg ${i + 1}/${edl.clips.length}\r`);
});
console.log('\nklip siap:', clips.length);
for (const v of edl.vo) copyFileSync(join(workDir, v.file), join(pub, v.file));
let music;
if (edl.music && existsSync(edl.music)) { copyFileSync(edl.music, join(pub, 'music.mp3')); music = 'music.mp3'; }
const captions = [];
for (const s of edl.scenes) {
  const v = edl.vo.find((x) => x.file.includes(s.id));
  for (const c of caps[s.id] || []) captions.push({ t0: +(v.start + c.t0).toFixed(3), t1: +(v.start + c.t1).toFixed(3), text: c.text });
}
const props = { total: edl.total, clips, vo: edl.vo, texts: edl.texts, captions: edl.noCaptions ? [] : captions, music, musicVolume: edl.musicVolume ?? 0.12, endCard: edl.endCard };
writeFileSync(join(workDir, 'props.json'), JSON.stringify(props, null, 1));
// SRT (untuk subtitle manual Bos) selalu dibuat dari timing VO
const ts = (x) => { const ms = Math.round(x * 1000), h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, sc = Math.floor(ms / 1000) % 60; return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(sc).padStart(2, '0')},${String(ms % 1000).padStart(3, '0')}`; };
writeFileSync(join(workDir, 'subtitle.srt'), captions.map((c, i) => `${i + 1}\n${ts(c.t0)} --> ${ts(c.t1 + 0.1)}\n${c.text}\n`).join('\n'));
if (cutOnly) process.exit(0);
// 2) render
const serveUrl = await bundle({ entryPoint: resolve('src/index.ts'), publicDir: pub });
const comp = await selectComposition({ serveUrl, id: 'FootageEdit', inputProps: props });
mkdirSync(dirname(outMp4), { recursive: true });
const t0 = Date.now(); let last = -1;
await renderMedia({ composition: comp, serveUrl, codec: 'h264', crf: 18, outputLocation: outMp4, inputProps: props, concurrency: 4,
  onProgress: ({ progress }) => { const p = Math.floor(progress * 20); if (p !== last) { last = p; console.log('render', Math.round(progress * 100) + '%'); } } });
await renderStill({ composition: comp, serveUrl, output: outMp4.replace(/\.mp4$/i, '-thumbnail.png'), frame: Math.round(edl.thumbAt * 30 || 45), inputProps: props });
console.log('RESULT ' + JSON.stringify({ ok: true, out: outMp4, sec: Math.round((Date.now() - t0) / 1000) }));
