// tk03 — Microwave memanaskan dari dalam? Ternyata tidak. Sumber: U.S. FDA; Wikipedia (Microwave oven).
import type { ReactElement } from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { Backdrop, C, Pill, Svg, font, lin, mono, usePop } from '../AnimKit';
import type { P } from '../AnimKit';

function Defs3() {
  return (
    <defs>
      <linearGradient id="tk03-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F1F5F9" /><stop offset="1" stopColor="#94A3B8" /></linearGradient>
      <radialGradient id="tk03-on" cx=".5" cy=".45" r=".7"><stop offset="0" stopColor="#FFF4C7" /><stop offset="1" stopColor="#C9A04A" /></radialGradient>
      <radialGradient id="tk03-heat"><stop offset="0" stopColor="#FF9F43" stopOpacity=".85" /><stop offset="1" stopColor="#FF9F43" stopOpacity="0" /></radialGradient>
    </defs>
  );
}
/** Microwave tampak depan. on: 0..1 (lampu & gelombang). */
function Oven({ x, y, s = 1, on = 1 }: { x: number; y: number; s?: number; on?: number }) {
  const f = useCurrentFrame();
  const sec = Math.floor(f / 30);
  const t = `0${Math.max(0, 1 - Math.floor(sec / 60))}:${String(59 - (sec % 60)).padStart(2, '0')}`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#shadow)">
      <Defs3 />
      <rect x={0} y={0} width={600} height={380} rx={34} fill="url(#tk03-body)" stroke="#475569" strokeWidth={6} />
      <rect x={30} y={34} width={410} height={312} rx={20} fill="#1F2937" />
      <rect x={48} y={52} width={374} height={276} rx={14} fill="url(#tk03-on)" opacity={0.25 + 0.75 * on} />
      <rect x={48} y={52} width={374} height={276} rx={14} fill="#0F172A" opacity={(1 - on) * 0.8} />
      {/* piring berputar + makanan */}
      <ellipse cx={235} cy={280} rx={130} ry={26} fill="#E2E8F0" opacity={0.9} />
      <g transform={`translate(235 252) scale(${1 + 0.02 * Math.sin(f / 3) * on} 1)`}>
        <ellipse rx={78} ry={40} fill="#F59E0B" stroke="#B45309" strokeWidth={4} />
        <ellipse cx={(Math.sin(f / 8) * 30) * on} cy={-10} rx={16} ry={8} fill="#84CC16" />
      </g>
      {/* panel */}
      <rect x={462} y={40} width={110} height={60} rx={10} fill="#0F172A" />
      <text x={517} y={82} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={30} fill={on > 0.5 ? '#4ADE80' : '#334155'}>{on > 0.5 ? t : '--:--'}</text>
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={470 + (i % 2) * 52} y={124 + Math.floor(i / 2) * 50} width={40} height={36} rx={8} fill="#CBD5E1" stroke="#64748B" strokeWidth={3} />)}
      <circle cx={517} cy={310} r={30} fill="#CBD5E1" stroke="#64748B" strokeWidth={4} />
    </g>
  );
}
function zig(x0: number, y0: number, x1: number, y1: number, amp: number, n: number, phase: number) {
  let d = '';
  const len = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / len, uy = (y1 - y0) / len;
  for (let i = 0; i <= 60; i++) {
    const t = i / 60, w = Math.sin(t * n * Math.PI * 2 + phase) * amp;
    d += `${i ? ' L' : 'M'}${x0 + (x1 - x0) * t - uy * w},${y0 + (y1 - y0) * t + ux * w}`;
  }
  return d;
}

// 1. Hook — microwave menyala
function Hook(): ReactElement {
  const f = useCurrentFrame();
  return (
    <Svg>
      <Backdrop />
      <rect x={0} y={1060} width={1080} height={40} fill="#7C5A3A" />
      <Oven x={40} y={680} s={0.95} />
      {[0, 1, 2].map((i) => <path key={i} d={`M${160 + i * 90},${640 - ((f * 2 + i * 30) % 120)} q20,-30 0,-60 q-20,-30 0,-60`} stroke="#E2E8F0" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.6 * Math.sin((((f * 2 + i * 30) % 120) / 120) * Math.PI)} />)}
      <g transform={`translate(370 1250) scale(${usePop(25, 9)}) rotate(${Math.sin(f / 8) * 4})`}>
        <rect x={-270} y={-60} width={540} height={120} rx={60} fill={C.yellow} stroke={C.navy} strokeWidth={6} />
        <text y={20} textAnchor="middle" fontFamily={font} fontSize={50} fill={C.navy}>Masak dari dalam?</text>
      </g>
    </Svg>
  );
}

