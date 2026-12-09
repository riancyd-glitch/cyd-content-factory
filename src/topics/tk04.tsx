// tk04 — Kulkas tidak membuat dingin, ia memindahkan panas. Sumber: Britannica (refrigeration); Wikipedia (vapor-compression).
import type { ReactElement } from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { Backdrop, C, Flow, Pill, Svg, font, lin, sans, usePop } from '../AnimKit';
import type { P } from '../AnimKit';

const COLD = '#38BDF8', HOT = '#F43F5E';
function Defs4() {
  return (
    <defs>
      <linearGradient id="tk04-body" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#F7F9FB" /><stop offset="1" stopColor="#CFD7DF" /></linearGradient>
      <linearGradient id="tk04-in" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E3F4FF" /><stop offset="1" stopColor="#BFE1F5" /></linearGradient>
    </defs>
  );
}
function Food({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={0} y={-60} width={60} height={60} rx={8} fill="#F59E0B" />
      <circle cx={100} cy={-28} r={30} fill="#EF4444" /><rect x={96} y={-64} width={6} height={12} fill="#16A34A" />
      <rect x={150} y={-90} width={46} height={90} rx={10} fill="#22C55E" />
      <ellipse cx={240} cy={-20} rx={40} ry={20} fill="#FDE68A" />
    </g>
  );
}
/** Kulkas terbuka tampak depan */
function Fridge({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#shadow)">
      <Defs4 />
      <rect x={0} y={0} width={420} height={760} rx={30} fill="url(#tk04-body)" stroke="#64748B" strokeWidth={6} />
      <rect x={24} y={24} width={372} height={712} rx={18} fill="url(#tk04-in)" />
      {[260, 470].map((yy) => <rect key={yy} x={24} y={yy} width={372} height={10} fill="#94A3B8" />)}
      <Food x={60} y={250} /><Food x={60} y={460} />
      <g transform="translate(60 700)"><rect x={0} y={-90} width={300} height={90} rx={14} fill="#A7F3D0" opacity={0.8} /></g>
      <path d="M420,0 L540,60 L540,700 L420,760 Z" fill="#E2E8F0" stroke="#64748B" strokeWidth={6} />
      <rect x={500} y={300} width={14} height={160} rx={7} fill="#94A3B8" />
      {Array.from({ length: 5 }, (_, i) => <circle key={i} cx={80 + i * 70} cy={120 + Math.sin(f / 9 + i) * 20} r={16 + (i % 2) * 8} fill="#fff" opacity={0.35 + 0.2 * Math.sin(f / 7 + i)} />)}
    </g>
  );
}
// Lintasan siklus (persegi membulat): evaporator (atas kiri) → kompresor (bawah kanan) → kondensor (kanan) → katup (kiri)
const LOOP = 'M520,560 L940,560 Q1000,560 1000,620 L1000,1040 Q1000,1100 940,1100 L520,1100 Q460,1100 460,1040 L460,620 Q460,560 520,560 Z';

// 1. Hook — kulkas terbuka
function Hook(): ReactElement {
  const f = useCurrentFrame();
  return (
    <Svg>
      <Backdrop />
      <Fridge x={50} y={560} s={0.85} />
      <g transform={`translate(330 1330) scale(${usePop(25, 9)}) rotate(${Math.sin(f / 8) * 4})`}>
        <rect x={-280} y={-60} width={560} height={120} rx={60} fill={C.yellow} stroke={C.navy} strokeWidth={6} />
        <text y={18} textAnchor="middle" fontFamily={font} fontSize={46} fill={C.navy}>Membuat dingin?</text>
      </g>
    </Svg>
  );
}

// 2. Refrigeran mengalir dalam pipa
function Refrigerant(): ReactElement {
  const f = useCurrentFrame();
  return (
    <Svg>
      <Backdrop />
      <path d={LOOP} stroke="#334155" strokeWidth={46} fill="none" strokeLinejoin="round" />
      <path d={LOOP} stroke="#64748B" strokeWidth={30} fill="none" strokeLinejoin="round" />
      <Flow d={LOOP} color={COLD} width={18} dash={30} gap={60} speed={8} />
      <g transform={`translate(730 830) scale(${usePop(10, 10)})`}>
        <path d="M0,-90 C40,-30 70,10 70,40 a70,70 0 0 1 -140,0 C-70,10 -40,-30 0,-90 Z" fill={COLD} stroke="#fff" strokeWidth={6} />
        <ellipse cx={-22} cy={30} rx={14} ry={24} fill="#fff" opacity={0.6} transform={`rotate(${Math.sin(f / 10) * 10})`} />
      </g>
      <Pill x={730} y={480} text="Refrigeran" delay={20} color={C.yellow} size={42} />
      <Pill x={730} y={1190} text="cairan pendingin" delay={35} color={C.white} size={36} />
    </Svg>
  );
}

