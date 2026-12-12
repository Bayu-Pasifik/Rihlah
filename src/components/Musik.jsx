import { useEffect, useRef, useState } from 'react';
import { susun } from '../musik.js';

const KUNCI = 'rihlah:musik';
const baca = () => { try { return localStorage.getItem(KUNCI) === 'ya'; } catch { return false; } };

// Tombol musik latar. Mati secara bawaan, berhenti saat video diputar atau tab disembunyikan.
export default function Musik() {
  const [nyala, setNyala] = useState(baca);
  const audio = useRef(null);
  const video = useRef(false);

  useEffect(() => {
    try { localStorage.setItem(KUNCI, nyala ? 'ya' : 'tidak'); } catch { /* tidak apa */ }
    if (!nyala) return undefined;

    const atur = () => {
      if (!audio.current) {
        const ctx = new AudioContext();
        const isi = susun(ctx);
        isi(ctx.currentTime + 4);
        audio.current = { ctx, timer: setInterval(() => isi(ctx.currentTime + 4), 1000) };
      }
      const { ctx } = audio.current;
      const diam = video.current || document.hidden;
      if (diam) ctx.suspend(); else ctx.resume();
    };
    const main = (e) => { if (e.target.tagName === 'VIDEO') { video.current = true; atur(); } };
    const henti = (e) => { if (e.target.tagName === 'VIDEO') { video.current = false; atur(); } };
    const events = [['play', main], ['pause', henti], ['ended', henti], ['emptied', henti]];
    events.forEach(([n, f]) => document.addEventListener(n, f, true));
    document.addEventListener('visibilitychange', atur);
    // browser menahan suara sampai ada sentuhan pertama
    window.addEventListener('pointerdown', atur);
    window.addEventListener('keydown', atur);
    if (navigator.userActivation?.hasBeenActive) atur();

    return () => {
      events.forEach(([n, f]) => document.removeEventListener(n, f, true));
      document.removeEventListener('visibilitychange', atur);
      window.removeEventListener('pointerdown', atur);
      window.removeEventListener('keydown', atur);
      if (audio.current) {
        clearInterval(audio.current.timer);
        audio.current.ctx.close();
        audio.current = null;
      }
    };
  }, [nyala]);

  // video yang hilang karena pindah halaman tidak mengirim "pause"
  useEffect(() => {
    const balik = () => { video.current = false; if (audio.current && !document.hidden) audio.current.ctx.resume(); };
    window.addEventListener('hashchange', balik);
    return () => window.removeEventListener('hashchange', balik);
  }, []);

  return (
    <button type="button" className="musik" aria-pressed={nyala} onClick={() => setNyala((v) => !v)}>
      Musik {nyala ? 'nyala' : 'mati'}
    </button>
  );
}
