import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import mountPanorama from '../panorama/panorama.js';
import { asset, episodes, isAvailable, seasons } from '../content';
import useTitle from '../useTitle.js';
import '../panorama/panorama.css';

export default function Home() {
  const root = useRef(null);
  const navigate = useNavigate();
  useTitle('');

  useEffect(() => mountPanorama(root.current, {
    seasons,
    episodes: episodes.filter(isAvailable),
    buka: (slug) => navigate(`/episode/${slug}`),
    petaUrl: asset('peta-daratan.svg'),
  }), [navigate]);

  return (
    <div ref={root} className="pano">
      <div className="ruang" />
      <div className="panggung">
        <div className="matahari" />
        <div className="lapis jauh" aria-hidden="true" />
        <div className="lapis tengah" aria-hidden="true" />
        <div className="tanah" />
        <div className="lapis dekat" aria-hidden="true" />
        <div className="kafilah" />
        <h1>Berjalanlah bersama kafilah, dari Makkah sampai hari ini.</h1>
        <div className="judul sembunyi"><h2 /><p /></div>
        <article className="kartu" aria-live="polite">
          <button type="button" className="mini" aria-label="Buka peta penuh"><svg aria-hidden="true" /><span>Buka peta</span></button>
          <div>
            <p />
            <button type="button" className="aksi">Berangkat</button>
            <small>Naskah masih draf, belum direview ahli.</small>
          </div>
        </article>
      </div>
      <dialog className="peta-penuh" aria-label="Peta persinggahan">
        <div className="kepala-peta">
          <select aria-label="Pilih musim" />
          <button type="button" className="tutup">Tutup</button>
        </div>
        <svg />
      </dialog>
      <nav className="zaman" aria-label="Musim" />
    </div>
  );
}
