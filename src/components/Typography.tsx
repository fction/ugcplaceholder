import type {CSSProperties, ReactNode} from "react";
import {COLORS} from "../styles/theme";
import {displayFont, serifFont} from "../styles/fonts";

export const DisplayText = ({
  children,
  style,
  color = COLORS.white,
}: {
  readonly children: ReactNode;
  readonly style?: CSSProperties;
  readonly color?: string;
}) => (
  <div
    style={{
      position: "absolute",
      fontFamily: displayFont,
      fontWeight: 900,
      textTransform: "uppercase",
      letterSpacing: -5,
      lineHeight: 0.82,
      color,
      ...style,
    }}
  >
    {children}
  </div>
);

export const SerifAccent = ({children, style}: {readonly children: ReactNode; readonly style?: CSSProperties}) => (
  <div style={{fontFamily: serifFont, color: COLORS.white, ...style}}>{children}</div>
);

export const Crosshair = ({
  size = 120,
  style,
}: {
  readonly size?: number;
  readonly style?: CSSProperties;
}) => (
  <div
    style={{
      position: "absolute",
      width: size,
      height: size,
      border: `1px solid ${COLORS.whiteDim}`,
      borderRadius: "50%",
      ...style,
    }}
  >
    <div style={{position: "absolute", left: "50%", top: -14, bottom: -14, width: 1, background: COLORS.whiteDim}} />
    <div style={{position: "absolute", top: "50%", left: -14, right: -14, height: 1, background: COLORS.whiteDim}} />
    <div
      style={{
        position: "absolute",
        width: size * 0.18,
        height: size * 0.18,
        left: "41%",
        top: "41%",
        background: COLORS.green,
        borderRadius: "50%",
      }}
    />
  </div>
);
