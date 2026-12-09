// Anims.tsx — adegan animasi 2D vektor (SVG + Remotion) untuk channel "Taukah Kamu?".
// Dipakai dari storyboard.json: { "type": "anim", "anim": "fo-hook", "host": "<pose maskot.png>", "host_side": "left|right|center" }.
// Adegan per topik ada di ./topics/<topik>.tsx (export const SCENES), digabung di registry bawah.
import type { CSSProperties, ReactElement } from 'react';
import { Img, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Backdrop, C, Flow, Pill, Svg, bez, font, lin, mono, sans, usePop } from './AnimKit';
import type { P } from './AnimKit';
import { TOPICS } from './topics';

// ───────────── 1. Hook: bumi + kabel serat optik, cahaya mengalir ke seluruh dunia ─────────────
function FoHook({ frames }: P) {
  const f = useCurrentFrame();
  const g = usePop(0, 14);
  const cx = 540, cy = 760, r = 270, W = 900;
  const shift = (f * 1.1) % W;
  const blobs: [number, number, number, number, number][] = [[-330, -120, 95, 60, -20], [-170, -10, 70, 120, 10], [-40, -150, 120, 55, 5], [100, 30, 85, 125, -15], [250, -110, 110, 60, 20], [380, 90, 70, 90, 0], [-420, 140, 60, 70, 0], [20, 190, 90, 40, 0]];
  const nodes = [[-150, -150], [120, -180], [200, 40], [-60, 60], [-210, 110], [60, 200], [-20, -60]];
  const cableEnd = [440, 1290];
  const angles = [52, 66, 80, 94, 108, 122, 136];
  return (
    <Svg>
      <Backdrop />
      <g transform={`translate(${cx} ${cy}) scale(${0.55 + 0.45 * g}) rotate(${-8 + 4 * Math.sin(f / 60)})`}>
        <circle r={r + 50} fill={C.sky} opacity={0.22} filter="url(#soft)" />
        <clipPath id="earthClip"><circle r={r} /></clipPath>
        <circle r={r} fill="url(#earth)" />
        <g clipPath="url(#earthClip)">
          {[0, 1].map((k) => (
            <g key={k} transform={`translate(${shift - k * W} 0)`}>
              {blobs.map(([x, y, rx, ry, rot], i) => <ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} transform={`rotate(${rot} ${x} ${y})`} fill="#34B27B" stroke="#1E8A5A" strokeWidth={4} />)}
            </g>
          ))}
          {[-0.6, -0.3, 0, 0.3, 0.6].map((k) => <ellipse key={k} cx={0} cy={k * r} rx={r * Math.sqrt(1 - k * k)} ry={r * 0.12} fill="none" stroke={C.white} strokeOpacity={0.22} strokeWidth={2} />)}
          {[0.25, 0.6, 0.9].map((k) => <ellipse key={k} cx={0} cy={0} rx={r * k} ry={r} fill="none" stroke={C.white} strokeOpacity={0.18} strokeWidth={2} />)}
          <circle r={r} fill="url(#shade)" />
        </g>
        <circle r={r} fill="none" stroke={C.sky} strokeWidth={5} opacity={0.8} />
        {nodes.map(([x, y], i) => nodes.slice(i + 1, i + 3).map(([x2, y2], j) => (
          <g key={`${i}-${j}`} opacity={lin(f, 25 + i * 5, 40 + i * 5)}>
            <path d={`M${x},${y} Q${(x + x2) / 2},${Math.min(y, y2) - 90} ${x2},${y2}`} stroke={C.sky} strokeOpacity={0.35} strokeWidth={3} fill="none" />
            <Flow d={`M${x},${y} Q${(x + x2) / 2},${Math.min(y, y2) - 90} ${x2},${y2}`} width={5} dash={26} gap={110} speed={6} delay={25 + i * 5} />
          </g>
        )))}
        {nodes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={9 + 4 * Math.sin(f / 6 + i)} fill={C.yellow} filter="url(#glow)" opacity={lin(f, 20 + i * 4, 30 + i * 4)} />)}
      </g>
      {/* kabel utama dari kiri bawah */}
      <g opacity={lin(f, 8, 20)} transform={`translate(${(1 - lin(f, 8, 30)) * -300} ${(1 - lin(f, 8, 30)) * 150})`}>
        <path d={`M-80,1480 Q150,1420 ${cableEnd[0] - 30},${cableEnd[1] + 10}`} stroke="#0F2A44" strokeWidth={96} fill="none" strokeLinecap="round" />
        <path d={`M-80,1480 Q150,1420 ${cableEnd[0] - 30},${cableEnd[1] + 10}`} stroke={C.teal} strokeWidth={70} fill="none" strokeLinecap="round" />
        <path d={`M-80,1466 Q150,1404 ${cableEnd[0] - 30},${cableEnd[1] - 8}`} stroke="#5EEAD4" strokeOpacity={0.35} strokeWidth={10} fill="none" />
        <ellipse cx={cableEnd[0] - 22} cy={cableEnd[1] + 6} rx={30} ry={50} transform={`rotate(-20 ${cableEnd[0] - 22} ${cableEnd[1] + 6})`} fill={C.amber} stroke="#B7791F" strokeWidth={5} />
        {angles.map((a, i) => {
          const tx = cx + r * Math.cos((a * Math.PI) / 180), ty = cy + r * Math.sin((a * Math.PI) / 180);
          const sx = cableEnd[0] - 30 + (i - 3) * 6, sy = cableEnd[1] + (i - 3) * 9;
          const d = `M${sx},${sy} Q${(sx + tx) / 2 + (i - 3) * 30},${sy - 40} ${tx},${ty}`;
          return (
            <g key={i}>
              <path d={d} stroke={C.ice} strokeOpacity={0.55} strokeWidth={11} fill="none" strokeLinecap="round" />
              <Flow d={d} width={9} dash={40} gap={120} speed={9} delay={30 + i * 3} />
            </g>
          );
        })}
      </g>
      <Pill x={230} y={1170} text="1 helai ± 0,1 mm" delay={Math.min(frames - 30, 70)} color={C.white} size={34} />
    </Svg>
  );
}

