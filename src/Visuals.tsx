// Ilustrasi vektor buatan sendiri (SVG) — tanpa aset pihak ketiga, jadi aman hak cipta.
// v2: ilustrasi lebih realistis (langit+awan+matahari bersinar, pesawat, microwave, kulkas, mobil).
import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import type { Visual } from './scripts';

const ease = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
const FONT = 'Arial, Helvetica, sans-serif';
const outline = { stroke: '#0b1b2b', strokeWidth: 8, paintOrder: 'stroke' as const, strokeLinejoin: 'round' as const };

export function VisualView({ kind, step }: { kind: Visual; step: number }) {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: f, fps, config: { damping: 14 } });
  return (
    <svg viewBox="0 0 800 800" width={860} height={860} style={{ transform: `scale(${0.9 + 0.1 * pop})` }}>
      <Defs />
      <g clipPath="url(#frame)">
        {kind === 'sky' && <Sky f={f} step={step} />}
        {kind === 'lift' && <Lift f={f} step={step} />}
        {kind === 'microwave' && <Microwave f={f} step={step} />}
        {kind === 'fridge' && <Fridge f={f} step={step} />}
        {kind === 'abs' && <Abs f={f} step={step} />}
      </g>
      <rect x={2} y={2} width={796} height={796} rx={40} fill="none" stroke="#ffffff" strokeOpacity={0.25} strokeWidth={4} />
    </svg>
  );
}

function Defs() {
  return (
    <defs>
      <clipPath id="frame"><rect x={0} y={0} width={800} height={800} rx={40} /></clipPath>
      <linearGradient id="skyDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b64d1" /><stop offset="1" stopColor="#9ad6ff" /></linearGradient>
      <linearGradient id="skyDeep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0f4fc0" /><stop offset="1" stopColor="#5fb8ff" /></linearGradient>
      <linearGradient id="skySunset" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a1b4d" /><stop offset="0.5" stopColor="#c2455c" /><stop offset="1" stopColor="#ffb347" /></linearGradient>
      <radialGradient id="sunGlow"><stop offset="0" stopColor="#fff6b0" stopOpacity="0.9" /><stop offset="1" stopColor="#fff6b0" stopOpacity="0" /></radialGradient>
      <radialGradient id="sunGlowSet"><stop offset="0" stopColor="#ffd08a" stopOpacity="0.9" /><stop offset="1" stopColor="#ff8a3d" stopOpacity="0" /></radialGradient>
      <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity="0.85" /><stop offset="1" stopColor="#bfe6ff" stopOpacity="0.45" /></linearGradient>
      <linearGradient id="planeBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.7" stopColor="#e6ecf2" /><stop offset="1" stopColor="#b9c4cf" /></linearGradient>
      <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#eef1f4" /><stop offset="1" stopColor="#aab3bd" /></linearGradient>
      <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6ead9" /><stop offset="1" stopColor="#e6d2b5" /></linearGradient>
      <radialGradient id="ovenOn" cx="0.5" cy="0.4" r="0.7"><stop offset="0" stopColor="#fff4c7" /><stop offset="1" stopColor="#c9a04a" /></radialGradient>
      <radialGradient id="heatGlow"><stop offset="0" stopColor="#ff9f43" stopOpacity="0.85" /><stop offset="1" stopColor="#ff9f43" stopOpacity="0" /></radialGradient>
      <linearGradient id="fridgeBody" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f7f9fb" /><stop offset="1" stopColor="#cfd7df" /></linearGradient>
      <linearGradient id="fridgeIn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e3f4ff" /><stop offset="1" stopColor="#bfe1f5" /></linearGradient>
      <linearGradient id="carBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0444f" /><stop offset="1" stopColor="#a5141f" /></linearGradient>
      <linearGradient id="skyCity" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6fb6ee" /><stop offset="1" stopColor="#dff1ff" /></linearGradient>
      <pattern id="mesh" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="2.2" fill="#000" fillOpacity="0.28" /></pattern>
    </defs>
  );
}

/* ---------- komponen umum ---------- */

function Cloud({ x, y, s = 1, o = 1, tint = '#ffffff', shade = '#dbe7f3' }: { x: number; y: number; s?: number; o?: number; tint?: string; shade?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <ellipse cx={5} cy={30} rx={100} ry={14} fill="#000" opacity={0.06} />
      <rect x={-95} y={-8} width={200} height={38} rx={19} fill={shade} />
      <circle cx={-55} cy={-2} r={38} fill={shade} />
      <circle cx={-12} cy={-30} r={52} fill={tint} />
      <circle cx={-58} cy={-8} r={34} fill={tint} />
      <circle cx={42} cy={-14} r={42} fill={tint} />
      <circle cx={82} cy={6} r={26} fill={tint} />
      <rect x={-92} y={-6} width={190} height={28} rx={14} fill={tint} />
      <ellipse cx={-22} cy={-52} rx={26} ry={12} fill="#fff" opacity={0.7} />
    </g>
  );
}

function Sun({ cx, cy, r, f, core = '#ffd23f', ray = '#ffb703', glow = 'sunGlow' }: { cx: number; cy: number; r: number; f: number; core?: string; ray?: string; glow?: string }) {
  const n = 16;
  const pulse = 1 + 0.06 * Math.sin(f / 6);
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <circle r={r * 2.6} fill={`url(#${glow})`} />
      <g transform={`rotate(${f * 0.5})`}>
        {Array.from({ length: n }).map((_, i) => {
          const L = (i % 2 === 0 ? r * 1.8 : r * 1.45) * pulse;
          return <path key={i} d={`M ${-r * 0.17} ${-r * 1.12} L 0 ${-L} L ${r * 0.17} ${-r * 1.12} Z`} fill={ray} transform={`rotate(${(i * 360) / n})`} />;
        })}
      </g>
      <circle r={r} fill={core} />
      <circle r={r * 0.78} cx={-r * 0.12} cy={-r * 0.12} fill="#fff7c2" opacity={0.45} />
    </g>
  );
}

