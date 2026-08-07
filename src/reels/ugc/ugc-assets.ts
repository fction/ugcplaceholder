export type UGCAssetRole =
  | "opening-hook"
  | "human-reveal"
  | "physical-hook"
  | "first-person-action"
  | "micro-story"
  | "lifestyle"
  | "phone-interaction"
  | "product-payoff"
  | "localization";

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
  readonly language?: "ES" | "IT" | "PT" | "ID" | "EN";
  readonly transitionIn?: TransitionKind;
  readonly transitionOut?: TransitionKind;
  readonly alphaSequencePattern?: string;
  readonly phoneTrack?: readonly PhoneTrackKeyframe[];
};

export const ugcAssets = {
  cryingHook: {
    id: "crying-hook",
    role: "opening-hook",
    placeholderLabel: "EMOTIONAL CLOSE-UP",
    trimBeforeInFrames: 42,
    durationInFrames: 60,
    focalPoint: [0.52, 0.32],
    transitionOut: "portal",
  },
  humanReveal: {
    id: "human-reveal",
    role: "human-reveal",
    placeholderLabel: "SUBJECT BREAKOUT",
    trimBeforeInFrames: 0,
    durationInFrames: 60,
    focalPoint: [0.5, 0.35],
    transitionIn: "portal",
    transitionOut: "subject-breakout",
    alphaSequencePattern: "masks/human-reveal/frame-{frame}.webp",
  },
  stadiumRun: {
    id: "stadium-run",
    role: "first-person-action",
    placeholderLabel: "STADIUM RUN",
    trimBeforeInFrames: 18,
    durationInFrames: 30,
    focalPoint: [0.5, 0.48],
  },
  ballImpact: {
    id: "ball-impact",
    role: "physical-hook",
    placeholderLabel: "BALL TO CAMERA",
    trimBeforeInFrames: 0,
    durationInFrames: 15,
    focalPoint: [0.5, 0.5],
    transitionOut: "object-wipe",
  },
  handWipe: {
    id: "hand-wipe",
    role: "physical-hook",
    placeholderLabel: "HAND / FOREGROUND WIPE",
    trimBeforeInFrames: 0,
    durationInFrames: 30,
    focalPoint: [0.5, 0.5],
    transitionIn: "object-wipe",
  },
  pastFuture: {
    id: "past-future",
    role: "micro-story",
    placeholderLabel: "PAST / FUTURE",
    trimBeforeInFrames: 60,
    durationInFrames: 90,
    focalPoint: [0.5, 0.38],
    transitionIn: "shared-frame",
  },
  notificationTap: {
    id: "notification-tap",
    role: "phone-interaction",
    placeholderLabel: "NOTIFICATION TAP",
    trimBeforeInFrames: 24,
    durationInFrames: 90,
    focalPoint: [0.5, 0.5],
    transitionOut: "phone-morph",
    phoneTrack: [
      {frame: 0, x: 1190, y: 150, width: 410, height: 780, rotate: -8},
      {frame: 60, x: 910, y: 100, width: 620, height: 880, rotate: 0},
    ],
  },
  lifestylePayoff: {
    id: "lifestyle-payoff",
    role: "product-payoff",
    placeholderLabel: "PRODUCT PAYOFF",
    trimBeforeInFrames: 0,
    durationInFrames: 45,
    focalPoint: [0.5, 0.42],
    transitionIn: "phone-morph",
  },
  localizationMaster: {
    id: "localization-master",
    role: "localization",
    placeholderLabel: "MASTER CREATIVE",
    trimBeforeInFrames: 0,
    durationInFrames: 105,
    focalPoint: [0.5, 0.42],
    transitionOut: "depth-stack",
  },
} as const satisfies Record<string, UGCClipSpec>;

export const LOCALIZED_LANGUAGES = ["ES", "IT", "PT", "ID", "EN"] as const;
