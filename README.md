# UGC Showreel — STOP / STAY / CLICK

A 24-second Remotion animatic that presents UGC as a three-part conversion system:

- **STOP** the scroll.
- **STAY** for a human moment or micro-story.
- **CLICK** when the product becomes the payoff.

The current version is intentionally asset-independent. It uses designed placeholders and can be reviewed, timed, and rendered before final UGC clips arrive.

## Compositions

| Composition | Format | Purpose |
| --- | --- | --- |
| `UGCReelMaster` | 1920×1080, 30 fps, 720 frames | 24-second master with review audio |
| `UGCReelCard` | 1920×1080, 30 fps, 360 frames | 12-second muted website loop |
| `UGCReelPoster` | 1920×1080 still | WebP poster |
| `UGCScene-*` | 1920×1080 | Seven isolated scene previews |

## Setup and preview

```bash
npm install
npm run audio:generate
npm run typecheck
npm run compositions
npm run studio
```

Remotion Studio starts without opening a system browser. Open the printed local URL and select a composition from the sidebar.

## Rendering

```bash
npm run render:preview
npm run render:master
npm run render:card
npm run render:poster
npm run verify:outputs
```

Outputs are written to `out/` and intentionally ignored by Git because final video files can be large.
The verifier checks duration, 1920×1080 dimensions, the master audio track, the muted card container, and the WebP poster.

## Replacing placeholders

1. Put video clips in `public/ugc/` and lightweight poster frames alongside them.
2. Edit `src/reels/ugc/ugc-assets.ts` and add `src` and `posterSrc` to the appropriate asset entry.
3. Set `trimBeforeInFrames`, `durationInFrames`, and `focalPoint` after checking the source in its isolated scene preview.
4. Keep only the closest or active plane as video. `MediaPlane` automatically uses a poster for inactive depth layers.
5. Re-render the boundary stills before changing scene timing.

Example:

```ts
cryingHook: {
  id: "crying-hook",
  role: "opening-hook",
  placeholderLabel: "EMOTIONAL CLOSE-UP",
  src: "ugc/crying-hook.mp4",
  posterSrc: "ugc/crying-hook.webp",
  trimBeforeInFrames: 42,
  durationInFrames: 60,
  focalPoint: [0.52, 0.32],
  transitionOut: "portal",
}
```

### Subject breakout

Remotion does not perform automatic segmentation. Export a short alpha WebP sequence to `public/masks/human-reveal/` and update `alphaSequencePattern`. The placeholder silhouette remains available until the sequence is supplied.

### Phone morph

Track the phone screen externally or by hand, then store the keyframes in `phoneTrack`. The current generic notification intentionally avoids copying a real banking interface.

## Timing

The timeline is locked to 120 BPM: one beat equals 15 frames. Scene boundaries are `0`, `60`, `120`, `225`, `375`, `525`, `630`, and `720`. Motion is driven only by `useCurrentFrame()`, `interpolate()`, and deterministic easing.

The generated `public/audio/review-beat.wav` is a review-only click and impact track, not final licensed music.
