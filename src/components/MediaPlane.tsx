import type {CSSProperties, ReactNode} from "react";
import {Video} from "@remotion/media";
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from "remotion";
import type {UGCClipSpec} from "../reels/ugc/ugc-assets";
import {COLORS} from "../styles/theme";
import {displayFont} from "../styles/fonts";

export type PlaceholderVisual = "face" | "action" | "story" | "phone" | "geo";

const PlaceholderArtwork = ({
  visual,
  accent,
  label,
}: {
  readonly visual: PlaceholderVisual;
  readonly accent: string;
  readonly label: string;
}) => {
  const frame = useCurrentFrame();
  const drift = Math.sin(frame * 0.09) * 12;
  const pulse = 1 + Math.sin(frame * 0.14) * 0.025;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 24%, ${accent}35, transparent 40%), linear-gradient(155deg, #25292d, #090a0a 72%)`,
        overflow: "hidden",
      }}
    >
      <svg width="100%" height="100%" viewBox="0 0 600 1066" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={`body-${label}`} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#74797c" />
            <stop offset="1" stopColor="#17191a" />
          </linearGradient>
        </defs>
        {visual === "face" || visual === "story" ? (
          <g transform={`translate(${drift} 0) scale(${pulse})`}>
            <ellipse cx="330" cy="338" rx="178" ry="226" fill={`url(#body-${label})`} />
            <path d="M120 1066 C130 720 238 600 338 600 C470 600 560 760 586 1066Z" fill="#3b3e40" />
            <path d="M218 342 Q266 312 310 340" stroke="#0a0a0a" strokeWidth="18" fill="none" />
            <path d="M353 340 Q405 306 448 341" stroke="#0a0a0a" strokeWidth="18" fill="none" />
            <circle cx="270" cy="353" r="14" fill={accent} opacity="0.78" />
            <circle cx="401" cy="350" r="14" fill={accent} opacity="0.78" />
            <path d="M278 484 Q345 528 412 476" stroke="#111" strokeWidth="16" fill="none" />
            {visual === "story" ? <path d="M170 540 Q338 650 500 530" stroke={accent} strokeWidth="5" fill="none" opacity="0.8" /> : null}
          </g>
        ) : null}
        {visual === "action" ? (
          <g transform={`translate(${drift * 2} 0)`}>
            <circle cx="385" cy="215" r="82" fill="#b4b8b8" />
            <path d="M350 300 L290 590 L130 780" stroke="#d8d9d7" strokeWidth="96" strokeLinecap="round" />
            <path d="M312 430 L520 560" stroke="#95999b" strokeWidth="80" strokeLinecap="round" />
            <path d="M298 580 L410 930" stroke="#606568" strokeWidth="92" strokeLinecap="round" />
            <path d="M285 590 L112 944" stroke="#74797c" strokeWidth="92" strokeLinecap="round" />
          </g>
        ) : null}
        {visual === "phone" ? (
          <g transform={`translate(0 ${drift})`}>
            <rect x="118" y="96" width="364" height="836" rx="72" fill="#050505" stroke="#777" strokeWidth="10" />
            <rect x="140" y="145" width="320" height="728" rx="48" fill="#181b1d" />
            <rect x="180" y="280" width="240" height="138" rx="28" fill="#f2f2f2" />
            <rect x="204" y="315" width="152" height="18" rx="9" fill="#202225" />
            <rect x="204" y="348" width="188" height="12" rx="6" fill={accent} />
          </g>
        ) : null}
        {visual === "geo" ? (
          <g opacity="0.86">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <rect key={i} x={82 + i * 74} y={160 + i * 66} width="130" height="540" rx="22" fill="none" stroke={i === 0 ? accent : "#868b8d"} strokeWidth="7" />
            ))}
          </g>
        ) : null}
      </svg>
      <div
        style={{
          position: "absolute",
          left: 28,
          right: 28,
          bottom: 26,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          color: COLORS.white,
          fontFamily: displayFont,
          fontSize: 18,
          letterSpacing: 2,
        }}
      >
        <span>{label}</span>
        <span style={{color: accent}}>PLACEHOLDER</span>
      </div>
    </AbsoluteFill>
  );
};

