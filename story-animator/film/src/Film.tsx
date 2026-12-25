import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { CAM, CUES, STORY, SUBS } from "./story";
import { camera, worldTransform } from "./kit/camera";
import { eback, eio, eout, lerp, ramp, rnd, wobble } from "./kit/helpers";
import { Face, Glow, StoryDefs } from "./kit/parts";
import { Subtitles } from "./kit/Subtitles";

// "The Hilsa Heist" — 15s (450f @ 30fps) 16:9 SVG storybook film built with story-animator.
// World layout:
//   Interior dining room: x = 0..1920, y = 0..1080
//   Doorway threshold:    x = 1800..2120
//   Exterior brick goli:  x = 1920..3840, y = 0..1080

const RAIN_WINDOW = Array.from({ length: 42 }, (_, k) => ({
  x: rnd(`rwx${k}`) * 520,
  y: rnd(`rwy${k}`) * 460,
  len: 16 + rnd(`rwl${k}`) * 22,
  spd: 14 + rnd(`rws${k}`) * 9,
  op: 0.25 + rnd(`rwo${k}`) * 0.35,
}));

const RAIN_ALLEY = Array.from({ length: 120 }, (_, k) => ({
  x: 1920 + rnd(`rax${k}`) * 1980,
  y: rnd(`ray${k}`) * 1120,
  len: 20 + rnd(`ral${k}`) * 28,
  spd: 16 + rnd(`ras${k}`) * 11,
  op: 0.18 + rnd(`rao${k}`) * 0.28,
}));

const BRICKS_LEFT = Array.from({ length: 14 }, (_, row) =>
  Array.from({ length: 5 }, (_, col) => ({
    row,
    col,
    x: 1948 + col * 96 + (row % 2) * 32,
    y: 230 + row * 46,
    shade: rnd(`bl${row}-${col}`),
  }))
).flat();

const WALL_BRICKS = Array.from({ length: 6 }, (_, row) =>
  Array.from({ length: 9 }, (_, col) => ({
    row,
    col,
    x: 3114 + col * 72 + (row % 2) * 20,
    y: 604 + row * 40,
    shade: rnd(`wb${row}-${col}`),
  }))
).flat();

