import React from "react";
import { loadFont } from "@remotion/google-fonts/HindSiliguri";
import { ramp } from "./helpers";

// Burned-in Bangla storybook subtitles using Hind Siliguri (crisp Bengali glyph shaping).
const { fontFamily } = loadFont("normal", { weights: ["500", "600"] });

export const Subtitles: React.FC<{ f: number; subs: [number, number, string][]; width: number; height: number }> = ({
  f,
  subs,
  width,
  height,
}) => {
  const s = subs.find(([a, b]) => f >= a && f < b);
  if (!s) return null;
  const o = Math.min(ramp(f, s[0], s[0] + 7), 1 - ramp(f, s[1] - 7, s[1]));
  const size = Math.round(0.036 * height);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: height * 0.055,
        display: "flex",
        justifyContent: "center",
        opacity: o,
        paddingLeft: width * 0.06,
        paddingRight: width * 0.06,
      }}
    >
      <div
        style={{
          fontFamily,
          fontWeight: 600,
          fontSize: size,
          color: "#fff8eb",
          textAlign: "center",
          maxWidth: width * 0.84,
          lineHeight: 1.38,
          letterSpacing: 0.2,
          textShadow:
            "0 2px 0 rgba(10,14,34,0.9), 0 0 18px rgba(10,14,34,0.95), 0 0 5px rgba(10,14,34,1)",
        }}
      >
        {s[2]}
      </div>
    </div>
  );
};
