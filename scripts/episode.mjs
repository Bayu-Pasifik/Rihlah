// Satu sumber per episode: video/episodes/eNN/adegan.json.
//   node scripts/episode.mjs teks e02    -> naskah.md, vo/teks.json, data episode
//   node scripts/episode.mjs video e02   -> index.html (setelah VO jadi)
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { motif } from './motif.mjs';

const [mode, id] = process.argv.slice(2);
const dir = `video/episodes/${id}`;
const dataFile = `src/content/episodes/${id}.json`;
const { scenes } = JSON.parse(readFileSync(`${dir}/adegan.json`, 'utf8'));
const episode = JSON.parse(readFileSync(dataFile, 'utf8'));
const sources = JSON.parse(readFileSync('src/content/sources.json', 'utf8'));
const save = (file, data) => writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
const used = [...new Set(scenes.flatMap((s) => s.sources))];
for (const key of used) if (!sources[key]) throw new Error(`sumber tidak dikenal: ${key}`);

if (mode === 'teks') {
  mkdirSync(`${dir}/vo`, { recursive: true });
  save(`${dir}/vo/teks.json`, scenes.map((s) => s.text.replace(/’/g, "'").replace(/ﷺ/g, "shallallahu 'alaihi wasallam")));
  writeFileSync(
    `${dir}/naskah.md`,
    `# Episode ${episode.order}: ${episode.title}\n\nStatus: **draf, belum direview**. Dibuat dari \`adegan.json\`; ubah di sana.\n\n` +
      scenes.map((s, i) => `## Adegan ${i + 1}: ${s.heading}\n\nVO: ${s.text}\n\nSumber: ${s.sources.map((k) => sources[k]).join(' ')}\n`).join('\n'),
  );
} else {
  let start = 0;
  const timed = scenes.map((s, i) => {
    const audio = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', `${dir}/vo/s${i + 1}.mp3`]).toString());
    const scene = { ...s, start, audio: Number(audio.toFixed(2)), dur: Number((audio + 1).toFixed(1)) };
    start = Number((start + scene.dur).toFixed(1));
    return scene;
  });
  const end = start;

  Object.assign(episode, {
    draft: true,
    chapters: timed.map((s) => ({ t: Math.floor(s.start), title: s.heading })),
    paragraphs: timed.map((s) => ({ t: s.start, sources: s.sources, text: s.text })),
  });
  save(dataFile, episode);

  const sections = timed
    .map((s, i) => `      <section id="s${i + 1}" class="clip" data-start="${s.start}" data-duration="${s.dur}" data-track-index="1">
        ${motif(s.visual)}
        <div class="judul"><small>${s.kicker}</small><h1>${s.heading}</h1></div>
      </section>`)
    .join('\n');
  const audio = timed
    .map((s, i) => `      <audio id="vo${i + 1}" data-start="${(s.start + 0.4).toFixed(1)}" data-duration="${s.audio}" data-track-index="2" data-volume="1" src="assets/vo-s${i + 1}.mp3"></audio>`)
    .join('\n');

  writeFileSync(
    `${dir}/index.html`,
    `<!doctype html>
<!-- Dibuat oleh scripts/episode.mjs dari adegan.json. Jangan disunting langsung. -->
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1280, height=720" />
    <script src="assets/gsap.min.js"></script>
    <style>
      @font-face { font-family: 'Fraunces'; src: url('assets/fraunces.woff2') format('woff2'); font-weight: 100 900; }
      @font-face { font-family: 'Source Sans'; src: url('assets/source-sans.woff2') format('woff2'); font-weight: 200 900; }
      body { margin: 0; background: #101b2d; }
      #root { position: relative; width: 1280px; height: 720px; overflow: hidden; color: #ede3cc; font-family: 'Source Sans', sans-serif; }
      .clip { position: absolute; inset: 0; background: #101b2d; }
      svg { position: absolute; inset: 0; width: 1280px; height: 720px; }
      .judul { position: absolute; left: 102px; top: 64px; right: 102px; text-shadow: 0 2px 12px #101b2d; }
      .judul small { display: block; font-size: 28px; color: #d2a24c; letter-spacing: 1px; }
      .judul h1 { margin: 6px 0 0; font: 600 62px/1.1 'Fraunces', serif; }
      .rujukan { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: center; padding: 0 140px; font-size: 30px; line-height: 1.6; }
      .rujukan h2 { font: 600 56px 'Fraunces', serif; margin: 0 0 16px; color: #d2a24c; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="${id}" data-start="0" data-duration="${Number((end + 5).toFixed(1))}" data-width="1280" data-height="720">
${sections}
      <section id="penutup" class="clip" data-start="${end}" data-duration="5" data-track-index="1">
        <div class="rujukan">
          <h2>Rujukan untuk diperiksa</h2>
          <div><em>Draf: naskah belum direview.</em></div>
          ${used.map((k) => `<div>${sources[k]}</div>`).join('\n          ')}
        </div>
      </section>

${audio}
    </div>

    <script>
      window.__timelines = window.__timelines || {};
      const tl = gsap.timeline({ paused: true });
      const scenes = ${JSON.stringify(timed.map((s) => [s.start, s.dur]))};

      scenes.forEach(([at, dur], i) => {
        const q = (sel) => document.querySelectorAll('#s' + (i + 1) + ' ' + sel);
        tl.fromTo(q('.judul'), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' }, at + 0.3);
        // benda muncul bertahap: a1 di awal, a2 di tengah, a3 mendekati akhir
        [['.a1', 0.05], ['.a2', 0.35], ['.a3', 0.62]].forEach(([cls, part]) => {
          if (q(cls).length) tl.fromTo(q(cls), { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, stagger: 0.25, ease: 'power2.out' }, at + dur * part);
        });
        // garis rute tergambar bergantian
        const routes = q('.garis');
        routes.forEach((el, n) => {
          tl.fromTo(el, { strokeDashoffset: 1000 }, { strokeDashoffset: 0, duration: (dur * 0.6) / routes.length, ease: 'power1.inOut' }, at + dur * 0.15 + (n * dur * 0.6) / routes.length);
        });
        if (q('.hanyut').length) tl.fromTo(q('.hanyut'), { x: -40 }, { x: 40, duration: dur, ease: 'none' }, at);
      });
      tl.fromTo('#penutup .rujukan', { opacity: 0 }, { opacity: 1, duration: 0.8 }, ${end} + 0.1);

      window.__timelines.${id} = tl;
    </script>
  </body>
</html>
`,
  );
  console.log(`${id}: ${(end + 5).toFixed(1)} detik`);
}
