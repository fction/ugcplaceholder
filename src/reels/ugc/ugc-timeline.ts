export type UGCSceneId =
  | "people-skip-ads"
  | "dont-skip-people"
  | "stop"
  | "stay"
  | "click"
  | "every-geo"
  | "outro";

export type SceneCue = {
  readonly id: UGCSceneId;
  readonly from: number;
  readonly durationInFrames: number;
  readonly beatStart: number;
  readonly beatCount: number;
};

export const UGC_TIMELINE: readonly SceneCue[] = [
  {id: "people-skip-ads", from: 0, durationInFrames: 60, beatStart: 0, beatCount: 4},
  {id: "dont-skip-people", from: 60, durationInFrames: 60, beatStart: 4, beatCount: 4},
  {id: "stop", from: 120, durationInFrames: 105, beatStart: 8, beatCount: 7},
  {id: "stay", from: 225, durationInFrames: 150, beatStart: 15, beatCount: 10},
  {id: "click", from: 375, durationInFrames: 150, beatStart: 25, beatCount: 10},
  {id: "every-geo", from: 525, durationInFrames: 105, beatStart: 35, beatCount: 7},
  {id: "outro", from: 630, durationInFrames: 90, beatStart: 42, beatCount: 6},
] as const;

export const MASTER_DURATION = 720;
export const CARD_DURATION = 360;
export const FRAMES_PER_BEAT = 15;
