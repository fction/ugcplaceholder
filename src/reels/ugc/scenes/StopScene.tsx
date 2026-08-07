import {AbsoluteFill, useCurrentFrame} from "remotion";
import {MediaPlane} from "../../../components/MediaPlane";
import {CinematicFinish, CutFlash, Eyebrow, ProgressRail, SignalField} from "../../../components/PremiumKit";
import {DisplayText} from "../../../components/Typography";
import {ease, smooth} from "../../../lib/motion";
import {COLORS} from "../../../styles/theme";
import {displayFont} from "../../../styles/fonts";
import {ugcAssets} from "../ugc-assets";

const cuts = [
  {asset: ugcAssets.stadium, label: "LIVE ENERGY", code: "01"},
  {asset: ugcAssets.handbag, label: "PRODUCT DESIRE", code: "02"},
  {asset: ugcAssets.nightLifestyle, label: "NATIVE PRESENCE", code: "03"},
  {asset: ugcAssets.coastalLifestyle, label: "ASPIRATION", code: "04"},
] as const;

export const StopScene = () => {
  const frame = useCurrentFrame();
  const segment = Math.min(3, Math.floor(frame / 30));
  const local = frame - segment * 30;
  const cut = cuts[segment];
  const entry = ease(local, [0, 12], [0, 1]);
  const finalWipe = ease(frame, [108, 119], [0, 1]);

  return (
    <AbsoluteFill style={{background: COLORS.black, overflow: "hidden"}}>
      <SignalField intensity={0.48} />
      <MediaPlane
        key={`bg-${segment}`}
        asset={cut.asset}
        visual="action"
        width={1920}
        height={1080}
        mediaScale={1.45 + local * 0.0025}
        mediaFilter="saturate(.62) contrast(1.16) brightness(.32) blur(13px)"
        style={{left: 0, top: 0, border: 0, borderRadius: 0, opacity: entry, boxShadow: "none"}}
      />
      <DisplayText
        color={COLORS.green}
        style={{left: -36, top: 138, fontSize: 536, letterSpacing: -22, zIndex: 7, opacity: 0.88}}
      >
        STOP
      </DisplayText>
      <MediaPlane
        key={`hero-${segment}`}
        asset={cut.asset}
        visual="action"
        width={620}
        height={980}
        mediaScale={1.08 + (1 - entry) * 0.16}
        style={{
          left: ease(local, [0, 15], [1290 + (segment % 2) * 120, 1120]),
          top: 50,
          zIndex: 15,
          rotate: `${ease(local, [0, 18], [segment % 2 ? 4 : -4, segment % 2 ? 1.5 : -1.5])}deg`,
          borderRadius: 18,
          opacity: entry,
        }}
      >
        <div style={{position: "absolute", left: 0, right: 0, top: 0, height: 142, background: "linear-gradient(#090909 5%, transparent)", zIndex: 3}} />
      </MediaPlane>

      <div style={{position: "absolute", left: 118, top: 736, zIndex: 22, opacity: smooth(local, [5, 13], [0, 1])}}>
        <div style={{fontFamily: displayFont, fontSize: 22, fontWeight: 600, letterSpacing: 6, color: COLORS.green}}>{cut.code} / 04</div>
        <div style={{fontFamily: displayFont, fontSize: 54, fontWeight: 700, letterSpacing: -1, color: COLORS.white, marginTop: 8}}>{cut.label}</div>
      </div>
      <Eyebrow style={{left: 102, top: 74}}>BUILT FOR THE FIRST FRAME</Eyebrow>
      <ProgressRail frame={frame} duration={120} label="STOP THE SCROLL" />
      {[30, 60, 90].map((at) => <CutFlash key={at} frame={frame} at={at - 1} duration={4} color={at === 60 ? COLORS.cyan : COLORS.white} />)}

      <div
        style={{
          position: "absolute",
          left: ease(finalWipe, [0, 1], [1920, -260]),
          top: -180,
          width: 680,
          height: 1480,
          rotate: "12deg",
          background: COLORS.black,
          zIndex: 78,
          boxShadow: "-70px 0 120px rgba(198,255,0,.15)",
        }}
      />
      <CinematicFinish />
    </AbsoluteFill>
  );
};
