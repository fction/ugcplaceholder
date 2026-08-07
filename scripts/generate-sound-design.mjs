import {mkdirSync, writeFileSync} from "node:fs";
import {dirname, resolve} from "node:path";

const sampleRate = 44100;
const durationSeconds = 24;
const sampleCount = sampleRate * durationSeconds;
const left = new Float32Array(sampleCount);
const right = new Float32Array(sampleCount);
let seed = 0x7f4a7c15;

const noise = () => {
  seed = (1664525 * seed + 1013904223) >>> 0;
  return (seed / 0xffffffff) * 2 - 1;
};

const add = (index, value, pan = 0) => {
  if (index < 0 || index >= sampleCount) return;
  left[index] += value * Math.sqrt((1 - pan) / 2);
  right[index] += value * Math.sqrt((1 + pan) / 2);
};

const impact = (frame, gain = 0.45, pan = 0) => {
  const start = Math.floor((frame / 30) * sampleRate);
  const length = Math.floor(0.72 * sampleRate);
  let filtered = 0;
  for (let i = 0; i < length; i++) {
    const t = i / sampleRate;
    const p = i / length;
    const frequency = 88 - p * 47;
    const body = Math.sin(Math.PI * 2 * frequency * t) * Math.exp(-t * 7.4);
    filtered = filtered * 0.87 + noise() * 0.13;
    const crack = filtered * Math.exp(-t * 25);
    add(start + i, (body * 0.76 + crack * 0.34) * gain, pan);
  }
};

const whoosh = (endFrame, duration = 0.5, gain = 0.2, pan = 0) => {
  const end = Math.floor((endFrame / 30) * sampleRate);
  const length = Math.floor(duration * sampleRate);
  let low = 0;
  for (let i = 0; i < length; i++) {
    const p = i / length;
    low = low * (0.985 - p * 0.1) + noise() * (0.015 + p * 0.1);
    const env = Math.sin(Math.PI * p) * (0.25 + p * 0.75);
    const shimmer = Math.sin(Math.PI * 2 * (240 + p * 1300) * (i / sampleRate)) * 0.08;
    add(end - length + i, (low + shimmer) * env * gain, pan);
  }
};

const tap = (frame, pan = 0.25) => {
  const start = Math.floor((frame / 30) * sampleRate);
  const length = Math.floor(0.13 * sampleRate);
  for (let i = 0; i < length; i++) {
    const t = i / sampleRate;
    const env = Math.exp(-t * 38);
    const tone = Math.sin(Math.PI * 2 * 1850 * t) * 0.65 + Math.sin(Math.PI * 2 * 780 * t) * 0.35;
    add(start + i, tone * env * 0.22, pan);
  }
};

const digitalCut = (frame, pan = 0) => {
  const start = Math.floor((frame / 30) * sampleRate);
  const length = Math.floor(0.085 * sampleRate);
  let held = 0;
  for (let i = 0; i < length; i++) {
    if (i % 38 === 0) held = noise();
    const env = 1 - i / length;
    add(start + i, held * env * 0.12, pan);
  }
};

const logoHit = (frame) => {
  impact(frame, 0.52, 0);
  const start = Math.floor((frame / 30) * sampleRate);
  const length = Math.floor(1.45 * sampleRate);
  for (let i = 0; i < length; i++) {
    const t = i / sampleRate;
    const env = Math.exp(-t * 2.7);
    const chord = Math.sin(Math.PI * 2 * 220 * t) + Math.sin(Math.PI * 2 * 330 * t) * 0.6 + Math.sin(Math.PI * 2 * 495 * t) * 0.35;
    add(start + i, chord * env * 0.052, 0);
  }
};

whoosh(18, 0.6, 0.12, -0.5);
whoosh(75, 0.62, 0.22, 0.55);
impact(75, 0.32, 0.35);
whoosh(135, 0.55, 0.24, -0.45);
impact(135, 0.5, 0);
[165, 195, 225].forEach((frame, index) => {
  digitalCut(frame, index % 2 ? 0.45 : -0.45);
  impact(frame, 0.31, index % 2 ? 0.2 : -0.2);
});
whoosh(255, 0.76, 0.26, 0.55);
impact(255, 0.42, 0);
whoosh(390, 0.85, 0.25, -0.45);
impact(390, 0.44, 0);
tap(426);
whoosh(482, 0.72, 0.19, 0.3);
impact(492, 0.38, 0.25);
whoosh(525, 0.6, 0.22, -0.4);
impact(525, 0.41, 0);
[546, 567, 588, 609].forEach((frame, index) => digitalCut(frame, index % 2 ? 0.35 : -0.35));
whoosh(630, 1.0, 0.31, 0);
impact(630, 0.5, 0);
impact(655, 0.26, -0.2);
impact(683, 0.3, 0.2);
logoHit(690);
whoosh(719, 0.75, 0.24, 0.5);

const pcm = Buffer.alloc(sampleCount * 4);
for (let i = 0; i < sampleCount; i++) {
  const l = Math.tanh(left[i] * 1.16) * 0.82;
  const r = Math.tanh(right[i] * 1.16) * 0.82;
  pcm.writeInt16LE(Math.round(l * 32767), i * 4);
  pcm.writeInt16LE(Math.round(r * 32767), i * 4 + 2);
}

const wav = Buffer.alloc(44 + pcm.length);
wav.write("RIFF", 0);
wav.writeUInt32LE(36 + pcm.length, 4);
wav.write("WAVE", 8);
wav.write("fmt ", 12);
wav.writeUInt32LE(16, 16);
wav.writeUInt16LE(1, 20);
wav.writeUInt16LE(2, 22);
wav.writeUInt32LE(sampleRate, 24);
wav.writeUInt32LE(sampleRate * 4, 28);
wav.writeUInt16LE(4, 32);
wav.writeUInt16LE(16, 34);
wav.write("data", 36);
wav.writeUInt32LE(pcm.length, 40);
pcm.copy(wav, 44);

const output = resolve("public/audio/sound-design.wav");
mkdirSync(dirname(output), {recursive: true});
writeFileSync(output, wav);
console.log(`Generated ${output} (${durationSeconds}s, stereo)`);
