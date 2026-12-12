import { useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import RouteMap from '../components/RouteMap.jsx';
import EpisodeCard from '../components/EpisodeCard.jsx';
import { isAvailable, seasonEpisodes, seasons, yearRange } from '../content';
import { getWatched } from '../watched.js';
import useTitle from '../useTitle.js';
import NotFound from './NotFound.jsx';

export default function Season() {
  const { id } = useParams();
  const list = useRef(null);
  const season = seasons.find((s) => s.id === Number(id ?? 1));
  useTitle(id && season ? season.title : '');
  if (!season) return <NotFound />;

  const items = seasonEpisodes(season.id);
  const places = items.length ? items.map((e) => e.place) : season.places;
  const watched = getWatched();
  const first = items.find(isAvailable);

  return (
    <>
      <section key={id ?? 'beranda'} className="pembuka">
        {id ? (
          <>
            <p className="meta">Musim {season.id} · {yearRange(season.years)}</p>
            <h1>{season.title}</h1>
            <p>{season.summary}</p>
          </>
        ) : (
          <>
            <h1>Kisah sejarah Islam, adegan demi adegan.</h1>
            <p>Ikuti perjalanan dari Makkah sebelum risalah hingga dunia Islam masa kini.</p>
            {first && <Link className="tombol" to={`/episode/${first.slug}`}>Mulai perjalanan</Link>}
          </>
        )}
      </section>

      <nav aria-label="Musim" className="musim">
        <ol>
          {seasons.map((s) => (
            <li key={s.id}>
              <Link to={`/musim/${s.id}`} aria-current={s.id === season.id ? 'page' : undefined}>
                <span>Musim {s.id}{!seasonEpisodes(s.id).some(isAvailable) && ' · Segera'}</span>
                {s.title}
              </Link>
            </li>
          ))}
        </ol>
      </nav>

      <section className="perjalanan" aria-label={`Peta dan episode ${season.title}`}>
        <div className="peta-wadah">
          <RouteMap
            viewBox={season.viewBox}
            places={places}
            route={items.length > 0}
            trigger={list}
            label={`Peta ${season.title}: ${places.map((p) => p.name).join(', ')}`}
          />
          {items.length > 0 && <p className="catatan">Titik yang berdekatan digeser agar terbaca.</p>}
        </div>
        <div ref={list}>
          <h2>{items.length ? 'Persinggahan' : 'Segera hadir'}</h2>
          {items.length ? (
            <ol className="daftar">
              {items.map((e) => <EpisodeCard key={e.slug} episode={e} watched={watched.includes(e.slug)} />)}
            </ol>
          ) : (
            <p>Episode musim ini sedang disusun. Titik di peta menunjukkan pusat-pusat peradaban yang akan dibahas.</p>
          )}
        </div>
      </section>
    </>
  );
}
