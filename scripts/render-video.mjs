// Render satu episode: node scripts/render-video.mjs e01 [--publish]
// Tanpa --publish hasil hanya ada di video/episodes/<id>/renders (tidak masuk git).
// Dengan --publish hasil disalin ke public/video dan data episode diperbarui.
import { execSync } from 'node:child_process';
import { copyFileSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';

const [id = 'e01', flag] = process.argv.slice(2);
const dir = `video/episodes/${id}`;
const run = (cmd) => execSync(cmd, { stdio: 'inherit' });

mkdirSync(`${dir}/assets`, { recursive: true });
mkdirSync(`${dir}/renders`, { recursive: true });
for (const [from, to] of [
  ['node_modules/gsap/dist/gsap.min.js', 'gsap.min.js'],
  ['node_modules/@fontsource-variable/fraunces/files/fraunces-latin-wght-normal.woff2', 'fraunces.woff2'],
  ['node_modules/@fontsource-variable/source-sans-3/files/source-sans-3-latin-wght-normal.woff2', 'source-sans.woff2'],
  ['public/peta-daratan.svg', 'peta-daratan.svg'],
]) copyFileSync(from, `${dir}/assets/${to}`);
for (const file of readdirSync(`${dir}/vo`).filter((f) => f.endsWith('.mp3'))) {
  copyFileSync(`${dir}/vo/${file}`, `${dir}/assets/vo-${file}`);
}

const raw = `${dir}/renders/${id}-mentah.mp4`;
const out = `${dir}/renders/${id}.mp4`;
const poster = `${dir}/renders/${id}.webp`;
const vtt = `${dir}/renders/${id}.id.vtt`;

run(`npx -y hyperframes lint ${dir}`);
run(`npx -y hyperframes render ${dir} --output ${raw}`);
run(`ffmpeg -loglevel error -y -i ${raw} -c:v libx264 -crf 26 -preset slow -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart ${out}`);
run(`ffmpeg -loglevel error -y -ss 12 -i ${out} -frames:v 1 ${poster}`);

// Subtitle diambil dari teks episode; waktunya dibagi per kalimat menurut panjang.
const n = Number(id.slice(1));
const file = `src/content/episodes/e0${n}.json`;
const episode = JSON.parse(readFileSync(file, 'utf8'));
// awal layar penutup = akhir adegan terakhir
const total = Number(readFileSync(`${dir}/index.html`, 'utf8').match(/id="(?:s6|penutup)" class="clip" data-start="([\d.]+)"/)[1]);
const clock = (s) => new Date(s * 1000).toISOString().slice(11, 23);
let cues = 'WEBVTT\n';
episode.paragraphs.forEach((p, i) => {
  const start = p.t + 0.3;
  const end = (episode.paragraphs[i + 1]?.t ?? total) - 0.2;
  const sentences = p.text.match(/[^.!?]+[.!?]+/g).map((s) => s.trim());
  const length = sentences.reduce((sum, s) => sum + s.length, 0);
  let at = start;
  for (const s of sentences) {
    const next = at + ((end - start) * s.length) / length;
    cues += `\n${clock(at)} --> ${clock(next)}\n${s}\n`;
    at = next;
  }
});
writeFileSync(vtt, cues);

console.log(`${out}: ${(statSync(out).size / 1e6).toFixed(1)} MB`);

if (flag === '--publish') {
  mkdirSync('public/video', { recursive: true });
  copyFileSync(out, `public/video/${id}.mp4`);
  copyFileSync(poster, `public/video/${id}.webp`);
  copyFileSync(vtt, `public/video/${id}.id.vtt`);
  Object.assign(episode, { video: `video/${id}.mp4`, poster: `video/${id}.webp`, captions: `video/${id}.id.vtt` });
  writeFileSync(file, JSON.stringify(episode, null, 2) + '\n');
}