// ───────────── 2. Pertanyaan: video/gambar/pesan melintasi negara ─────────────
function FoQuestion() {
  const f = useCurrentFrame();
  const A = [230, 690], B = [850, 690], Ctl = [540, 330];
  const phone = (x: number, y: number, label: string, d: number) => {
    const s = usePop(d, 12);
    return (
      <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#shadow)">
        <rect x={-95} y={-170} width={190} height={340} rx={30} fill="#1E293B" stroke={C.sky} strokeWidth={5} />
        <rect x={-78} y={-140} width={156} height={270} rx={14} fill="#0F3B5F" />
        <circle cx={0} cy={150} r={9} fill="#334155" />
        <text x={0} y={235} textAnchor="middle" fontFamily={font} fontSize={36} fill={C.white}>{label}</text>
      </g>
    );
  };
  const icons = ['play', 'image', 'chat'];
  return (
    <Svg>
      <Backdrop />
      <path d={`M${A[0]},${A[1] - 170} Q${Ctl[0]},${Ctl[1]} ${B[0]},${B[1] - 170}`} stroke={C.sky} strokeOpacity={0.4} strokeWidth={6} strokeDasharray="14 16" fill="none" />
      {phone(A[0], A[1], 'Negara A', 2)}
      {phone(B[0], B[1], 'Negara B', 8)}
      {icons.map((k, i) => {
        const t = (((f - 15 - i * 22) / 70) % 1 + 1) % 1;
        const on = f > 15 + i * 22;
        const [x, y] = bez(t, [A[0], A[1] - 170], Ctl, [B[0], B[1] - 170]);
        const fade = Math.min(1, t * 6, (1 - t) * 6);
        return on ? (
          <g key={k} transform={`translate(${x} ${y}) rotate(${Math.sin(f / 8 + i) * 8})`} opacity={fade} filter="url(#shadow)">
            <rect x={-56} y={-56} width={112} height={112} rx={22} fill={C.white} />
            {k === 'play' && <><rect x={-38} y={-30} width={76} height={60} rx={10} fill={C.red} /><path d="M-10,-16 L18,0 L-10,16 Z" fill="#fff" /></>}
            {k === 'image' && <><rect x={-38} y={-30} width={76} height={60} rx={8} fill="#BAE6FD" /><circle cx={16} cy={-12} r={9} fill={C.yellow} /><path d="M-38,30 L-10,-2 L8,18 L20,6 L38,30 Z" fill="#22C55E" /></>}
            {k === 'chat' && <><path d="M-38,-28 h76 a10,10 0 0 1 10,10 v36 a10,10 0 0 1 -10,10 h-46 l-20,16 v-16 h-10 a10,10 0 0 1 -10,-10 v-36 a10,10 0 0 1 10,-10z" fill={C.teal2} /><circle cx={-16} cy={0} r={6} fill="#fff" /><circle cx={2} cy={0} r={6} fill="#fff" /><circle cx={20} cy={0} r={6} fill="#fff" /></>}
          </g>
        ) : null;
      })}
      {[[620, 1250, 0], [800, 1140, 10], [960, 1290, 20]].map(([x, y, d], i) => {
        const s = usePop(30 + d, 8);
        return <text key={i} x={x} y={y} textAnchor="middle" fontFamily={font} fontSize={150} fill={C.yellow} opacity={Math.min(1, s)} transform={`rotate(${Math.sin(f / 9 + i) * 12} ${x} ${y - 50}) scale(1)`} filter="url(#glow)" style={{ transformBox: 'fill-box' }}>{s > 0.05 ? '?' : ''}</text>;
      })}
    </Svg>
  );
}

