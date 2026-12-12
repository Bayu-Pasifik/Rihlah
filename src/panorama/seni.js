// Siluet dan warna langit panorama. Semua digambar sendiri.

// per musim, fajar sampai malam: [atas, bawah, matahari, huruf, bukit, bangunan, pasir]
export const LANGIT = [
 ['#3d2f6b','#f3a27c','#ffe3a3','#fff6ea','#8a5277','#4b2850','#c9785a'],
 ['#6fb4e8','#ffe0b0','#fff1b8','#16233f','#d9996a','#7a3f2c','#e7b56f'],
 ['#1f86d6','#bfe6f5','#fffbe0','#08233f','#9fb6a4','#8c3b22','#eccb85'],
 ['#0f9a9a','#d8f0d0','#fff6c2','#052f31','#72a58b','#1f5a52','#dcc07a'],
 ['#e9a23b','#ffe4a0','#fffdf0','#3a1d05','#cf7d3f','#6e2f17','#d99a4e'],
 ['#8a2f63','#ff8a4c','#ffd25e','#fff3e8','#a93f55','#3f1538','#b4533f'],
 ['#123a63','#e8657a','#ffc3a0','#fff1f0','#3b4f74','#0f2a2e','#1f5c4a'],
 ['#070b24','#2b3a78','#eef2ff','#eef1ff','#1b2455','#0b0f2b','#2a2450']];

// bangunan khas tiap musim (400 x 300, dasar di y=300)
const palm=(x,h)=>`<g transform="translate(${x} 300)"><path d="M-4 0Q4 ${-h/2} -1 ${-h}L5 ${-h}Q12 ${-h/2} 6 0Z"/>${[[-48,8],[-34,-24],[4,-34],[40,-22],[52,10]].map(([a,b])=>`<path d="M2 ${-h}Q${a*.6} ${-h+b-18} ${a} ${-h+b+6}Q${a*.45} ${-h+b} 2 ${-h+5}Z"/>`).join('')}</g>`;
const tenda=(x,w)=>`<path d="M${x} 300L${x+w*.2} 250L${x+w*.5} 232L${x+w*.8} 250L${x+w} 300Z"/>`;
const dome=(x,y,r)=>`<path d="M${x-r} ${y}C${x-r*1.15} ${y-r*.9} ${x-r*.3} ${y-r*1.1} ${x} ${y-r*1.5}C${x+r*.3} ${y-r*1.1} ${x+r*1.15} ${y-r*.9} ${x+r} ${y}Z"/>`;
const menara=(x,h,w=12)=>`<path d="M${x-w/2} 300V${300-h}H${x+w/2}V300Z"/><rect x="${x-w}" y="${300-h*.72}" width="${w*2}" height="7"/><path d="M${x-w*.7} ${300-h}L${x} ${300-h-w*3}L${x+w*.7} ${300-h}Z"/>`;
export const ART=[
 ()=>`<rect x="168" y="232" width="68" height="68"/>${tenda(30,110)}${tenda(260,100)}${palm(372,120)}`,
 ()=>`<path d="M60 300V205h20v-16h20v16h20v-16h20v16h30v95h-30v-45a25 25 0 0 0-50 0v45z"/><rect x="180" y="240" width="150" height="60"/>${palm(215,150)}${palm(345,185)}${palm(25,110)}`,
 ()=>`<path d="M20 300V150h360v150h-30v-60a35 35 0 1 0-48 0v60h-42v-60a35 35 0 1 0-48 0v60h-42v-60a35 35 0 1 0-48 0v60z"/>${[40,85,130,175,220,265,310,355].map(x=>`<path d="M${x-12} 150l12-20 12 20z"/>`).join('')}`,
 ()=>`<path d="M10 300V235h25v-14h25v14h40v-14h25v14h150v-14h25v14h40v-14h25v14h25v65z"/><rect x="150" y="160" width="100" height="80"/>${dome(200,162,52)}${menara(88,150,16)}${menara(315,150,16)}`,
 ()=>`<path d="M40 300V240h320v60z"/>${menara(75,200,16)}${menara(125,150,14)}${dome(215,242,58)}${menara(310,230,18)}${palm(375,100)}`,
 ()=>`<path d="M70 300V220h260v80z"/>${dome(200,222,80)}${dome(108,222,36)}${dome(292,222,36)}${menara(40,235,10)}${menara(360,235,10)}${menara(88,185,9)}${menara(312,185,9)}`,
 ()=>`<rect x="135" y="245" width="130" height="55"/><path d="M95 250L200 195L305 250ZM130 208L200 160L270 208ZM160 168L200 110L240 168Z"/>${palm(55,195)}${palm(85,135)}<path d="M290 272h105l-22 28h-62z"/><path d="M338 272V165M338 170l38 85h-38zM332 185l-34 72h34z" stroke="currentColor" stroke-width="3"/>`,
 ()=>`${[[20,120],[70,190],[125,95],[262,150],[310,220],[360,105]].map(([x,h])=>`<rect x="${x}" y="${300-h}" width="42" height="${h}"/>${Array.from({length:Math.floor(h/28)},(_,i)=>`<rect x="${x+9}" y="${310-h+i*28}" width="7" height="10" fill="#ffd97a"/><rect x="${x+26}" y="${310-h+i*28}" width="7" height="10" fill="#ffd97a"/>`).join('')}`).join('')}${dome(212,300,45)}${menara(178,215,12)}`];

const kaki=(x,d)=>`<path class="kaki" data-d="${d}" d="M${x} 118l-5 34 3 36h8l-2-35 7-35z"/>`;
const unta=(x,s,p)=>`<g transform="translate(${x} ${190-190*s}) scale(${s})">${kaki(52,p)}${kaki(66,p+3.1)}${kaki(128,p+1.6)}${kaki(142,p+4.7)}
 <path d="M40 112C36 80 56 72 72 76C80 40 112 34 122 74C140 70 156 78 164 90C180 88 186 62 186 40C186 26 196 22 206 26L224 34C228 42 220 46 208 44C204 46 202 52 202 62C202 98 188 124 160 126C120 134 74 134 52 126Z"/><path d="M78 74Q100 46 120 74L128 112H72Z" fill="#c23b2e"/><path d="M76 94h50" stroke="#f4c65d" stroke-width="6"/></g>`;

export const KAFILAH = `<svg viewBox="0 0 520 190" width="100%" aria-hidden="true" fill="#2a1622">${unta(0,.72,.8)}${unta(140,.82,2.2)}${unta(290,1,0)}</svg>`;
