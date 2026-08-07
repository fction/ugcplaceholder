import {AbsoluteFill, useCurrentFrame} from "remotion";
import {MediaPlane} from "../../../components/MediaPlane";
import {CinematicFinish, Eyebrow, SignalField} from "../../../components/PremiumKit";
import {DisplayText} from "../../../components/Typography";
import {ease, smooth} from "../../../lib/motion";
import {displayFont} from "../../../styles/fonts";
import {COLORS} from "../../../styles/theme";
import {ugcAssets} from "../ugc-assets";

const stack = [
  {asset: ugcAssets.stadium, label: "HOOK"},
  {asset: ugcAssets.cryingHook, label: "EMOTION"},
  {asset: ugcAssets.pastFuture, label: "STORY"},
  {asset: ugcAssets.handbag, label: "PRODUCT"},
  {asset: ugcAssets.coastalLifestyle, label: "LIFESTYLE"},
] as const;

export const EveryGeoScene = () => {
  const frame = useCurrentFrame();
  const spread = ease(frame, [0, 30], [0.16, 1]);
  const collapse = ease(frame, [78, 104], [0, 1]);
  const active = Math.min(4, Math.floor(frame / 21));

  return (
    <AbsoluteFill style={{background: COLORS.black, overflow: "hidden", perspective: 1500}}>
      <SignalField intensity={0.74} />
      <DisplayText style={{left: 86, top: 280, width: 690, fontSize: 145, zIndex: 32, opacity: smooth(frame, [0, 15], [0, 1]) * (1 - collapse)}}>
        ONE IDEA.<br /><span style={{color: COLORS.green}}>EVERY FEED.</span>
      </DisplayText>
      <Eyebrow accent style={{left: 94, top: 92, zIndex: 34, opacity: 1 - collapse}}>A SYSTEM, NOT A ONE-OFF</Eyebrow>

      {stack.map((item, index) => {
        const offset = index - 2;
        const focus = index === active ? 1 : 0;
        const collapsedX = 1010;
        const expandedX = 1060 + offset * 168;
        return (
          <MediaPlane
            key={item.label}
            asset={item.asset}
            visual="geo"
            active={index === active}
            width={380}
            height={770}
            mediaScale={1.08}
            mediaFilter={focus ? "saturate(.9) contrast(1.08) brightness(.86)" : "saturate(.42) contrast(1.14) brightness(.48)"}
            style={{
              left: ease(collapse, [0, 1], [expandedX * spread + collapsedX * (1 - spread), collapsedX]),
              top: 162 + Math.abs(offset) * 20 * spread - focus * 30,
              zIndex: 12 + index + focus * 12,
              opacity: (0.58 + focus * 0.42) * (1 - collapse * 0.68),
              transform: `translateZ(${offset * 125 * spread + focus * 90 - collapse * 420}px) rotateY(${-offset * 5.5 * spread}deg) scale(${1 + focus * 0.08})`,
              borderColor: focus ? COLORS.green : COLORS.line,
            }}
          >
            <div style={{position: "absolute", left: 18, top: 18, padding: "9px 13px", background: focus ? COLORS.green : "rgba(8,8,8,.78)", color: focus ? COLORS.black : COLORS.white, fontFamily: displayFont, fontSize: 18, fontWeight: 700, letterSpacing: 2.8, zIndex: 5}}>
              {String(index + 1).padStart(2, "0")} / {item.label}
            </div>
          </MediaPlane>
        );
      })}

      <div style={{position: "absolute", left: 94, bottom: 70, zIndex: 42, display: "flex", gap: 38, opacity: 1 - collapse}}>
        {["NATIVE", "MODULAR", "PERFORMANCE-LED"].map((label, index) => (
          <div key={label} style={{fontFamily: displayFont, fontSize: 18, letterSpacing: 3.8, color: index === active % 3 ? COLORS.green : "rgba(242,242,242,.42)"}}>{label}</div>
        ))}
      </div>
      <div style={{position: "absolute", left: 958, top: 500, width: 104, height: 104, borderRadius: "50%", border: `2px solid ${COLORS.green}`, scale: ease(collapse, [0, 1], [0, 4.8]), opacity: collapse, boxShadow: `0 0 60px ${COLORS.green}55`, zIndex: 50}} />
      <CinematicFinish />
    </AbsoluteFill>
  );
};
