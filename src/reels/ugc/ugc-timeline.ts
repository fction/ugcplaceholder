export type UGCSceneId =
  | "people-skip-ads"
  | "dont-skip-people"
  | "stop"
  | "stay"
  | "click"
  | "every-feed"
  | "outro";

export type SceneCue = {
  readonly id: UGCSceneId;
  readonly from: number;
  readonly durationInFrames: number;
};

export const UGC_TIMELINE: readonly SceneCue[] = [
  {id: "people-skip-ads", from: 0, durationInFrames: 75},
  {id: "dont-skip-people", from: 75, durationInFrames: 60},
  {id: "stop", from: 135, durationInFrames: 120},
  {id: "stay", from: 255, durationInFrames: 135},
  {id: "click", from: 390, durationInFrames: 135},
  {id: "every-feed", from: 525, durationInFrames: 105},
  {id: "outro", from: 630, durationInFrames: 90},
] as const;

export const MASTER_DURATION = 720;
export const CARD_DURATION = 360;
