// tk05 — Kenapa mobil ber-ABS tetap bisa belok saat rem mendadak. Sumber: Britannica; Wikipedia (Anti-lock braking system).
import type { ReactElement } from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { Backdrop, C, Pill, Svg, font, lin, sans, usePop } from '../AnimKit';
import type { P } from '../AnimKit';

function Defs5() {
  return (
    <defs>
      <linearGradient id="tk05-car" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F0444F" /><stop offset="1" stopColor="#A5141F" /></linearGradient>
      <linearGradient id="tk05-city" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#12355B" /><stop offset="1" stopColor="#6FB6EE" /></linearGradient>
    </defs>
  );
}
function Wheel({ x, spin, r = 48 }: { x: number; spin: number; r?: number }) {
  const k = r / 48;
  return (
    <g transform={`translate(${x} 0) rotate(${spin}) scale(${k})`}>
      <circle r={48} fill="#1b1b1b" />
      <circle r={30} fill="#c0c7d0" stroke="#8a929c" strokeWidth={3} />
      {[0, 72, 144, 216, 288].map((d) => <rect key={d} x={-5} y={-28} width={10} height={22} rx={4} fill="#6b7280" transform={`rotate(${d})`} />)}
      <circle r={9} fill="#374151" />
    </g>
  );
}
function Car({ x, y, spin, s = 1, tilt = 0 }: { x: number; y: number; spin: number; s?: number; tilt?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${tilt})`}>
      <Defs5 />
      <ellipse cx={5} cy={50} rx={290} ry={14} fill="#000" opacity={0.3} />
      <path d="M -250 -10 L -250 -60 C -250 -80 -235 -88 -210 -90 L -150 -95 L -90 -150 C -80 -160 -65 -165 -50 -165 L 60 -165 C 80 -165 95 -160 110 -148 L 170 -98 L 250 -88 C 275 -85 290 -70 292 -45 L 292 -10 C 292 0 285 8 270 8 L 205 8 A 55 55 0 0 0 95 8 L -85 8 A 55 55 0 0 0 -195 8 L -235 8 C -245 8 -250 0 -250 -10 Z" fill="url(#tk05-car)" stroke="#7f1d1d" strokeWidth={3} />
      <path d="M -140 -98 L -85 -150 L -20 -150 L -20 -98 Z" fill="#9cc9e8" stroke="#334155" strokeWidth={3} />
      <path d="M -5 -98 L -5 -150 L 55 -150 C 70 -150 82 -146 95 -137 L 140 -98 Z" fill="#9cc9e8" stroke="#334155" strokeWidth={3} />
      <path d="M 262 -72 L 290 -66 L 290 -52 L 262 -55 Z" fill="#fde68a" />
      <rect x={-252} y={-70} width={12} height={20} rx={3} fill="#ef4444" stroke="#7f1d1d" />
      <Wheel x={-140} spin={spin} />
      <Wheel x={150} spin={spin} />
    </g>
  );
}
function City({ speed }: { speed: number }) {
  const f = useCurrentFrame();
  const off = (f * speed) % 1080;
  return (
    <>
      <Defs5 />
      <rect width="1080" height="1920" fill="url(#tk05-city)" />
      {[0, 1].map((k) => (
        <g key={k} transform={`translate(${-off * 0.4 + k * 1080} 0)`}>
          {Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 120} y={700 + ((i * 53) % 160)} width={100} height={500} fill="#94A3B8" opacity={0.55} />)}
        </g>
      ))}
      <rect x={0} y={1060} width={1080} height={900} fill="#334155" />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={((i * 180 - off) % 1440 + 1440) % 1440 - 180} y={1150} width={110} height={14} rx={7} fill="#F8FAFC" />)}
    </>
  );
}
/** Jalan tampak atas (vertikal), kendaraan bergerak ke atas layar. */
function RoadTop({ x0, w, speed }: { x0: number; w: number; speed: number }) {
  const f = useCurrentFrame();
  return (
    <>
      <rect x={x0} y={430} width={w} height={1060} fill="#334155" />
      <rect x={x0} y={430} width={10} height={1060} fill="#F8FAFC" /><rect x={x0 + w - 10} y={430} width={10} height={1060} fill="#F8FAFC" />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={x0 + w / 2 - 6} y={430 + ((i * 140 + f * speed) % 1260) - 120} width={12} height={70} rx={6} fill="#FACC15" opacity={0.8} />)}
    </>
  );
}
function CarTop({ x, y, rot = 0, wheelRot = 0 }: { x: number; y: number; rot?: number; wheelRot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`} filter="url(#shadow)">
      {[[-62, -70, wheelRot], [62, -70, wheelRot], [-62, 70, 0], [62, 70, 0]].map(([wx, wy, wr], i) => <rect key={i} x={wx - 12} y={wy - 26} width={24} height={52} rx={6} fill="#111827" transform={`rotate(${wr} ${wx} ${wy})`} />)}
      <rect x={-58} y={-120} width={116} height={240} rx={34} fill="#DC2626" stroke="#7F1D1D" strokeWidth={4} />
      <rect x={-44} y={-64} width={88} height={52} rx={10} fill="#9CC9E8" />
      <rect x={-44} y={40} width={88} height={40} rx={10} fill="#9CC9E8" />
    </g>
  );
}
function Obstacle({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0,-60 L52,30 L-52,30 Z" fill="#F97316" stroke="#fff" strokeWidth={6} />
      <rect x={-34} y={30} width={68} height={14} fill="#fff" />
    </g>
  );
}