// ---------- Reusable Steam Curl ----------
const Steam: React.FC<{ f: number; x: number; y: number; scale?: number; opacity?: number; seed?: number }> = ({
  f,
  x,
  y,
  scale = 1,
  opacity = 0.55,
  seed = 0,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
    {[0, 1, 2].map((i) => {
      const p = ((f * 0.028 + i * 0.33 + seed * 0.17) % 1);
      const dx = Math.sin(p * Math.PI * 2 + i + seed) * 10;
      const dy = -p * 78;
      return (
        <path
          key={i}
          d={`M ${dx + (i - 1) * 14},${dy} C ${dx - 10 + (i - 1) * 14},${dy - 14} ${dx + 10 + (i - 1) * 14},${dy - 26} ${dx + (i - 1) * 14},${dy - 38}`}
          stroke="#fff7e8"
          strokeWidth={4}
          fill="none"
          strokeLinecap="round"
          opacity={Math.sin(p * Math.PI) * 0.8}
        />
      );
    })}
  </g>
);

// ---------- Fried Hilsa Slice (The Token!) ----------
const HilsaSlice: React.FC<{ x?: number; y?: number; scale?: number; rotate?: number }> = ({
  x = 0,
  y = 0,
  scale = 1,
  rotate = 0,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
    {/* crispy outer skin */}
    <ellipse cx={0} cy={0} rx={36} ry={17} fill="#7a3e16" />
    {/* golden fried flesh */}
    <ellipse cx={0} cy={-2} rx={32} ry={13.5} fill="#d9822b" />
    <ellipse cx={-2} cy={-4} rx={24} ry={8.5} fill="#f2b84b" />
    {/* subtle silver-charred hilsa ring & bone */}
    <ellipse cx={-6} cy={-2} rx={9} ry={5} fill="#b55d1c" opacity={0.75} />
    <circle cx={-6} cy={-2} r={2.4} fill="#fff4d6" />
    {/* sheen highlight */}
    <path d="M -18,-7 Q 0,-12 18,-6" stroke="#fff3c4" strokeWidth={2.2} fill="none" strokeLinecap="round" opacity={0.7} />
  </g>
);

// ---------- Bhutu: Lean, scruffy ginger-and-white deshi street cat ----------
// Distinctive traits: notched left ear, ringed tail, scruffy ginger patches, white belly/muzzle.
const Bhutu: React.FC<{
  f: number;
  x: number;
  y: number;
  scale?: number;
  facing?: 1 | -1;
  pose: "sit" | "crouch" | "leap" | "run" | "chew";
  hasFish?: boolean;
}> = ({ f, x, y, scale = 1, facing = 1, pose, hasFish = false }) => {
  const breath = 1 + 0.03 * wobble(f, 7, 1.2);
  const tailWag =
    pose === "crouch"
      ? Math.sin(f * 0.45) * 18
      : pose === "run"
      ? Math.sin(f * 0.6) * 20
      : pose === "chew"
      ? Math.sin(f * 0.22) * 14
      : Math.sin(f * 0.16) * 10;
  const runStride = pose === "run" ? Math.sin(f * 0.85) * 16 : 0;
  const chewBob = pose === "chew" ? Math.sin(f * 0.55) * 2.5 : 0;
  const crouchDrop = pose === "crouch" ? 12 : 0;
  const bodyStretchX = pose === "leap" ? 1.18 : pose === "crouch" ? 1.1 : pose === "run" ? 1.14 : 1;
  const bodyStretchY = pose === "leap" ? 0.88 : pose === "crouch" ? 0.82 : pose === "run" ? 0.92 : breath;

  return (
    <g transform={`translate(${x} ${y}) scale(${facing * scale} ${scale})`}>
      {/* Ground shadow */}
      {pose !== "leap" && (
        <ellipse cx={0} cy={4} rx={44} ry={8} fill="#140c08" opacity={0.25} />
      )}

      <g transform={`translate(0 ${crouchDrop}) scale(${bodyStretchX} ${bodyStretchY})`}>
        {/* Ringed tail */}
        <g transform={`translate(-34 -26) rotate(${-28 + tailWag})`}>
          <path
            d="M 0,0 C -26,-16 -36,-44 -20,-68 C -12,-80 2,-84 4,-74"
            stroke="#e07a32"
            strokeWidth={11}
            fill="none"
            strokeLinecap="round"
          />
          {/* dark ginger tail rings */}
          <path d="M -19,-20 L -11,-26" stroke="#8f3f13" strokeWidth={5} strokeLinecap="round" />
          <path d="M -29,-40 L -19,-42" stroke="#8f3f13" strokeWidth={5} strokeLinecap="round" />
          <path d="M -23,-60 L -14,-56" stroke="#8f3f13" strokeWidth={5} strokeLinecap="round" />
          <circle cx={4} cy={-74} r={5} fill="#fff7ec" />
        </g>

        {/* Back legs */}
        {pose === "sit" || pose === "chew" ? (
          <g>
            <ellipse cx={-16} cy={-10} rx={16} ry={13} fill="#d96e26" />
            <ellipse cx={-10} cy={-2} rx={10} ry={5} fill="#fff7ec" />
          </g>
        ) : (
          <g transform={`translate(${-24 - runStride * 0.6} -22) rotate(${pose === "leap" ? 38 : -runStride * 1.4})`}>
            <rect x={-7} y={0} width={14} height={26} rx={7} fill="#d46822" />
            <ellipse cx={3} cy={25} rx={8} ry={5} fill="#fff7ec" />
          </g>
        )}

        {/* Torso — lean ginger-and-white body */}
        {pose === "sit" || pose === "chew" ? (
          <g>
            <path d="M -30,-6 C -34,-44 -18,-68 6,-66 C 28,-64 34,-36 28,-6 Z" fill="#e68236" />
            {/* white chest patch */}
            <path d="M 4,-54 C 22,-52 26,-28 20,-6 L 2,-6 C -2,-26 -2,-44 4,-54 Z" fill="#fff7ec" />
            {/* ginger stripes */}
            <path d="M -24,-40 Q -12,-44 -4,-38" stroke="#a64b17" strokeWidth={4} fill="none" strokeLinecap="round" />
            <path d="M -26,-26 Q -12,-30 -4,-24" stroke="#a64b17" strokeWidth={4} fill="none" strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <ellipse cx={0} cy={-28} rx={38} ry={21} fill="#e68236" />
            {/* white belly */}
            <ellipse cx={6} cy={-16} rx={24} ry={9} fill="#fff7ec" />
            {/* tabby ginger patches */}
            <path d="M -18,-44 Q -8,-32 -12,-24" stroke="#a64b17" strokeWidth={5} fill="none" strokeLinecap="round" />
            <path d="M -2,-46 Q 8,-34 4,-24" stroke="#a64b17" strokeWidth={5} fill="none" strokeLinecap="round" />
          </g>
        )}

        {/* Front legs */}
        {pose === "sit" || pose === "chew" ? (
          <g>
            <rect x={6} y={-32} width={11} height={32} rx={5.5} fill="#e68236" />
            <rect x={16} y={-28} width={11} height={28} rx={5.5} fill="#fff7ec" />
            <ellipse cx={12} cy={0} rx={8} ry={4.5} fill="#fff7ec" />
            <ellipse cx={22} cy={0} rx={8} ry={4.5} fill="#fff7ec" />
          </g>
        ) : (
          <g transform={`translate(${24 + runStride * 0.6} -22) rotate(${pose === "leap" ? -34 : runStride * 1.4})`}>
            <rect x={-6} y={0} width={12} height={26} rx={6} fill="#e68236" />
            <ellipse cx={3} cy={25} rx={7} ry={5} fill="#fff7ec" />
          </g>
        )}

        {/* Head */}
        <g
          transform={`translate(${pose === "sit" || pose === "chew" ? 12 : 34} ${
            (pose === "sit" || pose === "chew" ? -74 : -42) + chewBob
          }) rotate(${pose === "crouch" ? 14 : pose === "leap" ? -10 : 0})`}
        >
          {/* Right ear (intact) */}
          <path d="M 8,-14 L 18,-36 L 26,-10 Z" fill="#e68236" />
          <path d="M 12,-15 L 18,-29 L 22,-13 Z" fill="#f7b2a6" />
          {/* Left ear WITH DISTINCTIVE V-NOTCH */}
          <path d="M -22,-10 L -18,-34 L -11,-24 L -7,-29 L -2,-15 Z" fill="#d96e26" />
          <path d="M -18,-13 L -15,-27 L -10,-21 L -7,-14 Z" fill="#f7b2a6" />

          {/* Scruffy head shape */}
          <ellipse cx={0} cy={0} rx={26} ry={22} fill="#e68236" />
          {/* White muzzle patch */}
          <ellipse cx={7} cy={7} rx={15} ry={11} fill="#fff7ec" />
          {/* Forehead ginger M-stripes */}
          <path d="M -6,-16 L -4,-9 M 1,-18 L 1,-9 M 8,-16 L 6,-9" stroke="#9e4514" strokeWidth={3} strokeLinecap="round" />
          {/* Whiskers */}
          <path d="M 16,4 L 34,0 M 16,8 L 35,9 M -12,4 L -28,2 M -12,8 L -28,10" stroke="#4a3122" strokeWidth={1.6} opacity={0.6} strokeLinecap="round" />
          {/* Eyes & Nose */}
          {pose === "chew" ? (
            <g>
              {/* Happy smug squinted eyes */}
              <path d="M -12,-3 Q -6,-10 0,-3" stroke="#261710" strokeWidth={3} fill="none" strokeLinecap="round" />
              <path d="M 6,-3 Q 12,-10 18,-3" stroke="#261710" strokeWidth={3} fill="none" strokeLinecap="round" />
            </g>
          ) : (
            <g>
              <ellipse cx={-6} cy={-4} rx={5.2} ry={6.2} fill="#e6c347" />
              <ellipse cx={-5} cy={-4} rx={2.2} ry={4.6} fill="#1d140f" />
              <circle cx={-3.5} cy={-6} r={1.6} fill="#fff" />
              <ellipse cx={12} cy={-4} rx={5.2} ry={6.2} fill="#e6c347" />
              <ellipse cx={13} cy={-4} rx={2.2} ry={4.6} fill="#1d140f" />
              <circle cx={14.5} cy={-6} r={1.6} fill="#fff" />
            </g>
          )}
          <path d="M 5,2 L 11,2 L 8,6 Z" fill="#d9756d" />

          {/* Stolen hilsa in Bhutu's mouth! */}
          {hasFish && (
            <g transform={`translate(${pose === "chew" ? 18 : 22} ${pose === "chew" ? 12 + chewBob : 10}) rotate(${pose === "chew" ? -14 : 8})`}>
              <HilsaSlice scale={0.62} />
            </g>
          )}
        </g>
      </g>
    </g>
  );
};

// ---------- Mitu: mid-20s woman, mustard-yellow cotton saree with deep maroon border, low bun, red bindi ----------
const Mitu: React.FC<{
  f: number;
  x: number;
  y: number;
  scale?: number;
  facing?: 1 | -1;
  mood: "smile" | "happy" | "o" | "sad";
  armPose: "placePlate" | "handNapkin" | "gasp" | "laugh";
  look?: [number, number];
}> = ({ f, x, y, scale = 1, facing = 1, mood, armPose, look = [0, 0] }) => {
  const breath = 1 + 0.025 * wobble(f, 11);
  const laughBob = armPose === "laugh" ? Math.abs(Math.sin(f * 0.35)) * 7 : 0;
  const armAngle =
    armPose === "placePlate"
      ? lerp(-15, 22, eio(ramp(f, 10, CUES.placePlate)))
      : armPose === "handNapkin"
      ? 35 + Math.sin(f * 0.2) * 5
      : armPose === "gasp"
      ? -48
      : -18 + Math.sin(f * 0.35) * 10;

  return (
    <g transform={`translate(${x} ${y - laughBob}) scale(${facing * scale} ${scale})`}>
      <ellipse cx={0} cy={laughBob + 6} rx={68} ry={12} fill="#120b07" opacity={0.28} />
      <g transform={`scale(${1 / breath} ${breath})`}>
        {/* Saree skirt (mustard yellow with deep maroon border) */}
        <path d="M -52,-20 C -62,-120 -46,-215 -34,-240 L 34,-240 C 46,-215 62,-120 56,-20 Z" fill="#dfa822" />
        {/* Saree pleats */}
        <path d="M -18,-220 L -26,-22 M 0,-220 L -4,-22 M 18,-220 L 20,-22" stroke="#b88412" strokeWidth={3} opacity={0.55} />
        {/* Deep maroon bottom border */}
        <path d="M -55,-50 L 58,-50 L 56,-18 L -52,-18 Z" fill="#701824" />
        <path d="M -55,-54 L 58,-54" stroke="#f0c75e" strokeWidth={3} />
        {/* Feet */}
        <ellipse cx={-20} cy={-4} rx={18} ry={7} fill="#a86d4b" />
        <ellipse cx={18} cy={-4} rx={18} ry={7} fill="#a86d4b" />

        {/* Maroon blouse torso */}
        <path d="M -38,-238 C -42,-285 -34,-322 -18,-330 L 18,-330 C 34,-322 42,-285 38,-238 Z" fill="#6b1a25" />

        {/* Draped mustard saree anchal across shoulder with maroon border */}
        <path d="M -42,-225 C -26,-265 8,-308 32,-326 L 40,-312 C 18,-278 -10,-232 -28,-192 Z" fill="#eab32c" />
        <path d="M -42,-225 C -26,-265 8,-308 32,-326" stroke="#701824" strokeWidth={8} fill="none" />
        <path d="M -42,-225 C -26,-265 8,-308 32,-326" stroke="#f0c75e" strokeWidth={2} fill="none" />

        {/* Neck */}
        <rect x={-10} y={-350} width={20} height={26} rx={8} fill="#b87b56" />

        {/* Head & low bun hair */}
        <g transform="translate(0 -388)">
          {/* Low bun at back */}
          <circle cx={-34} cy={18} r={22} fill="#1f1715" />
          <path d="M -26,4 Q -14,18 -20,30" stroke="#701824" strokeWidth={3} fill="none" opacity={0.8} />
          {/* Main hair crown */}
          <path d="M -40,-4 C -42,-42 -20,-54 0,-54 C 24,-54 42,-40 40,-4 C 30,-20 12,-28 -12,-24 C -24,-22 -34,-14 -40,-4 Z" fill="#1f1715" />
          {/* Face shape */}
          <ellipse cx={4} cy={4} rx={34} ry={38} fill="#c4855d" />
          {/* Hair sweep over forehead */}
          <path d="M -30,-8 C -20,-28 8,-32 34,-12 C 26,-38 -20,-42 -32,-12 Z" fill="#1f1715" />
          {/* Small red bindi */}
          <circle cx={10} cy={-10} r={4.2} fill="#c92434" />
          {/* Gold tiny earring */}
          <circle cx={-28} cy={12} r={4} fill="#f2c94c" />
          {/* Expressive Face */}
          <g transform="translate(10 4)">
            <Face f={f} seed={2} size={6.5} gap={26} look={look} mood={mood} ink="#2b1812" />
          </g>
        </g>

        {/* Front arm */}
        <g transform={`translate(24 -304) rotate(${armAngle})`}>
          <path d="M 0,0 C 20,16 38,34 52,44" stroke="#b87b56" strokeWidth={15} strokeLinecap="round" fill="none" />
          <path d="M 0,0 C 12,10 20,18 26,22" stroke="#6b1a25" strokeWidth={18} strokeLinecap="round" fill="none" />
          <circle cx={55} cy={47} r={9} fill="#c4855d" />
          {/* Small cloth napkin when handing it to Dadu */}
          {armPose === "handNapkin" && (
            <path d="M 52,46 C 68,48 76,66 64,82 L 42,76 C 46,62 46,52 52,46 Z" fill="#f7f1e1" stroke="#b33939" strokeWidth={2} />
          )}
        </g>
      </g>
    </g>
  );
};

// ---------- Dadu: 70s slightly stooped grandfather, white panjabi, blue-checkered lungi, wire glasses, white beard ----------
const Dadu: React.FC<{
  f: number;
  x: number;
  y: number;
  scale?: number;
  facing?: 1 | -1;
  seated?: boolean;
  mood: "smile" | "happy" | "o";
  sipping?: boolean;
}> = ({ f, x, y, scale = 1, facing = 1, seated = false, mood, sipping = false }) => {
  const breath = 1 + 0.02 * wobble(f, 19);
  const laughBob = mood === "happy" ? Math.abs(Math.sin(f * 0.32 + 0.8)) * 6 : 0;
  const cupLift = sipping ? -18 + Math.sin(f * 0.08) * 6 : 0;

  return (
    <g transform={`translate(${x} ${y - laughBob}) scale(${facing * scale} ${scale})`}>
      <ellipse cx={0} cy={laughBob + 6} rx={66} ry={12} fill="#120b07" opacity={0.28} />
      <g transform={`scale(${1 / breath} ${breath})`}>
        {/* Blue-checkered lungi */}
        {seated ? (
          <path d="M -52,-115 C -58,-122 36,-122 58,-90 L 66,-18 L 12,-14 L -48,-62 Z" fill="url(#lungiPattern)" stroke="#1e3c6b" strokeWidth={2} />
        ) : (
          <path d="M -46,-180 L 42,-180 L 48,-18 L -48,-18 Z" fill="url(#lungiPattern)" stroke="#1e3c6b" strokeWidth={2} />
        )}
        {/* Feet */}
        <ellipse cx={seated ? 40 : -18} cy={-4} rx={19} ry={7} fill="#a86d4b" />
        <ellipse cx={seated ? 56 : 18} cy={-4} rx={19} ry={7} fill="#a86d4b" />

        {/* White cotton panjabi (slightly stooped upper silhouette) */}
        <g transform={`translate(0 ${seated ? -110 : -168}) rotate(6)`}>
          <path d="M -46,16 C -52,-65 -40,-138 -16,-152 L 26,-150 C 46,-132 52,-60 44,18 Z" fill="#f7f4ec" stroke="#d9d2c4" strokeWidth={2} />
          {/* Panjabi collar & button placket */}
          <path d="M 0,-150 L 8,-96" stroke="#cfc6b4" strokeWidth={3} />
          <circle cx={4} cy={-136} r={2.5} fill="#b3a792" />
          <circle cx={6} cy={-118} r={2.5} fill="#b3a792" />

          {/* Stooped head */}
          <g transform="translate(18 -188) rotate(-4)">
            {/* Back white hair */}
            <path d="M -32,-2 C -36,-32 -16,-48 6,-46 C 24,-44 36,-28 34,-6 Z" fill="#e6e4de" />
            {/* Face */}
            <ellipse cx={4} cy={4} rx={32} ry={36} fill="#b87c58" />
            {/* Trimmed white beard & moustache */}
            <path d="M -20,10 C -20,38 2,48 16,44 C 30,40 34,24 30,10 C 20,22 0,24 -20,10 Z" fill="#f2f0eb" />
            {/* Expressive face */}
            <g transform="translate(10 0)">
              <Face f={f} seed={5} size={5.2} gap={24} look={[0.4, 0.2]} mood={mood} ink="#2b1812" />
              {/* Round wire-frame glasses */}
              <circle cx={-12} cy={0} r={10} fill="none" stroke="#52493f" strokeWidth={2.2} />
              <circle cx={12} cy={0} r={10} fill="none" stroke="#52493f" strokeWidth={2.2} />
              <path d="M -2,0 L 2,0 M -22,-1 L -36,-4" stroke="#52493f" strokeWidth={2} />
            </g>
          </g>

          {/* Arm holding clay tea cup (matir bhar) */}
          <g transform={`translate(24 -116) rotate(${sipping ? -12 : 18})`}>
            <path d="M 0,0 C 18,14 34,22 48,14" stroke="#f7f4ec" strokeWidth={22} strokeLinecap="round" fill="none" />
            <circle cx={52} cy={14} r={10} fill="#b87c58" />
            {/* Clay cup */}
            <g transform={`translate(56 ${6 + cupLift})`}>
              <path d="M -11,-14 L 11,-14 L 8,10 L -8,10 Z" fill="#b86034" stroke="#7d3b1b" strokeWidth={1.5} />
              <ellipse cx={0} cy={-14} rx={11} ry={3.5} fill="#5e2c14" />
              <Steam f={f} x={0} y={-20} scale={0.42} opacity={0.55} seed={4} />
            </g>
          </g>
        </g>
      </g>
    </g>
  );
};

// ---------- Rafi: late-20s man, olive-green short-sleeve shirt, dark trousers, open black umbrella ----------
const Rafi: React.FC<{
  f: number;
  x: number;
  y: number;
  scale?: number;
  facing?: 1 | -1;
  mood: "smile" | "happy" | "o";
  state: "walk" | "lunge" | "skid" | "grin";
  umbrellaDown: number; // 0 = overhead, 1 = dropped at side
}> = ({ f, x, y, scale = 1, facing = 1, mood, state, umbrellaDown }) => {
  const walkBob = state === "walk" ? Math.abs(Math.sin(f * 0.24)) * 8 : 0;
  const walkStride = state === "walk" ? Math.sin(f * 0.24) * 18 : 0;
  const lean =
    state === "lunge" ? 18 : state === "skid" ? -16 : state === "grin" ? Math.sin(f * 0.2) * 3 : 0;
  const headShake = state === "grin" ? Math.sin(f * 0.38) * 9 : 0;

  return (
    <g transform={`translate(${x} ${y - walkBob}) scale(${facing * scale} ${scale})`}>
      <ellipse cx={0} cy={walkBob + 6} rx={68} ry={12} fill="#101822" opacity={0.3} />

      <g transform={`rotate(${lean})`}>
        {/* Dark trousers legs */}
        <g transform={`translate(-16 -160) rotate(${state === "lunge" ? -28 : state === "skid" ? 30 : walkStride})`}>
          <rect x={-14} y={0} width={28} height={154} rx={12} fill="#252c36" />
          <ellipse cx={8} cy={156} rx={22} ry={9} fill="#15191f" />
        </g>
        <g transform={`translate(18 -160) rotate(${state === "lunge" ? 34 : state === "skid" ? -38 : -walkStride})`}>
          <rect x={-14} y={0} width={28} height={154} rx={12} fill="#1d232c" />
          <ellipse cx={8} cy={156} rx={22} ry={9} fill="#15191f" />
        </g>

        {/* Olive-green short-sleeve shirt */}
        <path d="M -42,-158 C -48,-228 -44,-296 -22,-314 L 22,-314 C 44,-296 48,-228 42,-158 Z" fill="#526b3f" />
        <path d="M -42,-158 L 42,-158 L 40,-148 L -40,-148 Z" fill="#3a4d2c" />
        {/* Shirt collar & buttons */}
        <path d="M -12,-314 L 0,-294 L 12,-314" stroke="#3a4d2c" strokeWidth={4} fill="none" />
        <line x1={0} y1={-294} x2={0} y2={-162} stroke="#3a4d2c" strokeWidth={2.5} />

        {/* Head */}
        <g transform={`translate(${headShake * 0.4} -358) rotate(${headShake * 0.5})`}>
          <ellipse cx={0} cy={4} rx={34} ry={38} fill="#bf825c" />
          {/* Dark wavy hair */}
          <path d="M -36,-6 C -38,-44 -14,-54 4,-52 C 28,-50 38,-34 36,-8 C 22,-24 4,-30 -16,-24 C -26,-20 -32,-14 -36,-6 Z" fill="#1e1a18" />
          {/* Face */}
          <g transform="translate(8 4)">
            <Face f={f} seed={9} size={6} gap={26} look={state === "grin" ? [0.7, -0.5] : [-0.6, 0.3]} mood={mood} ink="#261710" />
          </g>
        </g>

        {/* Front reaching arm (lunging toward Bhutu!) */}
        <g
          transform={`translate(28 -282) rotate(${
            state === "lunge" ? -42 : state === "skid" ? -68 : state === "grin" ? 28 : 10
          })`}
        >
          <path d="M 0,0 L 22,20" stroke="#526b3f" strokeWidth={24} strokeLinecap="round" />
          <path d="M 20,18 L 62,38" stroke="#bf825c" strokeWidth={16} strokeLinecap="round" />
          <circle cx={66} cy={40} r={10} fill="#bf825c" />
        </g>

        {/* Back arm holding the OPEN BLACK UMBRELLA */}
        <g transform={`translate(-32 -284)`}>
          {/* Arm angles down slightly as umbrella lowers to his side */}
          <g transform={`rotate(${lerp(-18, 28, umbrellaDown)})`}>
            <path d="M 0,0 L -18,22" stroke="#425732" strokeWidth={22} strokeLinecap="round" />
            <path d="M -16,20 L -36,42" stroke="#b07652" strokeWidth={15} strokeLinecap="round" />
            {/* Open Black Umbrella held cleanly outside his body */}
            <g transform={`translate(${lerp(-36, -54, umbrellaDown)} ${lerp(42, 46, umbrellaDown)}) rotate(${lerp(-6, -52, umbrellaDown)})`}>
              {/* Shaft */}
              <line x1={0} y1={14} x2={0} y2={-186} stroke="#2a2d33" strokeWidth={7} strokeLinecap="round" />
              {/* Curved handle */}
              <path d="M 0,14 C 0,30 -18,30 -18,14" stroke="#4a3122" strokeWidth={6} fill="none" strokeLinecap="round" />
              {/* Canopy */}
              <path d="M -126,-128 C -112,-212 -46,-228 0,-228 C 46,-228 112,-212 126,-128 Q 96,-144 64,-128 Q 32,-144 0,-128 Q -32,-144 -64,-128 Q -96,-144 -126,-128 Z" fill="#1c222b" />
              <path d="M -110,-140 C -82,-204 -28,-218 0,-218" stroke="#3c4657" strokeWidth={4} fill="none" opacity={0.65} />
              <path d="M 0,-228 L 0,-244" stroke="#2a2d33" strokeWidth={6} strokeLinecap="round" />
            </g>
          </g>
        </g>
      </g>
    </g>
  );
};

// ---------- Colorful Bangladeshi Rickshaw Hood (Resting quietly in the background) ----------
const RickshawHood: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {/* Wheels */}
    <circle cx={-72} cy={0} r={46} fill="none" stroke="#232830" strokeWidth={9} />
    <circle cx={-72} cy={0} r={8} fill="#7f8c8d" />
    <circle cx={72} cy={0} r={46} fill="none" stroke="#232830" strokeWidth={9} />
    <circle cx={72} cy={0} r={8} fill="#7f8c8d" />
    {/* Spokes */}
    {[0, 45, 90, 135].map((a) => (
      <g key={a}>
        <line x1={-72} y1={0} x2={-72 + Math.cos((a * Math.PI) / 180) * 42} y2={Math.sin((a * Math.PI) / 180) * 42} stroke="#4a5568" strokeWidth={2} />
        <line x1={-72} y1={0} x2={-72 - Math.cos((a * Math.PI) / 180) * 42} y2={-Math.sin((a * Math.PI) / 180) * 42} stroke="#4a5568" strokeWidth={2} />
        <line x1={72} y1={0} x2={72 + Math.cos((a * Math.PI) / 180) * 42} y2={Math.sin((a * Math.PI) / 180) * 42} stroke="#4a5568" strokeWidth={2} />
        <line x1={72} y1={0} x2={72 - Math.cos((a * Math.PI) / 180) * 42} y2={-Math.sin((a * Math.PI) / 180) * 42} stroke="#4a5568" strokeWidth={2} />
      </g>
    ))}
    {/* Seat frame */}
    <rect x={-78} y={-52} width={156} height={36} rx={8} fill="#d63031" stroke="#f5cd79" strokeWidth={3} />
    {/* Iconic painted folded hood arch */}
    <path d="M -82,-52 C -88,-168 -48,-220 0,-220 C 48,-220 88,-168 82,-52 Z" fill="#00a896" stroke="#f5cd79" strokeWidth={5} />
    {/* Red decorative band */}
    <path d="M -78,-102 C -74,-168 -36,-202 0,-202 C 36,-202 74,-168 78,-102 Z" fill="#c0392b" />
    {/* Yellow floral folk motif */}
    <circle cx={0} cy={-152} r={24} fill="#f1c40f" />
    <circle cx={0} cy={-152} r={12} fill="#e84393" />
    <circle cx={-38} cy={-136} r={12} fill="#f1c40f" />
    <circle cx={38} cy={-136} r={12} fill="#f1c40f" />
    {/* Emerald tassels/stripes */}
    <path d="M -68,-72 L 68,-72" stroke="#2ecc71" strokeWidth={10} />
    <path d="M -68,-64 L 68,-64" stroke="#f1c40f" strokeWidth={4} strokeDasharray="8 6" />
  </g>
);

// ---------- Main Film Component ----------
export const Film: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = STORY;
  const cam = camera(f, CAM);
  const fade = Math.max(1 - ramp(f, 0, 10), ramp(f, STORY.durationFrames - 18, STORY.durationFrames - 1));

  // ---------- BHUTU CHOREOGRAPHY (seamless across interior -> doorway -> alley -> brick wall!) ----------
  let bhutuX = 480;
  let bhutuY = 562;
  let bhutuPose: "sit" | "crouch" | "leap" | "run" | "chew" = "sit";
  let bhutuFacing: 1 | -1 = 1;
  let bhutuHasFish = false;

  if (f < CUES.catCrouch) {
    bhutuX = 480;
    bhutuY = 562;
    bhutuPose = "sit";
  } else if (f < CUES.catVault) {
    bhutuX = 485;
    bhutuY = 562;
    bhutuPose = "crouch";
  } else if (f < CUES.snatchFish) {
    const t = eio(ramp(f, CUES.catVault, CUES.snatchFish));
    bhutuX = lerp(485, 865, t);
    bhutuY = lerp(562, 650, t) - Math.sin(t * Math.PI) * 185;
    bhutuPose = "leap";
  } else if (f < CUES.boltOut) {
    const t = eio(ramp(f, CUES.snatchFish, CUES.boltOut));
    bhutuX = lerp(865, 1140, t);
    bhutuY = lerp(650, 845, t) - Math.sin(t * Math.PI) * 90;
    bhutuPose = "leap";
    bhutuHasFish = true;
  } else if (f < CUES.catWallHop) {
    const t = ramp(f, CUES.boltOut, CUES.catWallHop);
    bhutuX = lerp(1140, 2945, t);
    bhutuY = 855 - Math.abs(Math.sin(t * Math.PI * 6)) * 22;
    bhutuPose = "run";
    bhutuHasFish = true;
  } else if (f < CUES.catLandWall) {
    const t = eio(ramp(f, CUES.catWallHop, CUES.catLandWall));
    bhutuX = lerp(2945, 3290, t);
    bhutuY = lerp(855, 588, t) - Math.sin(t * Math.PI) * 175;
    bhutuPose = "leap";
    bhutuHasFish = true;
  } else {
    bhutuX = 3290;
    bhutuY = 588;
    bhutuPose = "chew";
    bhutuFacing = -1;
    bhutuHasFish = true;
  }

  // ---------- SPOON RATTLE PHYSICS ----------
  const spoonT = ramp(f, CUES.spoonRattle, CUES.spoonRattle + 36);
  const spoonX = lerp(978, 1125, eout(spoonT));
  const spoonY = lerp(652, 672, eout(spoonT)) - Math.abs(Math.sin(spoonT * Math.PI * 3.5)) * (1 - spoonT) * 42;
  const spoonRot = spoonT * 520;

  // ---------- RAFI CHOREOGRAPHY ----------
  const umbrellaDown = eio(ramp(f, CUES.dropUmbrella, CUES.dropUmbrella + 18));
  let rafiX = 2990;
  let rafiState: "walk" | "lunge" | "skid" | "grin" = "walk";
  let rafiMood: "smile" | "happy" | "o" = "smile";
  if (f < CUES.rafiSpot) {
    rafiX = lerp(3180, 2940, ramp(f, 180, CUES.rafiSpot));
    rafiState = "walk";
  } else if (f < CUES.rafiLunge) {
    rafiX = 2940;
    rafiState = "walk";
    rafiMood = "o";
  } else if (f < CUES.rafiSkid) {
    rafiX = lerp(2940, 2785, eout(ramp(f, CUES.rafiLunge, CUES.rafiSkid)));
    rafiState = "lunge";
    rafiMood = "o";
  } else if (f < CUES.endingLaugh) {
    rafiX = lerp(2785, 2735, eout(ramp(f, CUES.rafiSkid, CUES.rafiSkid + 26)));
    rafiState = "skid";
    rafiMood = "o";
  } else {
    rafiX = 2735;
    rafiState = "grin";
    rafiMood = "happy";
  }

  // Puddle splash arc on Rafi's skid
  const splashT = ramp(f, CUES.rafiSkid, CUES.rafiSkid + 28);

  // ---------- MITU & DADU INSIDE vs THRESHOLD ----------
  const mituInsideMood: "smile" | "happy" | "o" = f >= CUES.snatchFish + 12 ? "o" : "smile";
  const mituArmPose: "placePlate" | "handNapkin" | "gasp" | "laugh" =
    f < CUES.mituTurn ? "placePlate" : f < CUES.snatchFish + 12 ? "handNapkin" : "gasp";
  const daduInsideMood: "smile" | "happy" | "o" = f >= CUES.snatchFish + 18 ? "o" : "smile";

  // Plate placement animation
  const plateY = lerp(575, 650, eio(ramp(f, 8, CUES.placePlate)));

  // Threshold entrance in the ending
  const thresholdIn = eback(ramp(f, CUES.endingLaugh - 10, CUES.endingLaugh + 22));

  return (
    <AbsoluteFill style={{ backgroundColor: "#141824" }}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <StoryDefs />
        <defs>
          {/* Interior warm plaster wall */}
          <linearGradient id="wallInterior" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8c6d4f" />
            <stop offset="0.55" stopColor="#b08b65" />
            <stop offset="1" stopColor="#7a5b3e" />
          </linearGradient>
          {/* Interior tiled floor */}
          <linearGradient id="floorInterior" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5e3c28" />
            <stop offset="1" stopColor="#3b2316" />
          </linearGradient>
          {/* Monsoon exterior sky */}
          <linearGradient id="monsoonSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#314454" />
            <stop offset="0.55" stopColor="#536b7d" />
            <stop offset="1" stopColor="#7c96a6" />
          </linearGradient>
          {/* Wet brick alleyway ground */}
          <linearGradient id="alleyGround" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#54423b" />
            <stop offset="0.45" stopColor="#423735" />
            <stop offset="1" stopColor="#2c282b" />
          </linearGradient>
          {/* Blue-checkered lungi pattern */}
          <pattern id="lungiPattern" width="18" height="18" patternUnits="userSpaceOnUse">
            <rect width="18" height="18" fill="#2d5a9e" />
            <rect width="18" height="4" fill="#1e3c6b" />
            <rect width="4" height="18" fill="#1e3c6b" />
            <rect x="8" y="8" width="2" height="10" fill="#7cb2e8" opacity={0.65} />
            <rect x="8" y="8" width="10" height="2" fill="#7cb2e8" opacity={0.65} />
          </pattern>
        </defs>

        <g transform={worldTransform(cam, width, height)}>
          {/* ========================================================== */}
          {/* SECTION 1: OLD BANGLADESHI HOME INTERIOR (x = 0..1920)     */}
          {/* ========================================================== */}
          <rect x={-200} y={-200} width={2160} height={1480} fill="url(#wallInterior)" />
          {/* Warm dado wainscoting */}
          <rect x={-200} y={620} width={2160} height={220} fill="#78583c" />
          <line x1={-200} y1={620} x2={1960} y2={620} stroke="#523822" strokeWidth={8} />
          {/* Floor */}
          <rect x={-200} y={840} width={2160} height={440} fill="url(#floorInterior)" />

          {/* Hanging warm incandescent bulb (primary interior light source) */}
          <g transform="translate(960 120)">
            <line x1={0} y1={-320} x2={0} y2={0} stroke="#2b1d14" strokeWidth={5} />
            <path d="M -22,0 L 22,0 L 32,26 L -32,26 Z" fill="#4f3728" />
            <circle cx={0} cy={30} r={14} fill="#fff3bd" />
            <Glow x={0} y={40} r={420} warm opacity={0.62} />
          </g>

          {/* Wooden-grilled window looking out into the humid monsoon rain */}
          <g transform="translate(260 140)">
            <rect x={0} y={0} width={480} height={422} fill="url(#monsoonSky)" stroke="#4a2e1b" strokeWidth={24} />
            {/* Distant old-neighborhood roofs & coconut palm silhouette */}
            <path d="M 10,330 L 110,275 L 220,305 L 330,260 L 470,310 L 470,410 L 10,410 Z" fill="#2c3e4d" opacity={0.7} />
            {/* Monsoon rain streaks visible outside window */}
            {RAIN_WINDOW.map((r, k) => {
              const ry = (r.y + f * r.spd) % 422;
              const rx = (r.x - f * 3.5 + 9600) % 480;
              return <line key={k} x1={rx} y1={ry} x2={rx - 6} y2={ry + r.len} stroke="#d5eaf5" strokeWidth={2} opacity={r.op} />;
            })}
            {/* Wooden vertical grills (classic Bangladeshi janala) */}
            {[96, 192, 288, 384].map((gx) => (
              <rect key={gx} x={gx - 6} y={0} width={12} height={422} fill="#5c3921" />
            ))}
            <rect x={0} y={196} width={480} height={14} fill="#5c3921" />
            {/* Wooden window sill */}
            <rect x={-26} y={414} width={532} height={30} rx={6} fill="#6b4226" stroke="#422614" strokeWidth={3} />
          </g>

          {/* Dadu's wooden chair */}
          <g transform="translate(1310 660)">
            <rect x={54} y={-110} width={18} height={290} rx={6} fill="#59351e" />
            <rect x={-52} y={76} width={122} height={18} rx={4} fill="#6e4326" />
            <rect x={-48} y={94} width={16} height={90} fill="#4a2b17" />
          </g>

          {/* Dadu sitting inside sipping tea from a clay cup */}
          <Dadu f={f} x={1275} y={850} scale={0.96} facing={-1} seated mood={daduInsideMood} sipping={f < CUES.snatchFish + 18} />

          {/* Mitu standing behind/beside the wooden dining table */}
          <Mitu
            f={f}
            x={735}
            y={855}
            scale={0.96}
            facing={f >= CUES.mituTurn && f < CUES.snatchFish + 12 ? 1 : 1}
            mood={mituInsideMood}
            armPose={mituArmPose}
            look={f >= CUES.snatchFish + 12 ? [0.8, 0.2] : [0.5, 0.5]}
          />

          {/* Wooden Dining Table */}
          <g transform="translate(650 658)">
            <rect x={30} y={24} width={22} height={185} fill="#4f2f19" />
            <rect x={498} y={24} width={22} height={185} fill="#4f2f19" />
            <rect x={0} y={0} width={550} height={34} rx={6} fill="#7d4c2a" stroke="#472814" strokeWidth={3} />
            {/* Soft warm sheen on table */}
            <rect x={16} y={6} width={518} height={8} rx={4} fill="#a86d42" opacity={0.45} />
          </g>

          {/* Steaming Steel Plate of Fried Hilsa on the Table */}
          <g transform={`translate(900 ${plateY})`}>
            <ellipse cx={0} cy={10} rx={84} ry={18} fill="#7b8794" stroke="#4d5661" strokeWidth={3} />
            <ellipse cx={0} cy={6} rx={72} ry={13} fill="#cbd2d9" />
            {/* One piece stays on plate */}
            <HilsaSlice x={20} y={-2} scale={0.92} rotate={8} />
            {/* The stolen piece disappears from plate when Bhutu snatches it */}
            {f < CUES.snatchFish && <HilsaSlice x={-26} y={-4} scale={0.94} rotate={-10} />}
            {/* Steam curls */}
            <Steam f={f} x={0} y={-14} scale={0.85} opacity={0.62} seed={1} />
          </g>

          {/* Steel Spoon (rattles across the table when Bhutu jumps!) */}
          <g transform={`translate(${spoonX} ${spoonY}) rotate(${spoonRot})`}>
            <rect x={-32} y={-3} width={44} height={6} rx={3} fill="#bcc5cf" stroke="#5c6670" strokeWidth={1.5} />
            <ellipse cx={20} cy={0} rx={12} ry={7} fill="#d6dde5" stroke="#5c6670" strokeWidth={1.5} />
          </g>

          {/* Open Wooden Doorway leading out to the rain-damp brick alleyway */}
          <g transform="translate(1730 190)">
            <rect x={0} y={0} width={220} height={650} fill="url(#monsoonSky)" />
            <rect x={-28} y={-24} width={28} height={674} fill="#4d2e19" />
            <rect x={220} y={-24} width={28} height={674} fill="#4d2e19" />
            <rect x={-28} y={-28} width={276} height={30} fill="#4d2e19" />
            {/* Doorway open shutter peeking inward */}
            <path d="M 0,0 L 58,28 L 58,630 L 0,650 Z" fill="#633c22" stroke="#3d2211" strokeWidth={3} />
          </g>

          {/* ========================================================== */}
          {/* SECTION 2: RAIN-DAMP BRICK ALLEYWAY / GOLI (x = 1920..3840)*/}
          {/* ========================================================== */}
          <rect x={1940} y={-200} width={2200} height={1480} fill="url(#monsoonSky)" />

          {/* Far neighborhood buildings silhouette */}
          <path d="M 1940,560 L 2220,420 L 2460,420 L 2500,520 L 2880,460 L 3140,460 L 3180,390 L 3580,390 L 3680,520 L 4140,520 L 4140,900 L 1940,900 Z" fill="#32424f" />

          {/* Red-brick house exterior wall on left side of alley */}
          <rect x={1940} y={210} width={520} height={670} fill="#8a3e32" />
          {BRICKS_LEFT.map((b, k) => (
            <rect
              key={k}
              x={b.x}
              y={b.y}
              width={82}
              height={36}
              rx={2}
              fill={b.shade > 0.5 ? "#9c4738" : "#78352a"}
              opacity={0.55}
            />
          ))}
          {/* Green monsoon moss patches on brick wall */}
          <ellipse cx={2100} cy={840} rx={84} ry={28} fill="#465e3a" opacity={0.45} />
          <ellipse cx={2380} cy={820} rx={70} ry={22} fill="#465e3a" opacity={0.4} />

          {/* Alleyway wet brick ground */}
          <rect x={1940} y={840} width={2200} height={440} fill="url(#alleyGround)" />

          {/* Colorful Bangladeshi Rickshaw Hood resting quietly in the background */}
          <RickshawHood x={2985} y={790} scale={0.92} />

          {/* Exterior doorway threshold where Mitu & Dadu step out laughing */}
          <g transform="translate(2030 290)">
            <rect x={0} y={0} width={260} height={550} fill="#3d291c" stroke="#291a10" strokeWidth={16} />
            {/* Warm interior light spilling onto the wet threshold */}
            <Glow x={130} y={320} r={280} warm opacity={0.48} />
            {/* Mitu & Dadu step onto doorway threshold laughing at the heist! */}
            {thresholdIn > 0.01 && (
              <g transform={`translate(0 ${(1 - thresholdIn) * 40})`}>
                <Dadu f={f} x={175} y={555} scale={0.86} facing={1} mood="happy" />
                <Mitu f={f} x={88} y={558} scale={0.86} facing={1} mood="happy" armPose="laugh" look={[0.8, -0.3]} />
              </g>
            )}
            {/* Stone threshold step */}
            <rect x={-18} y={540} width={296} height={24} rx={4} fill="#5c534c" />
          </g>

          {/* Rainwater puddle with expanding concentric ripple rings */}
          <g transform="translate(2740 875)">
            <ellipse cx={0} cy={0} rx={165} ry={24} fill="#5a768a" opacity={0.62} />
            <ellipse cx={-12} cy={-4} rx={118} ry={14} fill="#89a8bd" opacity={0.35} />
            {[0, 1, 2].map((i) => {
              const rp = ((f * 0.04 + i * 0.33) % 1);
              return (
                <ellipse
                  key={i}
                  cx={-24 + i * 32}
                  cy={-2 + i * 3}
                  rx={16 + rp * 54}
                  ry={4 + rp * 10}
                  fill="none"
                  stroke="#d9effa"
                  strokeWidth={2}
                  opacity={(1 - rp) * 0.55}
                />
              );
            })}
            {/* Splash droplets when Rafi skids on the puddle! */}
            {splashT > 0 && splashT < 1 && (
              <g>
                {Array.from({ length: 10 }, (_, k) => {
                  const ang = -Math.PI * (0.15 + (k / 9) * 0.7);
                  const dist = 30 + eout(splashT) * (65 + rnd(`sd${k}`) * 50);
                  return (
                    <circle
                      key={k}
                      cx={Math.cos(ang) * dist}
                      cy={Math.sin(ang) * dist - 8}
                      r={4.5 * (1 - splashT * 0.6)}
                      fill="#cfe8f7"
                      opacity={1 - splashT}
                    />
                  );
                })}
              </g>
            )}
          </g>

          {/* Low red-brick boundary wall (Bhutu's victorious perch!) */}
          <g>
            <rect x={3100} y={588} width={680} height={268} fill="#8f3f30" stroke="#522219" strokeWidth={4} />
            {WALL_BRICKS.map((b, k) => (
              <rect
                key={k}
                x={b.x}
                y={b.y}
                width={60}
                height={32}
                rx={2}
                fill={b.shade > 0.45 ? "#a34a39" : "#7d3528"}
                opacity={0.62}
              />
            ))}
            {/* Wet dark concrete cap atop boundary wall */}
            <rect x={3090} y={580} width={700} height={18} rx={4} fill="#5e524a" />
            <rect x={3094} y={582} width={692} height={5} rx={2} fill="#9eb4c4" opacity={0.35} />
          </g>

          {/* Rafi walking/lunging/skidding/grinning in the narrow goli */}
          <Rafi
            f={f}
            x={rafiX}
            y={860}
            scale={0.96}
            facing={1}
            mood={rafiMood}
            state={rafiState}
            umbrellaDown={umbrellaDown}
          />

          {/* BHUTU — Drawn in the continuous world layer so he vaults, bolts & lands seamlessly! */}
          <Bhutu f={f} x={bhutuX} y={bhutuY} scale={1.08} facing={bhutuFacing} pose={bhutuPose} hasFish={bhutuHasFish} />

          {/* Smug little sparkle when Bhutu sits proudly chewing the stolen hilsa */}
          {f >= CUES.catLandWall && (
            <g transform={`translate(${bhutuX - 38} ${bhutuY - 125}) scale(${0.7 + 0.3 * Math.sin(f * 0.25)})`} opacity={0.85}>
              <path d="M 0,-18 L 4,-4 L 18,0 L 4,4 L 0,18 L -4,4 L -18,0 L -4,-4 Z" fill="#fff2a6" />
            </g>
          )}

          {/* Exterior slanted monsoon drizzle across the goli */}
          {RAIN_ALLEY.map((r, k) => {
            const ry = (r.y + f * r.spd) % 1080;
            const rx = 1920 + ((r.x - 1920 - f * 4 + 9600) % 1980);
            return <line key={k} x1={rx} y1={ry} x2={rx - 7} y2={ry + r.len} stroke="#d5eaf5" strokeWidth={2.2} opacity={r.op} />;
          })}
        </g>

        {/* Global vignette & subtitle scrim */}
        <rect width={width} height={height} fill="url(#vignette)" />
        <rect y={height * 0.76} width={width} height={height * 0.24} fill="url(#subScrim)" opacity={eio(ramp(f, 8, 18))} />
      </svg>

      {/* Handwritten storybook subtitles */}
      <Subtitles f={f} subs={SUBS} width={width} height={height} />
      {STORY.audio && <Audio src={staticFile(STORY.audio)} />}
      <AbsoluteFill style={{ backgroundColor: "#000", opacity: fade }} />
    </AbsoluteFill>
  );
};
