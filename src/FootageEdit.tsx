// FootageEdit.tsx — edit video dari footage asli (CYD Studio): potongan klip + VO + musik + teks overlay + caption.
// Props dibangun oleh render-footage.mjs dari edl.json + captions.json. File ada di publicDir (seg/, vo/, music.mp3).
import React from 'react';
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import type { CalculateMetadataFunction } from 'remotion';

export type FeClip = { seg: string; start: number; dur: number; rate: number };
export type FeText = { start: number; dur: number; text: string; style: 'hook' | 'title' | 'label' | 'fail' };
export type FeCap = { t0: number; t1: number; text: string };
export type FeProps = {
  total: number; clips: FeClip[]; vo: { file: string; start: number }[]; texts: FeText[]; captions: FeCap[];
  music?: string; musicVolume?: number; endCard?: { start: number; lines: string[] };
};

export const calcFootage: CalculateMetadataFunction<FeProps> = ({ props }) => ({ durationInFrames: Math.ceil(props.total * 30), fps: 30, width: 1080, height: 1920 });

const FONT = '"Arial Black", "Segoe UI Black", Impact, Arial, sans-serif';
const stroke = (px: number, c = '#000') => `${-px}px ${-px}px 0 ${c}, ${px}px ${-px}px 0 ${c}, ${-px}px ${px}px 0 ${c}, ${px}px ${px}px 0 ${c}, 0 ${px}px 0 ${c}, 0 ${-px}px 0 ${c}, ${px}px 0 0 ${c}, ${-px}px 0 0 ${c}`;

const Clip: React.FC<{ c: FeClip }> = ({ c }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const len = Math.max(1, Math.round(c.dur * fps));
  const z = interpolate(f, [0, len], [1.0, 1.06]);
  return (
    <AbsoluteFill style={{ backgroundColor: 'black', overflow: 'hidden' }}>
      <OffthreadVideo src={staticFile(c.seg)} playbackRate={c.rate} muted
        style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${z})` }} />
    </AbsoluteFill>
  );
};

const Overlay: React.FC<{ t: FeText }> = ({ t }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const len = Math.round(t.dur * fps);
  const pop = spring({ frame: f, fps, config: { damping: 12, stiffness: 180 } });
  const out = interpolate(f, [len - 8, len], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  if (t.style === 'fail') {
    const shake = f < 12 ? Math.sin(f * 2.2) * 14 : 0;
    return <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', opacity: out }}>
      <div style={{ fontFamily: FONT, fontSize: 190, color: '#ff2a2a', transform: `rotate(-8deg) scale(${0.4 + 0.6 * pop}) translateX(${shake}px)`, textShadow: stroke(7, '#fff') + ', 0 10px 30px rgba(0,0,0,.6)', letterSpacing: 4 }}>{t.text}</div>
    </AbsoluteFill>;
  }
  if (t.style === 'hook') {
    return <AbsoluteFill style={{ alignItems: 'center', top: 300, opacity: out }}>
      <div style={{ fontFamily: FONT, fontSize: 104, lineHeight: 1.05, color: '#FFE14D', textAlign: 'center', padding: '0 60px', transform: `scale(${0.5 + 0.5 * pop})`, textShadow: stroke(6) + ', 0 12px 30px rgba(0,0,0,.55)' }}>{t.text}</div>
    </AbsoluteFill>;
  }
  if (t.style === 'title') {
    return <AbsoluteFill style={{ alignItems: 'center', top: 330, opacity: out }}>
      <div style={{ fontFamily: FONT, fontSize: 88, color: '#fff', textAlign: 'center', padding: '0 50px', transform: `translateY(${(1 - pop) * 60}px)`, textShadow: stroke(5) }}>{t.text}</div>
      <div style={{ height: 12, width: 520 * pop, background: '#E11D2A', borderRadius: 6, marginTop: 12 }} />
    </AbsoluteFill>;
  }
  return <AbsoluteFill style={{ alignItems: 'center', top: 320, opacity: out }}>
    <div style={{ fontFamily: FONT, fontSize: 58, color: '#fff', background: 'rgba(10,10,10,.78)', borderLeft: '14px solid #E11D2A', padding: '18px 34px', borderRadius: 14, transform: `translateX(${(1 - pop) * -120}px)`, opacity: pop }}>{t.text}</div>
  </AbsoluteFill>;
};

const Captions: React.FC<{ caps: FeCap[]; until: number }> = ({ caps, until }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps;
  if (t >= until) return null;
  const c = caps.find((x) => t >= x.t0 && t < x.t1 + 0.12);
  if (!c) return null;
  const k = interpolate(t - c.t0, [0, 0.12], [0.85, 1], { extrapolateRight: 'clamp' });
  return <AbsoluteFill style={{ alignItems: 'center', top: 1250 }}>
    <div style={{ fontFamily: FONT, fontSize: 66, lineHeight: 1.1, color: '#fff', textAlign: 'center', maxWidth: 940, transform: `scale(${k})`, textShadow: stroke(5) + ', 0 6px 18px rgba(0,0,0,.6)' }}>{c.text}</div>
  </AbsoluteFill>;
};

const EndCard: React.FC<{ lines: string[] }> = ({ lines }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const a = interpolate(f, [0, 12], [0, 1], { extrapolateRight: 'clamp' });
  return <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(0,0,0,${0.15 * a}) 0%, rgba(0,0,0,${0.82 * a}) 55%, rgba(0,0,0,${0.9 * a}) 100%)`, justifyContent: 'center', alignItems: 'center' }}>
    {lines.map((l, i) => {
      const p = spring({ frame: f - 6 - i * 5, fps, config: { damping: 14 } });
      const big = i === 0;
      return <div key={i} style={{ fontFamily: FONT, fontSize: big ? 120 : 60, color: big ? '#fff' : i === 2 ? '#E11D2A' : '#FFE14D', marginTop: big ? 0 : 18, opacity: p, transform: `translateY(${(1 - p) * 40}px)`, textShadow: stroke(big ? 5 : 3), letterSpacing: big ? 6 : 1 }}>{l}</div>;
    })}
  </AbsoluteFill>;
};

export const FootageEdit: React.FC<FeProps> = (p) => {
  const { fps } = useVideoConfig();
  const fr = (s: number) => Math.round(s * fps);
  const total = fr(p.total);
  const mv = p.musicVolume ?? 0.12;
  return (
    <AbsoluteFill style={{ backgroundColor: 'black' }}>
      {p.clips.map((c, i) => {
        const from = fr(c.start), to = i + 1 < p.clips.length ? fr(p.clips[i + 1].start) : total;
        return <Sequence key={i} from={from} durationInFrames={Math.max(1, to - from)}><Clip c={c} /></Sequence>;
      })}
      {p.endCard && <Sequence from={fr(p.endCard.start)}><EndCard lines={p.endCard.lines} /></Sequence>}
      {p.texts.map((t, i) => <Sequence key={'t' + i} from={fr(t.start)} durationInFrames={fr(t.dur)}><Overlay t={t} /></Sequence>)}
      <Captions caps={p.captions} until={p.endCard ? p.endCard.start : p.total} />
      {p.vo.map((v, i) => <Sequence key={'v' + i} from={fr(v.start)}><Audio src={staticFile(v.file)} /></Sequence>)}
      {p.music && <Audio src={staticFile(p.music)} loop volume={(f) => mv * interpolate(f, [0, fps, total - 2 * fps, total], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })} />}
    </AbsoluteFill>
  );
};