// 1. Hook — mobil melaju, rem mendadak
function Hook(): ReactElement {
  const f = useCurrentFrame();
  return (
    <Svg>
      <City speed={16} />
      <Car x={340} y={1060} spin={f * 18} s={0.95} />
      <g transform={`translate(420 640) scale(${usePop(25, 9)}) rotate(${Math.sin(f / 6) * 5})`}>
        <rect x={-290} y={-62} width={580} height={124} rx={62} fill={C.red} stroke="#fff" strokeWidth={6} />
        <text y={18} textAnchor="middle" fontFamily={font} fontSize={52} fill="#fff">REM MENDADAK!</text>
      </g>
    </Svg>
  );
}

// 2. Tanpa ABS: roda terkunci, ban meluncur
function Lock({ frames }: P): ReactElement {
  const f = useCurrentFrame();
  const stopAt = 20;
  const moving = f < stopAt;
  const carX = interpolate(f, [0, Math.max(stopAt + 1, frames * 0.7)], [200, 620], { extrapolateRight: 'clamp' });
  const lockPop = usePop(stopAt + 5, 8);
  return (
    <Svg>
      <City speed={moving ? 12 : 3} />
      <path d={`M${200 - 160},1100 L${carX - 160},1100 M${200 + 130},1100 L${carX + 130},1100`} stroke="#0F172A" strokeWidth={14} opacity={lin(f, stopAt, stopAt + 10) * 0.8} />
      <Car x={carX} y={1060} spin={moving ? f * 18 : stopAt * 18} s={0.85} />
      {Array.from({ length: 6 }, (_, i) => {
        const p = ((f * 2 + i * 17) % 60) / 60;
        return <circle key={i} cx={carX - 120 - p * 140} cy={1090 - p * 90} r={20 + p * 40} fill="#E5E7EB" opacity={(1 - p) * 0.6 * lin(f, stopAt, stopAt + 8)} />;
      })}
      <g transform={`translate(540 660) scale(${lockPop})`}>
        <rect x={-340} y={-70} width={680} height={140} rx={30} fill="#F43F5E" stroke="#fff" strokeWidth={6} />
        <rect x={-300} y={-32} width={54} height={44} rx={8} fill="#fff" /><path d="M-292,-32 v-16 a19,19 0 0 1 38,0 v16" stroke="#fff" strokeWidth={8} fill="none" />
        <text x={40} y={18} textAnchor="middle" fontFamily={font} fontSize={50} fill="#fff">RODA TERKUNCI</text>
      </g>
    </Svg>
  );
}

