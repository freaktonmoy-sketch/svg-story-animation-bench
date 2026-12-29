import React from "react";
import { blink } from "./helpers";

// Reusable drawing parts in the storybook style with seamless audio-driven lipsync!
export const Face: React.FC<{
  f: number;
  seed: number;
  size?: number;
  gap?: number;
  look?: [number, number];
  open?: number;
  mood?: "smile" | "happy" | "o" | "sad" | "none";
  ink?: string;
  talk?: number; // 0..1 audio-driven speech energy envelope
}> = ({ f, seed, size = 9, gap = 34, look = [0, 0], open, mood = "smile", ink = "#2b1d18", talk = 0 }) => {
  const o = open ?? blink(f, seed);
  const t = Math.max(0, Math.min(1, talk));
  const isTalking = t >= 0.08;

  // Natural vowel-width modulation synced to frame so consecutive syllables look fluid & human
  const widthMod = 1 + 0.14 * Math.sin(f * 0.55 + seed * 1.9);
  const mY = size * 1.98;
  const rx = size * (0.52 + 0.42 * t) * widthMod;
  const ry = size * (0.14 + 0.72 * t);
  const mouthLift = isTalking ? (mood === "sad" ? size * 0.12 : 0) : 0;
  const tongueH = Math.max(0, (t - 0.32) / 0.68);
  const innerBg = "#4a1b1f";
  const tongueColor = "#d96c78";

  return (
    <g>
      {[-1, 1].map((side) => (
        <g key={side} transform={`translate(${(side * gap) / 2} 0)`}>
          {o > 0.08 ? (
            <g transform={`scale(1 ${o})`}>
              <ellipse rx={size} ry={size * 1.15} fill={ink} />
              <circle cx={size * 0.35 + look[0] * size * 0.25} cy={-size * 0.4 + look[1] * size * 0.25} r={size * 0.33} fill="#fff" />
            </g>
          ) : (
            <path d={`M ${-size},0 Q 0,${size * 0.7} ${size},0`} stroke={ink} strokeWidth={size * 0.35} fill="none" strokeLinecap="round" />
          )}
        </g>
      ))}
      <ellipse cx={-gap * 0.85} cy={size * 1.6} rx={size * 0.9} ry={size * 0.5} fill="#ff8fa3" opacity={0.55} />
      <ellipse cx={gap * 0.85} cy={size * 1.6} rx={size * 0.9} ry={size * 0.5} fill="#ff8fa3" opacity={0.55} />

      {isTalking ? (
        <g transform={`translate(0 ${mY + mouthLift})`}>
          {/* Outer articulated lip silhouette */}
          <ellipse cx={0} cy={0} rx={rx} ry={ry} fill={innerBg} stroke={ink} strokeWidth={size * 0.22} />
          {/* Subtle crisp upper teeth strip when speaking clearly */}
          {t > 0.2 && (
            <rect
              x={-rx * 0.62}
              y={-ry * 0.82}
              width={rx * 1.24}
              height={Math.max(size * 0.16, ry * 0.32)}
              rx={size * 0.08}
              fill="#fff7eb"
              opacity={Math.min(0.9, (t - 0.16) * 2.2)}
            />
          )}
          {/* Warm soft tongue curve inside fuller open vowels */}
          {tongueH > 0.05 && (
            <ellipse
              cx={0}
              cy={ry * 0.54}
              rx={rx * 0.55}
              ry={ry * 0.42 * tongueH}
              fill={tongueColor}
              opacity={0.9}
            />
          )}
        </g>
      ) : (
        <>
          {mood === "smile" && <path d={`M ${-size * 0.8},${size * 1.7} Q 0,${size * 2.6} ${size * 0.8},${size * 1.7}`} stroke={ink} strokeWidth={size * 0.3} fill="none" strokeLinecap="round" />}
          {mood === "happy" && <path d={`M ${-size},${size * 1.6} Q 0,${size * 3.2} ${size},${size * 1.6} Z`} fill={ink} />}
          {mood === "o" && <ellipse cx={0} cy={size * 2} rx={size * 0.45} ry={size * 0.6} fill={ink} />}
          {mood === "sad" && <path d={`M ${-size * 0.8},${size * 2.3} Q 0,${size * 1.5} ${size * 0.8},${size * 2.3}`} stroke={ink} strokeWidth={size * 0.3} fill="none" strokeLinecap="round" />}
          {mood === "none" && <line x1={-size * 0.55} y1={size * 1.98} x2={size * 0.55} y2={size * 1.98} stroke={ink} strokeWidth={size * 0.28} strokeLinecap="round" />}
        </>
      )}
    </g>
  );
};

// Shared gradients. Put <StoryDefs /> once inside the film's <svg>.
export const StoryDefs: React.FC = () => (
  <defs>
    <radialGradient id="glowWarm"><stop offset="0" stopColor="#ffc861" stopOpacity="0.75" /><stop offset="0.35" stopColor="#ff9a2a" stopOpacity="0.28" /><stop offset="1" stopColor="#ff7a00" stopOpacity="0" /></radialGradient>
    <radialGradient id="glowCool"><stop offset="0" stopColor="#dff3ff" stopOpacity="0.6" /><stop offset="1" stopColor="#dff3ff" stopOpacity="0" /></radialGradient>
    <radialGradient id="vignette" cx="0.5" cy="0.5" r="0.75"><stop offset="0.6" stopColor="#05081c" stopOpacity="0" /><stop offset="1" stopColor="#05081c" stopOpacity="0.5" /></radialGradient>
    <linearGradient id="subScrim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#070a22" stopOpacity="0" /><stop offset="1" stopColor="#070a22" stopOpacity="0.6" /></linearGradient>
  </defs>
);

// A soft glow (light source). Screen-blended so it brightens whatever is underneath.
export const Glow: React.FC<{ x: number; y: number; r: number; warm?: boolean; opacity?: number }> = ({ x, y, r, warm = true, opacity = 1 }) => (
  <circle cx={x} cy={y} r={r} fill={warm ? "url(#glowWarm)" : "url(#glowCool)"} opacity={opacity} style={{ mixBlendMode: "screen" }} />
);