// ───────────── 3. Data → cahaya: bit dari laptop mengendalikan laser ─────────────
const BITS = [1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 1];
const BIT_F = 9;
function squareWave(bits: number[], w: number, hi: number, lo: number) {
  let d = `M0,${bits[0] ? hi : lo}`;
  bits.forEach((b, i) => {
    const y = b ? hi : lo;
    d += ` L${i * w},${y} L${(i + 1) * w},${y}`;
  });
  return d;
}
function FoTransmit() {
  const f = useCurrentFrame();
  const cur = Math.floor(f / BIT_F) % BITS.length;
  const on = BITS[cur] === 1;
  const lap = usePop(0), box = usePop(8);
  const L = BITS.length * 44;
  const scroll = (f * 44) / BIT_F % L;
  return (
    <Svg>
      <Backdrop />
      {/* laptop */}
      <g transform={`translate(200 640) scale(${lap})`} filter="url(#shadow)">
        <rect x={-150} y={-120} width={300} height={200} rx={16} fill="#1E293B" stroke={C.sky} strokeWidth={5} />
        <clipPath id="scr"><rect x={-134} y={-104} width={268} height={168} rx={8} /></clipPath>
        <rect x={-134} y={-104} width={268} height={168} rx={8} fill="#062033" />
        <g clipPath="url(#scr)">
          {Array.from({ length: 9 }, (_, i) => (
            <text key={i} x={-120} y={-80 + i * 28 - ((f * 1.6) % 28)} fontFamily={mono} fontSize={26} fill={C.teal2}>{Array.from({ length: 12 }, (_, j) => (((i + Math.floor(f / 6)) * 7 + j * 3) % 5 > 1 ? 1 : 0)).join('')}</text>
          ))}
        </g>
        <path d="M-180,80 L180,80 L200,108 L-200,108 Z" fill="#94A3B8" />
        <text x={0} y={170} textAnchor="middle" fontFamily={font} fontSize={34} fill={C.white}>Data digital</text>
      </g>
      {/* bit berterbangan ke pemancar */}
      {[0, 1, 2].map((i) => {
        const t = ((f + i * BIT_F) % (BIT_F * 3)) / (BIT_F * 3);
        return <text key={i} x={360 + t * 90} y={655} fontFamily={mono} fontSize={40} fill={C.yellow} opacity={Math.sin(t * Math.PI)} fontWeight={700}>{BITS[(cur + i) % BITS.length]}</text>;
      })}
      {/* pemancar laser */}
      <g transform={`translate(590 630) scale(${box})`} filter="url(#shadow)">
        <rect x={-130} y={-130} width={260} height={260} rx={28} fill="url(#metal)" stroke="#475569" strokeWidth={6} />
        <rect x={-100} y={-100} width={200} height={200} rx={16} fill="#1F2937" />
        <rect x={-60} y={-50} width={110} height={100} rx={12} fill="#9CA3AF" />
        <circle cx={90} cy={0} r={44} fill="#475569" />
        <circle cx={90} cy={0} r={32} fill={on ? '#FB7185' : '#7F1D1D'} filter={on ? 'url(#glow)' : undefined} />
        <text x={0} y={-150} textAnchor="middle" fontFamily={font} fontSize={34} fill={C.white}>Pemancar laser</text>
      </g>
      {/* gelombang pulsa keluar */}
      <clipPath id="beamClip"><rect x={725} y={520} width={360} height={220} /></clipPath>
      <g clipPath="url(#beamClip)">
        {on && <path d="M725,630 L1080,630" stroke={C.yellow} strokeWidth={26} opacity={0.35} filter="url(#soft)" />}
        <g transform={`translate(${725 + scroll - L} 0)`}>
          {[0, 1, 2].map((k) => <path key={k} transform={`translate(${k * L} 0)`} d={squareWave([...BITS].reverse(), 44, 575, 680)} stroke={C.yellow} strokeWidth={9} fill="none" filter="url(#glow)" strokeLinejoin="round" />)}
        </g>
      </g>
      {/* pita bit: 1 = nyala, 0 = padam */}
      <g transform="translate(420 930)">
        {BITS.slice(0, 8).map((b, i) => {
          const act = i === cur % 8;
          return (
            <g key={i} transform={`translate(${i * 78} 0) scale(${act ? 1.15 : 1})`}>
              <rect x={-32} y={-40} width={64} height={80} rx={12} fill={act ? C.yellow : '#1E3A5F'} stroke={C.sky} strokeWidth={3} />
              <text x={0} y={16} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={46} fill={act ? C.navy : C.white}>{b}</text>
              <circle cx={0} cy={78} r={16} fill={b ? C.yellow : '#334155'} filter={b && act ? 'url(#glow)' : undefined} />
            </g>
          );
        })}
      </g>
      <text x={700} y={1110} textAnchor="middle" fontFamily={sans} fontWeight={700} fontSize={36} fill={C.sky}>1 = cahaya nyala · 0 = padam</text>
    </Svg>
  );
}

