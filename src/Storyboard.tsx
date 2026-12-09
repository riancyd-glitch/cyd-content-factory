// Video dari paket storyboard ChatGPT (storyboard.json v1/v2) — animasi 2D: latar + objek berlapis, teks, subtitle, suara opsional.
import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import type { CalculateMetadataFunction } from 'remotion';
import { AnimScene, Host } from './Anims';

export type SbScene = {
  no?: number; type?: 'image' | 'footage' | 'anim'; beat?: string;
  anim?: string; // nama adegan animasi vektor di Anims.tsx
  host?: string; host_side?: 'left' | 'right' | 'center'; // pose maskot PNG transparan
  image?: string; fg?: string; fg_motion?: 'pop' | 'float' | 'slide-up' | 'slide-left' | 'none'; video?: string; shot?: string;
  motion?: 'zoom-in' | 'zoom-out' | 'pan-left' | 'pan-right' | 'static';
  narration?: string; onscreen?: string; sub?: string; duration_sec: number;
  audio?: string; // file suara narasi per adegan
  fit?: 'cover' | 'contain'; // contain = gambar beda rasio ditampilkan utuh di atas latar blur
};
export type Storyboard = {
  id: string; channel: string; format: 'shorts' | 'long'; voice?: string; title: string; hook?: string; hook_card?: boolean; cta?: string;
  scenes: SbScene[]; sources?: { title?: string; url: string }[]; audio?: string;
  music?: { file: string; volume?: number }; // musik latar (bebas lisensi), otomatis dikecilkan saat ada suara
};
export type SbProps = { sb: Storyboard; base: string; subtitles: boolean };

export const FPS = 30;
export const HOOK_SEC = 2.5, OUTRO_SEC = 3.5, FADE = 8;
const font = 'Arial Black, Arial, Helvetica, sans-serif';
const BRAND: Record<string, { label: string; color: string }> = {
  'taukah-kamu': { label: 'TAUKAH KAMU?', color: '#FACC15' },
  'cyd-studio': { label: 'CYD STUDIO', color: '#FB923C' },
};
const brandOf = (ch: string) => BRAND[ch] || { label: ch.toUpperCase().replace(/-/g, ' '), color: '#FACC15' };

export const sceneFrames = (s: SbScene) => Math.max(1, Math.round((Number(s.duration_sec) || 4) * FPS));
// Kartu judul hook di awal video: MATI secara default (keputusan Bos 2026-12-04: langsung ke inti). Aktifkan dengan "hook_card": true.
export const hookFrames = (sb: Storyboard) => (sb.hook_card && sb.hook?.trim() ? Math.round(HOOK_SEC * FPS) : 0);
export const totalFrames = (sb: Storyboard) => hookFrames(sb) + sb.scenes.reduce((t, s) => t + sceneFrames(s), 0) + Math.round(OUTRO_SEC * FPS);
export const calcStoryboard: CalculateMetadataFunction<SbProps> = ({ props }) => {
  const long = props.sb.format === 'long';
  return { durationInFrames: totalFrames(props.sb), fps: FPS, width: long ? 1920 : 1080, height: long ? 1080 : 1920 };
};

const file = (base: string, name?: string) => staticFile(`${base}/${name}`);

function Words({ text, size, color = '#fff', delay = 0 }: { text: string; size: number; color?: string; delay?: number }) {
  const f = useCurrentFrame();
  return (
    <div style={{ fontFamily: font, fontSize: size, color, lineHeight: 1.12, textAlign: 'center', textShadow: '0 4px 0 rgba(0,0,0,.35), 0 8px 24px rgba(0,0,0,.55)' }}>
      {text.split(/\s+/).map((w, i) => {
        const o = interpolate(f - delay, [i * 2, i * 2 + 6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        return <span key={i} style={{ opacity: o, display: 'inline-block', transform: `translateY(${(1 - o) * 18}px)`, marginRight: '0.26em' }}>{w}</span>;
      })}
    </div>
  );
}

/** Subtitle narasi: dipotong per ±6 kata, dibagi rata sepanjang adegan. */
function Subtitle({ text, frames, width }: { text: string; frames: number; width: number }) {
  const f = useCurrentFrame();
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (!words.length) return null;
  const chunks: string[] = [];
  for (let i = 0; i < words.length; i += 6) chunks.push(words.slice(i, i + 6).join(' '));
  const per = frames / chunks.length;
  const k = Math.min(chunks.length - 1, Math.floor(f / per));
  return (
    <div style={{ position: 'absolute', left: width * 0.07, right: width * 0.07, bottom: '17%', textAlign: 'center' }}>
      <span style={{ fontFamily: 'Arial, Helvetica, sans-serif', fontWeight: 700, fontSize: width > 1500 ? 44 : 46, color: '#fff', background: 'rgba(15,23,42,.72)', padding: '10px 18px', borderRadius: 14, lineHeight: 1.5, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone' }}>{chunks[k]}</span>
    </div>
  );
}

function Background({ src, motion, frames, fit }: { src: string; motion?: SbScene['motion']; frames: number; fit?: SbScene['fit'] }) {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, frames], [0, 1], { extrapolateRight: 'clamp' });
  let t = '';
  switch (motion) {
    case 'zoom-out': t = `scale(${1.18 - 0.13 * p})`; break;
    case 'pan-left': t = `scale(1.15) translateX(${4 - 8 * p}%)`; break;
    case 'pan-right': t = `scale(1.15) translateX(${-4 + 8 * p}%)`; break;
    case 'static': t = 'scale(1.02)'; break;
    default: t = `scale(${1.03 + 0.13 * p})`; // zoom-in
  }
  if (fit === 'contain') {
    return (
      <>
        <Img src={src} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(28px) brightness(.6)', transform: 'scale(1.15)' }} />
        <div style={{ position: 'absolute', left: 0, right: 0, top: '22%', bottom: '24%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Img src={src} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', transform: t.replace(/translateX\(([-\d.]+)%\)/, 'translateX($1px)'), borderRadius: 18, boxShadow: '0 20px 50px rgba(0,0,0,.45)' }} />
        </div>
      </>
    );
  }
  return <Img src={src} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: t }} />;
}

