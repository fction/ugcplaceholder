import {Audio} from "@remotion/media";
import {AbsoluteFill, Sequence, staticFile} from "remotion";
import {ClickScene} from "./scenes/ClickScene";
import {DontSkipPeopleScene} from "./scenes/DontSkipPeopleScene";
import {EveryGeoScene} from "./scenes/EveryGeoScene";
import {OutroScene} from "./scenes/OutroScene";
import {PeopleSkipAdsScene} from "./scenes/PeopleSkipAdsScene";
import {StayScene} from "./scenes/StayScene";
import {StopScene} from "./scenes/StopScene";

export const UGCReel = ({withAudio = true}: {readonly withAudio?: boolean}) => (
  <AbsoluteFill>
    <Sequence name="People skip ads" from={0} durationInFrames={60}>
      <PeopleSkipAdsScene />
    </Sequence>
    <Sequence name="They don't skip people" from={60} durationInFrames={60}>
      <DontSkipPeopleScene />
    </Sequence>
    <Sequence name="STOP" from={120} durationInFrames={105}>
      <StopScene />
    </Sequence>
    <Sequence name="STAY" from={225} durationInFrames={150}>
      <StayScene />
    </Sequence>
    <Sequence name="CLICK" from={375} durationInFrames={150}>
      <ClickScene />
    </Sequence>
    <Sequence name="Every geo" from={525} durationInFrames={105}>
      <EveryGeoScene />
    </Sequence>
    <Sequence name="Outro" from={630} durationInFrames={90}>
      <OutroScene />
    </Sequence>
    {withAudio ? <Audio src={staticFile("audio/review-beat.wav")} volume={0.42} /> : null}
  </AbsoluteFill>
);