// ───────────── 4. Core & cladding: cahaya terpandu zig-zag ─────────────
function FoGuide() {
  const f = useCurrentFrame();
  const x0 = 0, x1 = 1000, top = 700, bot = 780, step = 130;
  const pts: number[][] = [];
  for (let x = x0, k = 0; x <= x1 + step; x += step / 2, k++) pts.push([x, k % 2 ? top : bot]);
  const d = 'M' + pts.map((p) => p.join(',')).join(' L');
  const len = pts.reduce((t, p, i) => (i ? t + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0);
  const prog = ((f % 75) / 75);
  const dot = (() => { let rem = prog * len; for (let i = 1; i < pts.length; i++) { const s = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (rem <= s) { const t = rem / s; return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * t, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t]; } rem -= s; } return pts[pts.length - 1]; })();
  const enter = usePop(0, 14);
  return (
    <Svg>
      <Backdrop />
      <g transform={`translate(${(1 - enter) * -500} 0)`}>
        <rect x={650} y={575} width={460} height={330} rx={50} fill="url(#coat)" stroke="#92400E" strokeWidth={5} />
        <rect x={-40} y={620} width={1010} height={240} rx={40} fill="url(#clad)" stroke={C.sky} strokeWidth={5} />
        <rect x={-40} y={692} width={1010} height={96} rx={22} fill={C.ice} fillOpacity={0.35} stroke={C.white} strokeOpacity={0.7} strokeWidth={4} />
        <ellipse cx={-20} cy={740} rx={30} ry={120} fill="#BAE6FD" fillOpacity={0.4} stroke={C.white} strokeOpacity={0.6} strokeWidth={4} />
        <path d={d} stroke={C.yellow} strokeWidth={6} strokeOpacity={0.35} fill="none" />
        <path d={d} stroke={C.yellow} strokeWidth={9} fill="none" strokeDasharray={`${len}`} strokeDashoffset={len * (1 - Math.min(1, f / 60))} filter="url(#glow)" strokeLinejoin="round" />
        <circle cx={dot[0]} cy={dot[1]} r={18} fill="#FFF7CC" filter="url(#glow)" />
        {pts.slice(1, -1).map((p, i) => {
          const near = Math.abs(dot[0] - p[0]) < 30;
          return near ? <circle key={i} cx={p[0]} cy={p[1]} r={26} fill={C.yellow} opacity={0.6} filter="url(#soft)" /> : null;
        })}
      </g>
      <line x1={470} y1={540} x2={470} y2={625} stroke={C.white} strokeWidth={4} opacity={lin(f, 40, 50)} />
      <Pill x={470} y={500} text="CLADDING (selubung)" delay={40} color={C.sky} size={36} />
      <line x1={880} y1={470} x2={880} y2={580} stroke={C.white} strokeWidth={4} opacity={lin(f, 70, 80)} />
      <Pill x={880} y={430} text="COATING" delay={70} color={C.amber} size={36} />
      <line x1={640} y1={790} x2={640} y2={965} stroke={C.white} strokeWidth={4} opacity={lin(f, 15, 25)} />
      <Pill x={700} y={1000} text="CORE (inti kaca)" delay={15} color={C.yellow} size={40} />
      <Pill x={720} y={1130} text="Cahaya tetap terpandu" delay={100} color={C.white} size={34} />
    </Svg>
  );
}

