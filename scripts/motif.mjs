// Ilustrasi adegan (1280x720). Tanpa sosok manusia. Kelas a1, a2, a3 muncul bertahap.
const C = { pasir: '#ede3cc', emas: '#d2a24c', zaitun: '#6f8f72', bata: '#b0563f', gelap: '#0a0f19', batu: '#2c3f5c', batu2: '#223553', tanah: '#4a4436', air: '#8fc0c9', abu: '#6b7a99' };

const svg = (body) => `<svg viewBox="0 0 1280 720">${body}</svg>`;
const tanah = (fill = C.tanah) => `<path d="M0 600 C300 555 800 640 1280 580 V720 H0Z" fill="${fill}"/>`;
const gunung = `<path class="hanyut" d="M-60 560 L160 380 L330 480 L520 300 L700 470 L880 350 L1060 500 L1200 410 L1340 500 V720 H-60Z" fill="${C.batu2}"/>`;
const bintang = Array.from({ length: 40 }, (_, i) => `<circle cx="${Math.round(20 + Math.abs(Math.sin(i * 12.9898) * 43758.5453 % 1) * 1240)}" cy="${Math.round(200 + Math.abs(Math.sin(i * 78.233) * 24634.6345 % 1) * 260)}" r="${1.5 + (i % 3)}" fill="${C.pasir}" opacity="0.7"/>`).join('');
const kurma = (x, y, cls) => `<g class="${cls}"><path d="M${x} ${y} q10 -90 0 -170" stroke="${C.tanah}" stroke-width="16" fill="none"/><g stroke="${C.zaitun}" stroke-width="12" fill="none" stroke-linecap="round"><path d="M${x} ${y - 170} q-60 -30 -95 20"/><path d="M${x} ${y - 170} q60 -30 95 20"/><path d="M${x} ${y - 170} q-30 -60 -80 -45"/><path d="M${x} ${y - 170} q30 -60 80 -45"/><path d="M${x} ${y - 170} q5 -50 0 -65"/></g></g>`;
const tenda = (x, y, cls) => `<g class="${cls}"><path d="M${x - 90} ${y} L${x} ${y - 100} L${x + 90} ${y}Z" fill="${C.abu}"/><path d="M${x - 25} ${y} L${x} ${y - 60} L${x + 25} ${y}Z" fill="${C.gelap}"/></g>`;
const lentera = (x, y, cls, api = C.emas) => `<g class="${cls}"><path d="M${x} ${y - 210} v60" stroke="${C.abu}" stroke-width="6"/><path d="M${x - 55} ${y - 150} h110 l-15 130 h-80Z" fill="${C.batu}" stroke="${C.emas}" stroke-width="7"/><ellipse cx="${x}" cy="${y - 80}" rx="20" ry="34" fill="${api}"/></g>`;
const kabah = (x, y, s, cls) => `<g class="${cls}"><g transform="translate(${x} ${y}) scale(${s})"><path d="M-150 -240 L40 -270 L150 -225 V20 L-40 55 L-150 5Z" fill="${C.gelap}"/><path d="M-40 -200 L150 -225 V20 L-40 55Z" fill="#131a28"/><path d="M-150 -185 L-40 -142 L150 -170 V-146 L-40 -118 L-150 -161Z" fill="${C.emas}"/></g></g>`;
const lembar = (cls) => `<g class="${cls}"><rect x="450" y="240" width="380" height="420" rx="18" fill="${C.pasir}"/>${[300, 345, 390, 435, 480, 525].map((y, i) => `<rect x="495" y="${y}" width="${i % 2 ? 250 : 290}" height="12" rx="6" fill="${C.batu}"/>`).join('')}</g>`;

