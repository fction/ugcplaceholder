import {AbsoluteFill, useCurrentFrame} from "remotion";
import {MediaPlane} from "../../../components/MediaPlane";
import {CinematicFinish, Eyebrow, ProgressRail, Rule, SignalField} from "../../../components/PremiumKit";
import {DisplayText} from "../../../components/Typography";
import {ease, smooth} from "../../../lib/motion";
import {COLORS} from "../../../styles/theme";
import {displayFont} from "../../../styles/fonts";
import {ugcAssets} from "../ugc-assets";

const beats = ["OPEN LOOP", "HUMAN TENSION", "PAYOFF"] as const;

export const StayScene = () => {
  const frame = useCurrentFrame();
  const split = ease(frame, [24, 56], [0, 1]);
  const depth = ease(frame, [94, 134], [0, 1]);
  const beatIndex = frame < 42 ? 0 : frame < 88 ? 1 : 2;

  return (
    <AbsoluteFill style={{background: COLORS.black, overflow: "hidden", perspective: 1500}}>
      <SignalField intensity={0.64} />
      <DisplayText
        color="rgba(242,242,242,.075)"
        style={{left: 84, top: 100, fontSize: 520, letterSpacing: -18, zIndex: 1, transform: `translateX(${-depth * 130}px)`}}
      >
        STAY
      </DisplayText>

      {[3, 2, 1].map((echo) => (
        <MediaPlane
          key={echo}
          asset={echo === 1 ? ugcAssets.handbag : echo === 2 ? ugcAssets.coastalLifestyle : ugcAssets.cryingHook}
          visual="story"
          active={false}
          width={450}
          height={800}
          style={{
            left: 832 + echo * 58 * depth,
            top: 142 + echo * 16 * depth,
            opacity: depth * (0.22 / echo),
            transform: `translateZ(${-echo * 170}px) rotateY(${-echo * 2.5}deg)`,
            zIndex: 3,
          }}
        />
      ))}

      <MediaPlane
        asset={ugcAssets.pastFuture}
        visual="story"
        width={ease(frame, [24, 56], [610, 510])}
        height={930}
        mediaScale={1.32}
        style={{
          left: ease(frame, [24, 56], [655, 250]),
          top: 78,
          zIndex: 15,
          borderRadius: 18,
          transform: `translateZ(${120 - depth * 90}px) rotateY(${split * 5}deg)`,
        }}
      >
        <div style={{position: "absolute", inset: "0 0 auto", height: 165, background: "linear-gradient(#090909 12%, transparent)", zIndex: 4}} />
      </MediaPlane>
      <MediaPlane
        asset={{...ugcAssets.pastFuture, trimBeforeInFrames: 322}}
        visual="story"
        width={510}
        height={930}
        mediaScale={1.32}
        style={{
          left: 1180,
          top: 78,
          zIndex: 14,
          borderRadius: 18,
          opacity: split,
          transform: `translateZ(${105 - depth * 110}px) rotateY(${-split * 5}deg)`,
        }}
      >
        <div style={{position: "absolute", inset: "0 0 auto", height: 165, background: "linear-gradient(#090909 12%, transparent)", zIndex: 4}} />
      </MediaPlane>

      <div style={{position: "absolute", left: 752, top: 290, width: 420, zIndex: 30, opacity: smooth(frame, [12, 28], [0, 1]) * (1 - depth * 0.45)}}>
        <DisplayText color={COLORS.green} style={{position: "relative", fontSize: 112, textAlign: "center", letterSpacing: -5}}>
          GIVE THEM<br />A REASON<br />TO STAY.
        </DisplayText>
      </div>

      <div style={{position: "absolute", left: 96, top: 100, zIndex: 32}}>
        <Eyebrow accent style={{position: "relative"}}>RETENTION IS A STORY</Eyebrow>
        <Rule style={{position: "relative", width: 300, marginTop: 26}} />
      </div>
      <div style={{position: "absolute", left: 96, bottom: 106, zIndex: 32, display: "flex", gap: 30}}>
        {beats.map((beat, index) => (
          <div key={beat} style={{fontFamily: displayFont, fontSize: 18, letterSpacing: 3.5, color: index === beatIndex ? COLORS.green : "rgba(242,242,242,.34)"}}>
            {String(index + 1).padStart(2, "0")} {beat}
          </div>
        ))}
      </div>
      <ProgressRail frame={frame} duration={135} label="KEEP THEM WATCHING" />
      <CinematicFinish />
    </AbsoluteFill>
  );
};
