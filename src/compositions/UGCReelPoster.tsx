import {AbsoluteFill} from "remotion";
import {MediaPlane} from "../components/MediaPlane";
import {BrandLockup, CinematicFinish, Eyebrow, SignalField} from "../components/PremiumKit";
import {DisplayText} from "../components/Typography";
import {ugcAssets} from "../reels/ugc/ugc-assets";
import {COLORS} from "../styles/theme";

export const UGCReelPoster = () => (
  <AbsoluteFill style={{background: COLORS.black, overflow: "hidden"}}>
    <SignalField intensity={0.62} />
    <DisplayText color={COLORS.green} style={{left: -42, top: 118, fontSize: 548, letterSpacing: -22, opacity: 0.94}}>STOP</DisplayText>
    <MediaPlane
      asset={ugcAssets.cryingHook}
      visual="face"
      active={false}
      width={620}
      height={1080}
      mediaScale={1.48}
      style={{right: 100, top: 0, border: 0, borderRadius: 0, zIndex: 12}}
    >
      <div style={{position: "absolute", inset: 0, background: "linear-gradient(90deg, #090909 0%, transparent 36%), linear-gradient(#090909 0%, transparent 16%)", zIndex: 3}} />
    </MediaPlane>
    <DisplayText style={{left: 94, top: 650, width: 1060, fontSize: 122, zIndex: 22}}>THEY DON'T SKIP<br /><span style={{color: COLORS.green}}>PEOPLE.</span></DisplayText>
    <BrandLockup style={{left: 96, top: 58, zIndex: 26}} markSize={66} />
    <Eyebrow accent style={{left: 100, bottom: 62, zIndex: 26}}>UGC SHOWREEL / STOP · STAY · CLICK</Eyebrow>
    <CinematicFinish />
  </AbsoluteFill>
);
