import React from "react";
import { eio, lerp, ramp, rnd, wobble } from "./kit/helpers";
import { Face, Glow } from "./kit/parts";

// ---------- The Token: Little Vintage Red Camera ----------
export const RedCamera: React.FC<{
  f: number;
  x?: number;
  y?: number;
  scale?: number;
  rotate?: number;
  recording?: boolean;
  glow?: number;
}> = ({ f, x = 0, y = 0, scale = 1, rotate = 0, recording = false, glow = 0 }) => {
  const recOn = recording && Math.floor(f / 12) % 2 === 0;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      {glow > 0.01 && <Glow x={0} y={0} r={85} warm opacity={glow} />}
      {/* Camera strap loops */}
      <circle cx={-34} cy={-16} r={5} fill="none" stroke="#8a2c24" strokeWidth={3} />
      {/* Camera body */}
      <rect x={-36} y={-22} width={72} height={46} rx={10} fill="#d94e45" stroke="#611c17" strokeWidth={2.5} />
      {/* Cream vintage top stripe */}
      <rect x={-34} y={-20} width={68} height={15} rx={7} fill="#f7ebd2" opacity={0.92} />
      {/* Top shutter & flash */}
      <rect x={16} y={-28} width={12} height={8} rx={3} fill="#e8c36b" stroke="#611c17" strokeWidth={2} />
      <rect x={-16} y={-27} width={22} height={7} rx={3} fill="#5c626e" stroke="#2c313b" strokeWidth={2} />
      <rect x={-26} y={-16} width={14} height={8} rx={2} fill="#fff3c4" stroke="#611c17" strokeWidth={1.5} />
      {/* Dark lens housing */}
      <circle cx={4} cy={3} r={17} fill="#363c4a" stroke="#1e222b" strokeWidth={2.5} />
      <circle cx={4} cy={3} r={12} fill="#232c3d" />
      <circle cx={4} cy={3} r={8} fill="#182233" />
      {/* Lens reflection */}
      <circle cx={0} cy={-1} r={3.5} fill="#b8e2ff" opacity={0.85} />
      <circle cx={8} cy={7} r={1.8} fill="#ffe8a6" opacity={0.6} />
      {/* Blinking REC dot */}
      {recording && (
        <circle cx={-24} cy={-2} r={4.2} fill={recOn ? "#ff3838" : "#6b2323"} />
      )}
    </g>
  );
};

