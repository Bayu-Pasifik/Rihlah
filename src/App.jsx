export default function App() {
  return (
    <main className="wadah">
      <h1>Kisah sejarah Islam, adegan demi adegan.</h1>
      <h2>Makkah sebelum risalah</h2>
      <h3>Lembah tanpa sungai</h3>
      <p>
        Teks isi memakai Source Sans 3. <a href="#uji">Contoh tautan</a> memakai warna kuningan.
      </p>
      <p lang="ar" dir="rtl">رِحْلَة</p>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        {['malam-2', 'pasir', 'kuningan', 'zaitun', 'bata', 'tinta'].map((w) => (
          <span key={w} style={{ background: `var(--${w})`, width: 64, height: 64, border: '1px solid var(--pasir)' }} />
        ))}
      </div>
    </main>
  );
}
