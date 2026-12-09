// AnimKit.tsx — perangkat bersama untuk adegan animasi 2D vektor "Taukah Kamu?" (warna, glow, pill, latar, aliran cahaya).
// Dipakai dari storyboard.json: { "type": "anim", "anim": "fo-hook", "host": "<pose maskot.png>", "host_side": "left|right|center" }.
// Semua gerak dihitung per frame (deterministik) → aman untuk render paralel.
import type { ReactNode } from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const C = { navy: '#0B1E36', navy2: '#12355B', teal: '#0E7C86', teal2: '#14B8A6', yellow: '#FACC15', amber: '#F5B82E', cream: '#FDF6E3', sky: '#7DD3FC', ice: '#E0F2FE', white: '#F8FAFC', red: '#F43F5E', blue: '#38BDF8' };
export const K = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
export const lin = (f: number, a: number, b: number, c = 0, d = 1) => interpolate(f, [a, b], [c, d], K);
export const font = 'Arial Black, Arial, Helvetica, sans-serif';
export const sans = 'Arial, Helvetica, sans-serif';
export const mono = 'Consolas, "Courier New", monospace';
export type P = { frames: number };

export function usePop(delay: number, damping = 12) {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: f - delay, fps, config: { damping, mass: 0.7 } });
}
export const bez = (t: number, a: number[], b: number[], c: number[]) => [
  (1 - t) ** 2 * a[0] + 2 * (1 - t) * t * b[0] + t * t * c[0],
  (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * b[1] + t * t * c[1],
];

export function Defs() {
  return (
    <defs>
      <filter id="glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="7" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      <filter id="soft" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="22" /></filter>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#000" floodOpacity=".35" /></filter>
      <radialGradient id="bg" cx="50%" cy="38%" r="75%"><stop offset="0" stopColor="#1C5383" /><stop offset=".6" stopColor="#12355B" /><stop offset="1" stopColor={C.navy} /></radialGradient>
      <radialGradient id="earth" cx="38%" cy="32%" r="75%"><stop offset="0" stopColor="#3BA3E0" /><stop offset=".7" stopColor="#1665A3" /><stop offset="1" stopColor="#0B3A66" /></radialGradient>
      <radialGradient id="shade" cx="30%" cy="28%" r="80%"><stop offset=".55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".45" /></radialGradient>
      <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0EA5E9" /><stop offset=".45" stopColor="#0B5E9A" /><stop offset="1" stopColor="#071A33" /></linearGradient>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#12355B" /><stop offset="1" stopColor="#7DD3FC" /></linearGradient>
      <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#CBD5E1" /><stop offset=".5" stopColor="#94A3B8" /><stop offset="1" stopColor="#64748B" /></linearGradient>
      <linearGradient id="coat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FCD34D" /><stop offset=".5" stopColor="#F5B82E" /><stop offset="1" stopColor="#B7791F" /></linearGradient>
      <linearGradient id="clad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#BAE6FD" stopOpacity=".55" /><stop offset=".5" stopColor="#7DD3FC" stopOpacity=".25" /><stop offset="1" stopColor="#38BDF8" stopOpacity=".5" /></linearGradient>
    </defs>
  );
}

/** Latar navy dengan titik-titik cahaya yang berkelip pelan. */
export function Backdrop() {
  const f = useCurrentFrame();
  return (
    <>
      <rect width="1080" height="1920" fill="url(#bg)" />
      {Array.from({ length: 70 }, (_, i) => {
        const x = (i * 157 + 40) % 1080, y = (i * 263 + 90) % 1920;
        return <circle key={i} cx={x} cy={(y + f * 0.35) % 1920} r={i % 5 === 0 ? 3.2 : 2} fill={C.sky} opacity={0.18 + 0.22 * Math.sin(f / 11 + i)} />;
      })}
    </>
  );
}

/** Pulsa cahaya yang mengalir sepanjang path. */
export function Flow({ d, color = C.yellow, width = 10, speed = 12, dash = 60, gap = 150, delay = 0 }: { d: string; color?: string; width?: number; speed?: number; dash?: number; gap?: number; delay?: number }) {
  const f = useCurrentFrame();
  return <path d={d} stroke={color} strokeWidth={width} fill="none" strokeLinecap="round" strokeDasharray={`${dash} ${gap}`} strokeDashoffset={-(f - delay) * speed} opacity={lin(f, delay, delay + 8)} filter="url(#glow)" />;
}

export function Pill({ x, y, text, delay, color = C.yellow, fg = C.navy, size = 40, anchor = 'middle' }: { x: number; y: number; text: string; delay: number; color?: string; fg?: string; size?: number; anchor?: 'middle' | 'start' }) {
  const s = usePop(delay, 11);
  const w = text.length * size * 0.7 + 60, h = size + 34;
  const x0 = anchor === 'middle' ? x - w / 2 : x;
  return (
    <g transform={`translate(${x0 + w / 2} ${y}) scale(${s}) translate(${-w / 2} ${-h / 2})`} opacity={Math.min(1, s * 1.5)} filter="url(#shadow)">
      <rect width={w} height={h} rx={h / 2} fill={color} />
      <text x={w / 2} y={h / 2 + size * 0.36} textAnchor="middle" fontFamily={font} fontSize={size} fill={fg}>{text}</text>
    </g>
  );
}

export function Svg({ children }: { children: ReactNode }) {
  return <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}><Defs />{children}</svg>;
}

