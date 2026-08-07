import {AbsoluteFill, useCurrentFrame} from "remotion";
import {MediaPlane} from "../../../components/MediaPlane";
import {AttentionPulse, CinematicFinish, Eyebrow, ProgressRail, SignalField} from "../../../components/PremiumKit";
import {DisplayText} from "../../../components/Typography";
import {ease, smooth} from "../../../lib/motion";
import {displayFont} from "../../../styles/fonts";
import {COLORS} from "../../../styles/theme";
import {ugcAssets} from "../ugc-assets";

export const ClickScene = () => {
  const frame = useCurrentFrame();
  const tap = ease(frame, [36, 55], [0, 1]);
  const morph = ease(frame, [62, 102], [0, 1]);
  const payoff = ease(frame, [92, 124], [0, 1]);

  return (
    <AbsoluteFill style={{background: COLORS.black, overflow: "hidden"}}>
      <SignalField intensity={0.56} />
      <DisplayText style={{left: 70, top: 292, fontSize: 308, zIndex: 4, opacity: smooth(frame, [0, 13, 78, 95], [0, 1, 1, 0])}}>
        CLICK
      </DisplayText>
      <Eyebrow accent style={{left: 92, top: 90}}>ATTENTION BECOMES ACTION</Eyebrow>

      <MediaPlane
        asset={ugcAssets.phoneDemo}
        visual="phone"
        width={ease(frame, [62, 102], [430, 1040])}
        height={ease(frame, [62, 102], [850, 1040])}
        mediaScale={1.08}
        mediaFilter="saturate(.48) contrast(1.14) brightness(.58) blur(3px)"
        style={{
          left: ease(frame, [0, 102], [1260, 790]),
          top: ease(frame, [0, 102], [112, 20]),
          zIndex: 20,
          rotate: `${ease(frame, [0, 102], [-6, 0])}deg`,
          borderRadius: ease(frame, [62, 102], [54, 16]),
          opacity: 1 - payoff,
          border: `1px solid rgba(242,242,242,${0.12 + morph * 0.1})`,
        }}
      >
        <div style={{position: "absolute", left: 28, right: 28, top: 28, height: 122, borderRadius: 24, background: "rgba(8,9,9,.86)", backdropFilter: "blur(20px)", border: "1px solid rgba(242,242,242,.16)", zIndex: 5, padding: "23px 28px", boxSizing: "border-box"}}>
          <div style={{fontFamily: displayFont, color: COLORS.white, fontSize: 17, letterSpacing: 3.6}}>CONTENT SIGNAL</div>
          <div style={{fontFamily: displayFont, color: COLORS.green, fontSize: 34, fontWeight: 700, marginTop: 4}}>VIEW PRODUCT →</div>
        </div>
      </MediaPlane>
      <AttentionPulse progress={tap} x={1458 - morph * 230} y={420 - morph * 60} size={96} color={COLORS.cyan} />

      <MediaPlane
        asset={ugcAssets.handbag}
        visual="story"
        width={ease(frame, [92, 124], [640, 1180])}
        height={ease(frame, [92, 124], [850, 1080])}
        mediaScale={ease(frame, [92, 134], [1.28, 1.06])}
        style={{
          left: ease(frame, [92, 124], [1040, 700]),
          top: ease(frame, [92, 124], [115, 0]),
          zIndex: 23,
          opacity: payoff,
          borderRadius: ease(frame, [92, 124], [40, 0]),
          border: 0,
        }}
      >
        <div style={{position: "absolute", inset: "0 0 auto", height: 160, background: "linear-gradient(#090909, transparent)", zIndex: 4}} />
      </MediaPlane>

      <div style={{position: "absolute", left: 96, top: 610, width: 650, zIndex: 32, opacity: smooth(frame, [94, 111], [0, 1])}}>
        <DisplayText color={COLORS.green} style={{position: "relative", fontSize: 102, lineHeight: 0.87}}>
          MAKE THE<br />PRODUCT<br />THE PAYOFF.
        </DisplayText>
      </div>
      <div style={{position: "absolute", left: 94, top: 185, zIndex: 32, opacity: 1 - payoff}}>
        <div style={{fontFamily: displayFont, color: "rgba(242,242,242,.5)", fontSize: 18, letterSpacing: 4}}>TAP</div>
        <div style={{height: 1, width: 320, background: "rgba(242,242,242,.18)", margin: "14px 0"}} />
        <div style={{fontFamily: displayFont, color: COLORS.white, fontSize: 32, fontWeight: 600}}>CLEAR. TACTILE. INEVITABLE.</div>
      </div>
      <ProgressRail frame={frame} duration={135} label="DRIVE THE NEXT MOVE" />
      <CinematicFinish />
    </AbsoluteFill>
  );
};
