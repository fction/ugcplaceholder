import {AbsoluteFill, useCurrentFrame} from "remotion";
import {MediaPlane} from "../../../components/MediaPlane";
import {TunnelOutro3D} from "../../../components/TunnelOutro3D";
import {SceneChrome, TechnicalLabel, Wordmark} from "../../../components/SpatialStage";
import {DisplayText} from "../../../components/Typography";
import {ease, smooth} from "../../../lib/motion";
import {ugcAssets} from "../ugc-assets";
import {COLORS} from "../../../styles/theme";

export const OutroScene = () => {
  const frame = useCurrentFrame();
  const trustOpacity = smooth(frame, [0, 6, 22, 30], [0, 1, 1, 0]);
  const sellOpacity = smooth(frame, [25, 34, 50, 60], [0, 1, 1, 0]);
  const logoOpacity = smooth(frame, [54, 63, 73, 79], [0, 1, 1, 0]);
  const portal = ease(frame, [72, 89], [0, 1]);

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.black, overflow: "hidden"}}>
      <TunnelOutro3D />
      <DisplayText
        style={{
          left: 430,
          top: 276,
          width: 1060,
          textAlign: "center",
          fontSize: 180,
          opacity: trustOpacity,
          zIndex: 20,
          scale: ease(frame, [0, 30], [0.9, 1.05]),
        }}
      >
        RAW ENOUGH<br />TO TRUST.
      </DisplayText>
      <DisplayText
        color={COLORS.green}
        style={{
          left: 406,
          top: 276,
          width: 1108,
          textAlign: "center",
          fontSize: 180,
          opacity: sellOpacity,
          zIndex: 21,
          scale: ease(frame, [25, 60], [0.9, 1.04]),
        }}
      >
        SHARP ENOUGH<br />TO SELL.
      </DisplayText>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 410,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
          opacity: logoOpacity,
          zIndex: 22,
        }}
      >
        <Wordmark style={{fontSize: 96}} />
        <TechnicalLabel style={{position: "relative", left: 0, bottom: 0}} accent>
          UGC / 2026
        </TechnicalLabel>
      </div>

      <div
        style={{
          position: "absolute",
          left: ease(frame, [72, 89], [1260, 1314]),
          top: ease(frame, [72, 89], [472, 98]),
          width: ease(frame, [72, 89], [20, 290]),
          height: ease(frame, [72, 89], [20, 872]),
          borderRadius: ease(frame, [72, 89], [999, 24]),
          boxShadow: `0 0 0 ${ease(frame, [72, 89], [2, 14])}px ${COLORS.green}`,
          overflow: "hidden",
          zIndex: 30,
          opacity: portal,
        }}
      >
        <MediaPlane asset={ugcAssets.cryingHook} visual="face" width={290} height={872} style={{left: 0, top: 0, border: 0, borderRadius: 0}} />
      </div>
      <SceneChrome index="06" title="Outro" detail="Three.js tunnel / Loop portal" />
    </AbsoluteFill>
  );
};