// ───────────── 5. Perjalanan jauh: kabel bawah laut ─────────────
function FoOcean() {
  const f = useCurrentFrame();
  const sea = 700;
  const wave = (off: number, amp: number) => {
    let d = `M0,${sea}`;
    for (let x = 0; x <= 1080; x += 30) d += ` L${x},${sea + Math.sin((x + f * 4 + off) / 70) * amp}`;
    return d + ` L1080,1920 L0,1920 Z`;
  };
  const shipY = sea - 20 + Math.sin(f / 14) * 8;
  const cable = `M210,${sea + 40} C230,1000 300,1260 420,1320 S760,1290 860,1340 S1020,1390 1120,1360`;
  const bar = lin(f, 20, 140, 1, 0.86);
  return (
    <Svg>
      <rect width="1080" height="1920" fill="url(#sky)" />
      <circle cx={880} cy={520} r={60} fill="#FEF3C7" opacity={0.9} filter="url(#glow)" />
      <path d={wave(0, 10)} fill="url(#sea)" />
      <path d={wave(90, 6)} fill="#0EA5E9" opacity={0.25} />
      {/* kapal */}
      <g transform={`translate(${180 + Math.sin(f / 40) * 10} ${shipY}) rotate(${Math.sin(f / 14) * 2})`}>
        <path d="M-120,0 L120,0 L95,45 L-100,45 Z" fill="#E2E8F0" stroke="#1E293B" strokeWidth={5} />
        <rect x={-120} y={-6} width={240} height={14} fill={C.red} />
        <rect x={-60} y={-70} width={100} height={64} rx={8} fill="#F8FAFC" stroke="#1E293B" strokeWidth={5} />
        <rect x={-44} y={-56} width={24} height={20} fill={C.sky} /><rect x={-10} y={-56} width={24} height={20} fill={C.sky} />
        <rect x={50} y={-100} width={20} height={94} fill="#1E293B" />
      </g>
      {/* dasar laut */}
      <path d="M0,1400 C200,1350 380,1420 560,1380 S900,1350 1080,1400 L1080,1920 L0,1920 Z" fill="#132A3F" />
      {[[120, 1395], [520, 1385], [760, 1370], [980, 1395]].map(([x, y], i) => <path key={i} d={`M${x},${y} q-12,-70 0,-110 q12,40 0,110 M${x + 20},${y} q12,-60 0,-90`} stroke="#2DD4BF" strokeWidth={10} fill="none" strokeLinecap="round" transform={`rotate(${Math.sin(f / 15 + i) * 6} ${x} ${y})`} />)}
      {/* kabel bawah laut + pulsa cahaya */}
      <path d={cable} stroke="#0F172A" strokeWidth={26} fill="none" strokeLinecap="round" />
      <path d={cable} stroke="#334155" strokeWidth={16} fill="none" strokeLinecap="round" />
      <Flow d={cable} width={10} dash={50} gap={170} speed={14} delay={10} />
      {/* ikan & gelembung */}
      {[[0, 950, 1], [300, 1120, -1], [600, 880, 1]].map(([o, y, dir], i) => {
        const x = dir > 0 ? ((f * 3 + o) % 1300) - 110 : 1190 - ((f * 2.5 + o) % 1300);
        return (
          <g key={i} transform={`translate(${x} ${y + Math.sin(f / 10 + i) * 10}) scale(${dir} 1)`}>
            <ellipse rx={36} ry={20} fill={i === 1 ? C.amber : '#FDBA74'} /><path d="M-30,0 L-58,-18 L-58,18 Z" fill={i === 1 ? C.amber : '#FDBA74'} /><circle cx={18} cy={-5} r={4} fill="#0F172A" />
          </g>
        );
      })}
      {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={(i * 113) % 1080} cy={1350 - ((f * 3 + i * 97) % 600)} r={6 + (i % 3) * 3} fill="none" stroke={C.ice} strokeOpacity={0.5} strokeWidth={3} />)}
      <Pill x={700} y={1000} text="Ribuan kilometer" delay={30} color={C.yellow} size={42} />
      <g opacity={lin(f, 50, 60)} transform="translate(470 1090)">
        <text x={0} y={0} fontFamily={sans} fontWeight={700} fontSize={32} fill={C.white}>Sinyal tetap kuat</text>
        <rect x={0} y={20} width={460} height={34} rx={17} fill="#0F172A" stroke={C.sky} strokeWidth={3} />
        <rect x={4} y={24} width={452 * bar} height={26} rx={13} fill={C.yellow} filter="url(#glow)" />
      </g>
    </Svg>
  );
}

