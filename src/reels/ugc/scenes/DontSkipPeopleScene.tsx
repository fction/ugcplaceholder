import {AbsoluteFill, useCurrentFrame} from "remotion";
import {MediaPlane} from "../../../components/MediaPlane";
import {AttentionPulse, CinematicFinish, Eyebrow, Rule, SignalField} from "../../../components/PremiumKit";
import {DisplayText} from "../../../components/Typography";
import {ease, smooth} from "../../../lib/motion";
import {COLORS} from "../../../styles/theme";
import {ugcAssets} from "../ugc-assets";

export const DontSkipPeopleScene = () => {
  const frame = useCurrentFrame();
  const reveal = ease(frame, [12, 38], [0, 1]);
  const pulse = ease(frame, [23, 45], [0, 1]);

  return (
    <AbsoluteFill style={{background: COLORS.black, overflow: "hidden"}}>
      <SignalField intensity={0.46} />
      <MediaPlane
        asset={ugcAssets.humanReveal}
        visual="face"
        width={960}
        height={1080}
        mediaScale={1.4}
        style={{left: 900, top: 0, border: 0, borderRadius: 0, zIndex: 8, opacity: smooth(frame, [0, 7], [0.65, 1])}}
      >
        <div style={{position: "absolute", inset: 0, background: "linear-gradient(90deg, #080808 0%, rgba(8,8,8,.68) 18%, transparent 58%), linear-gradient(#080808 0%, transparent 18%)"}} />
      </MediaPlane>

      <DisplayText style={{left: 92, top: 212, width: 1040, fontSize: 194, zIndex: 18, opacity: smooth(frame, [0, 10], [0, 1])}}>
        THEY DON'T<br />SKIP
      </DisplayText>
      <DisplayText
        color={COLORS.green}
        style={{left: 90, top: 598, fontSize: 204, zIndex: 28, clipPath: `inset(0 ${(1 - reveal) * 100}% 0 0)`}}
      >
        PEOPLE.
      </DisplayText>

      <MediaPlane
        asset={{...ugcAssets.humanReveal, trimBeforeInFrames: 108}}
        visual="face"
        width={460}
        height={610}
        mediaScale={1.68}
        style={{
          left: ease(frame, [8, 38], [1110, 935]),
          top: ease(frame, [8, 38], [248, 310]),
          zIndex: 24,
          clipPath: `ellipse(${ease(frame, [8, 38], [12, 52])}% ${ease(frame, [8, 38], [8, 48])}% at 50% 50%)`,
          border: 0,
          borderRadius: 0,
          boxShadow: "0 34px 110px rgba(0,0,0,.7)",
        }}
      />
      <AttentionPulse progress={pulse} x={1195} y={490} size={88} />
      <Rule style={{left: 96, top: 158, width: ease(frame, [0, 34], [0, 680])}} />
      <Eyebrow accent style={{left: 96, top: 104}}>THE FIRST 1.5 SECONDS MATTER</Eyebrow>
      <Eyebrow style={{left: 98, bottom: 64}}>REAL FACE / REAL FEELING / ZERO POLISH THEATRE</Eyebrow>
      <CinematicFinish />
    </AbsoluteFill>
  );
};
