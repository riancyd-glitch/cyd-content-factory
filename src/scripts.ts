// Naskah pilot "Taukah Kamu?" — 5 Shorts. Setiap fakta punya sumber (dicek 2026-12-04).
// Tanpa voice-over: teks di layar (voice AI Bahasa Indonesia berlisensi komersial belum ada yang gratis).
export type Visual = 'sky' | 'lift' | 'microwave' | 'fridge' | 'abs';
export type Scene = { text: string; sub?: string; step?: number };
export type Short = {
  id: string;
  visual: Visual;
  hook: string;
  scenes: Scene[];
  sources: { claim: string; url: string }[];
  title: string; // judul publikasi
  description: string;
  tags: string;
};

export const SHORTS: Short[] = [
  {
    id: 'tk01-langit-biru', visual: 'sky',
    hook: 'Kenapa langit biru, bukan ungu?',
    scenes: [
      { text: 'Cahaya matahari terlihat putih…', sub: 'padahal berisi semua warna pelangi', step: 0 },
      { text: 'Tiap warna punya panjang gelombang', sub: 'biru & ungu pendek, merah panjang', step: 1 },
      { text: 'Di atmosfer, cahaya menabrak molekul udara', sub: 'nitrogen & oksigen', step: 2 },
      { text: 'Gelombang pendek paling banyak terpantul ke segala arah', sub: 'ini disebut hamburan Rayleigh', step: 3 },
      { text: 'Ungu juga terhambur, tapi…', sub: 'sinar matahari lebih sedikit ungunya & mata kita lebih peka ke biru', step: 3 },
      { text: 'Saat senja, birunya sudah habis terhambur', sub: 'yang tersisa jingga & merah', step: 4 },
    ],
    sources: [{ claim: 'Langit biru karena gelombang biru yang pendek paling banyak dihamburkan gas di atmosfer; senja merah karena cahaya menempuh atmosfer lebih jauh', url: 'https://spaceplace.nasa.gov/blue-sky/en/' }],
    title: 'Kenapa langit biru, bukan ungu? #shorts',
    description: 'Cahaya matahari berisi semua warna. Di atmosfer, gelombang pendek (biru) paling banyak dihamburkan molekul udara — hamburan Rayleigh.\n\nSumber: NASA Space Place — https://spaceplace.nasa.gov/blue-sky/en/',
    tags: '#taukahkamu #sains #faktaunik #langit #shorts',
  },
  {
    id: 'tk02-pesawat-terbang', visual: 'lift',
    hook: 'Pesawat beratnya ratusan ton. Kok bisa terbang?',
    scenes: [
      { text: 'Kuncinya ada di sayap', step: 0 },
      { text: 'Bentuk & sudut sayap membelokkan aliran udara ke bawah', step: 1 },
      { text: 'Tekanan udara di atas sayap jadi lebih rendah dari di bawahnya', step: 2 },
      { text: 'Beda tekanan ini = gaya angkat (lift)', step: 3 },
      { text: 'Mitos: udara atas & bawah harus tiba di belakang bersamaan', sub: 'NASA menyebut ini keliru', step: 2 },
      { text: 'Mesin mendorong maju. Saat gaya angkat > berat, pesawat naik', step: 4 },
    ],
    sources: [
      { claim: 'Gaya angkat muncul karena sayap membelokkan aliran udara dan menimbulkan beda tekanan; teori "equal transit time" keliru', url: 'https://www.grc.nasa.gov/www/k-12/airplane/lift1.html' },
    ],
    title: 'Kok pesawat ratusan ton bisa terbang? #shorts',
    description: 'Sayap membelokkan aliran udara dan menciptakan beda tekanan — itulah gaya angkat. Bonus: mitos "equal transit time" yang ternyata keliru.\n\nSumber: NASA Glenn Research Center — https://www.grc.nasa.gov/www/k-12/airplane/lift1.html',
    tags: '#taukahkamu #pesawat #sains #fisika #shorts',
  },
  {
    id: 'tk03-microwave', visual: 'microwave',
    hook: 'Microwave memanaskan dari dalam? Ternyata tidak.',
    scenes: [
      { text: 'Microwave memancarkan gelombang mikro', sub: 'sekitar 2.450 MHz', step: 0 },
      { text: 'Gelombang ini diserap air di makanan', sub: 'molekul air bergetar sangat cepat', step: 1 },
      { text: 'Getaran itu menghasilkan panas', step: 2 },
      { text: 'Gelombang hanya menembus lapisan luar', sub: 'bagian dalam matang karena panas merambat', step: 3 },
      { text: 'Makanya: aduk & diamkan sebentar', sub: 'supaya panas merata', step: 3 },
      { text: 'Makanan tidak jadi radioaktif', sub: 'gelombang berhenti saat microwave mati', step: 4 },
    ],
    sources: [{ claim: 'Gelombang mikro diserap air sehingga molekul bergetar dan menghasilkan panas; memanaskan lapisan luar; makanan tidak menjadi radioaktif; perlu standing time', url: 'https://www.fda.gov/radiation-emitting-products/resources-you-radiation-emitting-products/microwave-ovens' },
      { claim: 'Frekuensi umum 2,45 GHz; gelombang menembus beberapa cm lapisan luar, bagian dalam matang lewat konduksi', url: 'https://en.wikipedia.org/wiki/Microwave_oven' }],
    title: 'Microwave masak dari dalam? Ternyata tidak #shorts',
    description: 'Gelombang mikro diserap air di makanan dan membuat molekulnya bergetar — itulah panasnya. Bagian dalam matang karena panas merambat.\n\nSumber: U.S. FDA — Microwave Ovens; Wikipedia — Microwave oven',
    tags: '#taukahkamu #microwave #dapur #sains #shorts',
  },
  {
    id: 'tk04-kulkas', visual: 'fridge',
    hook: 'Kulkas tidak membuat dingin. Ia memindahkan panas.',
    scenes: [
      { text: 'Di dalam pipa kulkas mengalir refrigeran', sub: 'cairan pendingin', step: 0 },
      { text: 'Di dalam kabin, refrigeran menguap', sub: 'dan menyerap panas dari makanan', step: 1 },
      { text: 'Kompresor memadatkan uapnya', sub: 'jadi panas & bertekanan tinggi', step: 2 },
      { text: 'Di kisi-kisi belakang, panas dibuang ke udara ruangan', step: 3 },
      { text: 'Refrigeran mendingin, jadi cair lagi', sub: 'lewat katup ekspansi — siklus berulang', step: 4 },
      { text: 'Itu sebabnya belakang kulkas terasa hangat', step: 3 },
    ],
    sources: [
      { claim: 'Siklus kompresi uap: evaporator menyerap panas, kompresor, kondensor membuang panas, katup ekspansi', url: 'https://www.britannica.com/technology/refrigeration' },
      { claim: 'Siklus kompresi uap memindahkan panas dari ruang dingin ke lingkungan', url: 'https://en.wikipedia.org/wiki/Vapor-compression_refrigeration' },
    ],
    title: 'Kulkas itu tidak bikin dingin, tapi… #shorts',
    description: 'Kulkas memindahkan panas dari dalam kabin ke udara ruangan lewat siklus refrigeran: menguap, dikompres, dibuang panasnya, diulang.\n\nSumber: Britannica (refrigeration); Wikipedia — Vapor-compression refrigeration',
    tags: '#taukahkamu #kulkas #carakerja #sains #shorts',
  },
  {
    id: 'tk05-rem-abs', visual: 'abs',
    hook: 'Kenapa mobil ber-ABS tetap bisa belok saat rem mendadak?',
    scenes: [
      { text: 'Tanpa ABS, rem mendadak bisa mengunci roda', sub: 'roda berhenti, ban meluncur', step: 0 },
      { text: 'Ban yang meluncur kehilangan cengkeraman untuk berbelok', step: 0 },
      { text: 'ABS punya sensor kecepatan di tiap roda', step: 1 },
      { text: 'Roda hampir terkunci? Tekanan rem dikurangi lalu diberi lagi', sub: 'berkali-kali dalam satu detik', step: 2 },
      { text: 'Roda tetap berputar, ban tetap mencengkeram', sub: 'setir masih bisa dipakai', step: 3 },
      { text: 'Pedal bergetar saat ABS bekerja itu normal', sub: 'tetap injak rem dengan kuat', step: 2 },
    ],
    sources: [
      { claim: 'ABS mencegah roda terkunci dengan memodulasi tekanan rem berdasarkan sensor kecepatan roda sehingga kendali kemudi terjaga', url: 'https://www.britannica.com/technology/antilock-braking-system' },
      { claim: 'Modulasi tekanan rem berkali-kali per detik; pedal bergetar normal, jangan memompa rem', url: 'https://en.wikipedia.org/wiki/Anti-lock_braking_system' },
    ],
    title: 'Rahasia rem ABS saat rem mendadak #shorts',
    description: 'ABS mencegah roda terkunci dengan mengurangi dan memberi lagi tekanan rem berkali-kali per detik, sehingga mobil tetap bisa dikemudikan.\n\nSumber: Britannica — Antilock braking system; Wikipedia — Anti-lock braking system',
    tags: '#taukahkamu #otomotif #mobil #carakerja #shorts',
  },
];
