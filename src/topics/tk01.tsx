// tk01 — Kenapa langit biru, bukan ungu? (hamburan Rayleigh). Sumber: NASA Space Place.
import type { ReactElement } from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { Backdrop, C, Pill, Svg, font, lin, sans, usePop } from '../AnimKit';
import type { P } from '../AnimKit';

const RAINBOW = ['#EF4444', '#F97316', '#FACC15', '#22C55E', '#3B82F6', '#6366F1', '#A855F7'];

function SkyBg({ mix = 0 }: { mix?: number }) {
  // mix 0 = siang biru, 1 = senja
  const top = interpolate(mix, [0, 1], [0, 1]);
  return (
    <>
      <defs>
        <linearGradient id="tk01-day" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1D4ED8" /><stop offset=".55" stopColor="#3B9BF0" /><stop offset="1" stopColor="#BFE6FF" /></linearGradient>
        <linearGradient id="tk01-dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A1B4D" /><stop offset=".5" stopColor="#C2455C" /><stop offset="1" stopColor="#FFB347" /></linearGradient>
        <radialGradient id="tk01-sun"><stop offset="0" stopColor="#FFF6B0" stopOpacity=".95" /><stop offset="1" stopColor="#FFF6B0" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="1080" height="1920" fill="url(#tk01-day)" />
      <rect width="1080" height="1920" fill="url(#tk01-dusk)" opacity={top} />
    </>
  );
}
function Sun({ x, y, r, color = '#FFD23F' }: { x: number; y: number; r: number; color?: string }) {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r * 2.4} fill="url(#tk01-sun)" />
      <g transform={`rotate(${f * 0.8})`}>{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-7} y={-r - 46} width={14} height={34} rx={7} fill="#FFB703" transform={`rotate(${i * 30})`} />)}</g>
      <circle r={r} fill={color} stroke="#F59E0B" strokeWidth={6} />
    </g>
  );
}
function Cloud({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={20} rx={120} ry={34} fill="#DBE7F3" />
      <circle cx={-50} cy={0} r={46} fill="#fff" /><circle cx={10} cy={-22} r={58} fill="#fff" /><circle cx={70} cy={4} r={42} fill="#fff" />
      <rect x={-96} y={0} width={210} height={46} rx={23} fill="#fff" />
    </g>
  );
}
function Hills({ dark = 0 }: { dark?: number }) {
  return (
    <>
      <path d="M0,1180 C200,1100 380,1160 560,1120 S900,1080 1080,1140 L1080,1920 L0,1920 Z" fill="#3FA34D" />
      <path d="M0,1260 C240,1210 420,1270 640,1230 S940,1200 1080,1240 L1080,1920 L0,1920 Z" fill="#2E8540" />
      <rect width="1080" height="1920" y={1100} fill="#1E1B3A" opacity={dark * 0.55} />
    </>
  );
}

// 1. Hook — langit biru, ungu atau biru?
function Hook(): ReactElement {
  const f = useCurrentFrame();
  const a = usePop(20), b = usePop(32);
  return (
    <Svg>
      <SkyBg />
      <Sun x={230} y={600} r={90} />
      <Cloud x={((f * 1.6) % 1400) - 200} y={520} s={0.9} />
      <Cloud x={1180 - ((f * 1.1 + 500) % 1400)} y={800} s={0.7} />
      <Hills />
      <g transform={`translate(330 1000) scale(${a})`}><rect x={-130} y={-80} width={260} height={160} rx={30} fill="#3B82F6" stroke="#fff" strokeWidth={8} /><text y={18} textAnchor="middle" fontFamily={font} fontSize={56} fill="#fff">BIRU</text></g>
      <g transform={`translate(330 1180) scale(${b}) rotate(${Math.sin(f / 7) * 5})`}><rect x={-130} y={-80} width={260} height={160} rx={30} fill="#A855F7" stroke="#fff" strokeWidth={8} /><text y={18} textAnchor="middle" fontFamily={font} fontSize={56} fill="#fff">UNGU?</text></g>
    </Svg>
  );
}

