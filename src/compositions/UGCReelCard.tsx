import {AbsoluteFill, Freeze, useCurrentFrame} from "remotion";
import {MediaPlane} from "../components/MediaPlane";
import {BrandLockup, CinematicFinish, Eyebrow, SignalField} from "../components/PremiumKit";
import {DisplayText} from "../components/Typography";
import {ease, smooth} from "../lib/motion";
import {ugcAssets} from "../reels/ugc/ugc-assets";
import {COLORS} from "../styles/theme";

export const UGCReelCard = () => {
  const frame = useCurrentFrame();
  const open = ease(frame, [0, 28], [0, 1]);
  const stopOpacity = smooth(frame, [20, 31, 82, 94], [0, 1, 1, 0]);
  const stayOpacity = smooth(frame, [86, 98, 171, 184], [0, 1, 1, 0]);
  const clickOpacity = smooth(frame, [176, 188, 261, 274], [0, 1, 1, 0]);
  const brandOpacity = smooth(frame, [264, 278, 322, 338], [0, 1, 1, 0]);
  const close = ease(frame, [326, 359], [0, 1]);

  const portalWidth = frame < 180 ? ease(open, [0, 1], [280, 720]) : ease(close, [0, 1], [720, 280]);
  const portalLeft = frame < 180 ? ease(open, [0, 1], [1320, 1050]) : ease(close, [0, 1], [1050, 1320]);

  return (
    <AbsoluteFill style={{background: COLORS.black, overflow: "hidden"}}>
      {frame < 12 || frame >= 326 ? <Freeze frame={0}><SignalField intensity={0.52} /></Freeze> : <SignalField intensity={0.52} />}
      {frame < 12 || frame >= 326 ? <Freeze frame={0}>
        <MediaPlane
          asset={ugcAssets.cryingHook}
          visual="face"
          width={portalWidth}
          height={1080}
          mediaScale={1.5}
          style={{left: portalLeft, top: 0, border: 0, borderRadius: 0, zIndex: 10}}
        />
      </Freeze> : <MediaPlane
        asset={frame < 90 ? ugcAssets.cryingHook : frame < 180 ? ugcAssets.pastFuture : frame < 270 ? ugcAssets.phoneDemo : ugcAssets.cryingHook}
        visual="face"
        width={portalWidth}
        height={1080}
        mediaScale={frame >= 180 && frame < 270 ? 1.2 : 1.5}
        mediaFilter={frame >= 180 && frame < 270 ? "saturate(.48) contrast(1.14) brightness(.58) blur(3px)" : "saturate(.82) contrast(1.08) brightness(.86)"}
        style={{left: portalLeft, top: 0, border: 0, borderRadius: 0, zIndex: 10}}
      >
        <div style={{position: "absolute", inset: "0 0 auto", height: 145, background: "linear-gradient(#080808, transparent)", zIndex: 3}} />
      </MediaPlane>}

      <DisplayText color={COLORS.green} style={{left: 72, top: 212, fontSize: 420, letterSpacing: -18, opacity: stopOpacity, zIndex: 20}}>STOP</DisplayText>
      <div style={{position: "absolute", left: 88, top: 220, opacity: stayOpacity, zIndex: 20}}>
        <DisplayText style={{position: "relative", fontSize: 178}}>GIVE THEM</DisplayText>
        <DisplayText color={COLORS.green} style={{position: "relative", fontSize: 178}}>A REASON</DisplayText>
        <DisplayText style={{position: "relative", fontSize: 178}}>TO STAY.</DisplayText>
      </div>
      <DisplayText style={{left: 72, top: 240, fontSize: 360, opacity: clickOpacity, zIndex: 20}}>CLICK</DisplayText>
      <div style={{position: "absolute", left: 90, top: 246, opacity: brandOpacity, zIndex: 22}}>
        <DisplayText style={{position: "relative", fontSize: 124}}>RAW ENOUGH<br />TO TRUST.</DisplayText>
        <DisplayText color={COLORS.green} style={{position: "relative", fontSize: 124, marginTop: 32}}>SHARP ENOUGH<br />TO SELL.</DisplayText>
      </div>
      <BrandLockup style={{left: 90, bottom: 70, zIndex: 28, opacity: brandOpacity}} markSize={74} />
      <Eyebrow accent style={{left: 92, top: 76, zIndex: 30, opacity: open * (1 - close)}}>STOP / STAY / CLICK</Eyebrow>
      {frame < 12 || frame >= 326 ? <Freeze frame={0}><CinematicFinish /></Freeze> : <CinematicFinish />}
    </AbsoluteFill>
  );
};
