import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import type { Short } from './scripts';
import { VisualView } from './Visuals';

export const HOOK = 90, SCENE = 150, OUTRO = 105; // frame @30fps
export const durationOf = (s: Short) => HOOK + s.scenes.length * SCENE + OUTRO;

const font = 'Arial Black, Arial, Helvetica, sans-serif';
const bg = 'radial-gradient(circle at 50% 30%, #1b2a44 0%, #0a0f1a 70%)';

function Brand() {
  return <div style={{ position: 'absolute', top: 70, left: 0, right: 0, textAlign: 'center', fontFamily: font, fontSize: 44, color: '#ffd23f', letterSpacing: 2 }}>TAUKAH KAMU?</div>;
}
function Words({ text, size, color = '#fff', delay = 0 }: { text: string; size: number; color?: string; delay?: number }) {
  const f = useCurrentFrame();
  const words = text.split(' ');
  return (
    <div style={{ fontFamily: font, fontSize: size, color, lineHeight: 1.15, textAlign: 'center', textShadow: '0 6px 20px rgba(0,0,0,.6)' }}>
      {words.map((w, i) => {
        const o = interpolate(f - delay, [i * 2, i * 2 + 6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        return <span key={i} style={{ opacity: o, display: 'inline-block', transform: `translateY(${(1 - o) * 20}px)`, marginRight: '0.28em' }}>{w}</span>;
      })}
    </div>
  );
}
function Progress({ total }: { total: number }) {
  const f = useCurrentFrame();
  return <div style={{ position: 'absolute', top: 0, left: 0, height: 10, width: `${(f / total) * 100}%`, background: '#ffd23f' }} />;
}

export function ShortVideo({ short }: { short: Short }) {
  const { fps } = useVideoConfig();
  const total = durationOf(short);
  return (
    <AbsoluteFill style={{ background: bg }}>
      <Sequence durationInFrames={HOOK}>
        <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', padding: '0 90px 250px' }}>
          <HookCard text={short.hook} fps={fps} />
        </AbsoluteFill>
      </Sequence>
      {short.scenes.map((sc, i) => (
        <Sequence key={i} from={HOOK + i * SCENE} durationInFrames={SCENE}>
          <AbsoluteFill>
            <Brand />
            <div style={{ position: 'absolute', top: 170, left: 80, right: 80 }}>
              <Words text={sc.text} size={sc.text.length > 48 ? 62 : 72} />
              {sc.sub && <div style={{ marginTop: 26 }}><Words text={sc.sub} size={44} color="#9fd8ff" delay={10} /></div>}
            </div>
            <div style={{ position: 'absolute', top: 640, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
              <VisualView kind={short.visual} step={sc.step ?? 0} />
            </div>
            <div style={{ position: 'absolute', bottom: 330, left: 0, right: 0, textAlign: 'center', fontFamily: 'Arial', fontSize: 30, color: '#6b7a8c' }}>{i + 1} / {short.scenes.length}</div>
          </AbsoluteFill>
        </Sequence>
      ))}
      <Sequence from={HOOK + short.scenes.length * SCENE} durationInFrames={OUTRO}>
        <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', padding: '0 90px 300px', gap: 40 }}>
          <Words text="Mau tahu cara kerja benda lainnya?" size={70} />
          <Words text="Follow Taukah Kamu?" size={84} color="#ffd23f" delay={12} />
          <div style={{ fontFamily: 'Arial', fontSize: 30, color: '#8896a8', textAlign: 'center' }}>Sumber: {short.sources.map((s) => new URL(s.url).hostname.replace('www.', '')).join(', ')}</div>
        </AbsoluteFill>
      </Sequence>
      <Progress total={total} />
    </AbsoluteFill>
  );
}
function HookCard({ text, fps }: { text: string; fps: number }) {
  const f = useCurrentFrame();
  const s = spring({ frame: f, fps, config: { damping: 12 } });
  return (
    <div style={{ transform: `scale(${0.7 + 0.3 * s})`, background: '#ffd23f', borderRadius: 40, padding: '60px 50px', boxShadow: '0 20px 60px rgba(0,0,0,.5)' }}>
      <div style={{ fontFamily: font, fontSize: 84, color: '#0a0f1a', lineHeight: 1.1, textAlign: 'center' }}>{text}</div>
    </div>
  );
}
