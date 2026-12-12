// Instrumental dibuat langsung di browser (Web Audio): dengung lembut dan petikan
// mirip oud pada tangga nada Hijaz. Tidak memakai rekaman siapa pun.
const DASAR = 146.83; // D3
const TANGGA = [0, 1, 4, 5, 7, 8, 10, 12, 13, 16, 17, 19];
const nada = (semitone) => DASAR * 2 ** (semitone / 12);

// Karplus-Strong: derau pendek yang diredam berulang terdengar seperti dawai dipetik
function petikan(ctx, freq, detik = 3) {
  const panjang = Math.round(ctx.sampleRate / freq);
  const buffer = ctx.createBuffer(1, ctx.sampleRate * detik, ctx.sampleRate);
  const out = buffer.getChannelData(0);
  for (let i = 0; i < out.length; i++) {
    out[i] = i < panjang ? Math.random() * 2 - 1 : (out[i - panjang] + out[i - panjang + 1]) * 0.4985;
  }
  return buffer;
}

export function susun(ctx) {
  const utama = ctx.createGain();
  utama.gain.setValueAtTime(0, ctx.currentTime);
  utama.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 2);
  utama.connect(ctx.destination);

  const saring = ctx.createBiquadFilter();
  saring.type = 'lowpass';
  saring.frequency.value = 2400;
  saring.connect(utama);

  // gema sederhana supaya tidak kering
  const gema = ctx.createDelay(1);
  gema.delayTime.value = 0.42;
  const pantul = ctx.createGain();
  pantul.gain.value = 0.32;
  saring.connect(gema).connect(pantul).connect(gema);
  pantul.connect(utama);

  for (const [freq, keras] of [[DASAR / 2, 0.09], [nada(7) / 2, 0.05], [DASAR / 2 + 0.6, 0.05]]) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = freq;
    g.gain.value = keras;
    osc.connect(g).connect(utama);
    osc.start();
  }

  const cache = new Map();
  let langkah = 4;
  let waktu = ctx.currentTime + 1;
  let sisa = 0; // jumlah nada yang tersisa di frasa ini

  const bunyi = (i, t, keras) => {
    if (!cache.has(i)) cache.set(i, petikan(ctx, nada(TANGGA[i])));
    const src = ctx.createBufferSource();
    const g = ctx.createGain();
    src.buffer = cache.get(i);
    g.gain.value = keras;
    src.connect(g).connect(saring);
    src.start(t);
  };

  // jadwalkan nada sampai `hingga` detik; frasa pendek diselingi jeda
  return function isi(hingga) {
    waktu = Math.max(waktu, ctx.currentTime);
    while (waktu < hingga) {
      if (sisa === 0) sisa = 4 + Math.floor(Math.random() * 5);
      langkah = Math.min(TANGGA.length - 1, Math.max(0, langkah + Math.floor(Math.random() * 5) - 2));
      sisa -= 1;
      if (sisa === 0) langkah = Math.random() < 0.5 ? 0 : 4; // frasa berakhir di nada dasar
      bunyi(langkah, waktu, 0.34);
      waktu += sisa === 0 ? 2.4 : [0.45, 0.45, 0.9][Math.floor(Math.random() * 3)];
    }
  };
}
