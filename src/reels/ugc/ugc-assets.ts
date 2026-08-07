export type UGCAssetRole =
  | "opening-hook"
  | "human-reveal"
  | "action"
  | "product"
  | "micro-story"
  | "lifestyle"
  | "phone-interaction";

export type TransitionKind =
  | "portal"
  | "subject-breakout"
  | "object-wipe"
  | "shared-frame"
  | "phone-morph"
  | "depth-stack";

export type PhoneTrackKeyframe = {
  readonly frame: number;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly rotate: number;
};

export type UGCClipSpec = {
  readonly id: string;
  readonly role: UGCAssetRole;
  readonly placeholderLabel: string;
  readonly src?: string;
  readonly posterSrc?: string;
  readonly trimBeforeInFrames: number;
  readonly durationInFrames: number;
  readonly focalPoint: readonly [number, number];
  readonly playbackRate?: number;
  readonly transitionIn?: TransitionKind;
  readonly transitionOut?: TransitionKind;
  readonly alphaSequencePattern?: string;
  readonly phoneTrack?: readonly PhoneTrackKeyframe[];
};

export const ugcAssets = {
  cryingHook: {
    id: "crying-hook",
    role: "opening-hook",
    placeholderLabel: "REAL EMOTION",
    src: "ugc/source/cryg11.mp4",
    posterSrc: "ugc/posters/cryg11.jpg",
    trimBeforeInFrames: 66,
    durationInFrames: 210,
    focalPoint: [0.5, 0.35],
    transitionOut: "portal",
  },
  humanReveal: {
    id: "human-reveal",
    role: "human-reveal",
    placeholderLabel: "HUMAN REVEAL",
    src: "ugc/source/cryg11.mp4",
    posterSrc: "ugc/posters/cryg11.jpg",
    trimBeforeInFrames: 90,
    durationInFrames: 180,
    focalPoint: [0.5, 0.34],
    transitionIn: "portal",
    transitionOut: "subject-breakout",
    alphaSequencePattern: "masks/human-reveal/frame-{frame}.webp",
  },
  stadium: {
    id: "stadium",
    role: "action",
    placeholderLabel: "LIVE ENERGY",
    src: "ugc/source/montrun1.mp4",
    posterSrc: "ugc/posters/montrun1.jpg",
    trimBeforeInFrames: 8,
    durationInFrames: 195,
    focalPoint: [0.5, 0.38],
  },
  handbag: {
    id: "handbag",
    role: "product",
    placeholderLabel: "PRODUCT DETAIL",
    src: "ugc/source/hermshop4.mp4",
    posterSrc: "ugc/posters/hermshop4.jpg",
    trimBeforeInFrames: 12,
    durationInFrames: 480,
    focalPoint: [0.5, 0.44],
    transitionOut: "object-wipe",
  },
  nightLifestyle: {
    id: "night-lifestyle",
    role: "lifestyle",
    placeholderLabel: "NIGHT LIFESTYLE",
    src: "ugc/source/qwe44.mp4",
    posterSrc: "ugc/posters/qwe44.jpg",
    trimBeforeInFrames: 10,
    durationInFrames: 480,
    focalPoint: [0.5, 0.36],
  },
  pastFuture: {
    id: "past-future",
    role: "micro-story",
    placeholderLabel: "STORY ARC",
    src: "ugc/source/pasfut2.mp4",
    posterSrc: "ugc/posters/pasfut2.jpg",
    trimBeforeInFrames: 52,
    durationInFrames: 540,
    focalPoint: [0.5, 0.4],
    transitionIn: "shared-frame",
    transitionOut: "shared-frame",
  },
  phoneDemo: {
    id: "phone-demo",
    role: "phone-interaction",
    placeholderLabel: "PHONE DEMO",
    src: "ugc/source/guid3.mp4",
    posterSrc: "ugc/posters/guid3.jpg",
    trimBeforeInFrames: 64,
    durationInFrames: 360,
    focalPoint: [0.5, 0.48],
    transitionOut: "phone-morph",
    phoneTrack: [
      {frame: 0, x: 1230, y: 120, width: 410, height: 810, rotate: -6},
      {frame: 84, x: 770, y: 54, width: 1030, height: 970, rotate: 0},
    ],
  },
  coastalLifestyle: {
    id: "coastal-lifestyle",
    role: "lifestyle",
    placeholderLabel: "LIFESTYLE PROOF",
    src: "ugc/source/matuch3.mp4",
    posterSrc: "ugc/posters/matuch3.jpg",
    trimBeforeInFrames: 0,
    durationInFrames: 450,
    focalPoint: [0.5, 0.38],
    transitionIn: "phone-morph",
    transitionOut: "depth-stack",
  },
} as const satisfies Record<string, UGCClipSpec>;

export const SHOWREEL_ASSETS = [
  ugcAssets.cryingHook,
  ugcAssets.stadium,
  ugcAssets.handbag,
  ugcAssets.pastFuture,
  ugcAssets.phoneDemo,
  ugcAssets.coastalLifestyle,
  ugcAssets.nightLifestyle,
] as const;
