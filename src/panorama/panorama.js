// Panorama kafilah: gulir = berjalan melintasi episode. DOM diurus langsung
// (bukan state React) karena semuanya bergerak tiap frame.
import { ART, KAFILAH, LANGIT } from './seni.js';

const WARNA = ['atas', 'bawah', 'surya', 'huruf', 'bukit', 'bangunan', 'pasir'];
const INGAT = 'rihlah:posisi';
const mix = (a, b, t) => '#' + [1, 3, 5]
  .map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0'))
  .join('');
const path = (pts) => pts.map((p, i) => (i ? 'L' : 'M') + p.x + ' ' + p.y).join('');

export default function mountPanorama(root, { seasons, episodes, buka, petaUrl }) {
  const $ = (s) => root.querySelector(s);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const off = new AbortController();
  const on = (target, type, fn, opts) => target.addEventListener(type, fn, { ...opts, signal: off.signal });
  // musim tanpa episode siap tidak ikut berjalan
  const musim = seasons.map((s) => ({ ...s, episodes: episodes.filter((e) => e.season === s.id) })).filter((s) => s.episodes.length);
  const all = musim.flatMap((s, si) => s.episodes.map((e, ei) => ({ ...e, si, ei })));

  let S = 480;
  let now = -1;
  let land = '';
  let frameId = 0;

  const max = () => document.documentElement.scrollHeight - innerHeight;
  const goto = (k, instant) => scrollTo({ top: (k / all.length) * max(), behavior: instant || calm ? 'auto' : 'smooth' });

  $('.kafilah').innerHTML = KAFILAH;
  $('.zaman').innerHTML = musim
    .map((s, i) => `<button type="button" aria-label="Musim ${s.id}, ${s.title}" data-s="${i}"><i><b></b></i><span>${s.title}</span></button>`)
    .join('');

  const small = $('.mini svg');
  const dlg = $('.peta-penuh');
  const big = dlg.querySelector('svg');
  const pick = dlg.querySelector('select');
  pick.innerHTML = musim.map((s, i) => `<option value="${i}">Musim ${s.id}: ${s.title}</option>`).join('');

  // bingkai peta yang memuat semua titik dengan rasio elemennya
  function frame(svg, pts, pad) {
    const r = svg.getBoundingClientRect();
    const xs = pts.map((p) => p.x);
    const ys = pts.map((p) => p.y);
    const w = Math.max(Math.max(...xs) - Math.min(...xs), 110) * pad;
    const h = Math.max(Math.max(...ys) - Math.min(...ys), 80) * pad;
    const k = Math.max(w / (r.width || 1), h / (r.height || 1));
    const x = (Math.max(...xs) + Math.min(...xs)) / 2 - (k * r.width) / 2;
    const y = (Math.max(...ys) + Math.min(...ys)) / 2 - (k * r.height) / 2;
    return { k, box: [x, y, k * r.width, k * r.height].join(' ') };
  }

  function mini(pos) {
    const c = Math.min(all.length - 1, Math.max(0, pos - 1));
    const a = all[Math.floor(c)];
    const b = all[Math.ceil(c)];
    const m = c % 1;
    const s = m < 0.5 ? a : b;
    const pts = musim[s.si].episodes.map((e) => e.place);
    const here = { x: a.place.x + (b.place.x - a.place.x) * m, y: a.place.y + (b.place.y - a.place.y) * m };
    const v = frame(small, pts, 1.3);
    small.setAttribute('viewBox', v.box);
    small.innerHTML = `${land}<path class="rel" d="${path(pts)}"/><path class="rel lalu" d="${path([...pts.slice(0, s.ei), here])}"/><circle class="kini" cx="${here.x}" cy="${here.y}" r="${7 * v.k}" stroke-width="${2.5 * v.k}"/>`;
  }

  function full(si) {
    const eps = musim[si].episodes;
    const pts = eps.map((e) => e.place);
    const first = all.findIndex((x) => x.si === si);
    const v = frame(big, pts, 1.4);
    big.setAttribute('viewBox', v.box);
    // satu titik per kota; kota yang dipakai dua episode menuju yang pertama
    const towns = new Map();
    pts.forEach((p, i) => towns.has(p.name) || towns.set(p.name, { p, i }));
    big.innerHTML = `${land}<path class="rel lalu" d="${path(pts)}"/>` + [...towns.values()].map(({ p, i }) => {
      const [dx, dy, a] = { r: [14, 5, 'start'], l: [-14, 5, 'end'], b: [0, 28, 'middle'] }[p.side];
      return `<g class="pos" tabindex="0" role="button" data-k="${first + i + 1}" aria-label="${p.name}, ${eps[i].title}"><circle cx="${p.x}" cy="${p.y}" r="${11 * v.k}" stroke-width="${3 * v.k}"/><text x="${p.x}" y="${p.y + 4.5 * v.k}" text-anchor="middle" font-size="${13 * v.k}" style="stroke:none">${i + 1}</text><text x="${p.x + dx * v.k}" y="${p.y + dy * v.k}" text-anchor="${a}" font-size="${16 * v.k}" stroke-width="${4 * v.k}">${p.name}</text></g>`;
    }).join('');
  }

  const card = $('.kartu');
  const head = $('.judul');
  const h1 = $('h1');
  const sun = $('.matahari');

  function draw() {
    const p = Math.min(1, Math.max(0, scrollY / (max() || 1)));
    const pos = p * all.length; // 0 = pembuka, k = persinggahan ke-k
    const cam = pos * S;
    for (const [sel, f] of [['.jauh', 0.25], ['.tengah', 0.6], ['.dekat', 1]]) $(sel).style.transform = `translateX(${-cam * f}px)`;
    const k = Math.round(pos);
    const e = all[Math.max(0, k - 1)];
    // langit berpindah halus di batas musim
    const c = Math.max(0, pos - 1);
    const a = all[Math.floor(c)];
    const b = all[Math.min(all.length - 1, Math.ceil(c))];
    const palet = (x) => LANGIT[musim[x.si].id - 1];
    // di :root supaya header ikut memakai warna huruf langit
    WARNA.forEach((n, i) => document.documentElement.style.setProperty(`--p-${n}`, mix(palet(a)[i], palet(b)[i], c % 1)));
    sun.style.left = `${6 + p * 80}%`;
    sun.style.top = `${48 - Math.sin(p * Math.PI) * 12}%`;
    if (!calm) root.querySelectorAll('.kaki').forEach((l) => { l.style.transform = `rotate(${Math.sin(cam / 38 + Number(l.dataset.d)) * 16}deg)`; });
    // teks hanya tampil saat kafilah dekat persinggahan
    h1.classList.toggle('sembunyi', pos > 0.34);
    head.classList.toggle('sembunyi', Math.abs(pos - k) >= 0.34 || k === 0);
    if (k !== now) {
      now = k;
      head.querySelector('h2').textContent = e.title;
      head.querySelector('p').textContent = `${e.place.name}, ${e.years.from} sampai ${e.years.to ?? 'sekarang'} M`;
      card.querySelector('p').textContent = k ? e.summary : `${musim.length} musim, ${all.length} persinggahan. Gulir ke bawah dan kafilah mulai berjalan.`;
      card.querySelector('.aksi').textContent = k ? `Tonton episode ${e.ei + 1} dari ${musim[e.si].episodes.length}` : 'Berangkat';
    }
    mini(pos);
    root.querySelectorAll('.zaman i b').forEach((n, i) => {
      const first = all.findIndex((x) => x.si === i);
      n.style.setProperty('--isi', Math.min(1, Math.max(0, (pos - first) / musim[i].episodes.length)));
    });
  }

  function build() {
    S = Math.max(innerWidth * 0.75, 480);
    const t = Math.round(innerHeight * (innerWidth > 700 ? 0.27 : 0.4));
    root.style.setProperty('--t', `${t}px`);
    $('.ruang').style.height = `${innerHeight + all.length * innerHeight * 0.7}px`;
    const put = (sel, f, html) => { $(sel).innerHTML = all.map((e, i) => html(e, i, (i + 1) * S * f + innerWidth / 2)).join(''); };
    put('.jauh', 0.25, (e, i, x) => `<svg style="left:${x}px;bottom:${t - 4}px" width="${S * 0.5}" height="${innerHeight * 0.2}" viewBox="0 0 100 40" preserveAspectRatio="none" fill="var(--p-bukit)"><path d="M-12 40L${18 + (i % 4) * 6} ${8 + (i % 3) * 6}L52 30L${68 + (i % 5) * 4} ${14 + (i % 4) * 4}L112 40Z"/></svg>`);
    const w = Math.min(innerWidth * 0.62, 520);
    put('.tengah', 0.6, (e, i, x) => `<svg style="left:${x}px;bottom:${t - 3}px;color:var(--p-bangunan)" width="${w}" height="${w * 0.75}" viewBox="0 0 400 300" fill="currentColor">${ART[musim[e.si].id - 1]()}</svg>`);
    put('.dekat', 1, (e, i, x) => `<svg style="left:${x + Math.min(innerWidth * 0.3, 330)}px;bottom:${t - 30}px" width="130" height="90" viewBox="0 0 130 90"><rect x="61" y="28" width="8" height="62" fill="#3a2418"/><rect width="130" height="34" rx="5" fill="#fffdf8"/><text x="65" y="22" text-anchor="middle" font-weight="800" font-size="14" fill="#1b1420">${e.place.name}</text></svg>`);
    now = -1;
    draw();
  }

  on($('.zaman'), 'click', (ev) => {
    const b = ev.target.closest('[data-s]');
    if (b) goto(all.findIndex((x) => x.si === Number(b.dataset.s)) + 1);
  });
  on(card.querySelector('.aksi'), 'click', () => {
    if (now === 0) return goto(1);
    sessionStorage.setItem(INGAT, now);
    buka(all[now - 1].slug);
  });
  on($('.mini'), 'click', () => {
    const si = all[Math.max(0, now - 1)].si;
    dlg.showModal();
    pick.value = si;
    full(si);
  });
  on(pick, 'change', () => full(Number(pick.value)));
  on(dlg.querySelector('.tutup'), 'click', () => dlg.close());
  const jump = (ev) => {
    const g = ev.target.closest('.pos');
    if (!g || (ev.type === 'keydown' && ev.key !== 'Enter' && ev.key !== ' ')) return;
    ev.preventDefault();
    dlg.close();
    goto(Number(g.dataset.k));
  };
  on(big, 'click', jump);
  on(big, 'keydown', jump);
  on(window, 'keydown', (ev) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[ev.key];
    if (!d || dlg.open || ev.altKey || ev.ctrlKey || ev.metaKey || ev.target.closest('select, input')) return;
    ev.preventDefault();
    goto(Math.min(all.length, Math.max(0, now + d)));
  });
  on(window, 'scroll', () => {
    if (!frameId) frameId = requestAnimationFrame(() => { frameId = 0; draw(); });
  }, { passive: true });
  on(window, 'resize', build);

  build();
  // kembali dari halaman episode: lanjut dari persinggahan terakhir
  const last = Number(sessionStorage.getItem(INGAT));
  const restore = requestAnimationFrame(() => { if (last) { sessionStorage.removeItem(INGAT); goto(last, true); } });
  fetch(petaUrl, { signal: off.signal })
    .then((r) => r.text())
    .then((svg) => { land = `<path class="daratan" d="${svg.match(/ d="([^"]+)"/)[1]}"/>`; draw(); })
    .catch(() => {});

  return () => {
    off.abort();
    cancelAnimationFrame(frameId);
    cancelAnimationFrame(restore);
    WARNA.forEach((n) => document.documentElement.style.removeProperty(`--p-${n}`));
  };
}
