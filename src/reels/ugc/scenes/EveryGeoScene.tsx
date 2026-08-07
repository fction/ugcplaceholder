import {AbsoluteFill, useCurrentFrame} from "remotion";
import {MediaPlane} from "../../../components/MediaPlane";
import {GridBackdrop, SceneChrome, TechnicalLabel, SpatialStage} from "../../../components/SpatialStage";
import {DisplayText} from "../../../components/Typography";
import {ease, smooth} from "../../../lib/motion";
import {LOCALIZED_LANGUAGES, ugcAssets} from "../ugc-assets";
import {COLORS} from "../../../styles/theme";
import {displayFont} from "../../../styles/fonts";

export const EveryGeoScene = () => {
  const frame = useCurrentFrame();
  const spread = ease(frame, [8, 34, 78, 103], [0, 1, 1, 0]);
  const pass = ease(frame, [26, 82], [-250, 300]);

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.black}}>
      <SpatialStage cameraX={pass} cameraZ={ease(frame, [0, 104], [260, -40])} yaw={ease(frame, [0, 104], [-7, 6])}>
        <GridBackdrop opacity={0.18} />
      {LOCALIZED_LANGUAGES.map((language, index) => {
        const offset = index - 2;
        return (
          <MediaPlane
            key={language}
            asset={{...ugcAssets.localizationMaster, language, placeholderLabel: `${language} LOCALIZATION`}}
            visual="geo"
            active={index === 2}
            width={355}
            height={760}
            accent={index === 2 ? COLORS.green : COLORS.cyan}
            style={{
              left: 786 + offset * 175 * spread,
              top: 164 + Math.abs(offset) * 20 * spread,
              zIndex: 18 - Math.abs(offset),
              opacity: 1 - Math.abs(offset) * 0.08 * spread,
              transform: `translateZ(${offset * 170 * spread}px) rotateY(${-offset * 7 * spread}deg)`,
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 20,
                top: 18,
                padding: "8px 12px",
                background: index === 2 ? COLORS.green : "rgba(10,10,10,.72)",
                color: index === 2 ? COLORS.black : COLORS.white,
                fontFamily: displayFont,
                fontSize: 28,
                fontWeight: 700,
              }}
            >
              {language}
            </div>
          </MediaPlane>
        );
      })}
      </SpatialStage>
      <DisplayText
        style={{
          left: 92,
          top: 284,
          width: 650,
          fontSize: 142,
          opacity: smooth(frame, [0, 18], [0, 1]),
          zIndex: 68,
        }}
      >
        ONE IDEA.<br />
        <span style={{color: COLORS.green}}>EVERY GEO.</span>
      </DisplayText>
      <TechnicalLabel style={{left: 104, bottom: 86}}>LOCALIZED WITHOUT LOSING THE HOOK</TechnicalLabel>
      <SceneChrome index="05" title="Every geo" detail="Depth stack / Five languages" />
    </AbsoluteFill>
  );
};
