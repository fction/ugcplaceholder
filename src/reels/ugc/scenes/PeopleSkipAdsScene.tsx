import {AbsoluteFill, useCurrentFrame} from "remotion";
import {MediaPlane} from "../../../components/MediaPlane";
import {GridBackdrop, SceneChrome, TechnicalLabel, SpatialStage} from "../../../components/SpatialStage";
import {DisplayText} from "../../../components/Typography";
import {ease, smooth} from "../../../lib/motion";
import {ugcAssets} from "../ugc-assets";
import {COLORS} from "../../../styles/theme";

export const PeopleSkipAdsScene = () => {
  const frame = useCurrentFrame();
  const cameraZ = ease(frame, [0, 59], [-180, 380]);
  const mediaWidth = ease(frame, [44, 59], [300, 1240]);
  const mediaHeight = ease(frame, [44, 59], [870, 1080]);
  const textFade = smooth(frame, [40, 58], [1, 0]);

  return (
    <SpatialStage cameraZ={cameraZ} cameraX={ease(frame, [0, 59], [-80, 40])} yaw={ease(frame, [0, 59], [-4, 0])}>
      <GridBackdrop opacity={0.15} />
      <MediaPlane
        asset={ugcAssets.cryingHook}
        visual="face"
        width={300}
        height={870}
        style={{
          left: ease(frame, [0, 59], [1320, 540]),
          top: ease(frame, [0, 59], [108, 0]),
          width: mediaWidth,
          height: mediaHeight,
          borderRadius: ease(frame, [44, 59], [24, 0]),
          transform: `translateZ(${ease(frame, [0, 59], [-120, 80])}px)`,
        }}
      />

      <DisplayText
        style={{
          left: ease(frame, [0, 34], [74, 116]),
          top: 178,
          fontSize: 238,
          opacity: textFade,
          transform: `translateZ(${ease(frame, [0, 40], [260, 26])}px)`,
        }}
      >
        PEOPLE
      </DisplayText>
      <DisplayText
        style={{
          left: ease(frame, [0, 34], [186, 116]),
          top: 400,
          fontSize: 250,
          opacity: textFade,
          transform: `translateZ(${ease(frame, [0, 40], [40, 26])}px)`,
        }}
      >
        SKIP
      </DisplayText>
      <DisplayText
        style={{
          left: ease(frame, [0, 34], [305, 116]),
          top: 624,
          fontSize: 252,
          opacity: textFade,
          transform: `translateZ(${ease(frame, [0, 40], [-160, 26])}px)`,
        }}
      >
        ADS.
      </DisplayText>

      <TechnicalLabel style={{left: 122, bottom: 80, opacity: textFade}} accent>
        SCROLL INTERRUPT / FRAME 001
      </TechnicalLabel>
      <SceneChrome index="00" title="People skip ads." detail="Camera through type / Portal" />
      <AbsoluteFill
        style={{
          border: `1px solid ${COLORS.line}`,
          opacity: smooth(frame, [0, 10], [0, 1]) * textFade,
          transform: "scale(.92)",
        }}
      />
    </SpatialStage>
  );
};