// ---------- Shita: Main Character (Young Bangladeshi Woman & Aspiring Travel Vlogger) ----------
export const Shita: React.FC<{
  f: number;
  x: number;
  y: number;
  scale?: number;
  facing?: 1 | -1;
  mood?: "smile" | "happy" | "o" | "sad";
  look?: [number, number];
  backpack?: boolean;
  cameraPose?: "none" | "hold" | "film" | "wave" | "place";
  wind?: number;
  seated?: boolean;
}> = ({
  f,
  x,
  y,
  scale = 1,
  facing = 1,
  mood = "smile",
  look = [0.2, 0],
  backpack = false,
  cameraPose = "none",
  wind = 0,
  seated = false,
}) => {
  const breath = 1 + 0.024 * wobble(f, 3);
  const scarfWave = Math.sin(f * 0.14) * (5 + wind * 14);
  const hairWave = Math.sin(f * 0.12 + 0.8) * (3 + wind * 9);
  const armWave = cameraPose === "wave" ? -115 + Math.sin(f * 0.3) * 18 : 0;

  return (
    <g transform={`translate(${x} ${y}) scale(${facing * scale} ${scale})`}>
      {/* Soft ground shadow */}
      <ellipse cx={0} cy={6} rx={seated ? 62 : 52} ry={11} fill="#0e101c" opacity={0.28} />
      <g transform={`scale(${1 / breath} ${breath})`}>
        {/* Optional mustard-yellow travel backpack behind her */}
        {backpack && (
          <g transform="translate(-38 -258) rotate(-6)">
            {/* Bedroll strapped on top */}
            <rect x={-18} y={-22} width={44} height={18} rx={9} fill="#e06f55" stroke="#7d2f1e" strokeWidth={2} />
            <line x1={-6} y1={-22} x2={-6} y2={-4} stroke="#4f3728" strokeWidth={3} />
            <line x1={14} y1={-22} x2={14} y2={-4} stroke="#4f3728" strokeWidth={3} />
            {/* Main pack body */}
            <rect x={-26} y={-8} width={54} height={106} rx={18} fill="#eab02c" stroke="#855a0e" strokeWidth={2.5} />
            <rect x={-18} y={42} width={38} height={36} rx={8} fill="#d69a1a" stroke="#855a0e" strokeWidth={2} />
            <rect x={-4} y={54} width={10} height={8} rx={2} fill="#5c3e18" />
          </g>
        )}

        {/* Flowing mustard dupatta tail fluttering in the breeze */}
        <path
          d={`M -28,-258 C ${-66 - scarfWave * 0.5},-230 ${-76 - scarfWave},-172 ${-54 - scarfWave * 1.1},-118 L ${-30 - scarfWave * 0.7},-128 C ${-48 - scarfWave * 0.4},-176 -38,-222 -14,-250 Z`}
          fill="#ebb135"
          opacity={0.95}
        />

        {/* Legs / trousers */}
        {seated ? (
          <g>
            <path d="M -28,-102 L 42,-102 L 54,-12 L 26,-12 L 20,-78 L -28,-78 Z" fill="#2c3a4f" />
            <ellipse cx={44} cy={-6} rx={22} ry={9} fill="#6b4432" />
          </g>
        ) : (
          <g>
            <rect x={-26} y={-114} width={22} height={108} rx={10} fill="#2c3a4f" />
            <rect x={6} y={-114} width={22} height={108} rx={10} fill="#243042" />
            {/* Cute travel sneakers / flats */}
            <ellipse cx={-12} cy={-4} rx={21} ry={9} fill="#e8e2d5" />
            <ellipse cx={20} cy={-4} rx={21} ry={9} fill="#d6cfc2" />
            <path d="M -28,-2 L 4,-2" stroke="#d94e45" strokeWidth={3} strokeLinecap="round" />
            <path d="M 4,-2 L 36,-2" stroke="#d94e45" strokeWidth={3} strokeLinecap="round" />
          </g>
        )}

        {/* Teal kurti tunic with warm cream hem border */}
        <path
          d={`M -36,${seated ? -98 : -106} C -42,-175 -38,-242 -26,-262 L 26,-262 C 38,-242 42,-175 38,${seated ? -98 : -106} Z`}
          fill="#1f7f7d"
        />
        <rect x={-36} y={seated ? -116 : -124} width={74} height={12} rx={3} fill="#f5e6c4" opacity={0.85} />
        {/* Backpack shoulder strap */}
        {backpack && (
          <path d="M -18,-260 C -14,-218 -14,-186 -20,-158" stroke="#855a0e" strokeWidth={10} strokeLinecap="round" fill="none" />
        )}
        {/* Draped dupatta scarf across chest */}
        <path d="M -30,-256 C -10,-228 16,-228 32,-256 L 34,-234 C 12,-204 -14,-206 -34,-234 Z" fill="#f0b83a" />

        {/* Neck */}
        <rect x={-9} y={-282} width={18} height={26} rx={7} fill="#bd805a" />

        {/* Head & wavy hair — gorgeous warm dusky complexion */}
        <g transform="translate(0 -318)">
          {/* Back glossy wavy hair flowing gracefully in breeze */}
          <path
            d={`M -24,2 C ${-54 - hairWave * 0.4},20 ${-68 - hairWave},62 ${-48 - hairWave * 1.1},94 C ${-32 - hairWave * 0.7},70 ${-24 - hairWave * 0.4},44 -14,18 Z`}
            fill="#1c1514"
          />
          <path
            d={`M -30,10 C ${-48 - hairWave * 0.3},30 ${-54 - hairWave * 0.7},58 ${-42 - hairWave * 0.9},80`}
            stroke="#3d2f2b"
            strokeWidth={3.5}
            fill="none"
            opacity={0.55}
            strokeLinecap="round"
          />
          {/* Glossy hair crown */}
          <path d="M -39,-4 C -42,-46 -18,-56 4,-56 C 28,-56 43,-38 39,-4 Z" fill="#1c1514" />
          {/* Warm dusky South Asian complexion face */}
          <ellipse cx={4} cy={5} rx={34} ry={37} fill="#9c6443" />
          {/* Soft deeper jaw contour highlight for dimensional beauty */}
          <path d="M -26,12 C -22,36 2,44 26,34 C 12,38 -12,34 -26,12 Z" fill="#824f33" opacity={0.42} />
          {/* Subtle forehead sheen */}
          <ellipse cx={12} cy={-16} rx={12} ry={5} fill="#c78b63" opacity={0.3} />
          {/* Swept side hair framing brow */}
          <path d="M -32,-6 C -20,-32 10,-36 37,-10 C 28,-42 -22,-46 -34,-12 Z" fill="#1c1514" />
          {/* Soft hair sheen arc */}
          <path d="M -22,-34 Q 4,-44 22,-32" stroke="#4f3d38" strokeWidth={3} fill="none" opacity={0.5} strokeLinecap="round" />
          {/* Graceful dark arched eyebrows */}
          <path d="M -8,-5 Q -1,-9 5,-6" stroke="#1c1514" strokeWidth={2.5} fill="none" strokeLinecap="round" />
          <path d="M 15,-6 Q 22,-9 28,-4" stroke="#1c1514" strokeWidth={2.5} fill="none" strokeLinecap="round" />
          {/* Small crimson bindi */}
          <circle cx={10} cy={-12} r={3.6} fill="#c92434" stroke="#ffd875" strokeWidth={0.7} />
          {/* Tiny delicate gold stud earring */}
          <circle cx={-26} cy={12} r={4} fill="#f5cc5d" />
          <circle cx={-26} cy={19} r={2.2} fill="#e8b238" />
          {/* Warm rose-terracotta cheek blush */}
          <ellipse cx={-6} cy={13} rx={7} ry={3.8} fill="#d66b6b" opacity={0.38} />
          <ellipse cx={27} cy={13} rx={6.5} ry={3.8} fill="#d66b6b" opacity={0.38} />
          {/* Expressive luminous Face + delicate upper lash flicks */}
          <g transform="translate(10 4)">
            <Face f={f} seed={4} size={6.0} gap={24} look={look} mood={mood} ink="#21130e" />
            <path d="M -17,-4 L -21,-7 M 17,-4 L 21,-7" stroke="#1c1514" strokeWidth={2} strokeLinecap="round" />
          </g>
          {/* Delicate tiny gold nose pin */}
          <circle cx={16} cy={10} r={1.6} fill="#ffe07d" />
        </g>

        {/* Front Arm + optional Camera / Wave */}
        {cameraPose === "film" ? (
          <g transform="translate(22 -242)">
            <path d="M 0,0 C 22,-8 44,-24 62,-38" stroke="#1f7f7d" strokeWidth={18} strokeLinecap="round" fill="none" />
            <path d="M 38,-22 L 66,-40" stroke="#9c6443" strokeWidth={14} strokeLinecap="round" fill="none" />
            {/* Selfie stick / grip */}
            <line x1={68} y1={-40} x2={98} y2={-64} stroke="#363c4a" strokeWidth={6} strokeLinecap="round" />
            <circle cx={68} cy={-40} r={9} fill="#9c6443" />
            <RedCamera f={f} x={106} y={-72} scale={0.62} rotate={-14} recording glow={0.5} />
          </g>
        ) : cameraPose === "hold" ? (
          <g transform="translate(22 -240) rotate(-18)">
            <path d="M 0,0 C 20,16 36,24 52,22" stroke="#1f7f7d" strokeWidth={18} strokeLinecap="round" fill="none" />
            <path d="M 32,20 L 54,22" stroke="#9c6443" strokeWidth={14} strokeLinecap="round" fill="none" />
            <circle cx={56} cy={22} r={9} fill="#9c6443" />
            <RedCamera f={f} x={68} y={14} scale={0.58} rotate={12} glow={0.45} />
          </g>
        ) : cameraPose === "wave" ? (
          <g transform={`translate(24 -244) rotate(${armWave})`}>
            <path d="M 0,0 C 18,12 34,26 48,38" stroke="#1f7f7d" strokeWidth={18} strokeLinecap="round" fill="none" />
            <path d="M 28,22 L 50,40" stroke="#9c6443" strokeWidth={14} strokeLinecap="round" fill="none" />
            <circle cx={52} cy={42} r={9.5} fill="#9c6443" />
          </g>
        ) : cameraPose === "place" ? (
          <g transform="translate(22 -240) rotate(26)">
            <path d="M 0,0 C 22,12 40,22 58,28" stroke="#1f7f7d" strokeWidth={18} strokeLinecap="round" fill="none" />
            <path d="M 34,18 L 60,28" stroke="#9c6443" strokeWidth={14} strokeLinecap="round" fill="none" />
            <circle cx={62} cy={29} r={9} fill="#9c6443" />
          </g>
        ) : (
          <g transform="translate(22 -238) rotate(32)">
            <path d="M 0,0 C 18,18 32,32 46,44" stroke="#1f7f7d" strokeWidth={18} strokeLinecap="round" fill="none" />
            <circle cx={46} cy={44} r={9} fill="#9c6443" />
          </g>
        )}
      </g>
    </g>
  );
};