const lengkungan = (x, cls) => `<g class="${cls}"><path d="M${x - 70} 620 V420 C${x - 100} 300 ${x + 100} 300 ${x + 70} 420 V620" fill="none" stroke="${C.bata}" stroke-width="30"/><path d="M${x - 70} 620 V420 C${x - 100} 300 ${x + 100} 300 ${x + 70} 420 V620" fill="none" stroke="${C.pasir}" stroke-width="30" stroke-dasharray="30 30"/></g>`;
const menara = (x, h, cls) => `<g class="${cls}"><rect x="${x - 22}" y="${620 - h}" width="44" height="${h}" fill="${C.abu}"/><rect x="${x - 34}" y="${620 - h * 0.7}" width="68" height="14" fill="${C.emas}"/><path d="M${x - 26} ${620 - h} L${x} ${560 - h} L${x + 26} ${620 - h}Z" fill="${C.zaitun}"/></g>`;
const kubah = (x, y, r, cls) => `<g class="${cls}"><path d="M${x - r} ${y} C${x - r} ${y - r * 0.9} ${x - r * 0.25} ${y - r} ${x} ${y - r * 1.45} C${x + r * 0.25} ${y - r} ${x + r} ${y - r * 0.9} ${x + r} ${y}Z" fill="${C.zaitun}"/><rect x="${x - r * 1.15}" y="${y}" width="${r * 2.3}" height="${620 - y}" fill="${C.batu}"/><path d="M${x - r * 0.3} 620 v-${r * 0.6} a${r * 0.3} ${r * 0.3} 0 0 1 ${r * 0.6} 0 v${r * 0.6}Z" fill="${C.gelap}"/></g>`;

