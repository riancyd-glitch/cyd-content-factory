// tk02 — Kok pesawat ratusan ton bisa terbang? (gaya angkat). Sumber: NASA Glenn Research Center.
import type { ReactElement } from 'react';
import { useCurrentFrame } from 'remotion';
import { Backdrop, C, Pill, Svg, font, lin, usePop } from '../AnimKit';
import type { P } from '../AnimKit';

function Defs2() {
  return (
    <defs>
      <linearGradient id="tk02-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset=".7" stopColor="#e6ecf2" /><stop offset="1" stopColor="#b9c4cf" /></linearGradient>
      <linearGradient id="tk02-day" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1B64D1" /><stop offset="1" stopColor="#9AD6FF" /></linearGradient>
      <linearGradient id="tk02-wing" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F1F5F9" /><stop offset="1" stopColor="#94A3B8" /></linearGradient>
      <radialGradient id="tk02-low"><stop offset="0" stopColor="#38BDF8" stopOpacity=".75" /><stop offset="1" stopColor="#38BDF8" stopOpacity="0" /></radialGradient>
      <radialGradient id="tk02-high"><stop offset="0" stopColor="#F43F5E" stopOpacity=".7" /><stop offset="1" stopColor="#F43F5E" stopOpacity="0" /></radialGradient>
    </defs>
  );
}
function Plane({ x, y, s = 1, rot = 0, f = 0, flame = false }: { x: number; y: number; s?: number; rot?: number; f?: number; flame?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M 40 -30 L -60 -95 L -88 -95 L -20 -30 Z" fill="#c7d1db" />
      <path d="M -225 -50 L -280 -92 L -298 -88 L -250 -45 Z" fill="#c7d1db" />
      <path d="M 282 5 C 277 -25 247 -42 200 -44 L -165 -44 C -212 -44 -248 -58 -272 -80 L -292 -78 C -275 -40 -245 -2 -200 32 L 200 40 C 247 40 280 26 282 5 Z" fill="url(#tk02-body)" stroke="#9aa8b6" strokeWidth={3} />
      <path d="M -190 -44 L -248 -165 L -292 -165 L -268 -62 Z" fill="#0E7C86" stroke="#0B5E66" strokeWidth={3} />
      <path d="M -240 -150 L -285 -150 L -280 -128 L -238 -128 Z" fill="#FACC15" />
      <path d="M -230 6 L 250 10 L 262 20 L -215 18 Z" fill="#0E7C86" />
      {Array.from({ length: 16 }, (_, i) => <rect key={i} x={-150 + i * 22} y={-24} width={11} height={14} rx={5} fill="#2b3a4f" />)}
      <path d="M 232 -30 L 262 -20 L 256 -12 L 228 -20 Z" fill="#1e2a3a" />
      <path d="M 70 14 L -65 105 L -105 105 L -15 14 Z" fill="#dfe6ee" stroke="#9aa8b6" strokeWidth={3} />
      <rect x={-20} y={44} width={110} height={38} rx={19} fill="url(#metal)" stroke="#8b96a3" strokeWidth={3} />
      <ellipse cx={88} cy={63} rx={9} ry={18} fill="#2b3a4f" />
      {flame && [0, 1, 2].map((i) => <path key={i} d={`M -24 ${54 + i * 9} q -30 ${4 * Math.sin(f / 2 + i)} -${70 + 25 * Math.sin(f / 3 + i)} 0`} stroke="#ffffff" strokeOpacity={0.8} strokeWidth={5} fill="none" strokeLinecap="round" />)}
    </g>
  );
}
function Cloud({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx={-50} cy={0} r={46} fill="#fff" /><circle cx={10} cy={-22} r={58} fill="#fff" /><circle cx={70} cy={4} r={42} fill="#fff" />
      <rect x={-96} y={0} width={210} height={46} rx={23} fill="#fff" />
    </g>
  );
}
// Penampang sayap (airfoil), tepi depan di (0,0), panjang 520.
const AIRFOIL = 'M0,0 C25,-62 180,-92 320,-72 C420,-58 490,-24 520,0 C470,12 330,30 200,32 C95,32 22,22 0,0 Z';
function Wing({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(-6)`} filter="url(#shadow)">
      <Defs2 />
      <path d={AIRFOIL} fill="url(#tk02-wing)" stroke="#334155" strokeWidth={6} />
    </g>
  );
}
function stream(o: number) {
  // garis aliran udara melewati sayap (koordinat global; sayap di x 470–990, y ~720), dibelokkan ke bawah di belakang sayap
  const above = o < 0;
  const bump = above ? o - 40 * (1 - Math.min(1, Math.abs(o) / 260)) : o + 18;
  const down = 40 + (above ? 30 : 20) * (1 - Math.min(1, Math.abs(o) / 300));
  return `M-20,${720 + o} C300,${720 + o} 560,${720 + bump} 990,${720 + o + down} S1080,${720 + o + down * 1.8} 1120,${720 + o + down * 2.2}`;
}
function Streams({ offsets, color = '#E0F2FE' }: { offsets: number[]; color?: string }) {
  const f = useCurrentFrame();
  return (
    <>
      {offsets.map((o, i) => (
        <g key={o}>
          <path d={stream(o)} stroke={color} strokeOpacity={0.25} strokeWidth={4} fill="none" />
          <path d={stream(o)} stroke={color} strokeWidth={6} fill="none" strokeLinecap="round" strokeDasharray="34 46" strokeDashoffset={-(f * 9 + i * 13)} opacity={lin(f, i * 2, i * 2 + 10)} />
        </g>
      ))}
    </>
  );
}
const OFFS = [-230, -170, -115, -65, 70, 120, 170];

// 1. Hook — pesawat ratusan ton
function Hook(): ReactElement {
  const f = useCurrentFrame();
  const p = usePop(4, 14);
  return (
    <Svg>
      <Defs2 />
      <rect width="1080" height="1920" fill="url(#tk02-day)" />
      <Cloud x={((f * 1.4) % 1400) - 200} y={560} s={0.8} />
      <Cloud x={1250 - ((f * 1 + 300) % 1500)} y={760} s={0.6} />
      <rect x={0} y={1080} width={1080} height={900} fill="#475569" />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={((i * 180 - f * 6) % 1440 + 1440) % 1440 - 180} y={1170} width={110} height={16} rx={8} fill="#F8FAFC" />)}
      <g transform={`translate(0 ${(1 - p) * 200})`}><Plane x={360} y={990} s={1.1} /></g>
      <g transform={`translate(420 700) scale(${usePop(30, 9)}) rotate(${Math.sin(f / 8) * 4})`}>
        <rect x={-270} y={-60} width={540} height={120} rx={60} fill={C.yellow} stroke={C.navy} strokeWidth={6} />
        <text y={20} textAnchor="middle" fontFamily={font} fontSize={54} fill={C.navy}>RATUSAN TON!</text>
      </g>
    </Svg>
  );
}

// 2. Sayap membelokkan udara ke bawah
function Deflect(): ReactElement {
  const f = useCurrentFrame();
  return (
    <Svg>
      <Backdrop />
      <Streams offsets={OFFS} />
      <Wing x={470} y={720} />
      <g opacity={lin(f, 40, 55)}>
        {[0, 1, 2].map((i) => <path key={i} d={`M${900 + i * 50},${860 + ((f * 3 + i * 20) % 60)} l0,60 l-16,-18 M${900 + i * 50},${920 + ((f * 3 + i * 20) % 60)} l16,-18`} stroke={C.yellow} strokeWidth={8} fill="none" strokeLinecap="round" />)}
      </g>
      <Pill x={760} y={1080} text="Udara dibelokkan ke bawah" delay={45} color={C.yellow} size={36} />
    </Svg>
  );
}

// 3. Beda tekanan atas-bawah
function Pressure(): ReactElement {
  const f = useCurrentFrame();
  const pul = 1 + 0.08 * Math.sin(f / 6);
  return (
    <Svg>
      <Defs2 />
      <Backdrop />
      <ellipse cx={730} cy={600} rx={340 * pul} ry={150 * pul} fill="url(#tk02-low)" opacity={lin(f, 5, 20)} />
      <ellipse cx={730} cy={850} rx={320 * pul} ry={130 * pul} fill="url(#tk02-high)" opacity={lin(f, 20, 35)} />
      <Streams offsets={OFFS} color="#BAE6FD" />
      <Wing x={470} y={720} />
      {[560, 680, 800, 920].map((x, i) => <path key={x} d={`M${x},${960 - ((f * 2 + i * 15) % 40)} l0,-70 l-18,22 M${x},${890 - ((f * 2 + i * 15) % 40)} l18,22`} stroke="#FB7185" strokeWidth={9} fill="none" strokeLinecap="round" opacity={lin(f, 30, 45)} />)}
      <Pill x={730} y={500} text="Tekanan RENDAH" delay={10} color="#38BDF8" fg="#fff" size={38} />
      <Pill x={730} y={1060} text="Tekanan TINGGI" delay={28} color="#F43F5E" fg="#fff" size={38} />
    </Svg>
  );
}

// 4. Gaya angkat vs berat
function Lift(): ReactElement {
  const f = useCurrentFrame();
  const up = lin(f, 10, 50);
  const bob = Math.sin(f / 10) * 8;
  return (
    <Svg>
      <Backdrop />
      <Streams offsets={OFFS} color="#BAE6FD" />
      <g transform={`translate(0 ${bob})`}>
        <Wing x={290} y={760} />
        <path d={`M540,700 L540,${700 - 260 * up}`} stroke={C.yellow} strokeWidth={40} strokeLinecap="round" />
        <path d={`M490,${720 - 260 * up} L540,${640 - 260 * up} L590,${720 - 260 * up} Z`} fill={C.yellow} opacity={up} />
        <path d="M540,840 L540,1010" stroke="#94A3B8" strokeWidth={30} strokeLinecap="round" />
        <path d="M500,990 L540,1060 L580,990 Z" fill="#94A3B8" />
      </g>
      <Pill x={540} y={360 + 120} text="GAYA ANGKAT (LIFT)" delay={25} color={C.yellow} size={44} />
      <Pill x={540} y={1160} text="Berat" delay={5} color="#CBD5E1" size={38} />
    </Svg>
  );
}

// 5. Mitos "equal transit time"
function Myth(): ReactElement {
  const f = useCurrentFrame();
  const t = lin(f, 10, 70);
  const top = Math.min(1, t * 1.35), bot = t;
  const xTop = 470 + 540 * top, xBot = 470 + 540 * bot;
  const stamp = usePop(80, 8);
  return (
    <Svg>
      <Backdrop />
      <Wing x={470} y={720} />
      <circle cx={xTop} cy={630 - Math.sin(top * Math.PI) * 60} r={22} fill="#38BDF8" stroke="#fff" strokeWidth={4} />
      <circle cx={xBot} cy={790 + Math.sin(bot * Math.PI) * 10} r={22} fill="#F59E0B" stroke="#fff" strokeWidth={4} />
      <text x={740} y={520} textAnchor="middle" fontFamily={font} fontSize={40} fill={C.white} opacity={lin(f, 5, 15)}>"Harus tiba bersamaan?"</text>
      <g transform={`translate(760 1000) scale(${stamp}) rotate(-12)`} opacity={Math.min(1, stamp * 1.5)}>
        <rect x={-190} y={-70} width={380} height={140} rx={20} fill="none" stroke="#F43F5E" strokeWidth={14} />
        <text y={26} textAnchor="middle" fontFamily={font} fontSize={80} fill="#F43F5E">MITOS</text>
      </g>
      <Pill x={760} y={1180} text="Menurut NASA: keliru" delay={95} color={C.white} size={36} />
    </Svg>
  );
}

// 6. Mesin mendorong, pesawat lepas landas
function Takeoff({ frames }: P): ReactElement {
  const f = useCurrentFrame();
  const t = lin(f, 15, Math.max(60, frames - 10));
  const x = 150 + 520 * t, y = 1100 - 520 * t * t;
  return (
    <Svg>
      <Defs2 />
      <rect width="1080" height="1920" fill="url(#tk02-day)" />
      <Cloud x={1200 - ((f * 5) % 1500)} y={520} s={0.7} />
      <Cloud x={1300 - ((f * 4 + 600) % 1500)} y={780} s={0.5} />
      <rect x={0} y={1150} width={1080} height={900} fill="#475569" />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={((i * 180 - f * 14) % 1440 + 1440) % 1440 - 180} y={1240} width={110} height={16} rx={8} fill="#F8FAFC" />)}
      <Plane x={x} y={y} s={0.85} rot={-14 * t} f={f} flame />
      <Pill x={300} y={600} text="Dorong mesin" delay={10} color={C.white} size={34} />
      <Pill x={370} y={1330} text="Gaya angkat > berat = NAIK!" delay={50} color={C.yellow} size={32} />
    </Svg>
  );
}

export const SCENES: Record<string, (p: P) => ReactElement> = {
  'tk02-hook': Hook, 'tk02-deflect': Deflect, 'tk02-pressure': Pressure, 'tk02-lift': Lift, 'tk02-myth': Myth, 'tk02-takeoff': Takeoff,
};