// ---------- Deba: Husband (Handsome Game Developer, Salt-Grey Beard & Spectacles) ----------
export const Deba: React.FC<{
  f: number;
  x: number;
  y: number;
  scale?: number;
  facing?: 1 | -1;
  mood?: "smile" | "happy" | "o" | "none";
  look?: [number, number];
  typing?: boolean;
  seated?: boolean;
  coffee?: boolean;
}> = ({ f, x, y, scale = 1, facing = 1, mood = "none", look = [0.6, 0.2], typing = false, seated = false, coffee = false }) => {
  const breath = 1 + 0.02 * wobble(f, 15);
  const typeL = typing ? Math.sin(f * 0.9) * 5 : 0;
  const typeR = typing ? Math.sin(f * 0.9 + 2.4) * 5 : 0;

  return (
    <g transform={`translate(${x} ${y}) scale(${facing * scale} ${scale})`}>
      <ellipse cx={0} cy={6} rx={58} ry={11} fill="#0a0c18" opacity={0.32} />
      <g transform={`scale(${1 / breath} ${breath})`}>
        {/* Legs */}
        {seated ? (
          <g>
            <path d="M -26,-106 L 46,-106 L 56,-12 L 30,-12 L 22,-80 L -26,-80 Z" fill="#1f2533" />
            <ellipse cx={46} cy={-6} rx={21} ry={9} fill="#363c4a" />
          </g>
        ) : (
          <g>
            <rect x={-26} y={-114} width={22} height={108} rx={10} fill="#1f2533" />
            <rect x={6} y={-114} width={22} height={108} rx={10} fill="#181d29" />
            <ellipse cx={-12} cy={-4} rx={22} ry={9} fill="#363c4a" />
            <ellipse cx={20} cy={-4} rx={22} ry={9} fill="#2e3340" />
          </g>
        )}

        {/* Slate-indigo Game Dev Hoodie */}
        <path
          d={`M -42,${seated ? -102 : -112} C -48,-182 -42,-250 -22,-268 L 22,-268 C 44,-250 48,-182 42,${seated ? -102 : -112} Z`}
          fill="#37435e"
        />
        {/* Hoodie collar fold */}
        <path d="M -26,-266 C -14,-248 14,-248 26,-266" stroke="#263045" strokeWidth={8} fill="none" strokeLinecap="round" />
        {/* Hoodie strings */}
        <line x1={-6} y1={-250} x2={-8} y2={-216} stroke="#cbd2e0" strokeWidth={2.5} strokeLinecap="round" />
        <line x1={8} y1={-250} x2={10} y2={-222} stroke="#cbd2e0" strokeWidth={2.5} strokeLinecap="round" />

        {/* Neck */}
        <rect x={-10} y={-288} width={20} height={26} rx={7} fill="#a8704e" />

        {/* Head — handsome jawline, salt-and-pepper hair & groomed salt-grey beard + spectacles */}
        <g transform={`translate(${typing ? 8 : 0} ${typing ? -318 : -324}) rotate(${typing ? 8 : 0})`}>
          {/* Handsome sculpted face */}
          <ellipse cx={0} cy={4} rx={35} ry={38} fill="#b87e59" />
          {/* Strong swept dark hair with subtle salt-grey temple flecks */}
          <path d="M -38,-4 C -40,-46 -14,-58 8,-55 C 32,-52 40,-34 38,-6 C 24,-24 4,-29 -18,-22 C -26,-20 -32,-14 -38,-4 Z" fill="#1e1c20" />
          <path d="M -33,-12 L -26,-22 M -28,-6 L -21,-16" stroke="#9ea6b2" strokeWidth={2.8} strokeLinecap="round" opacity={0.8} />
          <path d="M 32,-12 L 26,-22" stroke="#9ea6b2" strokeWidth={2.4} strokeLinecap="round" opacity={0.75} />

          {/* Handsome groomed salt-grey beard & moustache (soft natural blend) */}
          <path
            d="M -22,12 C -25,38 -8,48 10,48 C 28,48 39,36 37,12 C 30,22 20,26 8,26 C -6,26 -15,22 -22,12 Z"
            fill="#565c66"
          />
          {/* Subtle darker jawline depth */}
          <path
            d="M -18,24 C -16,40 -4,47 10,47 C 24,47 34,38 33,22 C 26,34 16,40 4,40 C -8,40 -14,34 -18,24 Z"
            fill="#3a3f47"
            opacity={0.45}
          />
          {/* Soft wispy salt-grey silver flecks */}
          <path
            d="M -16,22 Q -12,30 -8,36 M -7,28 Q -4,35 0,41 M 4,29 Q 6,36 9,42 M 15,28 Q 16,35 14,41 M 24,23 Q 22,30 19,36"
            stroke="#d4dae3"
            strokeWidth={1.8}
            fill="none"
            strokeLinecap="round"
            opacity={0.48}
          />
          <path
            d="M -11,32 Q -6,38 -1,40 M 10,33 Q 15,37 21,34"
            stroke="#e0e5ed"
            strokeWidth={1.4}
            fill="none"
            strokeLinecap="round"
            opacity={0.4}
          />
          {/* Neat groomed salt-grey moustache */}
          <path d="M -3,17 Q 8,11 19,17 Q 8,22 -3,17 Z" fill="#464b54" />
          <path d="M -1,17 Q 8,13 17,17" stroke="#cfd5de" strokeWidth={1.3} fill="none" strokeLinecap="round" opacity={0.5} />

          {/* Strong handsome eyebrows */}
          <path d="M -10,-6 L 2,-7 M 14,-7 L 26,-6" stroke="#262429" strokeWidth={3.2} strokeLinecap="round" />

          {/* Expressive Face */}
          <g transform="translate(8 3)">
            <Face f={f} seed={12} size={5.4} gap={24} look={look} mood={mood === "none" ? "none" : mood} ink="#21140f" />
            {/* Crisp stylish spectacles with soft blue-white lens sheen */}
            <rect x={-23} y={-9} width={21} height={17} rx={6} fill="rgba(190,226,255,0.16)" stroke="#232833" strokeWidth={2.8} />
            <rect x={2} y={-9} width={21} height={17} rx={6} fill="rgba(190,226,255,0.16)" stroke="#232833" strokeWidth={2.8} />
            <line x1={-2} y1={-1} x2={2} y2={-1} stroke="#232833" strokeWidth={2.6} />
            <line x1={-23} y1={-2} x2={-38} y2={-5} stroke="#232833" strokeWidth={2.4} />
            {/* Subtle specular lens glint */}
            <line x1={-19} y1={-5} x2={-12} y2={2} stroke="#e3f3ff" strokeWidth={2} opacity={0.55} strokeLinecap="round" />
            <line x1={6} y1={-5} x2={13} y2={2} stroke="#e3f3ff" strokeWidth={2} opacity={0.55} strokeLinecap="round" />
          </g>
        </g>

        {/* Typing arms or warm coffee wave */}
        {typing ? (
          <g>
            <path d={`M 24,-238 C 46,-218 68,-198 ${86},${-194 + typeL}`} stroke="#37435e" strokeWidth={18} strokeLinecap="round" fill="none" />
            <circle cx={86} cy={-194 + typeL} r={8.5} fill="#c48660" />
            <path d={`M 10,-234 C 32,-216 54,-196 ${70},${-190 + typeR}`} stroke="#2e3850" strokeWidth={16} strokeLinecap="round" fill="none" />
            <circle cx={70} cy={-190 + typeR} r={8} fill="#c48660" />
          </g>
        ) : coffee ? (
          <g transform="translate(26 -236) rotate(-18)">
            <path d="M 0,0 C 20,8 36,4 50,-10" stroke="#37435e" strokeWidth={18} strokeLinecap="round" fill="none" />
            <circle cx={52} cy={-12} r={9} fill="#c48660" />
            {/* Coffee mug */}
            <rect x={48} y={-34} width={22} height={24} rx={4} fill="#f2eadb" stroke="#6b5c4d" strokeWidth={2} />
            <path d="M 70,-28 C 78,-28 78,-16 70,-16" stroke="#f2eadb" strokeWidth={4} fill="none" />
          </g>
        ) : (
          <path d="M 24,-238 C 40,-206 46,-178 44,-154" stroke="#37435e" strokeWidth={18} strokeLinecap="round" fill="none" />
        )}
      </g>
    </g>
  );
};