const MOTIF = {
  lengkung: () => `${tanah()}${[300, 470, 640, 810, 980].map((x, i) => lengkungan(x, `a${[3, 2, 1, 2, 3][i]}`)).join('')}`,
  kubah: () => `${bintang}${tanah()}${menara(300, 330, 'a2')}${menara(980, 330, 'a2')}${kubah(640, 450, 160, 'a1')}${kubah(440, 530, 70, 'a3')}${kubah(840, 530, 70, 'a3')}`,
  kota: () => `${bintang}${tanah(C.batu2)}<g fill="none" stroke="${C.emas}" stroke-width="10"><circle class="a3" cx="640" cy="460" r="220"/><circle class="a2" cx="640" cy="460" r="150"/></g><g class="a3" stroke="${C.abu}" stroke-width="10"><path d="M640 240 V680 M420 460 H860"/></g>${kubah(640, 490, 55, 'a1')}`,
  buku: () => `${bintang}${tanah(C.batu2)}${[[360, 'a2'], [920, 'a3']].map(([x, c]) => `<g class="${c}">${[0, 1, 2, 3, 4].map((i) => `<rect x="${x - 100 + (i % 2) * 14}" y="${590 - i * 44}" width="200" height="38" rx="6" fill="${[C.bata, C.zaitun, C.emas, C.abu, C.tanah][i]}"/>`).join('')}</g>`).join('')}<g class="a1"><path d="M640 420 C580 380 520 380 480 400 V600 C520 580 580 580 640 620 C700 580 760 580 800 600 V400 C760 380 700 380 640 420Z" fill="${C.pasir}"/><path d="M640 420 V620" stroke="${C.batu}" stroke-width="6"/></g>`,
  astrolab: () => `${bintang}${tanah(C.batu2)}<g fill="none" stroke="${C.emas}"><circle class="a1" cx="640" cy="450" r="190" stroke-width="16"/><circle class="a2" cx="640" cy="450" r="130" stroke-width="5" stroke-dasharray="4 14"/><circle class="a2" cx="680" cy="420" r="90" stroke-width="7"/><path class="a3" d="M510 580 L770 320" stroke-width="10"/></g><circle class="a1" cx="640" cy="450" r="14" fill="${C.pasir}"/><circle class="a1" cx="640" cy="240" r="24" fill="${C.emas}"/>`,
  benteng: () => `<circle class="a3" cx="1020" cy="270" r="54" fill="${C.pasir}"/>${tanah()}<g class="a1"><path d="M200 620 V430 H1080 V620Z" fill="${C.batu}"/>${Array.from({ length: 15 }, (_, i) => `<rect x="${200 + i * 60}" y="400" width="34" height="34" fill="${C.batu}"/>`).join('')}<path d="M590 620 V520 a50 50 0 0 1 100 0 V620Z" fill="${C.gelap}"/></g>${[250, 450, 830, 1030].map((x, i) => `<g class="a2"><rect x="${x - 45}" y="360" width="90" height="260" fill="${C.abu}"/><path d="M${x - 55} 360 L${x} 300 L${x + 55} 360Z" fill="${i % 2 ? C.zaitun : C.bata}"/></g>`).join('')}`,
  rempah: () => `${bintang}${tanah(C.batu2)}${kurma(200, 640, 'a3')}${[[440, C.bata, 'a1'], [640, C.emas, 'a2'], [840, C.zaitun, 'a3']].map(([x, f, c]) => `<g class="${c}"><path d="M${x - 80} 500 h160 l-25 130 h-110Z" fill="${C.tanah}"/><path d="M${x - 80} 500 C${x - 50} 430 ${x + 50} 430 ${x + 80} 500Z" fill="${f}"/></g>`).join('')}`,
  koran: () => `${tanah(C.batu2)}<g class="a1"><rect x="410" y="300" width="460" height="330" rx="8" fill="${C.pasir}"/><rect x="445" y="330" width="390" height="46" fill="${C.batu}"/>${[405, 440, 475, 510, 545, 580].map((y) => `<rect x="445" y="${y}" width="180" height="11" fill="${C.abu}"/><rect x="655" y="${y}" width="180" height="11" fill="${C.abu}"/>`).join('')}</g><g class="a2" stroke="${C.emas}" stroke-width="10" fill="none"><path d="M330 620 L380 440"/><path d="M310 620 h50"/></g><circle class="a3" cx="970" cy="560" r="46" fill="${C.bata}"/>`,
  dunia: () => `${bintang}<circle class="a1" cx="640" cy="470" r="200" fill="${C.batu}" stroke="${C.emas}" stroke-width="6"/><g class="a2" fill="none" stroke="${C.abu}" stroke-width="4"><ellipse cx="640" cy="470" rx="90" ry="200"/><ellipse cx="640" cy="470" rx="200" ry="70"/><path d="M640 270 V670"/></g><g fill="${C.emas}"><circle class="a3" cx="560" cy="400" r="12"/><circle class="a3" cx="680" cy="450" r="12"/><circle class="a3" cx="760" cy="520" r="12"/><circle class="a3" cx="610" cy="500" r="12"/></g>`,
  timbangan: () => `${tanah(C.batu2)}<g class="a1" stroke="${C.emas}" stroke-width="12" fill="none"><path d="M640 620 V300 M560 620 H720 M420 340 H860"/></g><g class="a2" fill="none" stroke="${C.pasir}" stroke-width="5"><path d="M420 340 L360 480 M420 340 L480 480 M860 340 L800 480 M860 340 L920 480"/></g><g class="a3" fill="${C.zaitun}"><path d="M350 480 h140 a70 45 0 0 1 -140 0Z"/><path d="M790 480 h140 a70 45 0 0 1 -140 0Z"/></g>`,
  gua: () => `<circle class="a1" cx="980" cy="260" r="46" fill="${C.pasir}"/>${bintang}<path d="M180 720 L480 330 L660 260 L860 400 L1120 720Z" fill="${C.batu}"/><path d="M560 640 C560 520 610 470 660 470 C720 470 760 540 760 640Z" fill="${C.gelap}"/><path class="a2" d="M610 640 C610 560 635 520 660 520 C690 520 712 565 712 640Z" fill="${C.emas}" fill-opacity="0.85"/><path class="a3" d="M660 470 L560 200 H760Z" fill="${C.emas}" fill-opacity="0.28"/>${tanah()}`,
  rumah: () => `${bintang}${tanah()}<g class="a1"><path d="M420 620 V400 H860 V620Z" fill="${C.batu}"/><path d="M390 400 H890 V370 H390Z" fill="${C.abu}"/><path d="M600 620 V500 a40 40 0 0 1 80 0 V620Z" fill="${C.gelap}"/></g><rect class="a2" x="480" y="450" width="70" height="80" fill="${C.emas}"/><rect class="a3" x="730" y="450" width="70" height="80" fill="${C.emas}"/>`,
  cahaya: () => `${bintang}${gunung}<g fill="${C.emas}"><path class="a1" d="M640 190 L440 640 H560Z" fill-opacity="0.25"/><path class="a2" d="M640 190 L580 640 H700Z" fill-opacity="0.4"/><path class="a3" d="M640 190 L720 640 H840Z" fill-opacity="0.25"/></g>${tanah()}`,
  bukit: () => `${gunung}<path d="M300 720 C420 480 560 420 660 420 C790 420 900 520 1010 720Z" fill="${C.batu}"/><g fill="none" stroke="${C.emas}" stroke-width="7"><path class="a1" d="M590 390 a70 70 0 0 1 140 0"/><path class="a2" d="M540 390 a120 120 0 0 1 240 0"/><path class="a3" d="M490 390 a170 170 0 0 1 340 0"/></g><circle class="a1" cx="660" cy="405" r="18" fill="${C.emas}"/>`,
  batu: () => `<circle class="a1" cx="960" cy="300" r="90" fill="${C.bata}"/>${tanah()}<path class="a2" d="M470 640 L520 500 L640 450 L770 490 L820 640Z" fill="${C.abu}"/><path class="a3" d="M520 500 L640 450 L680 540 L570 570Z" fill="${C.batu}"/>`,
  kapal: () => `<circle class="a1" cx="1000" cy="270" r="60" fill="${C.emas}"/><g class="a1"><g class="hanyut"><path d="M430 520 H830 L760 610 H500Z" fill="${C.tanah}"/><path d="M630 520 V240" stroke="${C.pasir}" stroke-width="10"/><path class="a2" d="M645 260 C780 330 800 420 790 490 H645Z" fill="${C.pasir}"/><path class="a2" d="M615 290 C520 350 490 430 500 490 H615Z" fill="${C.abu}"/></g></g><g fill="none" stroke="${C.air}" stroke-width="8"><path class="hanyut" d="M-80 610 q80 -30 160 0 t160 0 t160 0 t160 0 t160 0 t160 0 t160 0 t160 0 t160 0"/><path class="a3" d="M-40 660 q80 -30 160 0 t160 0 t160 0 t160 0 t160 0 t160 0 t160 0 t160 0 t160 0"/></g>`,
  boikot: () => `${gunung}${tanah()}<g class="a1">${lembar('')}</g><circle class="a2" cx="760" cy="610" r="52" fill="${C.bata}"/>${tenda(250, 640, 'a3')}${tenda(1030, 640, 'a3')}`,
  duka: () => `${bintang}${tanah(C.batu2)}${lentera(500, 560, 'a1')}${lentera(780, 560, 'a1')}<g class="a2"><ellipse cx="500" cy="480" rx="24" ry="40" fill="${C.batu}"/></g><g class="a3"><ellipse cx="780" cy="480" rx="24" ry="40" fill="${C.batu}"/></g>`,
  langit: () => `${bintang}<circle class="a1" cx="1010" cy="300" r="64" fill="${C.pasir}"/><circle class="a1" cx="1038" cy="284" r="58" fill="#101b2d"/><path class="a2" d="M200 650 C420 620 600 380 900 250" fill="none" stroke="${C.emas}" stroke-width="7" stroke-dasharray="2 22" stroke-linecap="round"/><circle class="a3" cx="900" cy="250" r="16" fill="${C.emas}"/>${tanah(C.batu2)}`,
  tenda: () => `${bintang}${gunung}${tanah()}${tenda(380, 630, 'a1')}${tenda(640, 660, 'a2')}${tenda(900, 630, 'a3')}<circle class="a2" cx="640" cy="520" r="20" fill="${C.emas}"/>`,
  masjid: () => `${tanah()}${kurma(230, 630, 'a3')}${kurma(1060, 630, 'a3')}<g class="a1"><path d="M370 620 V430 H910 V620Z" fill="${C.tanah}" stroke="${C.abu}" stroke-width="5"/>${[420, 520, 620, 720, 820].map((x) => `<rect x="${x}" y="430" width="22" height="190" fill="${C.batu}"/>`).join('')}</g><path class="a2" d="M340 430 L400 370 H880 L940 430Z" fill="${C.zaitun}"/>`,
  dokumen: () => `${tanah(C.batu2)}<g class="a1">${lembar('')}</g><circle class="a2" cx="760" cy="600" r="48" fill="${C.zaitun}"/><g class="a3" stroke="${C.emas}" stroke-width="10" fill="none"><circle cx="300" cy="470" r="60"/><circle cx="980" cy="470" r="60"/></g>`,
  sumur: () => `<circle class="a1" cx="960" cy="300" r="70" fill="${C.emas}"/>${gunung}${tanah()}${[[420, 600, 'a1'], [640, 650, 'a2'], [860, 600, 'a3']].map(([x, y, c]) => `<g class="${c}"><ellipse cx="${x}" cy="${y}" rx="85" ry="30" fill="${C.abu}"/><ellipse cx="${x}" cy="${y}" rx="62" ry="20" fill="${C.air}"/></g>`).join('')}`,
  uhud: () => `<path d="M80 620 L330 360 L520 440 L720 290 L930 420 L1220 620Z" fill="${C.bata}"/><path class="a1" d="M300 640 C420 520 560 520 660 640Z" fill="${C.batu}"/>${tanah()}<g class="a2" stroke="${C.pasir}" stroke-width="7">${[420, 470, 520].map((x) => `<path d="M${x} 540 l110 -130 m0 0 l-32 8 m32 -8 l-6 32"/>`).join('')}</g><path class="a3" d="M760 660 C900 600 1020 520 960 470" fill="none" stroke="${C.emas}" stroke-width="7" stroke-dasharray="2 20" stroke-linecap="round"/>`,
  parit: () => `${gunung}${tanah()}<path class="a1" d="M0 620 C300 590 900 660 1280 600 V640 C900 700 300 630 0 660Z" fill="${C.gelap}"/>${tenda(300, 590, 'a2')}${tenda(560, 575, 'a2')}${tenda(880, 600, 'a2')}<g class="a3" fill="none" stroke="${C.pasir}" stroke-width="7" stroke-linecap="round"><path d="M160 300 q180 -50 330 0 t300 0"/><path d="M360 360 q180 -50 330 0 t300 0"/><path d="M240 420 q180 -50 330 0 t300 0"/></g>`,
  kiblat: () => `${tanah(C.batu2)}${kabah(890, 620, 0.9, 'a2')}<g class="a1" stroke="${C.abu}" stroke-width="14" fill="none"><path d="M360 480 V300 m-35 40 l35 -40 35 40"/></g><path class="a3" d="M360 480 H600 m-40 -35 l40 35 -40 35" stroke="${C.emas}" stroke-width="14" fill="none"/><circle cx="360" cy="480" r="20" fill="${C.pasir}"/>`,
  kabah: () => `${bintang}${tanah(C.batu)}${kabah(640, 600, 1.1, 'a1')}<g fill="${C.bata}" opacity="0.5"><path class="a2" d="M250 640 l20 -70 30 90z M340 660 l35 -30 10 34z"/><path class="a3" d="M930 650 l40 -40 6 46z M1020 640 l26 -60 24 78z"/></g>`,
  surat: () => `${tanah(C.batu2)}${[[300, 420, 'a1'], [640, 340, 'a2'], [980, 440, 'a3']].map(([x, y, c]) => `<g class="${c}"><rect x="${x - 110}" y="${y}" width="220" height="140" rx="10" fill="${C.pasir}"/><path d="M${x - 110} ${y} l110 80 110 -80" fill="none" stroke="${C.batu}" stroke-width="7"/><circle cx="${x}" cy="${y + 80}" r="20" fill="${C.bata}"/></g>`).join('')}`,
  arafah: () => `<circle class="a1" cx="960" cy="300" r="80" fill="${C.emas}"/>${gunung}<path d="M330 720 C440 520 540 450 640 450 C760 450 860 540 960 720Z" fill="${C.tanah}"/><rect class="a2" x="627" y="370" width="26" height="85" fill="${C.pasir}"/>${tenda(200, 660, 'a3')}${tenda(1100, 660, 'a3')}`,
  lentera: () => `${bintang}${tanah(C.batu2)}<circle class="a2" cx="640" cy="470" r="190" fill="${C.emas}" fill-opacity="0.12"/>${lentera(640, 560, 'a1')}<circle class="a3" cx="640" cy="470" r="260" fill="none" stroke="${C.emas}" stroke-width="3" stroke-opacity="0.6"/>`,
};

