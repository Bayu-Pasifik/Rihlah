import { Link } from 'react-router-dom';
import { isAvailable, yearRange } from '../content';

export default function EpisodeCard({ episode, watched }) {
  const ready = isAvailable(episode);
  return (
    <li className={ready ? 'kartu' : 'kartu kartu-segera'}>
      <p className="meta">
        Episode {episode.order} · {yearRange(episode.years)}
        {watched && <span className="lencana">Sudah ditonton</span>}
        {!ready && <span className="lencana">Segera</span>}
      </p>
      <h3>{ready ? <Link to={`/episode/${episode.slug}`}>{episode.title}</Link> : episode.title}</h3>
      <p>{episode.summary}</p>
    </li>
  );
}
