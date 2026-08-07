import {useCurrentFrame} from "remotion";
import {MediaPlane} from "../../../components/MediaPlane";
import {GridBackdrop, SceneChrome, TechnicalLabel, SpatialStage} from "../../../components/SpatialStage";
import {Crosshair, DisplayText} from "../../../components/Typography";
import {ease, smooth} from "../../../lib/motion";
import {ugcAssets} from "../ugc-assets";
import {COLORS} from "../../../styles/theme";

const labels = ["FIRST FRAME", "EMOTION", "IMPACT", "INTERRUPT"] as const;

export const StopScene = () => {
  const frame = useCurrentFrame();
  const segment = frame < 30 ? 0 : frame < 60 ? 1 : frame < 75 ? 2 : 3;
  const local = segment === 0 ? frame : segment === 1 ? frame - 30 : segment === 2 ? frame - 60 : frame - 75;
  const ballScale = segment === 2 ? ease(local, [0, 14], [0.18, 4.8]) : 0;
  const wipe = segment === 3 ? ease(local, [16, 29], [-500, 2100]) : -500;
  const assets = [ugcAssets.cryingHook, ugcAssets.stadiumRun, ugcAssets.ballImpact, ugcAssets.handWipe] as const;
  const visuals = ["face", "action", "action", "action"] as const;

  return (
    <SpatialStage cameraX={ease(frame, [0, 104], [-280, 340])} cameraZ={ease(frame, [0, 104], [-80, 90])} yaw={ease(frame, [0, 104], [-5, 5])}>
      <GridBackdrop opacity={0.2} />
      <DisplayText
        color={COLORS.green}
        style={{
          left: -30,
          top: 138,
          fontSize: 520,
          letterSpacing: -18,
          zIndex: 2,
          opacity: smooth(frame, [0, 9], [0, 1]),
          transform: `translateZ(${ease(frame, [0, 104], [-140, 40])}px)`,
        }}
      >
        STOP
      </DisplayText>

      <MediaPlane
        asset={assets[segment]}
        visual={visuals[segment]}
        width={470}
        height={840}
        accent={segment === 2 ? COLORS.cyan : COLORS.green}
        style={{
          left: 735 + Math.sin(segment * 1.8) * 180,
          top: 128,
          zIndex: 20,
          rotate: `${segment === 0 ? -5 : segment === 1 ? 4 : segment === 2 ? -2 : 6}deg`,
          scale: ease(local, [0, Math.max(1, segment === 2 ? 14 : 29)], [1.12, 1]),
          transform: `translateZ(${120 + segment * 35}px)`,
        }}
      />

      <div
        style={{
          position: "absolute",
          width: 300,
          height: 300,
          left: 810,
          top: 390,
          borderRadius: "50%",
          background: "radial-gradient(circle at 35% 32%, #eee, #777 45%, #111 72%)",
          boxShadow: "0 0 0 12px rgba(198,255,0,.25)",
          scale: ballScale,
          zIndex: 42,
          opacity: segment === 2 ? 1 : 0,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: wipe,
          top: -160,
          width: 620,
          height: 1420,
          background: COLORS.black,
          rotate: "14deg",
          zIndex: 45,
          opacity: segment === 3 ? 1 : 0,
        }}
      />

      {labels.map((label, i) => (
        <TechnicalLabel key={label} style={{left: 118 + i * 410, bottom: 84}} accent={i === segment}>
          {String(i + 1).padStart(2, "0")} / {label}
        </TechnicalLabel>
      ))}
      <Crosshair size={112} style={{right: 100, top: 92, opacity: 0.7}} />
      <SceneChrome index="02" title="Stop" detail="Four collisions / 105 frames" />
    </SpatialStage>
  );
};
