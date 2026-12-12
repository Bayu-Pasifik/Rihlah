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
  [634, '13 H', 'Wafat Abu Bakar, Umar menjadi khalifah', 2],
  [637, '16 H', 'Yerusalem menyerah kepada kaum muslim', 2],
  [656, '35 H', 'Wafat Utsman, Ali menjadi khalifah', 2],
  [661, '41 H', 'Perdamaian Hasan, berakhirnya masa empat khalifah', 2],
  [680, '61 H', 'Tragedi Karbala', 3],
  [711, '92 H', 'Penyeberangan ke Andalusia', 3],
  [929, '317 H', 'Kekhalifahan Cordoba', 3],
  [1085, '478 H', 'Toledo jatuh', 3],
  [1492, '897 H', 'Penyerahan Granada', 3],
  [750, '132 H', 'Abbasiyah menggantikan Umayyah', 4],
  [762, '145 H', 'Pendirian Baghdad', 4],
  [833, '218 H', 'Wafat Al-Ma’mun dan awal mihnah', 4],
  [1258, '656 H', 'Baghdad dihancurkan Mongol', 4],
  [969, '358 H', 'Pendirian Kairo', 5],
  [1099, '492 H', 'Yerusalem direbut pasukan Salib', 5],
  [1187, '583 H', 'Hittin dan kembalinya Yerusalem', 5],
  [1260, '658 H', 'Ain Jalut', 5],
  [1517, '923 H', 'Utsmani menaklukkan Kairo', 5],
  [1453, '857 H', 'Penaklukan Konstantinopel', 6],
  [1501, '907 H', 'Berdirinya dinasti Safawi', 6],
  [1526, '932 H', 'Berdirinya dinasti Mughal', 6],
  [1857, '1273 H', 'Berakhirnya dinasti Mughal', 6],
  [1297, '696 H', 'Wafat Sultan Malik ash-Shalih dari Samudera Pasai', 7],
  [1511, '917 H', 'Malaka direbut Portugis', 7],
  [1667, '1078 H', 'Perjanjian Bungaya', 7],
  [1825, '1240 H', 'Perang Diponegoro', 7],
  [1912, '1330 H', 'Sarekat Islam dan Muhammadiyah', 7],
  [1945, '1364 H', 'Proklamasi dan Resolusi Jihad', 7],
  [1798, '1213 H', 'Pendudukan Prancis di Mesir', 8],
  [1924, '1342 H', 'Penghapusan khilafah Utsmani', 8],
  [1947, '1366 H', 'Pemisahan India dan Pakistan', 8],
  [1948, '1367 H', 'Berdirinya Israel dan pengungsian warga Palestina', 8],
  [1962, '1382 H', 'Kemerdekaan Aljazair', 8],
  [1969, '1389 H', 'Berdirinya Organisasi Konferensi Islam', 8],
  [1979, '1399 H', 'Revolusi Iran', 8],
];

export default function Timeline() {
  const [season, setSeason] = useState(0);
  const shown = events.filter((e) => !season || e[3] === season).sort((a, b) => a[0] - b[0]);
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
      <ol className="linimasa">
        {shown.map(([ce, hijri, title]) => (
          <li key={title}>
            <span className="tahun">{ce} M · {hijri}</span>
            {title}
          </li>
        ))}
      </ol>
      {season > 0 && <p><Link to={`/musim/${season}`}>Lihat peta musim ini</Link></p>}
    </>
  );
}
