import {AbsoluteFill, Freeze, useCurrentFrame} from "remotion";
import {MediaPlane} from "../../../components/MediaPlane";
import {BrandLockup, CinematicFinish, DataTicks, Eyebrow, SignalField} from "../../../components/PremiumKit";
import {TunnelOutro3D} from "../../../components/TunnelOutro3D";
import {DisplayText} from "../../../components/Typography";
import {ease, smooth} from "../../../lib/motion";
import {COLORS} from "../../../styles/theme";
import {ugcAssets} from "../ugc-assets";

export const OutroScene = () => {
  const frame = useCurrentFrame();
  const trust = smooth(frame, [0, 5, 21, 29], [0, 1, 1, 0]);
  const sell = smooth(frame, [25, 33, 50, 58], [0, 1, 1, 0]);
  const logo = smooth(frame, [52, 60, 70, 77], [0, 1, 1, 0]);
  const portal = ease(frame, [72, 89], [0, 1]);

  return (
    <AbsoluteFill style={{background: COLORS.black, overflow: "hidden"}}>
      <TunnelOutro3D />
      <AbsoluteFill style={{background: "radial-gradient(circle at center, transparent 0 24%, rgba(0,0,0,.4) 68%, rgba(0,0,0,.86))", zIndex: 8}} />
      <DisplayText style={{left: 342, top: 270, width: 1236, textAlign: "center", fontSize: 176, zIndex: 20, opacity: trust, scale: ease(frame, [0, 29], [0.94, 1.035])}}>
        RAW ENOUGH<br />TO TRUST.
      </DisplayText>
      <DisplayText color={COLORS.green} style={{left: 330, top: 270, width: 1260, textAlign: "center", fontSize: 176, zIndex: 21, opacity: sell, scale: ease(frame, [25, 58], [0.94, 1.035])}}>
        SHARP ENOUGH<br />TO SELL.
      </DisplayText>
      <BrandLockup style={{left: 690, top: 425, zIndex: 24, opacity: logo}} markSize={118} />
      <Eyebrow accent style={{left: 842, top: 570, zIndex: 24, opacity: logo}}>UGC / PERFORMANCE / 2026</Eyebrow>

      <AbsoluteFill style={{zIndex: 30, background: COLORS.black, opacity: smooth(frame, [73, 86], [0, 1])}} />
      <AbsoluteFill style={{zIndex: 31, opacity: portal}}>
        <Freeze frame={0}>
          <SignalField intensity={0.62} />
        </Freeze>
      </AbsoluteFill>
      <Freeze frame={0}>
        <MediaPlane
          asset={ugcAssets.cryingHook}
          visual="face"
          width={ease(frame, [72, 89], [28, 280])}
          height={ease(frame, [72, 89], [28, 1080])}
          mediaScale={1.52}
          style={{
            left: ease(frame, [72, 89], [946, 1320]),
            top: ease(frame, [72, 89], [526, 0]),
            zIndex: 34,
            borderRadius: ease(frame, [72, 89], [999, 0]),
            border: 0,
            boxShadow: `0 0 ${ease(frame, [72, 82, 89], [20, 80, 0])}px ${COLORS.green}55`,
            opacity: portal,
          }}
        >
          <div style={{position: "absolute", inset: "0 0 auto", height: 135, background: "linear-gradient(#080808 18%, transparent)", zIndex: 3}} />
        </MediaPlane>
      </Freeze>
      <Eyebrow accent style={{left: 96, bottom: 65, zIndex: 36, opacity: portal}}>HUMANS BREAK THE PATTERN</Eyebrow>
      <Freeze frame={0}><DataTicks opacity={1} /></Freeze>
      <AbsoluteFill style={{zIndex: 90, opacity: 1 - portal}}><CinematicFinish /></AbsoluteFill>
      <AbsoluteFill style={{zIndex: 90, opacity: portal}}><Freeze frame={0}><CinematicFinish /></Freeze></AbsoluteFill>
    </AbsoluteFill>
  );
};