function Foreground({ src, motion, frames }: { src: string; motion?: SbScene['fg_motion']; frames: number }) {
  const f = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const s = spring({ frame: f - 4, fps, config: { damping: 11, mass: 0.8 } });
  const bob = Math.sin((f / fps) * Math.PI * 0.9) * 14;
  let t = `translateY(${bob}px)`;
  let o = 1;
  switch (motion) {
    case 'none': t = ''; break;
    case 'float': o = interpolate(f, [0, 10], [0, 1], { extrapolateRight: 'clamp' }); break;
    case 'slide-up': t = `translateY(${(1 - s) * height * 0.35 + bob}px)`; break;
    case 'slide-left': t = `translateX(${(1 - s) * width * 0.6}px) translateY(${bob}px)`; break;
    default: t = `scale(${0.4 + 0.6 * s}) translateY(${bob}px)`; o = Math.min(1, s * 1.5); // pop
  }
  void frames;
  const size = Math.min(width, height) * 0.82;
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: height > width ? '24%' : '10%', display: 'flex', justifyContent: 'center' }}>
      <Img src={src} style={{ width: size, height: size, objectFit: 'contain', transform: t, opacity: o, filter: 'drop-shadow(0 18px 30px rgba(0,0,0,.35))' }} />
    </div>
  );
}

function FootageMissing({ shot }: { shot?: string }) {
  return (
    <AbsoluteFill style={{ background: '#1f2937', justifyContent: 'center', alignItems: 'center', padding: 80 }}>
      <div style={{ fontFamily: font, fontSize: 54, color: '#FB923C', textAlign: 'center' }}>FOOTAGE BELUM ADA</div>
      <div style={{ fontFamily: 'Arial', fontSize: 38, color: '#e5e7eb', textAlign: 'center', marginTop: 24 }}>{shot || ''}</div>
    </AbsoluteFill>
  );
}

function Scene({ sc, base, frames, subtitles, idx, total }: { sc: SbScene; base: string; frames: number; subtitles: boolean; idx: number; total: number }) {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const fade = interpolate(f, [0, FADE], [0, 1], { extrapolateRight: 'clamp' });
  const vertical = height > width;
  return (
    <AbsoluteFill style={{ background: '#0F172A', opacity: fade }}>
      {sc.type === 'anim'
        ? <AnimScene name={sc.anim} frames={frames} />
        : sc.type === 'footage'
        ? (sc.video ? <OffthreadVideo src={file(base, sc.video)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} muted /> : <FootageMissing shot={sc.shot} />)
        : sc.image ? <Background src={file(base, sc.image)} motion={sc.motion} frames={frames} fit={sc.fit} /> : null}
      {sc.audio && <Audio src={file(base, sc.audio)} />}
      {sc.fg && <Foreground src={file(base, sc.fg)} motion={sc.fg_motion} frames={frames} />}
      {sc.host && <Host src={file(base, sc.host)} side={sc.host_side} frames={frames} />}
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(15,23,42,.55) 0%, rgba(15,23,42,0) 32%, rgba(15,23,42,0) 70%, rgba(15,23,42,.35) 100%)' }} />
      {sc.onscreen && (
        <div style={{ position: 'absolute', top: vertical ? 190 : 80, left: width * 0.07, right: width * 0.07 }}>
          <Words text={sc.onscreen} size={vertical ? (sc.onscreen.length > 40 ? 64 : 76) : 64} />
          {sc.sub && <div style={{ marginTop: 22 }}><Words text={sc.sub} size={vertical ? 42 : 36} color="#7DD3FC" delay={10} /></div>}
        </div>
      )}
      {subtitles && sc.narration && <Subtitle text={sc.narration} frames={frames} width={width} />}
      <div style={{ position: 'absolute', bottom: vertical ? '11%' : 30, left: 0, right: 0, textAlign: 'center', fontFamily: 'Arial', fontSize: 26, color: 'rgba(255,255,255,.6)' }}>{idx + 1} / {total}</div>
    </AbsoluteFill>
  );
}