// ───────────── 6. Penerima: fotodetektor mengubah cahaya jadi data ─────────────
function FoReceive() {
  const f = useCurrentFrame();
  const fiber = 'M-20,770 L330,770';
  const hit = Math.max(0, Math.sin((f * 12 + 40) / 210 * Math.PI * 2));
  const L = BITS.length * 40;
  const scroll = (f * 4) % L;
  const box = usePop(4), ph = usePop(14);
  const card = (d: number) => usePop(d, 11);
  const c1 = card(30), c2 = card(60), c3 = card(90);
  return (
    <Svg>
      <Backdrop />
      <path d={fiber} stroke={C.ice} strokeOpacity={0.5} strokeWidth={22} strokeLinecap="round" />
      <Flow d={fiber} width={14} dash={60} gap={150} speed={12} />
      <g transform={`translate(460 770) scale(${box})`} filter="url(#shadow)">
        <rect x={-140} y={-150} width={280} height={300} rx={28} fill="url(#metal)" stroke="#475569" strokeWidth={6} />
        <rect x={-110} y={-120} width={220} height={240} rx={16} fill="#14532D" />
        {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-104 + i * 40} y={-120} width={10} height={240} fill="#166534" />)}
        <rect x={-62} y={-62} width={124} height={124} rx={14} fill="#CBD5E1" />
        <rect x={-46} y={-46} width={92} height={92} rx={10} fill={hit > 0.6 ? '#93C5FD' : '#3B82F6'} filter={hit > 0.6 ? 'url(#glow)' : undefined} />
        <text x={0} y={-180} textAnchor="middle" fontFamily={font} fontSize={36} fill={C.white}>Fotodetektor</text>
      </g>
      <clipPath id="wclip"><rect x={600} y={680} width={170} height={180} /></clipPath>
      <g clipPath="url(#wclip)">
        <g transform={`translate(${600 + scroll - L} 0)`}>
          {[0, 1, 2].map((k) => <path key={k} transform={`translate(${k * L} 0)`} d={squareWave([...BITS].reverse(), 40, 720, 820)} stroke={C.blue} strokeWidth={8} fill="none" filter="url(#glow)" />)}
        </g>
      </g>
      <text x={685} y={900} textAnchor="middle" fontFamily={sans} fontWeight={700} fontSize={28} fill={C.blue}>sinyal listrik</text>
      {/* HP penerima */}
      <g transform={`translate(905 770) scale(${ph})`} filter="url(#shadow)">
        <rect x={-120} y={-230} width={240} height={460} rx={34} fill="#1E293B" stroke={C.sky} strokeWidth={5} />
        <rect x={-102} y={-200} width={204} height={390} rx={16} fill="#0F3B5F" />
        <g transform={`translate(0 -120) scale(${c1})`}><rect x={-80} y={-55} width={160} height={110} rx={12} fill={C.red} /><path d="M-16,-26 L30,0 L-16,26 Z" fill="#fff" /></g>
        <g transform={`translate(0 20) scale(${c2})`}><rect x={-80} y={-55} width={160} height={110} rx={10} fill="#BAE6FD" /><circle cx={40} cy={-22} r={14} fill={C.yellow} /><path d="M-80,55 L-30,0 L0,30 L22,10 L80,55 Z" fill="#22C55E" /></g>
        <g transform={`translate(0 140) scale(${c3})`}><rect x={-80} y={-32} width={160} height={64} rx={20} fill={C.teal2} /><circle cx={-30} cy={0} r={8} fill="#fff" /><circle cx={0} cy={0} r={8} fill="#fff" /><circle cx={30} cy={0} r={8} fill="#fff" /></g>
      </g>
      {/* rantai cahaya → listrik → data */}
      {['Cahaya', 'Listrik', 'Data'].map((t, i) => {
        const act = Math.floor(f / 30) % 3 === i;
        return (
          <g key={t}>
            <Pill x={230 + i * 310} y={1180} text={t} delay={20 + i * 12} color={act ? C.yellow : '#1E3A5F'} fg={act ? C.navy : C.white} size={40} />
            {i < 2 && <text x={385 + i * 310} y={1195} textAnchor="middle" fontFamily={font} fontSize={46} fill={C.sky} opacity={lin(f, 30 + i * 12, 40 + i * 12)}>→</text>}
          </g>
        );
      })}
    </Svg>
  );
}

