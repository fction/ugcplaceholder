import {mkdirSync, writeFileSync} from "node:fs";
import {dirname, resolve} from "node:path";

const sampleRate = 44100;
const durationSeconds = 24;
const sampleCount = sampleRate * durationSeconds;
const samples = new Float32Array(sampleCount);

let randomState = 0x13579bdf;
const noise = () => {
  randomState = (1664525 * randomState + 1013904223) >>> 0;
  return (randomState / 0xffffffff) * 2 - 1;
};

const addTone = (time, duration, frequency, gain, decay = 7) => {
  const start = Math.floor(time * sampleRate);
  const length = Math.floor(duration * sampleRate);
  for (let i = 0; i < length && start + i < samples.length; i++) {
    const t = i / sampleRate;
    const envelope = Math.exp(-decay * (t / duration));
    samples[start + i] += Math.sin(Math.PI * 2 * frequency * t) * envelope * gain;
  }
};

const addNoiseBurst = (time, duration, gain, sweep = false) => {
  const start = Math.floor(time * sampleRate);
  const length = Math.floor(duration * sampleRate);
  let previous = 0;
  for (let i = 0; i < length && start + i < samples.length; i++) {
    const progress = i / length;
    const envelope = Math.sin(Math.PI * progress) * (1 - progress * 0.35);
    const raw = noise();
    previous = previous * (sweep ? 0.92 - progress * 0.22 : 0.72) + raw * (sweep ? 0.08 + progress * 0.22 : 0.28);
    samples[start + i] += previous * envelope * gain;
  }
};

for (let beat = 0; beat < durationSeconds * 2; beat++) {
  const time = beat * 0.5;
  const accent = beat % 4 === 0;
  addTone(time, accent ? 0.22 : 0.08, accent ? 64 : 1180, accent ? 0.28 : 0.07, accent ? 10 : 18);
  if (!accent) addNoiseBurst(time, 0.025, 0.025);
}

for (const frame of [60, 120, 180, 375, 630, 690]) {
  addTone(frame / 30, 0.42, 48, 0.34, 8);
  addTone(frame / 30, 0.16, 96, 0.17, 12);
}

for (const frame of [45, 225, 525]) addNoiseBurst(frame / 30 - 0.22, 0.44, 0.13, true);
addTone(420 / 30, 0.05, 2100, 0.17, 24);
addTone(420 / 30 + 0.045, 0.12, 720, 0.11, 18);
addNoiseBurst(555 / 30 - 0.2, 0.55, 0.1, true);
addTone(690 / 30, 0.72, 54, 0.42, 6);

const pcm = Buffer.alloc(sampleCount * 2);
for (let i = 0; i < samples.length; i++) {
  const softClipped = Math.tanh(samples[i] * 1.25) * 0.78;
  pcm.writeInt16LE(Math.round(softClipped * 32767), i * 2);
}

const wav = Buffer.alloc(44 + pcm.length);
wav.write("RIFF", 0);
wav.writeUInt32LE(36 + pcm.length, 4);
wav.write("WAVE", 8);
wav.write("fmt ", 12);
wav.writeUInt32LE(16, 16);
wav.writeUInt16LE(1, 20);
wav.writeUInt16LE(1, 22);
wav.writeUInt32LE(sampleRate, 24);
wav.writeUInt32LE(sampleRate * 2, 28);
wav.writeUInt16LE(2, 32);
wav.writeUInt16LE(16, 34);
wav.write("data", 36);
wav.writeUInt32LE(pcm.length, 40);
pcm.copy(wav, 44);

const output = resolve("public/audio/review-beat.wav");
mkdirSync(dirname(output), {recursive: true});
writeFileSync(output, wav);
console.log(`Generated ${output} (${durationSeconds}s, 120 BPM)`);
