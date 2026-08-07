import {useCurrentFrame} from "remotion";
import {MediaPlane, SubjectBreakout} from "../../../components/MediaPlane";
import {GridBackdrop, SceneChrome, TechnicalLabel, SpatialStage} from "../../../components/SpatialStage";
import {DisplayText} from "../../../components/Typography";
import {ease, smooth} from "../../../lib/motion";
import {ugcAssets} from "../ugc-assets";
import {COLORS} from "../../../styles/theme";

export const DontSkipPeopleScene = () => {
  const frame = useCurrentFrame();
  const breakout = ease(frame, [26, 48], [0, 1]);
  const mediaScale = ease(frame, [0, 18], [1.5, 1]);

  return (
    <SpatialStage cameraZ={ease(frame, [0, 59], [140, -40])} cameraX={ease(frame, [0, 59], [80, -60])} yaw={ease(frame, [0, 59], [0, -3])}>
      <GridBackdrop opacity={0.12} />
      <MediaPlane
        asset={ugcAssets.humanReveal}
        visual="face"
        width={780}
        height={1080}
        style={{
          left: 866,
          top: 0,
          scale: mediaScale,
          borderRadius: ease(frame, [0, 18], [0, 28]),
          transform: "translateZ(-80px)",
        }}
      />

      <DisplayText
        style={{
          left: 100,
          top: 220,
          width: 980,
          fontSize: 188,
          zIndex: 15,
          opacity: smooth(frame, [0, 8], [0, 1]),
          transform: `translateZ(${ease(frame, [0, 30], [120, 30])}px)`,
        }}
      >
        THEY DON’T<br />SKIP
      </DisplayText>
      <DisplayText
        color={COLORS.green}
        style={{
          left: 98,
          top: 598,
          fontSize: 192,
          zIndex: 4,
          opacity: ease(frame, [26, 42], [0, 1]),
          transform: "translateZ(-20px)",
        }}
      >
        PEOPLE.
      </DisplayText>
      <SubjectBreakout progress={breakout} style={{left: 980, top: 86, zIndex: 28}} />
      <TechnicalLabel style={{left: 111, bottom: 92}}>ONE CUTOUT / ONE HUMAN MOMENT</TechnicalLabel>
      <SceneChrome index="01" title="They don’t skip people." detail="Subject breakout / Human-first" />
    </SpatialStage>
  );
};