// ───────────── 7. Rangkuman alur ─────────────
function FoRecap({ frames }: P) {
  const f = useCurrentFrame();
  const steps = ['Data digital', 'Jadi cahaya', 'Lewat serat optik', 'Kembali jadi data', 'Sampai di HP-mu'];
  const y0 = 500, gap = 175, x = 150;
  const travel = lin(f, 10, Math.max(40, frames * 0.8), 0, steps.length - 1);
  return (
    <Svg>
      <Backdrop />
      <line x1={x} y1={y0} x2={x} y2={y0 + gap * (steps.length - 1)} stroke="#1E3A5F" strokeWidth={14} strokeLinecap="round" />
      <line x1={x} y1={y0} x2={x} y2={y0 + gap * travel} stroke={C.yellow} strokeWidth={14} strokeLinecap="round" filter="url(#glow)" />
      <circle cx={x} cy={y0 + gap * travel} r={20} fill="#FFF7CC" filter="url(#glow)" />
      {steps.map((t, i) => {
        const lit = travel >= i - 0.05;
        const s = usePop(6 + i * 6, 12);
        const y = y0 + gap * i;
        return (
          <g key={t} transform={`translate(${x} ${y}) scale(${s})`}>
            <circle r={62} fill={lit ? C.yellow : '#1E3A5F'} stroke={C.sky} strokeWidth={5} filter={lit ? 'url(#shadow)' : undefined} />
            {i === 0 || i === 3 ? <text y={14} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={40} fill={lit ? C.navy : C.white}>01</text> : null}
            {i === 1 && <g fill={lit ? C.navy : C.white}>{Array.from({ length: 8 }, (_, k) => <rect key={k} x={-4} y={-40} width={8} height={22} rx={4} transform={`rotate(${k * 45})`} />)}<circle r={14} /></g>}
            {i === 2 && <path d="M-40,0 q10,-20 20,0 t20,0 t20,0 t20,0" stroke={lit ? C.navy : C.white} strokeWidth={8} fill="none" strokeLinecap="round" />}
            {i === 4 && <g stroke={lit ? C.navy : C.white} strokeWidth={5} fill="none"><circle r={34} /><ellipse rx={14} ry={34} /><line x1={-34} y1={0} x2={34} y2={0} /></g>}
            <text x={95} y={16} fontFamily={font} fontSize={44} fill={lit ? C.white : '#94A3B8'}>{t}</text>
          </g>
        );
      })}
    </Svg>
  );
}