// 2. Gelombang mikro memantul di dalam kabin
function Waves(): ReactElement {
  const f = useCurrentFrame();
  const L = { x0: 450, y0: 520, x1: 1040, y1: 1000 };
  const bounce: number[][] = [[1000, 560], [480, 760], [1000, 960], [600, 560], [1020, 780]];
  return (
    <Svg>
      <Backdrop />
      <rect x={L.x0} y={L.y0} width={L.x1 - L.x0} height={L.y1 - L.y0} rx={30} fill="#1F2937" stroke="#94A3B8" strokeWidth={10} />
      <rect x={L.x0 + 20} y={L.y0 + 20} width={L.x1 - L.x0 - 40} height={L.y1 - L.y0 - 40} rx={20} fill="#FDE68A" opacity={0.12 + 0.05 * Math.sin(f / 4)} />
      <rect x={920} y={530} width={100} height={70} rx={10} fill="#64748B" stroke="#E2E8F0" strokeWidth={4} />
      <text x={970} y={575} textAnchor="middle" fontFamily={font} fontSize={20} fill="#fff">MAGNETRON</text>
      {bounce.slice(0, -1).map((p, i) => {
        const q = bounce[i + 1];
        const vis = lin(f, i * 8, i * 8 + 10);
        return <path key={i} d={zig(p[0], p[1], q[0], q[1], 18, 7, -f / 3)} stroke="#38BDF8" strokeWidth={7} fill="none" opacity={vis} strokeLinejoin="round" />;
      })}
      <ellipse cx={745} cy={930} rx={150} ry={26} fill="#E2E8F0" opacity={0.7} />
      <ellipse cx={745} cy={905} rx={90} ry={36} fill="#F59E0B" />
      <Pill x={745} y={1110} text="Gelombang mikro ±2.450 MHz" delay={20} color={C.yellow} size={34} />
    </Svg>
  );
}

// 3. Molekul air bergetar → panas
const WATER = [[240, 600], [480, 560], [720, 620], [930, 560], [330, 820], [600, 800], [860, 840], [200, 1040], [460, 1060], [730, 1050], [960, 1080], [350, 1280], [640, 1290], [900, 1300]];
function Water({ frames }: P): ReactElement {
  const f = useCurrentFrame();
  const heat = lin(f, 0, Math.max(60, frames * 0.8));
  const speed = 0.15 + heat * 0.9;
  return (
    <Svg>
      <Defs3 />
      <Backdrop />
      <rect width="1080" height="1920" fill="#F97316" opacity={heat * 0.18} />
      {WATER.map(([x, y], i) => {
        const rot = Math.sin(f * speed + i) * (25 + heat * 55);
        const jx = Math.sin(f * speed * 1.7 + i * 2) * heat * 10;
        return (
          <g key={i} transform={`translate(${x + jx} ${y}) rotate(${rot})`}>
            <circle r={70} fill="url(#tk03-heat)" opacity={heat} />
            <circle cx={-38} cy={28} r={20} fill="#F8FAFC" stroke="#94A3B8" strokeWidth={3} />
            <circle cx={38} cy={28} r={20} fill="#F8FAFC" stroke="#94A3B8" strokeWidth={3} />
            <circle r={34} fill="#EF4444" stroke="#fff" strokeWidth={4} />
            <text y={11} textAnchor="middle" fontFamily={font} fontSize={28} fill="#fff">O</text>
          </g>
        );
      })}
      <Pill x={540} y={480} text="Molekul air (H2O)" delay={5} color={C.white} size={38} />
      <g transform="translate(540 1400)">
        <rect x={-300} y={-28} width={600} height={56} rx={28} fill="#0F172A" stroke={C.sky} strokeWidth={4} />
        <rect x={-296} y={-24} width={592 * heat} height={48} rx={24} fill="#F97316" />
        <text x={0} y={13} textAnchor="middle" fontFamily={font} fontSize={30} fill="#fff">PANAS</text>
      </g>
    </Svg>
  );
}

