import { useEffect, useRef } from 'react';
import { HashRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import Season from './pages/Season.jsx';
import Episode from './pages/Episode.jsx';
import Timeline from './pages/Timeline.jsx';
import Sources from './pages/Sources.jsx';
import About from './pages/About.jsx';
import NotFound from './pages/NotFound.jsx';
import useMotion from './useMotion.js';
import Home from './pages/Home.jsx';
import Musik from './components/Musik.jsx';

function Layout() {
  const { pathname } = useLocation();
  const main = useRef(null);
  const previous = useRef(pathname);
  const curtain = useRef(null);
  const progress = useRef(null);
  useMotion(pathname, main, curtain, progress);

  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    window.scrollTo(0, 0);
    main.current.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <>
      <div ref={curtain} className="tirai" aria-hidden="true" />
      <div ref={progress} className="progres" aria-hidden="true" />
      {/* tombol, bukan tautan #, karena hash dipakai router */}
      <button type="button" className="lewati" onClick={() => main.current.focus()}>
        Lewati ke isi
      </button>
      <header className={pathname === '/' ? 'kepala wadah di-langit' : 'kepala wadah'}>
        <Link to="/" className="merek">Rihlah</Link>
        <nav aria-label="Utama">
          <NavLink to="/linimasa">Linimasa</NavLink>
          <NavLink to="/rujukan">Rujukan</NavLink>
          <NavLink to="/tentang">Tentang</NavLink>
          <Musik />
        </nav>
      </header>
      <main ref={main} tabIndex={-1} className="wadah">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/musim/:id" element={<Season />} />
          <Route path="/episode/:slug" element={<Episode />} />
          <Route path="/linimasa" element={<Timeline />} />
          <Route path="/rujukan" element={<Sources />} />
          <Route path="/tentang" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="kaki wadah" hidden={pathname === '/'}>
        <p>Rihlah. Kisah sejarah Islam, adegan demi adegan.</p>
        <p>Data daratan: Natural Earth.</p>
      </footer>
    </>
  );
}

export default function App() {
  return (
    <HashRouter>
      <Layout />
    </HashRouter>
  );
}
