import {Composition, Folder, Still} from "remotion";
import {UGCReelCard} from "./compositions/UGCReelCard";
import {UGCReelMaster} from "./compositions/UGCReelMaster";
import {UGCReelPoster} from "./compositions/UGCReelPoster";
import {ClickScene} from "./reels/ugc/scenes/ClickScene";
import {DontSkipPeopleScene} from "./reels/ugc/scenes/DontSkipPeopleScene";
import {EveryGeoScene} from "./reels/ugc/scenes/EveryGeoScene";
import {OutroScene} from "./reels/ugc/scenes/OutroScene";
import {PeopleSkipAdsScene} from "./reels/ugc/scenes/PeopleSkipAdsScene";
import {StayScene} from "./reels/ugc/scenes/StayScene";
import {StopScene} from "./reels/ugc/scenes/StopScene";

export const RemotionRoot = () => (
  <>
    <Folder name="UGC-Deliverables">
      <Composition id="UGCReelMaster" component={UGCReelMaster} durationInFrames={720} fps={30} width={1920} height={1080} />
      <Composition id="UGCReelCard" component={UGCReelCard} durationInFrames={360} fps={30} width={1920} height={1080} />
      <Still id="UGCReelPoster" component={UGCReelPoster} width={1920} height={1080} />
    </Folder>
    <Folder name="UGC-Scene-Previews">
      <Composition id="UGCScene-PeopleSkipAds" component={PeopleSkipAdsScene} durationInFrames={75} fps={30} width={1920} height={1080} />
      <Composition id="UGCScene-DontSkipPeople" component={DontSkipPeopleScene} durationInFrames={60} fps={30} width={1920} height={1080} />
      <Composition id="UGCScene-Stop" component={StopScene} durationInFrames={120} fps={30} width={1920} height={1080} />
      <Composition id="UGCScene-Stay" component={StayScene} durationInFrames={135} fps={30} width={1920} height={1080} />
      <Composition id="UGCScene-Click" component={ClickScene} durationInFrames={135} fps={30} width={1920} height={1080} />
      <Composition id="UGCScene-EveryGeo" component={EveryGeoScene} durationInFrames={105} fps={30} width={1920} height={1080} />
      <Composition id="UGCScene-Outro" component={OutroScene} durationInFrames={90} fps={30} width={1920} height={1080} />
    </Folder>
  </>
);