// Peta: titik dan rute dalam koordinat peta-daratan.svg; bingkai dihitung agar tidak tertutup judul.
function peta({ points, routes = [] }) {
  const xs = points.map((p) => p[1]);
  const ys = points.map((p) => p[2]);
  const bw = Math.max(Math.max(...xs) - Math.min(...xs), 30);
  const bh = Math.max(Math.max(...ys) - Math.min(...ys), 18);
  const scale = Math.min(820 / bw, 390 / bh);
  const w = 1280 / scale;
  const x = (Math.min(...xs) + Math.max(...xs)) / 2 - w / 2;
  const y = (Math.min(...ys) + Math.max(...ys)) / 2 - 440 / scale;
  const u = w / 100;
  const at = (name) => points.find((p) => p[0] === name);
  const lines = routes
    .map(([a, b], i) => {
      const d = `M${at(a)[1]} ${at(a)[2]} L${at(b)[1]} ${at(b)[2]}`;
      const key = `m${points.map((p) => p[0]).join('')}${i}`.replace(/\W/g, '');
      return `<mask id="${key}" maskUnits="userSpaceOnUse" x="0" y="0" width="1520" height="640"><path class="garis" d="${d}" fill="none" stroke="#fff" stroke-width="${u * 2}" pathLength="1000" stroke-dasharray="1000"/></mask><path d="${d}" mask="url(#${key})" fill="none" stroke="${C.emas}" stroke-width="${u * 0.6}" stroke-linecap="round" stroke-dasharray="0 ${u * 1.5}"/>`;
    })
    .join('');
  const dots = points
    .map(([name, px, py, side = 'r'], i) => {
      const [dx, anchor] = side === 'l' ? [-u * 1.8, 'end'] : [u * 1.8, 'start'];
      return `<g class="a${Math.min(i + 1, 3)}"><circle cx="${px}" cy="${py}" r="${u}" fill="${C.emas}"/><text x="${px + dx}" y="${py + u}" text-anchor="${anchor}" font-size="${u * 2.6}" style="font-family:'Source Sans';font-weight:600" fill="${C.pasir}">${name}</text></g>`;
    })
    .join('');
  return `<svg viewBox="${x.toFixed(1)} ${y.toFixed(1)} ${w.toFixed(1)} ${(720 / scale).toFixed(1)}"><image href="assets/peta-daratan.svg" x="0" y="0" width="1520" height="640"/>${lines}${dots}</svg>`;
}

export function motif(visual) {
  if (typeof visual === 'object') return peta(visual);
  if (!MOTIF[visual]) throw new Error(`motif tidak dikenal: ${visual}`);
  return svg(MOTIF[visual]());
}
