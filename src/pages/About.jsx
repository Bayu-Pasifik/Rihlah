import useTitle from '../useTitle.js';

export default function About() {
  useTitle('Tentang');
  return (
    <>
      <h1>Tentang Rihlah</h1>
      <p>
        Rihlah berarti perjalanan. Situs ini menceritakan sejarah Islam secara berurutan, dari sebelum
        risalah hingga kini, lewat peta, video bernarasi, dan teks dengan rujukan.
      </p>
      <h2>Aturan konten</h2>
      <ul>
        <li>Nabi, para sahabat, dan keluarga Nabi tidak digambarkan.</li>
        <li>Ayat Al-Qur’an tidak dibacakan oleh suara sintetis.</li>
        <li>Riwayat yang diperselisihkan ditandai sebagai demikian.</li>
        <li>Perselisihan politik dan mazhab disajikan berimbang.</li>
      </ul>
      <p>Menemukan kekeliruan? Sampaikan lewat <a href="https://github.com/Bayu-Pasifik/Rihlah/issues">halaman isu proyek</a>.</p>
    </>
  );
}
