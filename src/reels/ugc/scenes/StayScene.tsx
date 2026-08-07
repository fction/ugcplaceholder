import {useCurrentFrame} from "remotion";
import {MediaPlane} from "../../../components/MediaPlane";
import {GridBackdrop, SceneChrome, TechnicalLabel, SpatialStage} from "../../../components/SpatialStage";
import {DisplayText} from "../../../components/Typography";
import {ease, smooth} from "../../../lib/motion";
import {ugcAssets} from "../ugc-assets";
import {COLORS} from "../../../styles/theme";

export const StayScene = () => {
  const frame = useCurrentFrame();
  const split = ease(frame, [34, 74], [0, 1]);
  const storyPhase = frame < 45 ? "QUESTION" : frame < 90 ? "ANSWER" : frame < 120 ? "REALIZATION" : "LAUGH";
  const freezePulse = frame >= 92 && frame <= 98 ? 1.035 : 1;

  return (
    <SpatialStage cameraZ={ease(frame, [0, 30, 149], [180, 40, -80])} cameraX={ease(frame, [0, 149], [0, 60])} yaw={ease(frame, [0, 149], [0, 2.5])}>
      <GridBackdrop opacity={0.1} />
      {[2, 1].map((echo) => (
        <MediaPlane
          key={echo}
          asset={ugcAssets.pastFuture}
          visual="story"
          active={false}
          width={450}
          height={800}
          style={{
            left: 735 - echo * 38,
            top: 142 + echo * 18,
            opacity: ease(frame, [76, 112], [0, 0.18 / echo]),
            transform: `translateZ(${-160 - echo * 130}px)`,
          }}
        />
      ))}

      <MediaPlane
        asset={ugcAssets.pastFuture}
        visual="story"
        width={ease(frame, [34, 74], [520, 430])}
        height={820}
        style={{
          left: ease(frame, [34, 74], [700, 264]),
          top: 130,
          zIndex: 18,
          rotate: `${-split * 7}deg`,
          scale: freezePulse,
          transform: `translateZ(${90 + split * 45}px) rotateY(${split * 12}deg)`,
        }}
      />
      <MediaPlane
        asset={ugcAssets.pastFuture}
        visual="story"
        width={430}
        height={820}
        accent={COLORS.cyan}
        style={{
          left: 1224,
          top: 130,
          zIndex: 18,
          opacity: split,
          rotate: `${split * 7}deg`,
          transform: `translateZ(${90 + split * 45}px) rotateY(${-split * 12}deg)`,
        }}
      />

      <DisplayText
        style={{
          left: 690,
          top: 282,
          width: 560,
          textAlign: "center",
          fontSize: 126,
          color: COLORS.green,
          zIndex: 8,
          opacity: smooth(frame, [18, 42], [0, 1]),
          transform: "translateZ(-30px)",
        }}
      >
        GIVE THEM<br />A REASON<br />TO STAY.
      </DisplayText>
      <TechnicalLabel style={{left: 866, bottom: 78}} accent>
        {storyPhase}
      </TechnicalLabel>
      <TechnicalLabel style={{left: 110, bottom: 82}}>FREEZE 06F / DEPTH ECHO 02</TechnicalLabel>
      <SceneChrome index="03" title="Stay" detail="Shared frame / Micro-story" />
    </SpatialStage>
  );
};