// 3. Ban meluncur, setir tak berguna (tampak atas)
function Slide({ frames }: P): ReactElement {
  const f = useCurrentFrame();
  const t = lin(f, 0, Math.max(60, frames * 0.8));
  const y = 1350 - 650 * t;
  return (
    <Svg>
      <Backdrop />
      <RoadTop x0={500} w={480} speed={3} />
      <Obstacle x={740} y={560} />
      <path d={`M740,1350 C740,1100 640,900 600,700 C580,620 620,560 660,520`} stroke="#4ADE80" strokeWidth={8} strokeDasharray="18 18" fill="none" opacity={0.7} />
      <path d={`M715,1420 L715,${y + 90} M765,1420 L765,${y + 90}`} stroke="#0F172A" strokeWidth={14} opacity={0.7} />
      <CarTop x={740} y={y} wheelRot={-28 + Math.sin(f / 6) * 6} />
      <g transform={`translate(740 ${Math.max(620, y - 200)}) scale(${usePop(40, 8)})`}><path d="M-40,-40 L40,40 M40,-40 L-40,40" stroke="#F43F5E" strokeWidth={20} strokeLinecap="round" /></g>
      <Pill x={740} y={1440 - 40} text="Setir diputar, mobil tetap lurus" delay={20} color={C.white} size={28} />
    </Svg>
  );
}

// 4. Sensor kecepatan roda → modul ABS
function Sensor(): ReactElement {
  const f = useCurrentFrame();
  const cx = 730, cy = 790;
  return (
    <Svg>
      <Backdrop />
      <g transform={`translate(${cx} ${cy}) rotate(${f * 6})`}>
        <circle r={230} fill="#111827" />
        <circle r={150} fill="#CBD5E1" stroke="#64748B" strokeWidth={6} />
        {Array.from({ length: 36 }, (_, i) => <rect key={i} x={-7} y={-150} width={14} height={22} fill="#475569" transform={`rotate(${i * 10})`} />)}
        {[0, 72, 144, 216, 288].map((d) => <circle key={d} cx={0} cy={-70} r={14} fill="#64748B" transform={`rotate(${d})`} />)}
        <circle r={30} fill="#374151" />
      </g>
      <g transform="translate(890 600)">
        <rect x={-30} y={-80} width={60} height={110} rx={12} fill={C.yellow} stroke={C.navy} strokeWidth={5} />
        <text x={50} y={20} fontFamily={sans} fontWeight={700} fontSize={30} fill={C.white}>sensor</text>
      </g>
      {Array.from({ length: 4 }, (_, i) => {
        const p = ((f * 3 + i * 25) % 100) / 100;
        return <path key={i} d={`M${920 + p * 40},${520 - p * 60} a${30 + p * 40},${30 + p * 40} 0 0 1 ${30 + p * 40},${30 + p * 40}`} stroke="#38BDF8" strokeWidth={6} fill="none" opacity={1 - p} />;
      })}
      <g transform="translate(720 1150)">
        <rect x={-130} y={-60} width={260} height={120} rx={20} fill="#1E293B" stroke={C.sky} strokeWidth={5} />
        <rect x={-50} y={-30} width={100} height={60} rx={8} fill={f % 20 < 10 ? '#22C55E' : '#166534'} />
        <text x={0} y={100} textAnchor="middle" fontFamily={font} fontSize={34} fill={C.yellow}>Modul ABS</text>
      </g>
      <Pill x={730} y={480} text="Sensor di tiap roda" delay={10} color={C.yellow} size={38} />
    </Svg>
  );
}

// 5. Tekanan rem dikurangi–diberi lagi berkali-kali per detik
function Modulate(): ReactElement {
  const f = useCurrentFrame();
  let d = '';
  for (let x = 0; x <= 560; x += 4) {
    const k = ((x + f * 8) % 70) / 70;
    const yv = 900 - (k < 0.6 ? k / 0.6 : 1 - (k - 0.6) / 0.4) * 260;
    d += `${x ? ' L' : 'M'}${470 + x},${yv}`;
  }
  const on = Math.floor(f / 4) % 2 === 0;
  return (
    <Svg>
      <Backdrop />
      <rect x={450} y={560} width={600} height={400} rx={24} fill="#0F172A" stroke={C.sky} strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={470} y1={620 + i * 90} x2={1030} y2={620 + i * 90} stroke="#1E3A5F" strokeWidth={3} />)}
      <path d={d} stroke={C.yellow} strokeWidth={8} fill="none" strokeLinejoin="round" />
      <text x={470} y={540} fontFamily={sans} fontWeight={700} fontSize={32} fill={C.white}>tekanan rem</text>
      <g transform="translate(600 1100)">
        <circle r={44} fill={on ? '#F43F5E' : '#4C0519'} stroke="#fff" strokeWidth={5} />
        <text x={70} y={12} fontFamily={font} fontSize={36} fill={C.white}>{on ? 'KURANGI' : 'BERI LAGI'}</text>
      </g>
      <Pill x={750} y={1240} text="Berkali-kali per detik" delay={15} color={C.yellow} size={36} />
    </Svg>
  );
}