// ---------- Paper Airplane (soft motif of wanderlust!) ----------
export const PaperPlane: React.FC<{ x: number; y: number; scale?: number; rotate?: number; opacity?: number }> = ({
  x,
  y,
  scale = 1,
  rotate = 0,
  opacity = 0.9,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`} opacity={opacity}>
    <path d="M -32,6 L 34,-14 L -6,22 Z" fill="#fff7e6" />
    <path d="M -6,22 L 34,-14 L -14,10 Z" fill="#ded3be" />
    <path d="M -32,6 L 34,-14 L -14,10 Z" fill="#f7efe0" />
  </g>
);

// ---------- Tiny Soft Steam Curl ----------
export const Steam: React.FC<{ f: number; x: number; y: number; scale?: number; opacity?: number; seed?: number }> = ({
  f,
  x,
  y,
  scale = 1,
  opacity = 0.45,
  seed = 0,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
    {[0, 1].map((i) => {
      const p = (f * 0.025 + i * 0.5 + seed * 0.17) % 1;
      const dx = Math.sin(p * Math.PI * 2 + i) * 7 + (i - 0.5) * 10;
      const dy = -p * 44;
      return (
        <path
          key={i}
          d={`M ${dx},${dy} C ${dx - 8},${dy - 10} ${dx + 8},${dy - 18} ${dx},${dy - 26}`}
          stroke="#fff7e8"
          strokeWidth={3.5}
          fill="none"
          strokeLinecap="round"
          opacity={Math.sin(p * Math.PI) * 0.8}
        />
      );
    })}
  </g>
);

// ---------- Soft Drifting Birds ----------
export const Birds: React.FC<{ f: number; count?: number; yBase?: number; color?: string; seedPrefix?: string }> = ({
  f,
  count = 6,
  yBase = 260,
  color = "#2f3d4c",
  seedPrefix = "bd",
}) => (
  <g>
    {Array.from({ length: count }, (_, k) => {
      const x = ((rnd(`${seedPrefix}x${k}`) * 2200 + f * (1.2 + rnd(`${seedPrefix}s${k}`) * 1.1)) % 2200) - 140;
      const y = yBase + rnd(`${seedPrefix}y${k}`) * 150 + Math.sin(f * 0.06 + k) * 12;
      const flap = Math.sin(f * 0.24 + k * 1.7) * 9;
      const s = 0.6 + rnd(`${seedPrefix}z${k}`) * 0.7;
      return (
        <path
          key={k}
          transform={`translate(${x} ${y}) scale(${s})`}
          d={`M -18,${flap} Q -8,-10 0,0 Q 8,-10 18,${flap}`}
          stroke={color}
          strokeWidth={3}
          fill="none"
          strokeLinecap="round"
          opacity={0.75}
        />
      );
    })}
  </g>
);

// ---------- Soft Floating Particles / Sparkles ----------
export const SparkleDust: React.FC<{ f: number; count?: number; color?: string; opacity?: number; seedPrefix?: string }> = ({
  f,
  count = 32,
  color = "#ffe89e",
  opacity = 0.65,
  seedPrefix = "sp",
}) => (
  <g>
    {Array.from({ length: count }, (_, k) => {
      const x = rnd(`${seedPrefix}x${k}`) * 1920;
      const y = (rnd(`${seedPrefix}y${k}`) * 1080 - f * (0.4 + rnd(`${seedPrefix}v${k}`) * 0.7) + 4000) % 1080;
      const r = 1.8 + rnd(`${seedPrefix}r${k}`) * 3.2;
      const tw = 0.4 + 0.6 * Math.abs(Math.sin(f * 0.07 + k * 2.1));
      return <circle key={k} cx={x} cy={y} r={r} fill={color} opacity={opacity * tw} />;
    })}
  </g>
);

// ---------- Stylized Pinned World Map ----------
export const WorldMap: React.FC<{ f: number; x: number; y: number; scale?: number }> = ({ f, x, y, scale = 1 }) => {
  const pulse = 0.6 + 0.4 * Math.sin(f * 0.14);
  const flightT = eio(ramp((f % 180), 0, 120));
  const fx = lerp(310, 110, flightT);
  const fy = lerp(115, 78, flightT) - Math.sin(flightT * Math.PI) * 58;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Corkboard frame */}
      <rect x={-14} y={-14} width={448} height={248} rx={12} fill="#6b4428" stroke="#422614" strokeWidth={4} />
      <rect x={0} y={0} width={420} height={220} rx={6} fill="#efe3c8" />
      {/* Subtle ocean tint */}
      <rect x={8} y={8} width={404} height={204} rx={4} fill="#cfe3e8" opacity={0.55} />
      {/* Soft stylized continents */}
      <path d="M 38,54 C 58,36 96,38 118,62 C 122,82 96,98 86,120 C 78,136 92,158 80,182 C 62,188 52,162 54,142 C 42,118 28,84 38,54 Z" fill="#82ab86" opacity={0.9} />
      <path d="M 176,46 C 216,32 256,42 268,66 C 262,88 238,94 226,112 C 218,136 226,162 204,174 C 184,168 178,138 184,114 C 166,94 158,64 176,46 Z" fill="#90b88f" opacity={0.9} />
      <path d="M 264,52 C 304,36 364,46 378,78 C 382,102 356,124 328,128 C 306,126 286,118 274,100 C 258,86 254,66 264,52 Z" fill="#7aa681" opacity={0.9} />
      <path d="M 332,144 C 354,136 382,146 382,168 C 378,184 348,188 334,172 Z" fill="#8db38a" opacity={0.9} />
      {/* Dotted dream flight arcs from Bangladesh! */}
      <path d="M 310,115 Q 235,35 178,74" stroke="#d94e45" strokeWidth={2.5} strokeDasharray="5 6" fill="none" opacity={0.85} />
      <path d="M 310,115 Q 210,14 110,78" stroke="#d94e45" strokeWidth={2.5} strokeDasharray="5 6" fill="none" opacity={0.75} />
      <path d="M 310,115 Q 345,105 358,158" stroke="#d94e45" strokeWidth={2.5} strokeDasharray="5 6" fill="none" opacity={0.75} />
      {/* Red pushpins */}
      {[
        [310, 115],
        [178, 74],
        [110, 78],
        [358, 158],
      ].map(([px, py], idx) => (
        <g key={idx}>
          {idx === 0 && <circle cx={px} cy={py} r={10 + pulse * 6} fill="#d94e45" opacity={0.35} />}
          <circle cx={px} cy={py} r={5.5} fill="#d94e45" stroke="#fff7e6" strokeWidth={1.8} />
        </g>
      ))}
      {/* Tiny moving paper dot along the dream arc */}
      <circle cx={fx} cy={fy} r={4} fill="#ffd25a" />
      {/* Tiny "DHAKA" pin label */}
      <text x={316} y={136} fontSize={12} fontWeight="bold" fill="#4f3728" fontFamily="sans-serif" letterSpacing={0.6}>
        DHAKA
      </text>
    </g>
  );
};
