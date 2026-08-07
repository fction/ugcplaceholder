import {AbsoluteFill, useCurrentFrame} from "remotion";
import {MediaPlane} from "../../../components/MediaPlane";
import {CinematicFinish, DataTicks, Eyebrow, SignalField} from "../../../components/PremiumKit";
import {DisplayText} from "../../../components/Typography";
import {ease, smooth} from "../../../lib/motion";
import {COLORS} from "../../../styles/theme";
import {ugcAssets} from "../ugc-assets";

export const PeopleSkipAdsScene = () => {
  const frame = useCurrentFrame();
  const portal = ease(frame, [0, 74], [0, 1]);
  const exit = smooth(frame, [55, 74], [1, 0]);

  return (
    <AbsoluteFill style={{background: COLORS.black, overflow: "hidden"}}>
      <SignalField intensity={0.62} />
      <MediaPlane
        asset={ugcAssets.cryingHook}
        visual="face"
        width={ease(frame, [0, 52, 74], [280, 360, 900])}
        height={1080}
        mediaScale={ease(frame, [0, 74], [1.52, 1.34])}
        style={{
          left: ease(frame, [0, 52, 74], [1320, 1220, 930]),
          top: 0,
          zIndex: 8,
          borderRadius: ease(frame, [0, 60, 74], [0, 10, 0]),
          border: 0,
          boxShadow: `-80px 0 180px rgba(0,0,0,${0.52 - portal * 0.2})`,
        }}
      >
        <div style={{position: "absolute", inset: "0 0 auto", height: 135, background: "linear-gradient(#080808 18%, transparent)", zIndex: 3}} />
      </MediaPlane>

      <div style={{position: "absolute", left: 92, top: 132, zIndex: 20, opacity: exit}}>
        {[
          {word: "PEOPLE", start: 0, x: 0},
          {word: "SKIP", start: 5, x: 84},
          {word: "ADS.", start: 10, x: 176},
        ].map((line) => (
          <div key={line.word} style={{height: 238, overflow: "hidden"}}>
            <DisplayText
              style={{
                position: "relative",
                left: line.x,
                top: ease(frame, [line.start, line.start + 14], [245, 0]),
                fontSize: 252,
                letterSpacing: -10,
                whiteSpace: "nowrap",
              }}
            >
              {line.word}
            </DisplayText>
          </div>
        ))}
      </div>

      <div
        style={{
          position: "absolute",
          left: ease(frame, [18, 58], [1050, 1300]),
          top: 98,
          width: 3,
          height: 880,
          background: COLORS.green,
          boxShadow: `0 0 34px ${COLORS.green}`,
          zIndex: 21,
          opacity: smooth(frame, [8, 16, 54, 67], [0, 1, 1, 0]),
        }}
      />
      <Eyebrow style={{left: 94, top: 62, opacity: smooth(frame, [8, 18], [0, 1])}}>UGC SHOWREEL / 2026</Eyebrow>
      <Eyebrow accent style={{left: 96, bottom: 65, opacity: exit}}>HUMANS BREAK THE PATTERN</Eyebrow>
      <DataTicks />
      <CinematicFinish />
    </AbsoluteFill>
  );
};
