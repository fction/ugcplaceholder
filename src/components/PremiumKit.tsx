import type {CSSProperties, ReactNode} from "react";
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from "remotion";
import {ease, smooth} from "../lib/motion";
import {displayFont, serifFont} from "../styles/fonts";
import {COLORS} from "../styles/theme";

export const SignalField = ({intensity = 1}: {readonly intensity?: number}) => {
  const frame = useCurrentFrame();
  const sweep = ((frame * 13) % 2300) - 180;
  const glowX = 24 + Math.sin(frame * 0.025) * 11;
  const glowY = 52 + Math.cos(frame * 0.019) * 10;

  return (
    <AbsoluteFill style={{overflow: "hidden", background: COLORS.black}}>
      <AbsoluteFill
        style={{
          opacity: 0.62 * intensity,
          background: `radial-gradient(circle at ${glowX}% ${glowY}%, rgba(0,240,255,.13), transparent 27%), radial-gradient(circle at 78% 44%, rgba(198,255,0,.08), transparent 32%), linear-gradient(118deg, #090b0c, #050505 58%, #0b0d0c)`,
        }}
      />
      <AbsoluteFill
        style={{
          opacity: 0.22 * intensity,
          backgroundImage:
            "linear-gradient(rgba(242,242,242,.075) 1px, transparent 1px), linear-gradient(90deg, rgba(242,242,242,.055) 1px, transparent 1px)",
          backgroundSize: "120px 120px",
          maskImage: "radial-gradient(ellipse at center, black, transparent 78%)",
          transform: `perspective(900px) rotateX(66deg) scale(1.65) translateY(${185 + Math.sin(frame * 0.02) * 10}px)`,
          transformOrigin: "50% 72%",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: sweep,
          top: -200,
          width: 240,
          height: 1500,
          rotate: "17deg",
          background: "linear-gradient(90deg, transparent, rgba(0,240,255,.08), transparent)",
          filter: "blur(24px)",
          opacity: 0.8 * intensity,
        }}
      />
    </AbsoluteFill>
  );
};

export const CinematicFinish = ({strength = 1}: {readonly strength?: number}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        zIndex: 90,
        pointerEvents: "none",
        boxShadow: `inset 0 0 ${210 * strength}px rgba(0,0,0,.84)`,
        backgroundImage: `repeating-linear-gradient(0deg, rgba(255,255,255,.015) 0 1px, transparent 1px 4px), radial-gradient(circle at ${(frame * 31) % 100}% ${(frame * 47) % 100}%, rgba(255,255,255,.025) 0 1px, transparent 1.5px)`,
        backgroundSize: "100% 4px, 11px 11px",
        mixBlendMode: "screen",
        opacity: 0.54,
      }}
    />
  );
};

export const Eyebrow = ({
  children,
  style,
  accent = false,
}: {
  readonly children: ReactNode;
  readonly style?: CSSProperties;
  readonly accent?: boolean;
}) => (
  <div
    style={{
      position: "absolute",
      fontFamily: displayFont,
      fontSize: 20,
      fontWeight: 600,
      letterSpacing: 5.5,
      textTransform: "uppercase",
      color: accent ? COLORS.green : "rgba(242,242,242,.64)",
      ...style,
    }}
  >
    {children}
  </div>
);

export const Rule = ({style}: {readonly style?: CSSProperties}) => (
  <div style={{position: "absolute", height: 1, background: "rgba(242,242,242,.2)", ...style}} />
);

export const CutFlash = ({
  frame,
  at,
  color = COLORS.white,
  duration = 4,
}: {
  readonly frame: number;
  readonly at: number;
  readonly color?: string;
  readonly duration?: number;
}) => {
  const opacity = smooth(frame, [at, at + 1, at + duration], [0, 0.58, 0]);
  return <AbsoluteFill style={{zIndex: 80, pointerEvents: "none", background: color, opacity}} />;
};

export const DataTicks = ({opacity = 1}: {readonly opacity?: number}) => {
  const frame = useCurrentFrame();
  return (
    <>
      {Array.from({length: 17}, (_, index) => (
        <div
          key={index}
          style={{
            position: "absolute",
            zIndex: 70,
            left: 72 + index * 111,
            top: index % 3 === 0 ? 54 : 61,
            width: index % 3 === 0 ? 2 : 1,
            height: index % 3 === 0 ? 22 : 10,
            background: index === Math.floor((frame / 4) % 17) ? COLORS.green : "rgba(242,242,242,.28)",
            opacity,
          }}
        />
      ))}
    </>
  );
};

export const BrandLockup = ({
  style,
  markSize = 72,
  light = true,
}: {
  readonly style?: CSSProperties;
  readonly markSize?: number;
  readonly light?: boolean;
}) => (
  <div style={{position: "absolute", display: "flex", alignItems: "center", gap: markSize * 0.2, ...style}}>
    <Img src={staticFile("brand/bottomtxt-mark.png")} style={{width: markSize, height: markSize, objectFit: "contain"}} />
    <div
      style={{
        fontFamily: serifFont,
        color: light ? COLORS.white : COLORS.black,
        fontSize: markSize * 0.63,
        lineHeight: 1,
        letterSpacing: -1.8,
      }}
    >
      BOTTOMTXT
    </div>
  </div>
);

export const AttentionPulse = ({
  progress,
  x,
  y,
  size = 180,
  color = COLORS.green,
}: {
  readonly progress: number;
  readonly x: number;
  readonly y: number;
  readonly size?: number;
  readonly color?: string;
}) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: size,
      height: size,
      translate: "-50% -50%",
      borderRadius: "50%",
      border: `2px solid ${color}`,
      scale: 0.18 + progress * 2.3,
      opacity: (1 - progress) * 0.9,
      boxShadow: `0 0 45px ${color}55, inset 0 0 30px ${color}22`,
      zIndex: 55,
      pointerEvents: "none",
    }}
  />
);

export const ProgressRail = ({
  frame,
  duration,
  label,
}: {
  readonly frame: number;
  readonly duration: number;
  readonly label: string;
}) => (
  <div style={{position: "absolute", left: 76, right: 76, bottom: 48, height: 18, zIndex: 70}}>
    <div style={{position: "absolute", left: 0, right: 0, top: 8, height: 1, background: "rgba(242,242,242,.16)"}} />
    <div style={{position: "absolute", left: 0, top: 7, height: 3, width: `${(frame / Math.max(1, duration - 1)) * 100}%`, background: COLORS.green}} />
    <div style={{position: "absolute", right: 0, bottom: 18, fontFamily: displayFont, color: "rgba(242,242,242,.55)", fontSize: 16, letterSpacing: 4}}>{label}</div>
  </div>
);

export const revealY = (frame: number, start: number, end: number) => ease(frame, [start, end], [115, 0]);