// ───────────── 8. CTA: sinar berputar + tombol follow ─────────────
function FoCta() {
  const f = useCurrentFrame();
  const btn = usePop(20, 9);
  const press = f > 45 && f < 55 ? 0.92 : 1;
  const followed = f >= 52;
  return (
    <Svg>
      <Backdrop />
      <g transform={`translate(540 860) rotate(${f * 0.6})`} opacity={0.35}>
        {Array.from({ length: 16 }, (_, i) => <path key={i} d="M0,0 L-60,-900 L60,-900 Z" fill={i % 2 ? C.yellow : C.sky} transform={`rotate(${i * 22.5})`} />)}
      </g>
      <circle cx={540} cy={860} r={330} fill={C.yellow} opacity={0.18} filter="url(#soft)" />
      <g transform={`translate(540 1380) scale(${btn * press})`} filter="url(#shadow)">
        <rect x={-230} y={-60} width={460} height={120} rx={60} fill={followed ? C.teal2 : C.red} />
        <text x={0} y={18} textAnchor="middle" fontFamily={font} fontSize={50} fill="#fff">{followed ? '✓ FOLLOWING' : 'FOLLOW'}</text>
      </g>
      {f > 30 && f < 60 && <g transform={`translate(${lin(f, 30, 47, 820, 600)} ${lin(f, 30, 47, 1560, 1420)})`}><path d="M0,0 L0,60 L16,46 L28,72 L40,66 L28,40 L50,40 Z" fill="#fff" stroke="#0F172A" strokeWidth={4} /></g>}
      <g transform={`translate(860 1250) rotate(${followed ? Math.sin(f / 2) * 18 : 0})`} opacity={lin(f, 52, 58)}>
        <path d="M-30,20 q0,-60 30,-60 q30,0 30,60 l10,12 h-80 z" fill={C.yellow} stroke={C.navy} strokeWidth={4} /><circle cy={40} r={9} fill={C.yellow} />
      </g>
    </Svg>
  );
}

const REG: Record<string, (p: P) => ReactElement> = {
  ...TOPICS,
  'fo-hook': FoHook, 'fo-question': FoQuestion, 'fo-transmit': FoTransmit, 'fo-guide': FoGuide,
  'fo-ocean': FoOcean, 'fo-receive': FoReceive, 'fo-recap': FoRecap, 'fo-cta': FoCta,
};
export const ANIMS = Object.keys(REG);

export function AnimScene({ name, frames }: { name?: string; frames: number }) {
  const Comp = (name && REG[name]) || null;
  if (!Comp) return <Svg><Backdrop /><text x={540} y={960} textAnchor="middle" fontFamily={font} fontSize={50} fill={C.yellow}>Animasi "{name}" belum ada</text></Svg>;
  return <Comp frames={frames} />;
}

/** Maskot host: masuk dengan pegas dari bawah, bergoyang pelan, sedikit "bicara" selama narasi. */
export function Host({ src, side = 'left', frames }: { src: string; side?: 'left' | 'right' | 'center'; frames: number }) {
  const f = useCurrentFrame();
  const { fps, height } = useVideoConfig();
  const s = spring({ frame: f - 4, fps, config: { damping: 10, mass: 0.8 } });
  const bob = Math.sin((f / fps) * Math.PI * 1.3) * 9;
  const sway = Math.sin((f / fps) * Math.PI * 0.8) * 2.5;
  const talk = f < frames - 12 ? 1 + 0.012 * Math.sin(f * 0.85) : 1;
  const center = side === 'center';
  const h = center ? 760 : 540;
  const bottom = center ? height - 1300 : height - 1470;
  const pos: CSSProperties = center ? { left: 0, right: 0, display: 'flex', justifyContent: 'center' } : side === 'right' ? { right: 10 } : { left: 10 };
  return (
    <div style={{ position: 'absolute', bottom, ...pos }}>
      <div style={{ position: 'relative', transform: `translateY(${(1 - s) * 500 + bob}px) rotate(${sway}deg) scale(${talk})`, transformOrigin: '50% 100%' }}>
        <div style={{ position: 'absolute', left: '15%', right: '15%', bottom: -14, height: 30, borderRadius: '50%', background: 'rgba(0,0,0,.35)', filter: 'blur(8px)' }} />
        <Img src={src} style={{ height: h, width: 'auto', display: 'block', filter: 'drop-shadow(0 0 6px rgba(255,255,255,.65)) drop-shadow(0 16px 24px rgba(0,0,0,.4))' }} />
      </div>
    </div>
  );
}