// 2. Prisma — cahaya putih berisi semua warna
function Prism(): ReactElement {
  const f = useCurrentFrame();
  const beam = lin(f, 5, 30);
  const fan = lin(f, 30, 60);
  const cx = 700, cy = 760;
  return (
    <Svg>
      <Backdrop />
      <Sun x={170} y={560} r={70} />
      <path d={`M220,600 L${220 + (cx - 60 - 220) * beam},${600 + (cy - 600) * beam}`} stroke="#fff" strokeWidth={26} strokeLinecap="round" filter="url(#glow)" />
      {RAINBOW.map((c, i) => {
        const ang = (-10 + i * 6) * (Math.PI / 180);
        const len = 420 * fan;
        return <path key={c} d={`M${cx + 40},${cy + 10} L${cx + 40 + Math.cos(ang) * len},${cy + 10 + Math.sin(ang) * len + i * 6}`} stroke={c} strokeWidth={18 + Math.sin(f / 5 + i) * 3} strokeLinecap="round" opacity={0.95} />;
      })}
      <path d={`M${cx},${cy - 170} L${cx + 140},${cy + 110} L${cx - 140},${cy + 110} Z`} fill="#E0F2FE" fillOpacity={0.45} stroke="#fff" strokeWidth={6} />
      <Pill x={700} y={1010} text="Cahaya putih" delay={20} color={C.white} size={40} />
      <Pill x={800} y={1120} text="= 7 warna pelangi" delay={60} color={C.yellow} size={40} />
    </Svg>
  );
}

// 3. Panjang gelombang — biru pendek, merah panjang
function wave(x0: number, y0: number, w: number, amp: number, lambda: number, phase: number) {
  let d = '';
  for (let x = 0; x <= w; x += 6) d += `${x ? ' L' : 'M'}${x0 + x},${y0 + Math.sin(((x - phase) / lambda) * Math.PI * 2) * amp}`;
  return d;
}
function Waves(): ReactElement {
  const f = useCurrentFrame();
  const a = usePop(5), b = usePop(25);
  return (
    <Svg>
      <Backdrop />
      <g opacity={a}>
        <text x={480} y={560} fontFamily={font} fontSize={38} fill="#93C5FD">Biru: gelombang PENDEK</text>
        <path d={wave(480, 660, 560, 50, 70, f * 6)} stroke="#3B82F6" strokeWidth={12} fill="none" filter="url(#glow)" strokeLinecap="round" />
        <text x={500} y={790} fontFamily={sans} fontWeight={700} fontSize={32} fill="#C4B5FD">ungu bahkan lebih pendek</text>
      </g>
      <g opacity={b}>
        <text x={480} y={930} fontFamily={font} fontSize={36} fill="#FCA5A5">Merah: gelombang PANJANG</text>
        <path d={wave(480, 1040, 560, 50, 230, f * 6)} stroke="#EF4444" strokeWidth={12} fill="none" filter="url(#glow)" strokeLinecap="round" />
      </g>
      <g transform="translate(480 1160)" opacity={lin(f, 40, 55)}>
        {RAINBOW.map((c, i) => <rect key={c} x={i * 80} y={0} width={80} height={44} fill={c} />)}
        <text x={0} y={90} fontFamily={sans} fontWeight={700} fontSize={30} fill={C.white}>panjang</text>
        <text x={560} y={90} textAnchor="end" fontFamily={sans} fontWeight={700} fontSize={30} fill={C.white}>pendek</text>
      </g>
    </Svg>
  );
}

// 4. Hamburan Rayleigh — biru terhambur ke segala arah
const MOLS = [[240, 640], [420, 560], [600, 690], [800, 600], [330, 860], [540, 930], [760, 860], [940, 980], [200, 1080], [460, 1150], [700, 1110], [900, 1250], [300, 1300], [620, 1330]];
function Scatter(): ReactElement {
  const f = useCurrentFrame();
  return (
    <Svg>
      <rect width="1080" height="1920" fill="#0F2E57" />
      <rect width="1080" height="1920" fill="#3B82F6" opacity={lin(f, 20, 120, 0, 0.45)} />
      <Sun x={80} y={480} r={70} />
      <path d="M120,520 L1080,1400" stroke="#fff" strokeWidth={20} opacity={0.85} filter="url(#glow)" />
      <path d="M120,520 L1080,1400" stroke="#FCA5A5" strokeWidth={8} strokeDasharray="40 60" strokeDashoffset={-f * 10} />
      {MOLS.map(([x, y], i) => {
        const pulse = ((f + i * 9) % 40) / 40;
        return (
          <g key={i} transform={`translate(${x} ${y + Math.sin(f / 10 + i) * 8})`}>
            {Array.from({ length: 8 }, (_, k) => {
              const ang = (k * 45 * Math.PI) / 180;
              const r0 = 30 + pulse * 70;
              return <line key={k} x1={Math.cos(ang) * r0} y1={Math.sin(ang) * r0} x2={Math.cos(ang) * (r0 + 22)} y2={Math.sin(ang) * (r0 + 22)} stroke="#60A5FA" strokeWidth={6} strokeLinecap="round" opacity={(1 - pulse) * lin(f, 15 + i * 3, 25 + i * 3)} />;
            })}
            <circle cx={-14} cy={0} r={18} fill={i % 2 ? '#F87171' : '#93C5FD'} stroke="#fff" strokeWidth={3} />
            <circle cx={14} cy={0} r={18} fill={i % 2 ? '#F87171' : '#93C5FD'} stroke="#fff" strokeWidth={3} />
          </g>
        );
      })}
      <Pill x={300} y={1200} text="Molekul N2 & O2" delay={10} color={C.white} size={36} />
      <Pill x={760} y={500} text="Biru terhambur!" delay={45} color="#60A5FA" fg="#fff" size={42} />
    </Svg>
  );
}

