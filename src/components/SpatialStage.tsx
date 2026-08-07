import type {CSSProperties, ReactNode} from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";
import {COLORS} from "../styles/theme";
import {displayFont, serifFont} from "../styles/fonts";

type SpatialStageProps = {
  readonly children: ReactNode;
  readonly cameraX?: number;
  readonly cameraY?: number;
  readonly cameraZ?: number;
  readonly yaw?: number;
  readonly pitch?: number;
  readonly perspective?: number;
  readonly background?: string;
};

export const SpatialStage = ({
  children,
  cameraX = 0,
  cameraY = 0,
  cameraZ = 0,
  yaw = 0,
  pitch = 0,
  perspective = 1500,
  background = COLORS.black,
}: SpatialStageProps) => {
  const frame = useCurrentFrame();
  const microX = Math.sin(frame * 0.63) * 2.4;
  const microY = Math.cos(frame * 0.47) * 1.8;

  return (
    <AbsoluteFill style={{background, overflow: "hidden", perspective}}>
      <AbsoluteFill
        style={{
          transformStyle: "preserve-3d",
          transform: `translate3d(${-cameraX + microX}px, ${-cameraY + microY}px, ${cameraZ}px) rotateX(${-pitch}deg) rotateY(${-yaw}deg)`,
        }}
      >
        {children}
      </AbsoluteFill>
      <NoiseOverlay />
    </AbsoluteFill>
  );
};

export const GridBackdrop = ({opacity = 0.3}: {readonly opacity?: number}) => (
  <AbsoluteFill
    style={{
      opacity,
      backgroundImage: `linear-gradient(${COLORS.line} 1px, transparent 1px), linear-gradient(90deg, ${COLORS.line} 1px, transparent 1px)`,
      backgroundSize: "120px 120px",
      maskImage: "linear-gradient(to bottom, transparent, black 25%, black 75%, transparent)",
    }}
  />
);

export const SceneChrome = ({
  index,
  title,
  detail,
}: {
  readonly index: string;
  readonly title: string;
  readonly detail: string;
}) => (
  <>
    <div
      style={{
        position: "absolute",
        left: 64,
        top: 48,
        zIndex: 70,
        display: "flex",
        gap: 18,
        alignItems: "baseline",
        color: COLORS.white,
        fontFamily: displayFont,
        textTransform: "uppercase",
        letterSpacing: 1.4,
      }}
    >
      <span style={{color: COLORS.green, fontSize: 24, fontWeight: 700}}>{index}</span>
      <span style={{fontSize: 24, fontWeight: 600}}>{title}</span>
    </div>
    <div
      style={{
        position: "absolute",
        right: 64,
        bottom: 46,
        zIndex: 70,
        color: COLORS.whiteDim,
        fontFamily: displayFont,
        fontSize: 18,
        fontWeight: 500,
        letterSpacing: 2.6,
        textTransform: "uppercase",
      }}
    >
      {detail}
    </div>
  </>
);

export const TechnicalLabel = ({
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
      zIndex: 60,
      color: accent ? COLORS.green : COLORS.whiteDim,
      fontFamily: displayFont,
      fontSize: 20,
      fontWeight: 600,
      letterSpacing: 2.2,
      textTransform: "uppercase",
      ...style,
    }}
  >
    {children}
  </div>
);

export const Wordmark = ({style}: {readonly style?: CSSProperties}) => (
  <div
    style={{
      fontFamily: serifFont,
      color: COLORS.white,
      fontSize: 34,
      letterSpacing: -1,
      ...style,
    }}
  >
    BOTTOMTXT
  </div>
);

export const NoiseOverlay = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        zIndex: 100,
        opacity: 0.18,
        backgroundImage: `radial-gradient(circle at ${(frame * 37) % 100}% ${(frame * 61) % 100}%, rgba(255,255,255,.13) 0 1px, transparent 1.4px), repeating-linear-gradient(0deg, rgba(255,255,255,.025) 0 1px, transparent 1px 4px)`,
        backgroundSize: "9px 9px, 100% 4px",
        mixBlendMode: "screen",
      }}
    />
  );
};
