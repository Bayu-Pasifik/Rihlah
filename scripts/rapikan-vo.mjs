// Membuat mp3 dari flac hasil VoxCPM2: membuang bunyi sisa suara acuan di awal,
// meredam ujung, dan menyamakan kenyaringan.
//   node scripts/rapikan-vo.mjs e02 1 2 3 4 5
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const RATE = 16000;
const HOP = 320; // 20 ms

// Detik awal ucapan bila flac dibuka dengan bunyi pendek yang terpisah, selain itu 0.
function awalUcapan(file) {
  const pcm = execFileSync('ffmpeg', ['-v', 'error', '-i', file, '-ac', '1', '-ar', String(RATE), '-f', 's16le', '-'], { maxBuffer: 1e8 });
  const n = pcm.length / 2;
  let peak = 1;
  for (let i = 0; i < n; i++) peak = Math.max(peak, Math.abs(pcm.readInt16LE(i * 2)));
  const segmen = [];
  for (let k = 0; k + HOP <= n; k += HOP) {
    let sum = 0;
    for (let i = k; i < k + HOP; i++) sum += pcm.readInt16LE(i * 2) ** 2;
    if (Math.sqrt(sum / HOP) < peak * 0.01) continue;
    const at = k / RATE;
    const last = segmen.at(-1);
    if (last && at - last[1] < 0.2) last[1] = at + 0.02;
    else segmen.push([at, at + 0.02]);
  }
  const [pertama, kedua] = segmen;
  return kedua && pertama[1] < 0.45 && kedua[0] - pertama[1] > 0.2 ? Math.max(kedua[0] - 0.08, 0) : 0;
}

const durasi = (file) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file]).toString());

// minimal: panjang hasil paling sedikit sekian detik (sisanya hening)
export function rapikan(flac, mp3, minimal = 0) {
  const mulai = awalUcapan(flac);
  const isi = durasi(flac) - mulai;
  const filter = [
    `atrim=start=${mulai.toFixed(3)}`, 'asetpts=PTS-STARTPTS',
    'afade=t=in:d=0.02', `afade=t=out:st=${Math.max(isi - 0.04, 0).toFixed(3)}:d=0.04`,
    'loudnorm=I=-16:TP=-1.5:LRA=11', `apad=whole_dur=${Math.max(minimal, isi + 0.1).toFixed(3)}`,
  ].join(',');
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', flac, '-af', filter, '-ar', '48000', '-b:a', '192k', mp3]);
  return mulai;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [id, ...adegan] = process.argv.slice(2);
  for (const n of adegan) {
    const dasar = `video/episodes/${id}/vo/s${n}`;
    // episode 1 punya waktu tetap di index.html, jadi panjang lamanya dipertahankan
    const minimal = id === 'e01' ? durasi(`${dasar}.mp3`) : 0;
    console.log(`${id} s${n}: dipotong ${rapikan(`${dasar}.flac`, `${dasar}.mp3`, minimal).toFixed(2)} detik`);
  }
}
