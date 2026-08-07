import {AbsoluteFill} from "remotion";
import {MediaPlane} from "../components/MediaPlane";
import {GridBackdrop, NoiseOverlay, TechnicalLabel, Wordmark} from "../components/SpatialStage";
import {DisplayText} from "../components/Typography";
import {ugcAssets} from "../reels/ugc/ugc-assets";
import {COLORS} from "../styles/theme";

export const UGCReelPoster = () => (
  <AbsoluteFill style={{backgroundColor: COLORS.black, overflow: "hidden"}}>
    <GridBackdrop opacity={0.16} />
    <DisplayText color={COLORS.green} style={{left: -18, top: 122, fontSize: 540, letterSpacing: -18}}>
      STOP
    </DisplayText>
    <MediaPlane asset={ugcAssets.cryingHook} visual="face" width={530} height={940} style={{right: 180, top: 70, rotate: "-3deg", zIndex: 12}} />
    <DisplayText style={{left: 102, top: 650, width: 960, fontSize: 120, zIndex: 20}}>
      THEY DON’T SKIP<br />PEOPLE.
    </DisplayText>
    <Wordmark style={{position: "absolute", left: 106, top: 78, fontSize: 44, zIndex: 22}} />
    <TechnicalLabel style={{left: 110, bottom: 68}} accent>UGC SHOWREEL / STOP · STAY · CLICK</TechnicalLabel>
    <NoiseOverlay />
  </AbsoluteFill>
);
