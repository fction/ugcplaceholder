import {ALL_FORMATS, FilePathSource, Input} from "mediabunny";
import sharp from "sharp";

const inspectVideo = async (path) => {
  const input = new Input({formats: ALL_FORMATS, source: new FilePathSource(path)});
  const duration = await input.computeDuration();
  const video = await input.getPrimaryVideoTrack();
  const audio = await input.getPrimaryAudioTrack();
  if (!video) throw new Error(`${path}: no video track`);
  const result = {
    path,
    duration,
    width: video.displayWidth,
    height: video.displayHeight,
    hasAudio: Boolean(audio),
  };
  input.dispose();
  return result;
};

const master = await inspectVideo("out/ugc-reel-master.mp4");
const card = await inspectVideo("out/ugc-reel-card.mp4");
const poster = await sharp("out/ugc-reel-poster.webp").metadata();

// H.264/AAC muxing may pad the container by up to two display frames.
const closeTo = (actual, expected) => Math.abs(actual - expected) < 0.08;
const assert = (condition, message) => {
  if (!condition) throw new Error(message);
};

assert(closeTo(master.duration, 24), `Master duration is ${master.duration}, expected 24`);
assert(master.width === 1920 && master.height === 1080, "Master dimensions are not 1920x1080");
assert(master.hasAudio, "Master is missing its review audio track");
assert(closeTo(card.duration, 12), `Card duration is ${card.duration}, expected 12`);
assert(card.width === 1920 && card.height === 1080, "Card dimensions are not 1920x1080");
assert(!card.hasAudio, "Card must be muted and contain no audio track");
assert(poster.width === 1920 && poster.height === 1080 && poster.format === "webp", "Poster is not a 1920x1080 WebP");

console.log(JSON.stringify({master, card, poster: {width: poster.width, height: poster.height, format: poster.format}}, null, 2));
