import {Audio} from "@remotion/media";
import {AbsoluteFill, Sequence, interpolate, staticFile} from "remotion";
import {ClickScene} from "./scenes/ClickScene";
import {DontSkipPeopleScene} from "./scenes/DontSkipPeopleScene";
import {EveryGeoScene} from "./scenes/EveryGeoScene";
import {OutroScene} from "./scenes/OutroScene";
import {PeopleSkipAdsScene} from "./scenes/PeopleSkipAdsScene";
import {StayScene} from "./scenes/StayScene";
import {StopScene} from "./scenes/StopScene";

export const UGCReel = ({withAudio = true}: {readonly withAudio?: boolean}) => (
  <AbsoluteFill>
    <Sequence name="People skip ads" from={0} durationInFrames={75} premountFor={30}>
      <PeopleSkipAdsScene />
    </Sequence>
    <Sequence name="They don't skip people" from={75} durationInFrames={60} premountFor={30}>
      <DontSkipPeopleScene />
    </Sequence>
    <Sequence name="STOP" from={135} durationInFrames={120} premountFor={30}>
      <StopScene />
    </Sequence>
    <Sequence name="STAY" from={255} durationInFrames={135} premountFor={30}>
      <StayScene />
    </Sequence>
    <Sequence name="CLICK" from={390} durationInFrames={135} premountFor={30}>
      <ClickScene />
    </Sequence>
    <Sequence name="Every feed" from={525} durationInFrames={105} premountFor={30}>
      <EveryGeoScene />
    </Sequence>
    <Sequence name="Outro" from={630} durationInFrames={90} premountFor={45}>
      <OutroScene />
    </Sequence>

    {withAudio ? (
      <>
        <Sequence from={0} durationInFrames={615}>
          <Audio
            src={staticFile("audio/showreel-music.mp3")}
            volume={(frame) => interpolate(frame, [0, 15, 570, 614], [0, 0.58, 0.58, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"})}
          />
        </Sequence>
        <Sequence from={585} durationInFrames={135}>
          <Audio
            src={staticFile("audio/showreel-music.mp3")}
            trimBefore={1200}
            volume={(frame) => interpolate(frame, [0, 30, 110, 134], [0, 0.52, 0.52, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"})}
          />
        </Sequence>
        <Audio src={staticFile("audio/sound-design.wav")} volume={0.72} />
      </>
    ) : null}
  </AbsoluteFill>
);