// 4. Hanya lapisan luar, panas merambat ke dalam
function Layers({ frames }: P): ReactElement {
  const f = useCurrentFrame();
  const t = lin(f, 10, Math.max(60, frames * 0.85));
  const cx = 760, cy = 760, R = 260;
  const ringColor = (k: number) => {
    const local = Math.min(1, Math.max(0, t * 1.6 - k * 0.22));
    return `rgb(${Math.round(interpolate(local, [0, 1], [148, 239]))},${Math.round(interpolate(local, [0, 1], [163, 68]))},${Math.round(interpolate(local, [0, 1], [184, 68]))})`;
  };
  return (
    <Svg>
      <Backdrop />
      {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={cx} cy={cy} r={R - k * 52} fill={ringColor(k)} stroke="#0F172A" strokeOpacity={0.15} strokeWidth={2} />)}
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2;
        const p = ((f * 2 + i * 7) % 60) / 60;
        const r1 = R + 70 - p * 60;
        return <path key={i} d={`M${cx + Math.cos(a) * r1},${cy + Math.sin(a) * r1} l${-Math.cos(a) * 40},${-Math.sin(a) * 40}`} stroke="#38BDF8" strokeWidth={8} strokeLinecap="round" opacity={(1 - p) * 0.9} />;
      })}
      {Array.from({ length: 6 }, (_, i) => {
        const a = (i / 6) * Math.PI * 2 + 0.3;
        const p = ((f * 1.5 + i * 10) % 90) / 90;
        const r1 = R - 40 - p * 150;
        return <circle key={i} cx={cx + Math.cos(a) * r1} cy={cy + Math.sin(a) * r1} r={12} fill="#FB923C" opacity={lin(f, 30, 45) * (1 - p)} />;
      })}
      <Pill x={760} y={440} text="Lapisan luar panas dulu" delay={10} color="#EF4444" fg="#fff" size={36} />
      <Pill x={760} y={1110} text="Panas merambat ke dalam" delay={45} color={C.yellow} size={36} />
    </Svg>
  );
}

// 5. Aduk & diamkan
function Stir(): ReactElement {
  const f = useCurrentFrame();
  const a = (f * 6) % 360;
  return (
    <Svg>
      <Backdrop />
      <g transform="translate(760 760)">
        <ellipse cx={0} cy={-20} rx={250} ry={70} fill="#FDBA74" />
        {[0, 1, 2].map((i) => <ellipse key={i} cx={0} cy={-20} rx={70 + i * 55} ry={20 + i * 15} fill="none" stroke="#EA580C" strokeWidth={6} strokeDasharray="40 30" strokeDashoffset={-f * (4 + i)} opacity={0.7} />)}
        <path d="M-270,-20 C-260,170 260,170 270,-20 Z" fill="#E2E8F0" stroke="#64748B" strokeWidth={6} />
        <g transform={`translate(${Math.cos((a * Math.PI) / 180) * 120} ${-20 + Math.sin((a * Math.PI) / 180) * 30}) rotate(25)`}>
          <rect x={-12} y={-260} width={24} height={260} rx={12} fill="#94A3B8" stroke="#475569" strokeWidth={4} />
          <ellipse cx={0} cy={0} rx={30} ry={18} fill="#94A3B8" stroke="#475569" strokeWidth={4} />
        </g>
      </g>
      <g transform="translate(760 1150)" opacity={lin(f, 30, 45)}>
        <circle r={90} fill="#fff" stroke={C.navy} strokeWidth={8} />
        <line x1={0} y1={0} x2={0} y2={-62} stroke={C.navy} strokeWidth={8} strokeLinecap="round" transform={`rotate(${f * 4})`} />
        <circle r={8} fill={C.navy} />
        <text x={0} y={140} textAnchor="middle" fontFamily={font} fontSize={36} fill={C.yellow}>Diamkan sebentar</text>
      </g>
      <Pill x={760} y={470} text="Aduk supaya merata" delay={8} color={C.yellow} size={38} />
    </Svg>
  );
}

// 6. Mati = gelombang berhenti; tidak radioaktif
function Off({ frames }: P): ReactElement {
  const f = useCurrentFrame();
  const offAt = Math.min(45, frames * 0.35);
  const on = 1 - lin(f, offAt, offAt + 8);
  return (
    <Svg>
      <Backdrop />
      <Oven x={40} y={560} s={0.95} on={on} />
      {[0, 1, 2].map((i) => <path key={i} d={zig(110 + i * 20, 660 + i * 70, 420, 660 + i * 70, 14, 5, -f / 3)} stroke="#38BDF8" strokeWidth={6} fill="none" opacity={on * 0.9} />)}
      <g transform={`translate(330 1170) scale(${usePop(offAt + 15, 9)})`}>
        <rect x={-290} y={-62} width={580} height={124} rx={62} fill="#22C55E" stroke="#fff" strokeWidth={6} />
        <path d="M-240,0 l22,24 l40,-48" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text x={30} y={16} textAnchor="middle" fontFamily={font} fontSize={44} fill="#fff">Tidak radioaktif</text>
      </g>
      <text x={330} y={1010} textAnchor="middle" fontFamily={font} fontSize={40} fill={on > 0.5 ? '#4ADE80' : '#F43F5E'}>{on > 0.5 ? 'ON' : 'OFF = gelombang berhenti'}</text>
    </Svg>
  );
}

export const SCENES: Record<string, (p: P) => ReactElement> = {
  'tk03-hook': Hook, 'tk03-waves': Waves, 'tk03-water': Water, 'tk03-layers': Layers, 'tk03-stir': Stir, 'tk03-off': Off,
};
