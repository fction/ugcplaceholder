import {AbsoluteFill, useCurrentFrame} from "remotion";
import {MediaPlane} from "../../../components/MediaPlane";
import {GridBackdrop, SceneChrome, TechnicalLabel, SpatialStage} from "../../../components/SpatialStage";
import {DisplayText} from "../../../components/Typography";
import {ease, smooth} from "../../../lib/motion";
import {ugcAssets} from "../ugc-assets";
import {COLORS} from "../../../styles/theme";
import {displayFont} from "../../../styles/fonts";

export const ClickScene = () => {
  const frame = useCurrentFrame();
  const tap = ease(frame, [42, 56], [0, 1]);
  const morph = ease(frame, [72, 112], [0, 1]);
  const wipe = ease(frame, [132, 149], [0, 1]);
  const phoneWidth = 400 + morph * 540;
  const phoneHeight = 790 + morph * 170;

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.black}}>
      <SpatialStage cameraZ={ease(frame, [0, 80, 149], [-80, 150, 420])} cameraX={ease(frame, [0, 149], [-110, 70])} yaw={ease(frame, [0, 149], [-2, 2])}>
        <GridBackdrop opacity={0.12} />
      <MediaPlane
        asset={ugcAssets.lifestylePayoff}
        visual="face"
        width={650}
        height={1080}
        style={{left: 182, top: 0, opacity: 1 - morph * 0.72, transform: "translateZ(-140px)"}}
      />
      <DisplayText
        style={{
          left: 86,
          top: 350,
          fontSize: 300,
          zIndex: 4,
          opacity: smooth(frame, [0, 16, 86, 102], [0, 1, 1, 0]),
          transform: "translateZ(-40px)",
        }}
      >
        CLICK
      </DisplayText>

      <MediaPlane
        asset={ugcAssets.notificationTap}
        visual="phone"
        width={400}
        height={790}
        style={{
          left: ease(frame, [0, 112], [1210, 760]),
          top: ease(frame, [0, 112], [145, 60]),
          width: phoneWidth,
          height: phoneHeight,
          zIndex: 26,
          rotate: `${ease(frame, [0, 112], [-8, 0])}deg`,
          borderRadius: ease(frame, [72, 112], [58, 18]),
          transform: `translateZ(${ease(frame, [0, 112], [140, 310])}px)`,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: "12%",
            right: "12%",
            top: "22%",
            padding: "28px 32px",
            borderRadius: 24,
            background: COLORS.white,
            color: COLORS.black,
            fontFamily: displayFont,
            boxShadow: "0 18px 55px rgba(0,0,0,.35)",
          }}
        >
          <div style={{fontSize: 19, letterSpacing: 2}}>PAYMENT RECEIVED</div>
          <div style={{fontSize: 56, fontWeight: 700, marginTop: 4}}>+ €1,250</div>
          <div style={{fontSize: 18, color: "#555", marginTop: 2}}>Tap to view result</div>
        </div>
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "39%",
            width: 90,
            height: 90,
            border: `5px solid ${COLORS.green}`,
            borderRadius: "50%",
            opacity: 1 - tap,
            scale: 0.4 + tap * 6,
            translate: "-50% -50%",
          }}
        />
      </MediaPlane>

        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 55,
            background: COLORS.black,
            scale: wipe,
            borderRadius: `${(1 - wipe) * 50}%`,
          }}
        />
      </SpatialStage>
      <DisplayText
        color={COLORS.green}
        style={{
          left: 116,
          top: 326,
          width: 830,
          fontSize: 132,
          opacity: ease(frame, [98, 120], [0, 1]) * (1 - wipe),
          zIndex: 68,
        }}
      >
        MAKE THE PRODUCT<br />THE PAYOFF.
      </DisplayText>
      <TechnicalLabel style={{left: 112, bottom: 82}}>TAP / RIPPLE / SHARED SCREEN</TechnicalLabel>
      <SceneChrome index="04" title="Click" detail="Phone to frame / Product payoff" />
    </AbsoluteFill>
  );
};
