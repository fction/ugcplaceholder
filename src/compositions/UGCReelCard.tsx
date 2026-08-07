import {AbsoluteFill, useCurrentFrame} from "remotion";
import {MediaPlane} from "../components/MediaPlane";
import {GridBackdrop, NoiseOverlay, TechnicalLabel, Wordmark} from "../components/SpatialStage";
import {DisplayText} from "../components/Typography";
import {ease, smooth} from "../lib/motion";
import {ugcAssets} from "../reels/ugc/ugc-assets";
import {COLORS} from "../styles/theme";

export const UGCReelCard = () => {
  const frame = useCurrentFrame();
  const phase = frame < 90 ? 0 : frame < 210 ? 1 : frame < 300 ? 2 : 3;
  const local = phase === 0 ? frame : phase === 1 ? frame - 90 : phase === 2 ? frame - 210 : frame - 300;
  const portal = phase === 3 ? ease(local, [0, 59], [0, 1]) : 0;

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.black, overflow: "hidden"}}>
      <GridBackdrop opacity={0.12} />
      {phase === 0 ? (
        <>
          <DisplayText color={COLORS.green} style={{left: 58, top: 175, fontSize: 510, letterSpacing: -18, opacity: smooth(local, [0, 10], [0, 1])}}>
            STOP
          </DisplayText>
          <MediaPlane asset={ugcAssets.cryingHook} visual="face" width={430} height={820} style={{right: 205, top: 132, rotate: "-4deg", zIndex: 8}} />
          <TechnicalLabel style={{left: 92, bottom: 84}} accent>FIRST FRAME / IMPACT</TechnicalLabel>
        </>
      ) : null}
      {phase === 1 ? (
        <>
          <MediaPlane asset={ugcAssets.pastFuture} visual="story" width={430} height={820} style={{left: 240, top: 130, rotate: "-7deg"}} />
          <MediaPlane asset={ugcAssets.pastFuture} visual="story" width={430} height={820} accent={COLORS.cyan} style={{right: 240, top: 130, rotate: "7deg"}} />
          <DisplayText color={COLORS.green} style={{left: 690, top: 305, width: 540, textAlign: "center", fontSize: 130, zIndex: 20}}>
            GIVE THEM<br />A REASON<br />TO STAY.
          </DisplayText>
        </>
      ) : null}
      {phase === 2 ? (
        <>
          <DisplayText style={{left: 92, top: 370, fontSize: 300}}>CLICK</DisplayText>
          <MediaPlane
            asset={ugcAssets.notificationTap}
            visual="phone"
            width={ease(local, [0, 89], [410, 860])}
            height={ease(local, [0, 89], [790, 950])}
            style={{right: ease(local, [0, 89], [230, 520]), top: ease(local, [0, 89], [145, 65]), rotate: `${ease(local, [0, 89], [-8, 0])}deg`, zIndex: 12}}
          />
        </>
      ) : null}
      {phase === 3 ? (
        <>
          <div style={{position: "absolute", inset: 0, background: `radial-gradient(circle at 70% 50%, ${COLORS.green} 0 2%, transparent 2.2% 18%, ${COLORS.line} 18.3% 18.6%, transparent 19%)`, scale: 1 + portal * 4}} />
          <Wordmark style={{position: "absolute", left: 120, top: 120, fontSize: 72, opacity: 1 - portal}} />
          <DisplayText color={COLORS.green} style={{left: 120, top: 290, fontSize: 150, opacity: 1 - portal}}>
            SHARP ENOUGH<br />TO SELL.
          </DisplayText>
          <MediaPlane asset={ugcAssets.cryingHook} visual="face" width={280} height={850} style={{left: 1300, top: 110, opacity: portal, borderRadius: 24}} />
        </>
      ) : null}
      <NoiseOverlay />
    </AbsoluteFill>
  );
};
