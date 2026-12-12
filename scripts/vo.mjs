// Membuat VO adegan 2 dan seterusnya dengan VoxCPM2 di ComfyUI, meniru suara adegan 1.
// Jalankan ComfyUI lebih dulu, lalu: node scripts/vo.mjs e01 2 3 4 5
// Variabel: COMFY (alamat server), SEED (ganti bila hasil kurang pas).
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

const [id, ...scenes] = process.argv.slice(2);
const api = process.env.COMFY ?? 'http://127.0.0.1:8188';
const dir = `video/episodes/${id}/vo`;
const texts = JSON.parse(readFileSync(`video/episodes/${id}/vo/teks.json`, 'utf8'));

// acuan suara selalu adegan 1 episode 1
const voice = 'video/episodes/e01/vo';
const voiceText = JSON.parse(readFileSync(`${voice}/teks.json`, 'utf8'))[0];

const json = async (path, init) => (await fetch(api + path, init)).json();

// suara acuan: adegan 1
const form = new FormData();
form.append('image', new Blob([readFileSync(`${voice}/s1.mp3`)]), `rihlah-${id}-acuan.mp3`);
form.append('overwrite', 'true');
const { name } = await json('/upload/image', { method: 'POST', body: form });

for (const scene of scenes.map(Number)) {
  const prompt = {
    1: { class_type: 'LoadAudio', inputs: { audio: name } },
    2: {
      class_type: 'VoxCPM2_Clone',
      inputs: {
        model_name: 'VoxCPM2', lora_name: 'None', voice_description: '',
        text: texts[scene - 1], reference_audio: ['1', 0], prompt_text: voiceText,
        cfg_value: 2, inference_timesteps: 10, max_tokens: 4096, normalize_text: false,
        enable_denoiser: false, seed: Number(process.env.SEED ?? 42), force_offload: false,
        dtype: 'auto', device: 'cuda', enable_asr: false, retry_max_attempts: 3,
        retry_threshold: 6, torch_compile: false,
      },
    },
    3: { class_type: 'SaveAudio', inputs: { audio: ['2', 0], filename_prefix: `vo/${id}-s${scene}` } },
  };

  const res = await json('/prompt', { method: 'POST', body: JSON.stringify({ prompt }) });
  if (!res.prompt_id) throw new Error(JSON.stringify(res));
  let history;
  while (!history?.status) {
    await new Promise((r) => setTimeout(r, 2000));
    history = (await json(`/history/${res.prompt_id}`))[res.prompt_id];
  }
  const error = history.status.messages.find((m) => m[0] === 'execution_error');
  if (error) throw new Error(error[1].exception_message);

  const file = history.outputs['3'].audio[0];
  const query = new URLSearchParams(file);
  const flac = `${dir}/s${scene}.flac`;
  writeFileSync(flac, Buffer.from(await (await fetch(`${api}/view?${query}`)).arrayBuffer()));
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', flac, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11',
    '-ar', '48000', '-b:a', '192k', `${dir}/s${scene}.mp3`]);
  console.log(`s${scene}.mp3 selesai`);
}
