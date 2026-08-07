# BOTTOMTXT UGC Showreel

A production-ready, 24-second Remotion showreel built around real UGC footage and the conversion arc **STOP / STAY / CLICK**.

The piece uses the supplied BOTTOMTXT mark, seven creator-shot vertical clips, an edited music bed, bespoke stereo sound design, kinetic typography, controlled editorial crops, a tracked-style phone morph, a spatial media stack, and a textured Three.js tunnel. All on-screen campaign copy is English.

## Deliverables

| Composition | Format | Purpose |
| --- | --- | --- |
| `UGCReelMaster` | 1920×1080, 30 fps, 720 frames | 24-second website master with music and sound design |
| `UGCReelCard` | 1920×1080, 30 fps, 360 frames | 12-second muted seamless website loop |
| `UGCReelPoster` | 1920×1080 still | WebP poster frame |
| `UGCScene-*` | 1920×1080 | Seven isolated scene previews |

Final outputs are written to:

- `out/ugc-reel-master.mp4`
- `out/ugc-reel-card.mp4`
- `out/ugc-reel-poster.webp`
- `out/ugc-reel-preview.mp4`
- `out/stills/` for boundary and hero-frame review stills

The `out/` directory is intentionally ignored by Git.

## Setup

```bash
npm install
npm run sound:generate
npm run typecheck
npm run compositions
npm run studio
```

## Render

```bash
npm run render:preview
npm run render:master
npm run render:card
npm run render:poster
npm run verify:outputs
```

## Asset structure

```text
public/
  audio/
    showreel-music.mp3
    sound-design.wav
  brand/
    bottomtxt-mark.png
  ugc/
    source/
      cryg11.mp4
      guid3.mp4
      hermshop4.mp4
      matuch3.mp4
      montrun1.mp4
      pasfut2.mp4
      qwe44.mp4
    posters/
      *.jpg
```

The original MP4 files are excluded from Git to avoid turning the repository into a large-media archive. For a fresh checkout, copy the seven source clips into `public/ugc/source/` using the filenames above. The lightweight poster frames, music, logo, source code, and sound design remain reproducible in the repository.

## Replacing footage

Clip metadata lives in `src/reels/ugc/ugc-assets.ts` as typed `UGCClipSpec` entries. For each replacement:

1. Add the new file under `public/ugc/source/` and export a lightweight poster to `public/ugc/posters/`.
2. Update `src`, `posterSrc`, `trimBeforeInFrames`, `durationInFrames`, and `focalPoint`.
3. Keep the creator video muted; music and designed SFX are mixed separately in `UGCReel.tsx`.
4. Use the appropriate isolated `UGCScene-*` composition to approve the crop and transition.
5. Re-render frames `0/719` and `0/359` to verify both loops before delivery.

The `alphaSequencePattern` field is reserved for a future alpha-WebP subject breakout. `phoneTrack` stores hand-authored screen-plane keyframes; automatic segmentation and tracking are intentionally outside this project.

## Motion and look

- All motion is deterministic and frame-driven with `useCurrentFrame()`, `interpolate()`, and easing helpers.
- The DOM/CSS perspective system handles frames 0–629.
- The 630–719 outro uses `ThreeCanvas` with poster textures and no `useFrame()` animation.
- The palette is fixed to near-black `#0A0A0A`, off-white `#F2F2F2`, acid green `#C6FF00`, and cold cyan `#00F0FF`.
- `Barlow Condensed` drives campaign typography; `Instrument Serif` is reserved for the BOTTOMTXT wordmark.
- Editorial top/bottom mattes deliberately suppress burned-in source captions while preserving the human center of each shot.

## Audio

The supplied music is edited into a 24-second arc with a crossfade into its natural tail. `scripts/generate-sound-design.mjs` creates the deterministic stereo whooshes, impacts, tap, digital cuts, and logo hit. The source UGC audio is muted.
