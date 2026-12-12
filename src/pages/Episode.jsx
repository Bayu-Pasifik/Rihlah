import { useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Player from '../components/Player.jsx';
import { episodes, isAvailable, seasonEpisodes, sources, yearRange } from '../content';
import { markWatched } from '../watched.js';
import useTitle from '../useTitle.js';
import NotFound from './NotFound.jsx';

const clock = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

function View({ episode }) {
  const video = useRef(null);
  const [time, setTime] = useState(0);
  const siblings = seasonEpisodes(episode.season);
  const ready = siblings.filter(isAvailable);
  const at = ready.indexOf(episode);
  const prev = ready[at - 1];
  const next = ready[at + 1];
  const active = episode.video ? episode.paragraphs.findLastIndex((p) => p.t <= time) : -1;
  const used = [...new Set(episode.paragraphs.flatMap((p) => p.sources))];
  useTitle(episode.title);

  const jump = (t) => {
    const el = video.current;
    const seek = () => { el.currentTime = t; };
    // preload="none": durasi belum ada sebelum metadata dimuat
    if (el.readyState === 0) el.addEventListener('loadedmetadata', seek, { once: true });
    else seek();
    el.play().catch(() => {});
    setTime(t);
  };

  return (
    <article>
      <p className="meta">
        <Link to={`/musim/${episode.season}`}>Kembali ke peta</Link> · Episode {episode.order} dari {siblings.length}
      </p>
      <h1>{episode.title}</h1>
      <p className="meta">{yearRange(episode.years)}</p>
      {episode.draft && (
        <p className="peringatan" role="note">
          Naskah masih draf, belum direview ahli sirah, dan narasinya memakai suara AI. Jangan jadikan rujukan sebelum review selesai.
        </p>
      )}
      <Player ref={video} episode={episode} onTime={setTime} onEnded={() => markWatched(episode.slug)} />

      {episode.video && (
        <section aria-labelledby="bab">
          <h2 id="bab">Bab</h2>
          <ol className="bab">
            {episode.chapters.map((c, i) => (
              <li key={c.t}>
                <button type="button" aria-current={i === active || undefined} onClick={() => jump(c.t)}>
                  {clock(c.t)} {c.title}
                </button>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section aria-labelledby="transkrip">
        <h2 id="transkrip">{episode.video ? 'Transkrip' : 'Kisahnya'}</h2>
        {episode.paragraphs.map((p, i) => (
          <div key={p.t} className={i === active ? 'alinea aktif' : 'alinea'}>
            <h3>{episode.chapters[i]?.title}</h3>
            <p>{p.text}</p>
          </div>
        ))}
      </section>

      <section aria-labelledby="rujukan">
        <h2 id="rujukan">Rujukan</h2>
        <ul>{used.map((s) => <li key={s}>{sources[s]}</li>)}</ul>
      </section>

      <nav className="antar" aria-label="Episode lain">
        {prev ? <Link to={`/episode/${prev.slug}`}>Sebelumnya: {prev.title}</Link> : <span />}
        {next ? <Link to={`/episode/${next.slug}`}>Berikutnya: {next.title}</Link> : <span>Episode berikutnya segera hadir</span>}
      </nav>
    </article>
  );
}

export default function Episode() {
  const { slug } = useParams();
  const episode = episodes.find((e) => e.slug === slug);
  if (!episode || !isAvailable(episode)) return <NotFound />;
  return <View key={slug} episode={episode} />;
}