// 6. Dengan ABS: tetap bisa belok menghindar (tampak atas)
function Steer({ frames }: P): ReactElement {
  const f = useCurrentFrame();
  const t = lin(f, 0, Math.max(60, frames * 0.85));
  // lintasan menghindar ke kiri
  const y = 1350 - 720 * t;
  const x = 440 - Math.sin(Math.min(1, t * 1.4) * Math.PI) * 170 * (t < 0.72 ? 1 : 1);
  const rot = -Math.cos(Math.min(1, t * 1.4) * Math.PI) * 22 * (t < 0.72 ? 1 : 0.5) * -1;
  return (
    <Svg>
      <Backdrop />
      <RoadTop x0={120} w={520} speed={3} />
      <Obstacle x={440} y={760} />
      <path d="M440,1350 C440,1100 260,950 270,800 C280,700 440,640 440,600" stroke="#4ADE80" strokeWidth={8} strokeDasharray="18 18" fill="none" opacity={0.6} />
      <CarTop x={x} y={y} rot={rot} wheelRot={rot} />
      <g transform={`translate(380 1370) scale(${usePop(50, 9)})`}>
        <rect x={-290} y={-46} width={580} height={92} rx={46} fill="#22C55E" stroke="#fff" strokeWidth={5} />
        <text y={14} textAnchor="middle" fontFamily={font} fontSize={36} fill="#fff">Setir tetap bisa dipakai</text>
      </g>
    </Svg>
  );
}

// 7. Pedal bergetar itu normal
function Pedal(): ReactElement {
  const f = useCurrentFrame();
  const shake = Math.sin(f * 2.2) * 7;
  return (
    <Svg>
      <Backdrop />
      <g transform={`translate(${540 + shake} 850)`}>
        <rect x={-30} y={-300} width={60} height={300} rx={14} fill="#475569" />
        <rect x={-130} y={-20} width={260} height={90} rx={22} fill="#1F2937" stroke="#94A3B8" strokeWidth={6} />
        {Array.from({ length: 5 }, (_, i) => <rect key={i} x={-110 + i * 48} y={0} width={24} height={50} rx={6} fill="#374151" />)}
      </g>
      <g transform={`translate(${560 + shake} ${700 + Math.abs(shake)}) rotate(-25)`}>
        <path d="M-60,-260 L40,-260 L60,40 C60,90 -20,110 -110,100 C-170,90 -180,40 -140,20 L-40,10 Z" fill="#0F172A" stroke="#64748B" strokeWidth={6} />
      </g>
      {[-1, 1].map((sgn) => <path key={sgn} d={`M${540 + sgn * 190},${820} q${sgn * 20},-20 0,-40 q${-sgn * 20},-20 0,-40 q${sgn * 20},-20 0,-40`} stroke={C.yellow} strokeWidth={8} fill="none" opacity={0.5 + 0.5 * Math.sin(f / 2)} />)}
      <Pill x={540} y={1060} text="Bergetar = NORMAL" delay={10} color={C.yellow} size={42} />
      <Pill x={540} y={1190} text="Tetap injak kuat, jangan dipompa" delay={35} color={C.white} size={30} />
    </Svg>
  );
}

export const SCENES: Record<string, (p: P) => ReactElement> = {
  'tk05-hook': Hook, 'tk05-lock': Lock, 'tk05-slide': Slide, 'tk05-sensor': Sensor, 'tk05-modulate': Modulate, 'tk05-steer': Steer, 'tk05-pedal': Pedal,
};