// 3. Evaporator: menguap & menyerap panas makanan
function Evaporate(): ReactElement {
  const f = useCurrentFrame();
  let coil = 'M220,560';
  for (let i = 0; i < 7; i++) coil += ` L${280 + i * 90},${i % 2 ? 560 : 640}`;
  return (
    <Svg>
      <Defs4 />
      <Backdrop />
      <rect x={160} y={500} width={760} height={820} rx={30} fill="url(#tk04-in)" stroke="#94A3B8" strokeWidth={8} />
      <path d={coil} stroke="#64748B" strokeWidth={30} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d={coil} stroke={COLD} strokeWidth={14} fill="none" strokeLinejoin="round" strokeLinecap="round" strokeDasharray="30 30" strokeDashoffset={-f * 6} />
      {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={260 + i * 85} cy={680 - ((f * 2 + i * 23) % 60)} r={10} fill="#fff" opacity={0.6 * (1 - ((f * 2 + i * 23) % 60) / 60)} />)}
      <Food x={280} y={1220} /><Food x={600} y={1220} />
      {Array.from({ length: 6 }, (_, i) => {
        const p = ((f * 1.6 + i * 18) % 100) / 100;
        const x = 320 + i * 100;
        return <path key={i} d={`M${x},${1120 - p * 400} q14,-24 0,-48 q-14,-24 0,-48`} stroke="#FB923C" strokeWidth={9} fill="none" strokeLinecap="round" opacity={Math.sin(p * Math.PI) * lin(f, 10, 25)} />;
      })}
      <Pill x={540} y={760} text="Menguap & menyerap panas" delay={20} color={C.yellow} size={36} />
    </Svg>
  );
}

// 4. Kompresor memadatkan uap
function Compress(): ReactElement {
  const f = useCurrentFrame();
  const stroke = (Math.sin(f / 5) + 1) / 2; // 0..1
  const pistonY = 600 + stroke * 200;
  const hot = lin(f, 0, 90);
  const col = (k: number) => `rgb(${Math.round(interpolate(hot, [0, 1], [56, 244]))},${Math.round(interpolate(hot, [0, 1], [189, 63 + k]))},${Math.round(interpolate(hot, [0, 1], [248, 94]))})`;
  const needle = interpolate(hot, [0, 1], [-60, 60]);
  return (
    <Svg>
      <Backdrop />
      <rect x={560} y={540} width={340} height={560} rx={30} fill="#1E293B" stroke="#94A3B8" strokeWidth={10} />
      <rect x={580} y={pistonY - 40} width={300} height={40} rx={8} fill="#CBD5E1" stroke="#475569" strokeWidth={4} />
      <rect x={715} y={480} width={30} height={pistonY - 520} fill="#94A3B8" />
      {Array.from({ length: 16 }, (_, i) => {
        const top = pistonY + 10, bot = 1080;
        const px = 600 + ((i * 53) % 260) + Math.sin(f / 3 + i) * 8;
        const py = top + (((i * 37) % 100) / 100) * (bot - top - 20) + Math.cos(f / 4 + i) * 6;
        return <circle key={i} cx={px} cy={py} r={12} fill={col(i)} />;
      })}
      <g transform="translate(980 650) scale(.8)">
        <circle r={90} fill="#fff" stroke={C.navy} strokeWidth={8} />
        <path d="M-60,30 A70,70 0 0 1 60,30" stroke="#E2E8F0" strokeWidth={14} fill="none" />
        <line x1={0} y1={0} x2={0} y2={-64} stroke={HOT} strokeWidth={8} strokeLinecap="round" transform={`rotate(${needle})`} />
        <circle r={10} fill={C.navy} />
      </g>
      <Pill x={730} y={440} text="Kompresor" delay={5} color={C.yellow} size={42} />
      <Pill x={680} y={1230} text="Panas & tekanan tinggi" delay={40} color={HOT} fg="#fff" size={32} />
    </Svg>
  );
}