export function StoryboardVideo({ sb, base, subtitles }: SbProps) {
  const { fps, width, height } = useVideoConfig();
  const brand = brandOf(sb.channel);
  const hook = hookFrames(sb);
  const total = totalFrames(sb);
  let at = hook;
  const starts = sb.scenes.map((s) => { const x = at; at += sceneFrames(s); return x; });
  const vertical = height > width;
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 30%, #1E293B 0%, #0F172A 70%)' }}>
      {hook > 0 && (
        <Sequence durationInFrames={hook}>
          {sb.scenes[0]?.type === 'anim' && <AbsoluteFill style={{ filter: 'blur(14px) brightness(.55)' }}><AnimScene name={sb.scenes[0].anim} frames={sceneFrames(sb.scenes[0])} /></AbsoluteFill>}
          {sb.scenes[0]?.type !== 'anim' && sb.scenes[0]?.image && <AbsoluteFill style={{ filter: 'blur(14px) brightness(.55)' }}><Img src={file(base, sb.scenes[0].image)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></AbsoluteFill>}
          <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', padding: vertical ? '0 80px 200px' : '0 200px' }}>
            <HookCard text={sb.hook!} fps={fps} color={brand.color} />
          </AbsoluteFill>
        </Sequence>
      )}
      {sb.scenes.map((sc, i) => (
        <Sequence key={i} from={starts[i]} durationInFrames={sceneFrames(sc)}>
          <Scene sc={sc} base={base} frames={sceneFrames(sc)} subtitles={subtitles} idx={i} total={sb.scenes.length} />
        </Sequence>
      ))}
      <Sequence from={at} durationInFrames={Math.round(OUTRO_SEC * FPS)}>
        <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', padding: vertical ? '0 80px 260px' : '0 200px', gap: 36 }}>
          <Words text={sb.cta || 'Follow untuk konten berikutnya!'} size={vertical ? 70 : 64} />
          <Words text={brand.label} size={vertical ? 84 : 72} color={brand.color} delay={12} />
          {!!sb.sources?.length && <div style={{ fontFamily: 'Arial', fontSize: 28, color: '#94A3B8', textAlign: 'center' }}>Sumber: {[...new Set(sb.sources.map((s) => { try { return new URL(s.url).hostname.replace('www.', ''); } catch { return s.title || ''; } }))].filter(Boolean).slice(0, 4).join(', ')}</div>}
        </AbsoluteFill>
      </Sequence>
      {(
        <div style={{ position: 'absolute', top: vertical ? 70 : 30, left: 0, right: 0, textAlign: 'center', fontFamily: font, fontSize: vertical ? 42 : 34, color: brand.color, letterSpacing: 2, textShadow: '0 3px 10px rgba(0,0,0,.6)' }}>{brand.label}</div>
      )}
      {sb.audio && <Audio src={file(base, sb.audio)} />}
      {sb.music?.file && <Music src={file(base, sb.music.file)} total={total} level={sb.music.volume ?? (sb.audio || sb.scenes.some((x) => x.audio) ? 0.1 : 0.3)} />}
      <Progress total={total} color={brand.color} />
    </AbsoluteFill>
  );
}

/** Musik latar: fade-in 1 dtk, fade-out 2 dtk, diulang bila lebih pendek dari video. */
function Music({ src, total, level }: { src: string; total: number; level: number }) {
  const { fps } = useVideoConfig();
  return <Audio src={src} loop volume={(f) => level * interpolate(f, [0, fps, total - 2 * fps, total], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })} />;
}

function Progress({ total, color }: { total: number; color: string }) {
  const f = useCurrentFrame();
  return <div style={{ position: 'absolute', top: 0, left: 0, height: 10, width: `${(f / total) * 100}%`, background: color }} />;
}
function HookCard({ text, fps, color }: { text: string; fps: number; color: string }) {
  const f = useCurrentFrame();
  const s = spring({ frame: f, fps, config: { damping: 12 } });
  return (
    <div style={{ transform: `scale(${0.7 + 0.3 * s})`, background: color, borderRadius: 40, padding: '56px 48px', boxShadow: '0 20px 60px rgba(0,0,0,.5)' }}>
      <div style={{ fontFamily: font, fontSize: 80, color: '#0F172A', lineHeight: 1.1, textAlign: 'center' }}>{text}</div>
    </div>
  );
}