function Hills({ dark = false }: { dark?: boolean }) {
  return (
    <g>
      <path d="M 0 650 Q 200 560 420 640 T 800 610 L 800 800 L 0 800 Z" fill={dark ? '#3b1f3a' : '#5cb85c'} />
      {!dark && [120, 180, 640, 700].map((x, i) => (
        <g key={i} transform={`translate(${x} ${612 + (i % 2) * 8})`}>
          <rect x={-5} y={0} width={10} height={30} fill="#6b4a2b" />
          <circle cy={-8} r={24} fill="#2f8f3a" />
          <circle cx={-10} cy={-16} r={10} fill="#4fb35a" />
        </g>
      ))}
      <path d="M 0 720 Q 250 650 520 720 T 800 700 L 800 800 L 0 800 Z" fill={dark ? '#24122a' : '#2e7d32'} />
    </g>
  );
}

function Arrow({ x1, y1, x2, y2, color, w = 14 }: { x1: number; y1: number; x2: number; y2: number; color: string; w?: number }) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = w * 2.6;
  const bx = x2 - Math.cos(a) * h, by = y2 - Math.sin(a) * h;
  const px = Math.cos(a + Math.PI / 2) * w * 1.5, py = Math.sin(a + Math.PI / 2) * w * 1.5;
  return (
    <g>
      <line x1={x1} y1={y1} x2={bx} y2={by} stroke="#0b1b2b" strokeWidth={w + 8} strokeLinecap="round" />
      <path d={`M ${x2} ${y2} L ${bx + px} ${by + py} L ${bx - px} ${by - py} Z`} fill={color} stroke="#0b1b2b" strokeWidth={4} strokeLinejoin="round" />
      <line x1={x1} y1={y1} x2={bx} y2={by} stroke={color} strokeWidth={w} strokeLinecap="round" />
    </g>
  );
}

function Pill({ x, y, text, color = '#0b1b2b', fg = '#ffffff', size = 28 }: { x: number; y: number; text: string; color?: string; fg?: string; size?: number }) {
  const w = text.length * size * 0.58 + 36;
  return (
    <g>
      <rect x={x - w / 2} y={y - size * 0.95} width={w} height={size * 1.6} rx={size * 0.8} fill={color} stroke="#ffffff" strokeOpacity={0.6} strokeWidth={3} />
      <text x={x} y={y + size * 0.15} fill={fg} fontSize={size} fontWeight={800} textAnchor="middle" fontFamily={FONT}>{text}</text>
    </g>
  );
}