// 5. Kondensor: panas dibuang ke ruangan (kisi belakang di kanan, maskot di kiri)
function Condense(): ReactElement {
  const f = useCurrentFrame();
  const rows = Array.from({ length: 8 }, (_, i) => 720 + i * 66);
  return (
    <Svg>
      <Backdrop />
      <rect x={460} y={660} width={580} height={620} rx={24} fill="#0F172A" stroke="#475569" strokeWidth={8} />
      {rows.map((y, i) => <line key={y} x1={500} y1={y} x2={1000} y2={y} stroke={HOT} strokeWidth={14} strokeLinecap="round" opacity={0.7 + 0.3 * Math.sin(f / 6 + i)} />)}
      {Array.from({ length: 7 }, (_, i) => {
        const p = ((f * 1.5 + i * 15) % 100) / 100;
        const x = 520 + i * 75;
        return <path key={i} d={`M${x},${650 - p * 170} q16,-20 0,-40 q-16,-20 0,-40`} stroke="#FB923C" strokeWidth={9} fill="none" strokeLinecap="round" opacity={Math.sin(p * Math.PI)} />;
      })}
      <text x={750} y={1330} textAnchor="middle" fontFamily={sans} fontWeight={700} fontSize={32} fill={C.white}>kisi-kisi belakang kulkas</text>
      <Pill x={750} y={1400} text="Panas dibuang ke ruangan" delay={25} color={C.yellow} size={34} />
    </Svg>
  );
}

// 6. Siklus berulang (evaporator → kompresor → kondensor → katup ekspansi)
const STATIONS: [number, number, string][] = [[730, 560, 'Evaporator'], [1000, 830, 'Kompresor'], [730, 1100, 'Kondensor'], [460, 830, 'Katup ekspansi']];
function Cycle({ frames }: P): ReactElement {
  const f = useCurrentFrame();
  const t = (f / Math.max(90, frames * 0.6)) % 1;
  // posisi partikel di keliling persegi (sederhana: 4 sisi)
  const per = 2 * (540 + 480);
  let d = t * per;
  let px = 0, py = 0;
  if (d < 540) { px = 460 + d; py = 560; } else if ((d -= 540) < 480) { px = 1000; py = 560 + d; } else if ((d -= 480) < 540) { px = 1000 - d; py = 1040; } else { d -= 540; px = 460; py = 1040 - d; }
  const hotness = t < 0.25 ? 0 : t < 0.5 ? (t - 0.25) * 4 : t < 0.75 ? 1 : 1 - (t - 0.75) * 4;
  return (
    <Svg>
      <Backdrop />
      <g transform="translate(-80 0)">
      <path d="M460,560 L1000,560 L1000,1040 L460,1040 Z" stroke="#475569" strokeWidth={30} fill="none" strokeLinejoin="round" />
      <path d="M460,560 L1000,560 L1000,1040 L460,1040 Z" stroke={C.sky} strokeOpacity={0.4} strokeWidth={10} fill="none" strokeDasharray="20 20" strokeDashoffset={-f * 4} />
      {STATIONS.map(([x, y, label], i) => (
        <g key={label} transform={`translate(${x} ${y === 1100 ? 1040 : y}) scale(${usePop(5 + i * 8, 11)})`}>
          <circle r={46} fill={i === 0 ? COLD : i === 2 ? HOT : '#F59E0B'} stroke="#fff" strokeWidth={5} />
          <text y={i === 2 ? 100 : -66} textAnchor="middle" fontFamily={font} fontSize={30} fill={C.white}>{label}</text>
        </g>
      ))}
      <circle cx={px} cy={py} r={26} fill={`rgb(${Math.round(56 + 188 * hotness)},${Math.round(189 - 126 * hotness)},${Math.round(248 - 154 * hotness)})`} stroke="#fff" strokeWidth={5} filter="url(#glow)" />
      <path d="M740,780 A120,120 0 1 1 700,780" stroke={C.yellow} strokeWidth={12} fill="none" transform={`rotate(${f * 3} 720 830)`} />
      <path d="M690,770 l-30,10 l20,24" stroke={C.yellow} strokeWidth={12} fill="none" transform={`rotate(${f * 3} 720 830)`} />
      <text x={720} y={845} textAnchor="middle" fontFamily={font} fontSize={30} fill={C.yellow}>ULANG</text>
      </g>
    </Svg>
  );
}

export const SCENES: Record<string, (p: P) => ReactElement> = {
  'tk04-hook': Hook, 'tk04-refrigerant': Refrigerant, 'tk04-evaporate': Evaporate, 'tk04-compress': Compress, 'tk04-condense': Condense, 'tk04-cycle': Cycle,
};
