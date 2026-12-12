import { useState } from 'react';
import { Link } from 'react-router-dom';
import { seasons } from '../content';
import useTitle from '../useTitle.js';

// [Masehi, Hijriah, peristiwa, musim]. SH = sebelum hijrah. Hijriah belum diverifikasi (riset/rujukan.md).
const events = [
  [570, '53 SH', 'Tahun Gajah dan kelahiran Nabi', 1],
  [595, '28 SH', 'Pernikahan dengan Khadijah', 1],
  [605, '18 SH', 'Pembangunan ulang Ka’bah', 1],
  [610, '13 SH', 'Wahyu pertama', 1],
  [615, '8 SH', 'Hijrah ke Habasyah', 1],
  [619, '3 SH', 'Tahun duka', 1],
  [622, '1 H', 'Hijrah ke Madinah', 1],
  [624, '2 H', 'Perang Badar', 1],
  [625, '3 H', 'Perang Uhud', 1],
  [627, '5 H', 'Perang Khandaq', 1],
  [628, '6 H', 'Perjanjian Hudaibiyah', 1],
  [630, '8 H', 'Fathu Makkah', 1],
  [632, '11 H', 'Haji Wada’ (10 H) dan wafatnya Nabi', 1],
];

export default function Timeline() {
  const [season, setSeason] = useState(0);
  const shown = events.filter((e) => !season || e[3] === season);
  useTitle('Linimasa');

  return (
    <>
      <h1>Linimasa</h1>
      <label className="saring">
        Musim
        <select value={season} onChange={(e) => setSeason(Number(e.target.value))}>
          <option value={0}>Semua</option>
          {seasons.map((s) => <option key={s.id} value={s.id}>{s.id}. {s.title}</option>)}
        </select>
      </label>
      <p className="meta">Tahun masih draf. “SH” berarti sebelum hijrah.</p>
      {shown.length ? (
        <ol className="linimasa">
          {shown.map(([ce, hijri, title]) => (
            <li key={ce}>
              <span className="tahun">{ce} M · {hijri}</span>
              {title}
            </li>
          ))}
        </ol>
      ) : (
        <p>Linimasa musim ini belum disusun. <Link to={`/musim/${season}`}>Lihat petanya</Link>.</p>
      )}
    </>
  );
}