type P = [number, number];
function along(pts: P[], t: number): P {
  const segs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const total = segs.reduce((a, b) => a + b, 0);
  let d = (((t % 1) + 1) % 1) * total;
  for (let i = 0; i < segs.length; i++) {
    if (d <= segs[i]) {
      const u = segs[i] === 0 ? 0 : d / segs[i];
      return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u];
    }
    d -= segs[i];
  }
  return pts[pts.length - 1];
}
const poly = (pts: P[]) => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0]} ${p[1]}`).join(' ');

/* ---------- 1. Langit ---------- */

function Sky({ f, step }: { f: number; step: number }) {
  const sunset = step >= 4;
  const drift = (base: number, sp: number) => ((base + f * sp) % 1000) - 120;
  const molecules = [[150, 300], [300, 260], [470, 300], [640, 270], [220, 420], [400, 400], [580, 440], [700, 380], [130, 540], [330, 520], [520, 560]];
  return (
    <g>
      <rect x={0} y={0} width={800} height={800} fill={sunset ? 'url(#skySunset)' : step === 3 ? 'url(#skyDeep)' : 'url(#skyDay)'} />
      {sunset
        ? <Sun cx={400} cy={640} r={70} f={f} core="#ff7b29" ray="#ffb347" glow="sunGlowSet" />
        : <Sun cx={140} cy={140} r={58} f={f} />}
      <Cloud x={drift(420, 0.8)} y={210} s={0.9} tint={sunset ? '#f7a8b8' : '#ffffff'} shade={sunset ? '#c8738f' : '#dbe7f3'} />
      <Cloud x={drift(780, 0.5)} y={110} s={0.7} o={0.95} tint={sunset ? '#ffc2a8' : '#ffffff'} shade={sunset ? '#d98a7a' : '#dbe7f3'} />
      <Cloud x={drift(100, 0.6)} y={470} s={0.6} o={0.9} tint={sunset ? '#f7a8b8' : '#ffffff'} shade={sunset ? '#c8738f' : '#dbe7f3'} />

      {step === 0 && (
        <g>
          <line x1={175} y1={180} x2={345} y2={372} stroke="#ffffff" strokeWidth={30} opacity={0.35} strokeLinecap="round" />
          <line x1={175} y1={180} x2={345} y2={372} stroke="#ffffff" strokeWidth={14} strokeLinecap="round" />
          <clipPath id="rbClip"><rect x={0} y={0} width={455 + 345 * ease(f, 10, 50)} height={800} /></clipPath>
          <g clipPath="url(#rbClip)">
            {['#8b5cf6', '#3b82f6', '#22c55e', '#eab308', '#f97316', '#ef4444'].map((c, i) => (
              <polygon key={c} points={`452,${362 + i * 4} 456,${366 + i * 4} 800,${330 + (i + 1) * 42} 800,${330 + i * 42}`} fill={c} opacity={0.92} />
            ))}
          </g>
          <polygon points="400,260 285,470 515,470" fill="url(#glass)" stroke="#ffffff" strokeWidth={5} strokeLinejoin="round" />
          <polygon points="400,260 360,470 285,470" fill="#ffffff" opacity={0.25} />
          <text x={400} y={520} fill="#fff" fontSize={30} fontWeight={800} textAnchor="middle" fontFamily={FONT} {...outline}>cahaya putih → pelangi</text>
        </g>
      )}

      {step === 1 && (
        <g>
          <rect x={50} y={290} width={700} height={360} rx={28} fill="#0b2a4a" opacity={0.6} />
          {[0, 1].map((i) => {
            const len = i === 0 ? 34 : 105, col = i === 0 ? '#60a5fa' : '#f87171', y0 = 420 + i * 150;
            let d = `M 90 ${y0}`;
            for (let x = 90; x <= 710; x += 4) d += ` L ${x} ${y0 + 38 * Math.sin(((x - f * 5) / len) * Math.PI)}`;
            return <path key={i} d={d} stroke={col} strokeWidth={10} fill="none" strokeLinecap="round" />;
          })}
          <text x={90} y={350} fill="#bfdbfe" fontSize={32} fontWeight={800} fontFamily={FONT}>biru = gelombang pendek</text>
          <text x={90} y={512} fill="#fecaca" fontSize={32} fontWeight={800} fontFamily={FONT}>merah = gelombang panjang</text>
        </g>
      )}

      {(step === 2 || step === 3) && (
        <g>
          <line x1={180} y1={190} x2={760} y2={640} stroke="#fffbe6" strokeWidth={step === 2 ? 16 : 10} opacity={0.85} strokeLinecap="round" />
          {molecules.map(([x, y], i) => {
            const isO = i % 3 === 0;
            const bob = 6 * Math.sin(f / 10 + i);
            return (
              <g key={i} transform={`translate(${x} ${y + bob}) rotate(${(i * 37 + f) % 360})`}>
                {step === 3 && Array.from({ length: 8 }).map((_, k) => {
                  const r0 = 26 + ((f * 2 + k * 7 + i * 11) % 40);
                  const a = (k * Math.PI) / 4;
                  return <line key={k} x1={Math.cos(a) * r0} y1={Math.sin(a) * r0} x2={Math.cos(a) * (r0 + 14)} y2={Math.sin(a) * (r0 + 14)} stroke="#93c5fd" strokeWidth={5} strokeLinecap="round" opacity={1 - (r0 - 26) / 40} />;
                })}
                <circle cx={-11} r={15} fill={isO ? '#f87171' : '#7dd3fc'} stroke="#ffffff" strokeWidth={3} />
                <circle cx={11} r={15} fill={isO ? '#f87171' : '#7dd3fc'} stroke="#ffffff" strokeWidth={3} />
              </g>
            );
          })}
          <Pill x={250} y={760} text="N₂ nitrogen" color="#0369a1" size={24} />
          <Pill x={560} y={760} text="O₂ oksigen" color="#b91c1c" size={24} />
        </g>
      )}

      {sunset && (
        <g>
          {[0, 1, 2].map((i) => {
            const x = 560 + i * 50 - ((f * 1.2) % 300), y = 200 + i * 25 + 6 * Math.sin(f / 5 + i);
            return <path key={i} d={`M ${x - 18} ${y} q 9 -10 18 0 q 9 -10 18 0`} stroke="#1a0f24" strokeWidth={4} fill="none" strokeLinecap="round" />;
          })}
        </g>
      )}
      <Hills dark={sunset} />
    </g>
  );
}

/* ---------- 2. Pesawat ---------- */

function Plane({ x, y, s = 1, rot = 0, flame = false, f = 0 }: { x: number; y: number; s?: number; rot?: number; flame?: boolean; f?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {/* sayap & stabilizer sisi jauh */}
      <path d="M 40 -30 L -60 -95 L -88 -95 L -20 -30 Z" fill="#c7d1db" />
      <path d="M -225 -50 L -280 -92 L -298 -88 L -250 -45 Z" fill="#c7d1db" />
      {/* badan */}
      <path d="M 282 5 C 277 -25 247 -42 200 -44 L -165 -44 C -212 -44 -248 -58 -272 -80 L -292 -78 C -275 -40 -245 -2 -200 32 L 200 40 C 247 40 280 26 282 5 Z" fill="url(#planeBody)" stroke="#9aa8b6" strokeWidth={3} />
      {/* ekor tegak */}
      <path d="M -190 -44 L -248 -165 L -292 -165 L -268 -62 Z" fill="#1d6fd8" stroke="#145bb5" strokeWidth={3} />
      <path d="M -240 -150 L -285 -150 L -280 -128 L -238 -128 Z" fill="#ffd23f" />
      {/* garis livery */}
      <path d="M -230 6 L 250 10 L 262 20 L -215 18 Z" fill="#1d6fd8" />
      {/* jendela */}
      {Array.from({ length: 16 }).map((_, i) => <rect key={i} x={-150 + i * 22} y={-24} width={11} height={14} rx={5} fill="#2b3a4f" />)}
      <path d="M 232 -30 L 262 -20 L 256 -12 L 228 -20 Z" fill="#1e2a3a" />
      <rect x={140} y={-30} width={14} height={50} rx={3} fill="none" stroke="#9aa8b6" strokeWidth={2} />
      {/* sayap sisi dekat + mesin */}
      <path d="M 70 14 L -65 105 L -105 105 L -15 14 Z" fill="#dfe6ee" stroke="#9aa8b6" strokeWidth={3} />
      <path d="M -70 102 L -98 102 L -102 112 L -72 112 Z" fill="#1d6fd8" />
      <rect x={20} y={26} width={22} height={22} fill="#c7d1db" />
      <rect x={-20} y={44} width={110} height={38} rx={19} fill="url(#metal)" stroke="#8b96a3" strokeWidth={3} />
      <ellipse cx={88} cy={63} rx={9} ry={18} fill="#2b3a4f" />
      {flame && [0, 1, 2].map((i) => (
        <path key={i} d={`M -24 ${54 + i * 9} q -30 ${4 * Math.sin(f / 2 + i)} -${60 + 20 * Math.sin(f / 3 + i)} 0`} stroke="#ffffff" strokeOpacity={0.7} strokeWidth={4} fill="none" strokeLinecap="round" />
      ))}
      {/* roda pendarat tertutup: tidak digambar (sedang terbang) */}
    </g>
  );
}

function Lift({ f, step }: { f: number; step: number }) {
  const drift = (base: number, sp: number) => (((base - f * sp) % 1100) + 1100) % 1100 - 150;
  const speedLines = Array.from({ length: 6 }).map((_, i) => {
    const x = (((800 - f * 22 - i * 170) % 1000) + 1000) % 1000 - 100;
    return <line key={i} x1={x} y1={120 + i * 110} x2={x + 90} y2={120 + i * 110} stroke="#ffffff" strokeOpacity={0.45} strokeWidth={4} strokeLinecap="round" />;
  });
  const sky = (
    <g>
      <rect x={0} y={0} width={800} height={800} fill="url(#skyDay)" />
      <Sun cx={680} cy={110} r={40} f={f} />
      <Cloud x={drift(300, 4)} y={180} s={0.9} />
      <Cloud x={drift(900, 3)} y={420} s={0.7} o={0.95} />
      <Cloud x={drift(650, 5)} y={680} s={1.1} />
      {speedLines}
    </g>
  );

  if (step === 0) {
    const bob = 8 * Math.sin(f / 12);
    return (
      <g>
        {sky}
        <Plane x={430} y={400 + bob} s={1.0} rot={-3} />
        <g opacity={ease(f, 35, 55)}>
          <circle cx={425} cy={465 + bob} r={85} fill="none" stroke="#ffd23f" strokeWidth={8} strokeDasharray="18 12" />
          <Pill x={400} y={640} text="sayap" color="#b45309" size={34} />
        </g>
      </g>
    );
  }

  if (step === 4) {
    const e = ease(f, 0, 140);
    const cx = 380 + 40 * e, cy = 470 - 110 * e;
    return (
      <g>
        {sky}
        <Plane x={cx} y={cy} s={0.95} rot={-12} flame f={f} />
        <g opacity={ease(f, 10, 30)}>
          <Arrow x1={cx - 10} y1={cy - 70} x2={cx - 10} y2={cy - 250} color="#ffd23f" />
          <text x={cx + 15} y={cy - 210} fill="#ffd23f" fontSize={30} fontWeight={900} fontFamily={FONT} {...outline}>GAYA ANGKAT</text>
          <Arrow x1={cx - 10} y1={cy + 90} x2={cx - 10} y2={cy + 230} color="#ef4444" />
          <text x={cx + 15} y={cy + 215} fill="#fecaca" fontSize={30} fontWeight={900} fontFamily={FONT} {...outline}>BERAT</text>
          <Arrow x1={cx + 140} y1={cy + 20} x2={cx + 300} y2={cy - 20} color="#22c55e" />
          <text x={cx + 130} y={cy + 85} fill="#bbf7d0" fontSize={30} fontWeight={900} fontFamily={FONT} {...outline}>DORONG</text>
        </g>
      </g>
    );
  }

  // langkah 1–3: pesawat kecil di atas + penampang sayap
  const flow = (y0: number, up: boolean) =>
    up ? `M 40 ${y0} C 180 ${y0}, 260 ${y0 - 45}, 400 ${y0 - 40} S 640 ${y0 + 20}, 770 ${y0 + 80}`
       : `M 40 ${y0} C 220 ${y0}, 420 ${y0 + 8}, 770 ${y0 + 55}`;
  return (
    <g>
      {sky}
      <Plane x={400} y={140} s={0.5} rot={-3} />
      <circle cx={398} cy={175} r={34} fill="none" stroke="#ffd23f" strokeWidth={6} strokeDasharray="10 8" />
      <line x1={398} y1={210} x2={398} y2={268} stroke="#ffd23f" strokeWidth={5} strokeDasharray="10 8" />
      <rect x={30} y={270} width={740} height={500} rx={28} fill="#0b2540" opacity={0.78} />
      <text x={400} y={312} fill="#ffffff" fontSize={28} fontWeight={800} textAnchor="middle" fontFamily={FONT}>penampang sayap</text>
      <clipPath id="panelClip"><rect x={30} y={270} width={740} height={500} rx={28} /></clipPath>
      <g clipPath="url(#panelClip)">
        {step >= 2 && <ellipse cx={420} cy={410} rx={300} ry={70} fill="#3b82f6" opacity={0.28} />}
        {step >= 2 && <ellipse cx={420} cy={600} rx={300} ry={60} fill="#f97316" opacity={0.25} />}
        {[350, 385, 420].map((y0, i) => <path key={'u' + i} d={flow(y0, true)} stroke="#7dd3fc" strokeWidth={6} fill="none" strokeDasharray="20 14" strokeDashoffset={-f * 7} strokeLinecap="round" />)}
        {[610, 655, 700].map((y0, i) => <path key={'l' + i} d={flow(y0, false)} stroke="#e2e8f0" strokeWidth={6} fill="none" strokeDasharray="20 14" strokeDashoffset={-f * 5} strokeLinecap="round" opacity={0.8} />)}
        {step >= 1 && <path d="M 625 525 Q 690 550 770 615" stroke="#7dd3fc" strokeWidth={6} fill="none" strokeDasharray="20 14" strokeDashoffset={-f * 6} />}
        <g transform="rotate(-6 400 500)">
          <path d="M 185 520 C 195 468 290 446 385 450 C 485 455 565 482 625 522 C 545 528 425 538 305 540 C 235 541 185 537 185 520 Z" fill="url(#metal)" stroke="#ffffff" strokeWidth={4} />
        </g>
        {step === 1 && <g opacity={ease(f, 10, 30)}>
          <Arrow x1={690} y1={560} x2={720} y2={660} color="#7dd3fc" w={10} />
          <text x={560} y={748} fill="#bae6fd" fontSize={26} fontWeight={800} textAnchor="middle" fontFamily={FONT}>udara dibelokkan ke bawah</text>
        </g>}
        {step >= 2 && <g opacity={ease(f, 0, 15)}>
          <text x={240} y={372} fill="#bfdbfe" fontSize={30} fontWeight={900} textAnchor="middle" fontFamily={FONT} {...outline}>tekanan rendah</text>
          <text x={400} y={594} fill="#fed7aa" fontSize={30} fontWeight={900} textAnchor="middle" fontFamily={FONT} {...outline}>tekanan tinggi</text>
        </g>}
        {step >= 3 && <g opacity={ease(f, 0, 12)} transform={`translate(0 ${-8 * Math.sin(f / 6)})`}>
          <Arrow x1={440} y1={470} x2={440} y2={335} color="#ffd23f" w={16} />
          <text x={470} y={372} fill="#ffd23f" fontSize={32} fontWeight={900} fontFamily={FONT} {...outline}>GAYA ANGKAT</text>
        </g>}
      </g>
    </g>
  );
}

/* ---------- 3. Microwave ---------- */

function Kitchen() {
  return (
    <g>
      <rect x={0} y={0} width={800} height={800} fill="url(#wall)" />
      {Array.from({ length: 9 }).map((_, i) => <line key={'h' + i} x1={0} y1={i * 80} x2={800} y2={i * 80} stroke="#d9c3a3" strokeWidth={2} />)}
      {Array.from({ length: 11 }).map((_, i) => <line key={'v' + i} x1={i * 80 + ((i % 2) * 0)} y1={0} x2={i * 80} y2={800} stroke="#d9c3a3" strokeWidth={2} />)}
    </g>
  );
}

function Microwave({ f, step }: { f: number; step: number }) {
  const on = step < 4;
  const food = step >= 2 ? '#ff8c3a' : '#c96f2d';
  const secs = 59 - (Math.floor(f / 30) % 60);
  return (
    <g>
      <Kitchen />
      <rect x={0} y={700} width={800} height={100} fill="#7a5a40" />
      <rect x={0} y={700} width={800} height={12} fill="#9c7656" />
      {/* badan */}
      <rect x={50} y={300} width={700} height={400} rx={30} fill="url(#metal)" stroke="#8f99a5" strokeWidth={4} />
      <rect x={75} y={325} width={465} height={350} rx={18} fill="#2b2f36" />
      <clipPath id="win"><rect x={105} y={355} width={405} height={290} rx={12} /></clipPath>
      <g clipPath="url(#win)">
        <rect x={105} y={355} width={405} height={290} fill={on ? 'url(#ovenOn)' : '#2a2a2a'} />
        <rect x={150} y={385} width={315} height={225} fill="#000" opacity={0.08} />
        <line x1={105} y1={355} x2={150} y2={385} stroke="#000" strokeOpacity={0.15} strokeWidth={3} />
        <line x1={510} y1={355} x2={465} y2={385} stroke="#000" strokeOpacity={0.15} strokeWidth={3} />
        <ellipse cx={307} cy={608} rx={150} ry={22} fill="#e8f4ff" opacity={0.55} stroke="#ffffff" strokeOpacity={0.6} />
        {/* mangkuk */}
        <path d="M 212 540 Q 222 600 307 602 Q 392 600 402 540 Z" fill="#f5f7fa" stroke="#c3ccd6" strokeWidth={3} />
        <path d="M 218 565 Q 307 585 396 565" stroke="#3b82f6" strokeWidth={6} fill="none" />
        <ellipse cx={307} cy={540} rx={95} ry={18} fill="#e5e7eb" />
        <ellipse cx={307} cy={541} rx={86} ry={13} fill={food} />
        {[[-50, 0], [-15, 4], [25, -3], [55, 3], [5, -5]].map(([dx, dy], i) => (
          <circle key={i} cx={307 + dx + (on ? 6 * Math.sin(f / 15) : 0)} cy={541 + dy} r={5} fill={i % 2 ? '#4caf50' : '#ffe08a'} />
        ))}
        {on && step <= 3 && [150, 230, 310, 390, 470].map((x, i) => {
          let d = `M ${x} 360`;
          for (let y = 360; y <= 520; y += 4) d += ` L ${x + 10 * Math.sin((y - f * 8) / 13 + i)} ${y}`;
          return <path key={i} d={d} stroke="#0ea5e9" strokeWidth={5} fill="none" opacity={0.75} />;
        })}
        {(step === 2 || step === 3) && [0, 1, 2].map((i) => {
          const t = (f * 1.4 + i * 22) % 70;
          return <path key={'s' + i} d={`M ${270 + i * 38} ${520 - t} q -12 -22 0 -44 q 12 -22 0 -44`} stroke="#ffffff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8 * (1 - t / 70)} />;
        })}
        <rect x={105} y={355} width={405} height={290} fill="url(#mesh)" />
        <polygon points="125,360 215,360 140,640 108,640" fill="#ffffff" opacity={0.09} />
      </g>
      <rect x={520} y={380} width={16} height={240} rx={8} fill="#9aa3ad" />
      {/* panel kontrol */}
      <rect x={560} y={325} width={170} height={350} rx={14} fill="#d5dbe2" />
      <rect x={580} y={345} width={130} height={56} rx={8} fill="#0c1a12" />
      <text x={645} y={386} fill={on ? '#4ade80' : '#94a3b8'} fontSize={34} fontWeight={700} textAnchor="middle" fontFamily="Consolas, monospace">{on ? `0:${String(secs).padStart(2, '0')}` : 'OFF'}</text>
      {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={590 + (i % 3) * 42} y={420 + Math.floor(i / 3) * 40} width={32} height={28} rx={6} fill="#f1f4f7" stroke="#9aa3ad" strokeWidth={2} />)}
      <rect x={590} y={590} width={116} height={44} rx={10} fill={on ? '#22c55e' : '#94a3b8'} />
      <text x={648} y={620} fill="#fff" fontSize={22} fontWeight={800} textAnchor="middle" fontFamily={FONT}>START</text>
      <rect x={80} y={700} width={40} height={8} fill="#555" /><rect x={680} y={700} width={40} height={8} fill="#555" />

      {/* zoom */}
      {step >= 1 && (
        <g opacity={ease(f, 0, 12)}>
          <line x1={307} y1={520} x2={400} y2={280} stroke="#ffffff" strokeWidth={5} strokeDasharray="12 9" />
          <circle cx={400} cy={155} r={128} fill="#ffffff" stroke={step === 4 ? '#22c55e' : '#0ea5e9'} strokeWidth={8} />
          <clipPath id="zoomMw"><circle cx={400} cy={155} r={124} /></clipPath>
          <g clipPath="url(#zoomMw)">
            {(step === 1 || step === 2) && (
              <g>
                {step === 2 && <circle cx={400} cy={155} r={130 + 10 * Math.sin(f / 4)} fill="url(#heatGlow)" />}
                {[[-52, -35], [48, -42], [0, 40]].map(([dx, dy], i) => (
                  <g key={i} transform={`translate(${400 + dx} ${155 + dy}) rotate(${30 * Math.sin(f * 1.3 + i * 2)})`}>
                    <circle r={26} fill="#ef4444" stroke="#991b1b" strokeWidth={3} />
                    <circle cx={-24} cy={20} r={15} fill="#f8fafc" stroke="#94a3b8" strokeWidth={3} />
                    <circle cx={24} cy={20} r={15} fill="#f8fafc" stroke="#94a3b8" strokeWidth={3} />
                    <circle cx={-8} cy={-8} r={7} fill="#fff" opacity={0.5} />
                  </g>
                ))}
                
              </g>
            )}
            {step === 3 && (
              <g>
                <circle cx={400} cy={150} r={95} fill="#f97316" />
                <circle cx={400} cy={150} r={60 - 28 * ease(f, 20, 140)} fill="#60a5fa" />
                {[0, 90, 180, 270].map((a) => <g key={a} transform={`rotate(${a} 400 150)`}><path d={`M 386 ${66 + 6 * Math.sin(f / 5)} l 28 0 l -14 20 Z`} fill="#7c2d12" /></g>)}
                <text x={400} y={84} fill="#ffffff" fontSize={22} fontWeight={800} textAnchor="middle" fontFamily={FONT}>luar</text>
                <text x={400} y={158} fill="#ffffff" fontSize={22} fontWeight={800} textAnchor="middle" fontFamily={FONT}>dalam</text>
                
              </g>
            )}
            {step === 4 && (
              <g>
                <path d="M 400 70 L 470 98 L 470 160 C 470 200 440 225 400 240 C 360 225 330 200 330 160 L 330 98 Z" fill="#dcfce7" stroke="#22c55e" strokeWidth={8} />
                <path d="M 365 155 L 392 182 L 440 128" stroke="#16a34a" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={140} strokeDashoffset={140 * (1 - ease(f, 5, 35))} />
                
              </g>
            )}
          </g>
          <Pill x={600} y={300} text={step === 1 ? 'molekul air (H₂O)' : step === 2 ? 'bergetar → PANAS' : step === 3 ? 'penampang makanan' : 'aman, tidak radioaktif'} color={step === 4 ? '#15803d' : step === 2 ? '#c2410c' : '#0369a1'} size={22} />
        </g>
      )}
    </g>
  );
}

/* ---------- 4. Kulkas ---------- */

function Fridge({ f, step }: { f: number; step: number }) {
  const evap: P[] = [];
  for (let k = 0; k < 8; k++) { const y = 330 + k * 26; if (k % 2 === 0) evap.push([476, y], [440, y]); else evap.push([440, y], [476, y]); }
  const toComp: P[] = [[476, 512], [476, 600], [520, 690], [565, 690]];
  const cond: P[] = [[630, 690], [655, 650]];
  for (let k = 0; k <= 12; k++) { const y = 640 - k * 40; if (k % 2 === 0) cond.push([660, y], [572, y]); else cond.push([572, y], [660, y]); }
  const toValve: P[] = [[572, 160], [560, 140], [520, 140], [500, 200], [476, 330]];
  const loop: P[] = [...evap, ...toComp, ...cond, ...toValve];
  const active = ['all', 'evap', 'comp', 'cond', 'valve'][Math.min(step, 4)];
  const glow = (on: boolean) => (on ? 1 : 0.55);
  const shake = active === 'comp' ? 3 * Math.sin(f * 2.5) : 0;
  return (
    <g>
      <Kitchen />
      <rect x={0} y={735} width={800} height={65} fill="#8a6a4f" />
      {/* kondensor (belakang, luar) */}
      <g opacity={glow(active === 'cond' || active === 'all')}>
        {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={566 + i * 16} y1={150} x2={566 + i * 16} y2={650} stroke="#2b2b2b" strokeWidth={3} />)}
        <path d={poly(cond)} stroke={active === 'cond' ? '#ef4444' : '#d97706'} strokeWidth={9} fill="none" strokeLinejoin="round" />
      </g>
      {/* badan kulkas (potongan samping) */}
      <rect x={120} y={90} width={420} height={645} rx={26} fill="url(#fridgeBody)" stroke="#94a3b8" strokeWidth={4} />
      <rect x={100} y={92} width={24} height={190} rx={8} fill="#e2e8f0" stroke="#94a3b8" strokeWidth={3} />
      <rect x={100} y={290} width={24} height={442} rx={8} fill="#e2e8f0" stroke="#94a3b8" strokeWidth={3} />
      <rect x={88} y={200} width={12} height={60} rx={6} fill="#64748b" />
      <rect x={88} y={310} width={12} height={90} rx={6} fill="#64748b" />
      <rect x={150} y={115} width={340} height={155} rx={10} fill="#dff3ff" />
      <rect x={150} y={300} width={340} height={408} rx={10} fill="url(#fridgeIn)" />
      {/* es di freezer */}
      {[[190, 230], [235, 230], [280, 230], [210, 192], [255, 192]].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width={38} height={34} rx={6} fill="#ffffff" stroke="#93c5fd" strokeWidth={3} />
      ))}
      <text x={400} y={160} fill="#60a5fa" fontSize={44} textAnchor="middle" fontFamily={FONT}>❄</text>
      {/* rak & makanan */}
      <rect x={150} y={430} width={340} height={8} fill="#cbd5e1" />
      <rect x={150} y={570} width={340} height={8} fill="#cbd5e1" />
      <rect x={175} y={350} width={46} height={80} rx={5} fill="#ffffff" stroke="#94a3b8" strokeWidth={3} />
      <path d="M 175 350 L 198 325 L 221 350 Z" fill="#3b82f6" />
      <text x={198} y={400} fill="#3b82f6" fontSize={16} fontWeight={800} textAnchor="middle" fontFamily={FONT}>SUSU</text>
      <circle cx={262} cy={408} r={22} fill="#ef4444" /><path d="M 262 386 q 6 -12 16 -10" stroke="#16a34a" strokeWidth={5} fill="none" />
      <circle cx={310} cy={410} r={20} fill="#f59e0b" />
      <rect x={350} y={358} width={30} height={72} rx={8} fill="#22c55e" opacity={0.85} /><rect x={358} y={340} width={14} height={20} fill="#15803d" />
      <path d="M 180 570 L 260 570 L 260 530 Z" fill="#facc15" stroke="#ca8a04" strokeWidth={3} />
      <rect x={290} y={515} width={90} height={55} rx={8} fill="#fde68a" stroke="#d97706" strokeWidth={3} />
      <ellipse cx={240} cy={680} rx={55} ry={24} fill="#16a34a" /><ellipse cx={330} cy={685} rx={40} ry={20} fill="#f97316" />
      {/* evaporator */}
      <g opacity={glow(active === 'evap' || active === 'all')}>
        <path d={poly(evap)} stroke="#0ea5e9" strokeWidth={9} fill="none" strokeLinejoin="round" />
      </g>
      <path d={poly(toComp)} stroke="#64748b" strokeWidth={8} fill="none" />
      <path d={poly(toValve)} stroke="#64748b" strokeWidth={8} fill="none" />
      {/* katup ekspansi */}
      <g opacity={glow(active === 'valve' || active === 'all')}>
        <rect x={510} y={126} width={28} height={28} rx={5} fill="#d4a017" stroke="#7c5c00" strokeWidth={3} />
      </g>
      {/* kompresor */}
      <g transform={`translate(${600 + shake} 690)`} opacity={glow(active === 'comp' || active === 'all')}>
        <rect x={-50} y={20} width={100} height={20} rx={6} fill="#1f2937" />
        <path d="M -42 22 L -42 -10 C -42 -50 42 -50 42 -10 L 42 22 Z" fill={active === 'comp' ? '#7f1d1d' : '#111827'} stroke="#374151" strokeWidth={3} />
        <ellipse cx={-14} cy={-26} rx={12} ry={6} fill="#fff" opacity={0.25} />
      </g>
      {/* aliran refrigeran */}
      {[0, 0.2, 0.4, 0.6, 0.8].map((o, i) => {
        const [x, y] = along(loop, f / 180 + o);
        const hot = x > 545 || (y > 600 && x > 500);
        return <circle key={i} cx={x} cy={y} r={11} fill={hot ? '#ef4444' : '#38bdf8'} stroke="#ffffff" strokeWidth={3} />;
      })}
      {/* panas mengalir */}
      {step === 1 && [0, 1, 2].map((i) => (
        <path key={i} d={`M 210 ${390 + i * 75} q 25 -14 50 0 t 50 0 t 50 0 t 50 0`} stroke="#ef4444" strokeWidth={6} fill="none" strokeDasharray="16 12" strokeDashoffset={-f * 3} opacity={0.9} />
      ))}
      {(step === 3) && [0, 1, 2, 3].map((i) => {
        const t = (f * 1.5 + i * 20) % 80;
        return <path key={i} d={`M ${672 + t} ${250 + i * 110} q 12 -20 0 -40 q -12 -20 0 -40`} stroke="#ef4444" strokeWidth={6} fill="none" strokeLinecap="round" opacity={1 - t / 80} />;
      })}
      {/* label */}
      {active === 'all' && <Pill x={400} y={48} text="pipa berisi refrigeran" color="#0369a1" />}
      {active === 'evap' && <Pill x={315} y={300} text="Evaporator: serap panas" color="#0369a1" size={24} />}
      {active === 'comp' && <Pill x={560} y={775} text="Kompresor" color="#b91c1c" />}
      {active === 'cond' && <Pill x={610} y={52} text="Kondensor: buang panas" color="#b91c1c" size={24} />}
      {active === 'valve' && <Pill x={480} y={52} text="Katup ekspansi" color="#a16207" />}
    </g>
  );
}

/* ---------- 5. Rem ABS ---------- */

function Wheel({ x, spin }: { x: number; spin: number }) {
  return (
    <g transform={`translate(${x} 0) rotate(${spin})`}>
      <circle r={48} fill="#1b1b1b" />
      <circle r={30} fill="#c0c7d0" stroke="#8a929c" strokeWidth={3} />
      {[0, 72, 144, 216, 288].map((d) => <rect key={d} x={-5} y={-28} width={10} height={22} rx={4} fill="#6b7280" transform={`rotate(${d})`} />)}
      <circle r={9} fill="#374151" />
    </g>
  );
}

function Car({ x, y, spin }: { x: number; y: number; spin: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={5} cy={50} rx={290} ry={14} fill="#000" opacity={0.3} />
      <path d="M -250 -10 L -250 -60 C -250 -80 -235 -88 -210 -90 L -150 -95 L -90 -150 C -80 -160 -65 -165 -50 -165 L 60 -165 C 80 -165 95 -160 110 -148 L 170 -98 L 250 -88 C 275 -85 290 -70 292 -45 L 292 -10 C 292 0 285 8 270 8 L 205 8 A 55 55 0 0 0 95 8 L -85 8 A 55 55 0 0 0 -195 8 L -235 8 C -245 8 -250 0 -250 -10 Z" fill="url(#carBody)" stroke="#7f1d1d" strokeWidth={3} />
      <path d="M -140 -98 L -85 -150 L -20 -150 L -20 -98 Z" fill="#9cc9e8" stroke="#334155" strokeWidth={3} />
      <path d="M -5 -98 L -5 -150 L 55 -150 C 70 -150 82 -146 95 -137 L 140 -98 Z" fill="#9cc9e8" stroke="#334155" strokeWidth={3} />
      <path d="M -120 -102 L -80 -140 L -60 -140 L -100 -102 Z" fill="#ffffff" opacity={0.45} />
      <line x1={-12} y1={-95} x2={-12} y2={2} stroke="#7f1d1d" strokeWidth={3} />
      <rect x={-60} y={-72} width={24} height={6} rx={3} fill="#7f1d1d" />
      <rect x={50} y={-72} width={24} height={6} rx={3} fill="#7f1d1d" />
      <path d="M 262 -72 L 290 -66 L 290 -52 L 262 -55 Z" fill="#fde68a" />
      <rect x={-252} y={-70} width={12} height={20} rx={3} fill="#ef4444" stroke="#7f1d1d" />
      <rect x={-250} y={-8} width={60} height={12} rx={5} fill="#475569" />
      <rect x={232} y={-8} width={62} height={12} rx={5} fill="#475569" />
      <Wheel x={-140} spin={spin} />
      <Wheel x={150} spin={spin} />
    </g>
  );
}

function Abs({ f, step }: { f: number; step: number }) {
  const locked = step === 0;
  const pulse = step === 2 ? Math.floor(f / 5) % 2 === 0 : false; // true = rem menjepit
  const scroll = locked ? 9 * f - 0.025 * f * f : f * 9;
  const spin = locked ? 0 : step === 2 ? Math.floor(f / 5) * 26 + (pulse ? 0 : (f % 5) * 5) : f * 12;
  const CX = 330, CY = 640;
  const buildings = [[0, 140], [90, 200], [170, 120], [250, 230], [340, 160], [430, 210], [520, 130], [600, 190], [690, 150], [780, 220], [870, 170], [960, 140]];
  return (
    <g>
      <rect x={0} y={0} width={800} height={800} fill="url(#skyCity)" />
      <Cloud x={160} y={120} s={0.6} o={0.9} />
      <Cloud x={620} y={80} s={0.5} o={0.85} />
      <g transform={`translate(${-((scroll * 0.25) % 1040)} 0)`}>
        {[0, 1040].map((off) => buildings.map(([bx, h], i) => (
          <g key={off + '-' + i}>
            <rect x={off + bx} y={560 - h} width={80} height={h} fill={i % 2 ? '#9fb3c8' : '#8aa2ba'} />
            {Array.from({ length: Math.floor(h / 40) }).map((_, k) => <rect key={k} x={off + bx + 14} y={560 - h + 14 + k * 40} width={52} height={14} fill="#dbeafe" opacity={0.7} />)}
          </g>
        )))}
      </g>
      <rect x={0} y={560} width={800} height={240} fill="#3b3f46" />
      <rect x={0} y={560} width={800} height={12} fill="#c9ced6" />
      {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={((i * 140 - scroll) % 1120 + 1120) % 1120 - 160} y={740} width={80} height={12} fill="#f4f4f4" opacity={0.75} />)}

      {locked && (
        <g>
          <rect x={0} y={684} width={CX - 140} height={9} fill="#111" opacity={0.75} />
          <rect x={0} y={686} width={CX + 150} height={6} fill="#111" opacity={0.45} />
          {Array.from({ length: 6 }).map((_, i) => {
            const age = (f * 2 + i * 20) % 120;
            return <circle key={i} cx={CX - 160 - age * 1.3} cy={670 - age * 0.4} r={12 + age * 0.35} fill="#cbd5e1" opacity={0.6 * (1 - age / 120)} />;
          })}
        </g>
      )}
      <Car x={CX} y={CY} spin={spin} />

      {locked && (
        <g opacity={ease(f, 5, 20)}>
          <g transform="translate(400 120)">
            <path d="M -26 0 L -26 -22 C -26 -56 26 -56 26 -22 L 26 0" stroke="#ef4444" strokeWidth={12} fill="none" {...{ strokeLinecap: 'round' as const }} />
            <rect x={-42} y={-4} width={84} height={66} rx={12} fill="#ef4444" stroke="#7f1d1d" strokeWidth={4} />
            <circle cy={26} r={9} fill="#7f1d1d" />
          </g>
          <text x={400} y={265} fill="#ef4444" fontSize={78} fontWeight={900} textAnchor="middle" fontFamily={FONT} stroke="#ffffff" strokeWidth={10} paintOrder="stroke">RODA TERKUNCI</text>
        </g>
      )}

      {(step === 1 || step === 2) && (
        <g opacity={ease(f, 0, 12)}>
          <line x1={CX + 150} y1={CY - 30} x2={540} y2={340} stroke="#0b1b2b" strokeWidth={5} strokeDasharray="12 9" />
          <circle cx={560} cy={195} r={142} fill="#f8fafc" stroke="#0ea5e9" strokeWidth={8} />
          <g transform={`translate(560 195)`}>
            <g transform={`rotate(${spin})`}>
              <circle r={100} fill="#b8c0c9" stroke="#7c8591" strokeWidth={4} />
              {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={Math.cos((i * Math.PI) / 6) * 78} cy={Math.sin((i * Math.PI) / 6) * 78} r={6} fill="#7c8591" />)}
              <circle r={62} fill="#6b7280" />
              {Array.from({ length: 24 }).map((_, i) => <rect key={i} x={-5} y={-66} width={10} height={12} fill="#374151" transform={`rotate(${i * 15})`} />)}
              <circle r={30} fill="#1f2937" />
              {[0, 72, 144, 216, 288].map((d) => <circle key={d} cx={0} cy={-18} r={5} fill="#cbd5e1" transform={`rotate(${d})`} />)}
            </g>
            <g transform="rotate(-35)">
              <rect x={74} y={-48} width={44} height={96} rx={14} fill={step === 2 ? (pulse ? '#dc2626' : '#fbbf24') : '#dc2626'} stroke="#7f1d1d" strokeWidth={4} />
            </g>
            <rect x={-82} y={40} width={30} height={52} rx={7} fill="#0ea5e9" stroke="#075985" strokeWidth={3} transform="rotate(35)" />
            {step === 1 && [0, 1, 2].map((i) => {
              const r = 14 + ((f * 1.5 + i * 14) % 42);
              return <path key={i} d={`M ${-110 - r * 0.2} ${60 + r} a ${r} ${r} 0 0 1 ${-r} ${-r}`} stroke="#0ea5e9" strokeWidth={5} fill="none" opacity={1 - (r - 14) / 42} />;
            })}
          </g>
          <Pill x={560} y={370} text={step === 1 ? 'sensor kecepatan roda' : 'kaliper rem'} color="#0369a1" size={24} />
        </g>
      )}

      {step === 2 && (
        <g>
          <text x={185} y={190} fill={pulse ? '#dc2626' : '#d97706'} fontSize={76} fontWeight={900} textAnchor="middle" fontFamily={FONT} stroke="#ffffff" strokeWidth={10} paintOrder="stroke">{pulse ? 'REM' : 'LEPAS'}</text>
          <text x={185} y={250} fill="#0b1b2b" fontSize={26} fontWeight={800} textAnchor="middle" fontFamily={FONT} stroke="#ffffff" strokeWidth={6} paintOrder="stroke">berkali-kali per detik</text>
        </g>
      )}

      {step >= 3 && (
        <g opacity={ease(f, 5, 25)}>
          <circle cx={400} cy={160} r={70} fill="#22c55e" stroke="#ffffff" strokeWidth={8} />
          <path d="M 365 160 L 392 188 L 440 135" stroke="#ffffff" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x={400} y={300} fill="#15803d" fontSize={48} fontWeight={900} textAnchor="middle" fontFamily={FONT} stroke="#ffffff" strokeWidth={10} paintOrder="stroke">roda tetap berputar</text>
          <text x={400} y={355} fill="#0b1b2b" fontSize={30} fontWeight={800} textAnchor="middle" fontFamily={FONT} stroke="#ffffff" strokeWidth={8} paintOrder="stroke">ban tetap mencengkeram</text>
        </g>
      )}
    </g>
  );
}