// 5. Kenapa bukan ungu — matahari sedikit ungu, mata peka biru
function Violet(): ReactElement {
  const f = useCurrentFrame();
  const g1 = lin(f, 10, 50), g2 = lin(f, 40, 80);
  const blink = (f % 90) > 84 ? 0.1 : 1;
  return (
    <Svg>
      <Backdrop />
      <g transform="translate(480 520) scale(1.12)">
        <text x={0} y={0} fontFamily={font} fontSize={38} fill={C.white}>Isi cahaya matahari</text>
        <rect x={0} y={30} width={520 * g1} height={60} rx={14} fill="#3B82F6" />
        <text x={14} y={72} fontFamily={font} fontSize={32} fill="#fff" opacity={g1}>biru</text>
        <rect x={0} y={110} width={260 * g1} height={60} rx={14} fill="#A855F7" />
        <text x={14} y={152} fontFamily={font} fontSize={32} fill="#fff" opacity={g1}>ungu</text>
      </g>
      <g transform="translate(740 980)" opacity={g2}>
        <ellipse rx={200} ry={110} fill="#fff" stroke={C.navy} strokeWidth={8} />
        <g transform={`scale(1 ${blink})`}><circle r={78} fill="#2563EB" /><circle r={36} fill="#0B1E36" /><circle cx={-24} cy={-24} r={14} fill="#fff" /></g>
        <text x={0} y={180} textAnchor="middle" fontFamily={font} fontSize={38} fill={C.yellow}>Mata lebih peka biru</text>
      </g>
      {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${560 + i * 60},${830 - ((f * 3 + i * 40) % 140)} l0,-30`} stroke="#60A5FA" strokeWidth={8} strokeLinecap="round" opacity={g2 * 0.8} />)}
    </Svg>
  );
}

// 6. Senja — jalur cahaya lebih panjang, langit jingga
function Sunset({ frames }: P): ReactElement {
  const f = useCurrentFrame();
  const t = lin(f, 0, Math.max(60, frames * 0.6));
  const sunY = interpolate(t, [0, 1], [560, 1080]);
  const sunX = interpolate(t, [0, 1], [540, 260]);
  return (
    <Svg>
      <SkyBg mix={t} />
      <Sun x={sunX} y={sunY} r={80} color={t > 0.5 ? '#FF8A3D' : '#FFD23F'} />
      <Cloud x={((f * 1.2) % 1400) - 200} y={650} s={0.7} />
      <Hills dark={t} />
      <g opacity={lin(f, 30, 50)}>
        <path d={`M${sunX},${sunY} L420,1180`} stroke="#FDE68A" strokeWidth={8} strokeDasharray="20 16" strokeDashoffset={-f * 4} />
        <Pill x={540} y={860} text="Jalur cahaya lebih panjang" delay={30} color={C.white} size={36} />
      </g>
      {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={sunX + Math.cos(i + f / 20) * 160} cy={sunY - 140 + Math.sin(i * 2 + f / 15) * 60} r={10} fill="#60A5FA" opacity={(1 - t) * 0.8} />)}
    </Svg>
  );
}

export const SCENES: Record<string, (p: P) => ReactElement> = {
  'tk01-hook': Hook, 'tk01-prism': Prism, 'tk01-waves': Waves, 'tk01-scatter': Scatter, 'tk01-violet': Violet, 'tk01-sunset': Sunset,
};
