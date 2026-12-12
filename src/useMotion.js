import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

// halaman musim berbagi peta, jadi perpindahan antar musim tanpa tirai
const onMap = (path) => path.startsWith('/musim/');

// Transisi halaman, judul muncul per baris, dan kartu muncul saat masuk layar.
// Efek diambil dari katalog motion-lab. Semua mati bila gerak dikurangi.
export default function useMotion(pathname, main, curtain, progress) {
  const previous = useRef(pathname);

  useGSAP(() => {
    const from = previous.current;
    previous.current = pathname;
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const wipe = from !== pathname && !(onMap(from) && onMap(pathname));
      if (wipe) {
        gsap.fromTo(curtain.current,
          { yPercent: 0, visibility: 'visible' },
          { yPercent: -101, duration: 0.7, ease: 'power3.inOut', onComplete: () => gsap.set(curtain.current, { visibility: 'hidden' }) });
      }
      const delay = wipe ? 0.35 : 0;

      // beranda panorama mengatur judulnya sendiri
      const title = pathname === '/' ? null : main.current.querySelector('h1');
      if (title) {
        const split = SplitText.create(title, { type: 'lines', mask: 'lines' });
        gsap.from(split.lines, { yPercent: 110, duration: 0.8, delay, stagger: 0.12, ease: 'power3.out', onComplete: () => split.revert() });
      }

      const items = main.current.querySelectorAll(pathname === '/' ? '.tidak-ada' : '.kartu, .linimasa li, .musim li');
      if (items.length) {
        // opacity, bukan autoAlpha: kartu di bawah layar tetap bisa difokus dan dibaca pembaca layar
        gsap.set(items, { opacity: 0, y: 32 });
        ScrollTrigger.batch(items, {
          start: 'top 92%',
          once: true,
          onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.55, delay, stagger: 0.08, ease: 'power2.out', overwrite: true }),
        });
      }

      const screen = main.current.querySelector('.layar');
      if (screen) gsap.from(screen, { scale: 0.94, autoAlpha: 0, duration: 0.7, delay, ease: 'power2.out' });

      // garis rute sebagai progres baca di halaman episode
      if (pathname.startsWith('/episode/')) {
        gsap.fromTo(progress.current, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } });
      }
    });
  }, { dependencies: [pathname], revertOnUpdate: true });
}