export const MediaPlane = ({
  asset,
  visual,
  width = 540,
  height = 960,
  active = true,
  accent = COLORS.green,
  objectFit = "cover",
  mediaScale = 1,
  mediaFilter = "saturate(.82) contrast(1.08) brightness(.86)",
  overlay = true,
  captionSafe = true,
  style,
  children,
}: {
  readonly asset: UGCClipSpec;
  readonly visual: PlaceholderVisual;
  readonly width?: number;
  readonly height?: number;
  readonly active?: boolean;
  readonly accent?: string;
  readonly objectFit?: "cover" | "contain" | "fill" | "none" | "scale-down";
  readonly mediaScale?: number;
  readonly mediaFilter?: string;
  readonly overlay?: boolean;
  readonly captionSafe?: boolean;
  readonly style?: CSSProperties;
  readonly children?: ReactNode;
}) => (
  <div
    style={{
      position: "absolute",
      width,
      height,
      overflow: "hidden",
      borderRadius: 26,
      border: `1px solid ${COLORS.line}`,
      boxShadow: "0 32px 120px rgba(0,0,0,.58), inset 0 0 0 1px rgba(255,255,255,.035)",
      backgroundColor: COLORS.blackSoft,
      ...style,
    }}
  >
    {asset.src && active ? (
      <Video
        src={staticFile(asset.src)}
        trimBefore={asset.trimBeforeInFrames}
        durationInFrames={asset.durationInFrames}
        playbackRate={asset.playbackRate ?? 1}
        loop
        muted
        objectFit={objectFit}
        style={{
          width: "100%",
          height: "100%",
          objectPosition: `${asset.focalPoint[0] * 100}% ${asset.focalPoint[1] * 100}%`,
          transform: `scale(${mediaScale})`,
          filter: mediaFilter,
        }}
      />
    ) : asset.posterSrc ? (
      <Img
        src={staticFile(asset.posterSrc)}
        style={{
          width: "100%",
          height: "100%",
          objectFit,
          objectPosition: `${asset.focalPoint[0] * 100}% ${asset.focalPoint[1] * 100}%`,
          transform: `scale(${mediaScale})`,
          filter: mediaFilter,
        }}
      />
    ) : (
      <PlaceholderArtwork visual={visual} accent={accent} label={asset.placeholderLabel} />
    )}
    {overlay ? (
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background:
            "linear-gradient(180deg, rgba(5,5,5,.08), transparent 42%, rgba(5,5,5,.46)), radial-gradient(circle at 50% 38%, transparent 38%, rgba(0,0,0,.28) 100%)",
          mixBlendMode: "multiply",
        }}
      />
    ) : null}
    {captionSafe ? (
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          zIndex: 2,
          background:
            "linear-gradient(180deg, #070707 0%, #070707 25%, transparent 33%, transparent 64%, #070707 72%, #070707 100%)",
        }}
      />
    ) : null}
    {children}
  </div>
);

export const SubjectBreakout = ({
  progress,
  style,
}: {
  readonly progress: number;
  readonly style?: CSSProperties;
}) => (
  <svg
    viewBox="0 0 560 980"
    style={{
      position: "absolute",
      width: 560,
      height: 980,
      filter: "drop-shadow(0 30px 50px rgba(0,0,0,.55))",
      ...style,
    }}
  >
    <g opacity={progress} transform={`translate(${(1 - progress) * 80} 0)`}>
      <ellipse cx="292" cy="250" rx="142" ry="178" fill="#b5b8b8" />
      <path d="M74 980 C86 602 188 475 300 475 C424 475 514 620 546 980Z" fill="#777c7d" />
      <path d="M176 248 Q230 218 276 247" stroke="#151616" strokeWidth="16" fill="none" />
      <path d="M310 247 Q364 215 409 248" stroke="#151616" strokeWidth="16" fill="none" />
      <circle cx="230" cy="263" r="11" fill={COLORS.green} />
      <circle cx="364" cy="261" r="11" fill={COLORS.green} />
    </g>
  </svg>
);
