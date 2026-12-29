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
      {glow > 0.01 && <Glow x={0} y={0} r={90} warm opacity={glow} />}
      <circle cx={-34} cy={-16} r={5} fill="none" stroke="#8a2c24" strokeWidth={3} />
      <rect x={-36} y={-22} width={72} height={46} rx={10} fill="#d94e45" stroke="#611c17" strokeWidth={2.5} />
      <rect x={-34} y={-20} width={68} height={15} rx={7} fill="#f7ebd2" opacity={0.92} />
      <rect x={16} y={-28} width={12} height={8} rx={3} fill="#e8c36b" stroke="#611c17" strokeWidth={2} />
      <rect x={-16} y={-27} width={22} height={7} rx={3} fill="#5c626e" stroke="#2c313b" strokeWidth={2} />
      <rect x={-26} y={-16} width={14} height={8} rx={2} fill="#fff3c4" stroke="#611c17" strokeWidth={1.5} />
      <circle cx={4} cy={3} r={17} fill="#363c4a" stroke="#1e222b" strokeWidth={2.5} />
      <circle cx={4} cy={3} r={12} fill="#232c3d" />
      <circle cx={4} cy={3} r={8} fill="#182233" />
      <circle cx={0} cy={-1} r={3.5} fill="#b8e2ff" opacity={0.85} />
      <circle cx={8} cy={7} r={1.8} fill="#ffe8a6" opacity={0.6} />
      {recording && <circle cx={-24} cy={-2} r={4.2} fill={recOn ? "#ff3838" : "#6b2323"} />}
    </g>
  );
};

// ---------- Shita: Main Character (Very Beautiful, Warm Dusky Complexion) ----------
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
  const scarfWave = Math.sin(f * 0.14) * (5 + wind * 15);
  const hairWave = Math.sin(f * 0.12 + 0.8) * (3 + wind * 10);
  const armWave = cameraPose === "wave" ? -115 + Math.sin(f * 0.3) * 18 : 0;

  return (
    <g transform={`translate(${x} ${y}) scale(${facing * scale} ${scale})`}>
      <ellipse cx={0} cy={6} rx={seated ? 62 : 52} ry={11} fill="#0e101c" opacity={0.28} />
      <g transform={`scale(${1 / breath} ${breath})`}>
        {backpack && (
          <g transform="translate(-38 -258) rotate(-6)">
            <rect x={-18} y={-22} width={44} height={18} rx={9} fill="#e06f55" stroke="#7d2f1e" strokeWidth={2} />
            <line x1={-6} y1={-22} x2={-6} y2={-4} stroke="#4f3728" strokeWidth={3} />
            <line x1={14} y1={-22} x2={14} y2={-4} stroke="#4f3728" strokeWidth={3} />
            <rect x={-26} y={-8} width={54} height={106} rx={18} fill="#eab02c" stroke="#855a0e" strokeWidth={2.5} />
            <rect x={-18} y={42} width={38} height={36} rx={8} fill="#d69a1a" stroke="#855a0e" strokeWidth={2} />
            <rect x={-4} y={54} width={10} height={8} rx={2} fill="#5c3e18" />
            {/* Side water bottle */}
            <rect x={-32} y={50} width={11} height={30} rx={4} fill="#5aa8c9" stroke="#2d5f75" strokeWidth={1.5} />
            <rect x={-30} y={46} width={7} height={5} rx={1.5} fill="#2d5f75" />
          </g>
        )}

        <path
          d={`M -28,-258 C ${-66 - scarfWave * 0.5},-230 ${-76 - scarfWave},-172 ${-54 - scarfWave * 1.1},-118 L ${-30 - scarfWave * 0.7},-128 C ${-48 - scarfWave * 0.4},-176 -38,-222 -14,-250 Z`}
          fill="#ebb135"
          opacity={0.95}
        />

        {seated ? (
          <g>
            <path d="M -28,-102 L 42,-102 L 54,-12 L 26,-12 L 20,-78 L -28,-78 Z" fill="#2c3a4f" />
            <ellipse cx={44} cy={-6} rx={22} ry={9} fill="#6b4432" />
          </g>
        ) : (
          <g>
            <rect x={-26} y={-114} width={22} height={108} rx={10} fill="#2c3a4f" />
            <rect x={6} y={-114} width={22} height={108} rx={10} fill="#243042" />
            <ellipse cx={-12} cy={-4} rx={21} ry={9} fill="#e8e2d5" />
            <ellipse cx={20} cy={-4} rx={21} ry={9} fill="#d6cfc2" />
            <path d="M -28,-2 L 4,-2" stroke="#d94e45" strokeWidth={3} strokeLinecap="round" />
            <path d="M 4,-2 L 36,-2" stroke="#d94e45" strokeWidth={3} strokeLinecap="round" />
          </g>
        )}

        <path
          d={`M -36,${seated ? -98 : -106} C -42,-175 -38,-242 -26,-262 L 26,-262 C 38,-242 42,-175 38,${seated ? -98 : -106} Z`}
          fill="#1f7f7d"
        />
        <rect x={-36} y={seated ? -116 : -124} width={74} height={12} rx={3} fill="#f5e6c4" opacity={0.85} />
        {/* Delicate kurti embroidery band */}
        <path d={`M -34,${seated ? -110 : -118} L 36,${seated ? -110 : -118}`} stroke="#d94e45" strokeWidth={2.2} strokeDasharray="5 5" opacity={0.65} />
        {backpack && (
          <path d="M -18,-260 C -14,-218 -14,-186 -20,-158" stroke="#855a0e" strokeWidth={10} strokeLinecap="round" fill="none" />
        )}
        <path d="M -30,-256 C -10,-228 16,-228 32,-256 L 34,-234 C 12,-204 -14,-206 -34,-234 Z" fill="#f0b83a" />

        <rect x={-9} y={-282} width={18} height={26} rx={7} fill="#bd805a" />

        <g transform="translate(0 -318)">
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
          <path d="M -39,-4 C -42,-46 -18,-56 4,-56 C 28,-56 43,-38 39,-4 Z" fill="#1c1514" />
          <ellipse cx={4} cy={5} rx={34} ry={37} fill="#9c6443" />
          <path d="M -26,12 C -22,36 2,44 26,34 C 12,38 -12,34 -26,12 Z" fill="#824f33" opacity={0.42} />
          <ellipse cx={12} cy={-16} rx={12} ry={5} fill="#c78b63" opacity={0.3} />
          <path d="M -32,-6 C -20,-32 10,-36 37,-10 C 28,-42 -22,-46 -34,-12 Z" fill="#1c1514" />
          <path d="M -22,-34 Q 4,-44 22,-32" stroke="#4f3d38" strokeWidth={3} fill="none" opacity={0.5} strokeLinecap="round" />
          <path d="M -8,-5 Q -1,-9 5,-6" stroke="#1c1514" strokeWidth={2.5} fill="none" strokeLinecap="round" />
          <path d="M 15,-6 Q 22,-9 28,-4" stroke="#1c1514" strokeWidth={2.5} fill="none" strokeLinecap="round" />
          <circle cx={10} cy={-12} r={3.6} fill="#c92434" stroke="#ffd875" strokeWidth={0.7} />
          <circle cx={-26} cy={12} r={4} fill="#f5cc5d" />
          <circle cx={-26} cy={19} r={2.2} fill="#e8b238" />
          <ellipse cx={-6} cy={13} rx={7} ry={3.8} fill="#d66b6b" opacity={0.38} />
          <ellipse cx={27} cy={13} rx={6.5} ry={3.8} fill="#d66b6b" opacity={0.38} />
          <g transform="translate(10 4)">
            <Face f={f} seed={4} size={6.0} gap={24} look={look} mood={mood} ink="#21130e" />
            <path d="M -17,-4 L -21,-7 M 17,-4 L 21,-7" stroke="#1c1514" strokeWidth={2} strokeLinecap="round" />
          </g>
          <circle cx={16} cy={10} r={1.6} fill="#ffe07d" />
        </g>

        {cameraPose === "film" ? (
          <g transform="translate(22 -242)">
            <path d="M 0,0 C 22,-8 44,-24 62,-38" stroke="#1f7f7d" strokeWidth={18} strokeLinecap="round" fill="none" />
            <path d="M 38,-22 L 66,-40" stroke="#9c6443" strokeWidth={14} strokeLinecap="round" fill="none" />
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

        <path
          d={`M -42,${seated ? -102 : -112} C -48,-182 -42,-250 -22,-268 L 22,-268 C 44,-250 48,-182 42,${seated ? -102 : -112} Z`}
          fill="#37435e"
        />
        <path d="M -26,-266 C -14,-248 14,-248 26,-266" stroke="#263045" strokeWidth={8} fill="none" strokeLinecap="round" />
        <line x1={-6} y1={-250} x2={-8} y2={-216} stroke="#cbd2e0" strokeWidth={2.5} strokeLinecap="round" />
        <line x1={8} y1={-250} x2={10} y2={-222} stroke="#cbd2e0" strokeWidth={2.5} strokeLinecap="round" />
        <rect x={-10} y={-288} width={20} height={26} rx={7} fill="#a8704e" />

        <g transform={`translate(${typing ? 8 : 0} ${typing ? -318 : -324}) rotate(${typing ? 8 : 0})`}>
          <ellipse cx={0} cy={4} rx={35} ry={38} fill="#b87e59" />
          <path d="M -38,-4 C -40,-46 -14,-58 8,-55 C 32,-52 40,-34 38,-6 C 24,-24 4,-29 -18,-22 C -26,-20 -32,-14 -38,-4 Z" fill="#1e1c20" />
          <path d="M -33,-12 L -26,-22 M -28,-6 L -21,-16" stroke="#9ea6b2" strokeWidth={2.8} strokeLinecap="round" opacity={0.8} />
          <path d="M 32,-12 L 26,-22" stroke="#9ea6b2" strokeWidth={2.4} strokeLinecap="round" opacity={0.75} />

          <path
            d="M -22,12 C -25,38 -8,48 10,48 C 28,48 39,36 37,12 C 30,22 20,26 8,26 C -6,26 -15,22 -22,12 Z"
            fill="#565c66"
          />
          <path
            d="M -18,24 C -16,40 -4,47 10,47 C 24,47 34,38 33,22 C 26,34 16,40 4,40 C -8,40 -14,34 -18,24 Z"
            fill="#3a3f47"
            opacity={0.45}
          />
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
          <path d="M -3,17 Q 8,11 19,17 Q 8,22 -3,17 Z" fill="#464b54" />
          <path d="M -1,17 Q 8,13 17,17" stroke="#cfd5de" strokeWidth={1.3} fill="none" strokeLinecap="round" opacity={0.5} />

          <path d="M -10,-6 L 2,-7 M 14,-7 L 26,-6" stroke="#262429" strokeWidth={3.2} strokeLinecap="round" />

          <g transform="translate(8 3)">
            <Face f={f} seed={12} size={5.4} gap={24} look={look} mood={mood === "none" ? "none" : mood} ink="#21140f" />
            <rect x={-23} y={-9} width={21} height={17} rx={6} fill="rgba(190,226,255,0.16)" stroke="#232833" strokeWidth={2.8} />
            <rect x={2} y={-9} width={21} height={17} rx={6} fill="rgba(190,226,255,0.16)" stroke="#232833" strokeWidth={2.8} />
            <line x1={-2} y1={-1} x2={2} y2={-1} stroke="#232833" strokeWidth={2.6} />
            <line x1={-23} y1={-2} x2={-38} y2={-5} stroke="#232833" strokeWidth={2.4} />
            <line x1={-19} y1={-5} x2={-12} y2={2} stroke="#e3f3ff" strokeWidth={2} opacity={0.55} strokeLinecap="round" />
            <line x1={6} y1={-5} x2={13} y2={2} stroke="#e3f3ff" strokeWidth={2} opacity={0.55} strokeLinecap="round" />
          </g>
        </g>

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

// ---------- Paper Airplane ----------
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

// ---------- Soft Steam Curl ----------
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

// ---------- Drifting Birds ----------
export const Birds: React.FC<{
  f: number;
  count?: number;
  yBase?: number;
  spanW?: number;
  color?: string;
  seedPrefix?: string;
}> = ({ f, count = 6, yBase = 260, spanW = 1320, color = "#2f3d4c", seedPrefix = "bd" }) => (
  <g>
    {Array.from({ length: count }, (_, k) => {
      const x = ((rnd(`${seedPrefix}x${k}`) * spanW + f * (1.2 + rnd(`${seedPrefix}s${k}`) * 1.1)) % spanW) - 120;
      const y = yBase + rnd(`${seedPrefix}y${k}`) * 200 + Math.sin(f * 0.06 + k) * 12;
      const flap = Math.sin(f * 0.24 + k * 1.7) * 9;
      const s = 0.65 + rnd(`${seedPrefix}z${k}`) * 0.7;
      return (
        <path
          key={k}
          transform={`translate(${x} ${y}) scale(${s})`}
          d={`M -18,${flap} Q -8,-10 0,0 Q 8,-10 18,${flap}`}
          stroke={color}
          strokeWidth={3.2}
          fill="none"
          strokeLinecap="round"
          opacity={0.78}
        />
      );
    })}
  </g>
);

// ---------- Floating Sparkles / Dust Motes (portrait 1080x1920 default!) ----------
export const SparkleDust: React.FC<{
  f: number;
  count?: number;
  color?: string;
  opacity?: number;
  seedPrefix?: string;
  w?: number;
  h?: number;
}> = ({ f, count = 32, color = "#ffe89e", opacity = 0.65, seedPrefix = "sp", w = 1080, h = 1920 }) => (
  <g>
    {Array.from({ length: count }, (_, k) => {
      const x = rnd(`${seedPrefix}x${k}`) * w;
      const y = (rnd(`${seedPrefix}y${k}`) * h - f * (0.45 + rnd(`${seedPrefix}v${k}`) * 0.8) + 6000) % h;
      const r = 1.8 + rnd(`${seedPrefix}r${k}`) * 3.4;
      const tw = 0.4 + 0.6 * Math.abs(Math.sin(f * 0.07 + k * 2.1));
      return <circle key={k} cx={x} cy={y} r={r} fill={color} opacity={opacity * tw} />;
    })}
  </g>
);

// ---------- Stylized Pinned World Map with Polaroid Postcards ----------
export const WorldMap: React.FC<{ f: number; x: number; y: number; scale?: number }> = ({ f, x, y, scale = 1 }) => {
  const pulse = 0.6 + 0.4 * Math.sin(f * 0.14);
  const flightT = eio(ramp(f % 180, 0, 120));
  const fx = lerp(310, 110, flightT);
  const fy = lerp(115, 78, flightT) - Math.sin(flightT * Math.PI) * 58;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x={-14} y={-14} width={448} height={248} rx={12} fill="#6b4428" stroke="#422614" strokeWidth={4} />
      <rect x={0} y={0} width={420} height={220} rx={6} fill="#efe3c8" />
      <rect x={8} y={8} width={404} height={204} rx={4} fill="#cfe3e8" opacity={0.55} />
      <path d="M 38,54 C 58,36 96,38 118,62 C 122,82 96,98 86,120 C 78,136 92,158 80,182 C 62,188 52,162 54,142 C 42,118 28,84 38,54 Z" fill="#82ab86" opacity={0.9} />
      <path d="M 176,46 C 216,32 256,42 268,66 C 262,88 238,94 226,112 C 218,136 226,162 204,174 C 184,168 178,138 184,114 C 166,94 158,64 176,46 Z" fill="#90b88f" opacity={0.9} />
      <path d="M 264,52 C 304,36 364,46 378,78 C 382,102 356,124 328,128 C 306,126 286,118 274,100 C 258,86 254,66 264,52 Z" fill="#7aa681" opacity={0.9} />
      <path d="M 332,144 C 354,136 382,146 382,168 C 378,184 348,188 334,172 Z" fill="#8db38a" opacity={0.9} />
      <path d="M 310,115 Q 235,35 178,74" stroke="#d94e45" strokeWidth={2.5} strokeDasharray="5 6" fill="none" opacity={0.85} />
      <path d="M 310,115 Q 210,14 110,78" stroke="#d94e45" strokeWidth={2.5} strokeDasharray="5 6" fill="none" opacity={0.75} />
      <path d="M 310,115 Q 345,105 358,158" stroke="#d94e45" strokeWidth={2.5} strokeDasharray="5 6" fill="none" opacity={0.75} />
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
      <circle cx={fx} cy={fy} r={4} fill="#ffd25a" />
      <text x={316} y={136} fontSize={12} fontWeight="bold" fill="#4f3728" fontFamily="sans-serif" letterSpacing={0.6}>
        DHAKA
      </text>
      {/* Compass rose accent bottom-left */}
      <g transform="translate(46 184)" opacity={0.75}>
        <circle r={16} fill="none" stroke="#6b4428" strokeWidth={1.8} />
        <polygon points="0,-13 3,0 0,13 -3,0" fill="#d94e45" />
        <polygon points="-13,0 0,-3 13,0 0,3" fill="#6b4428" />
      </g>
      {/* Mini pinned polaroid postcards */}
      <g transform="translate(388 192) rotate(12)">
        <rect x={-26} y={-28} width={52} height={60} rx={3} fill="#fffaf0" stroke="#7d6e5d" strokeWidth={1.5} />
        <rect x={-20} y={-22} width={40} height={36} rx={2} fill="#509b91" />
        <circle cx={8} cy={-12} r={5} fill="#ffd966" />
        <circle cx={0} cy={-24} r={3.5} fill="#d94e45" />
      </g>
      <g transform="translate(26 -2) rotate(-10)">
        <rect x={-24} y={-26} width={48} height={54} rx={3} fill="#fffaf0" stroke="#7d6e5d" strokeWidth={1.5} />
        <rect x={-18} y={-20} width={36} height={32} rx={2} fill="#d9896c" />
        <path d="M -18,12 L -4,-4 L 18,12 Z" fill="#5e3a38" />
        <circle cx={0} cy={-22} r={3.5} fill="#d94e45" />
      </g>
    </g>
  );
};

// ---------- Warm Fairy String Lights ----------
export const FairyLights: React.FC<{ f: number; x1: number; x2: number; y: number; sag?: number; bulbs?: number; color?: string }> = ({
  f,
  x1,
  x2,
  y,
  sag = 70,
  bulbs = 11,
  color = "#ffe099",
}) => {
  const xm = (x1 + x2) / 2;
  const pts = Array.from({ length: bulbs }, (_, i) => {
    const t = i / (bulbs - 1);
    const px = lerp(x1, x2, t);
    const py = (1 - t) * (1 - t) * y + 2 * (1 - t) * t * (y + sag) + t * t * y;
    return { px, py, tw: 0.65 + 0.35 * Math.sin(f * 0.1 + i * 1.4) };
  });
  return (
    <g>
      <path d={`M ${x1},${y} Q ${xm},${y + sag} ${x2},${y}`} stroke="#2c2623" strokeWidth={2.5} fill="none" opacity={0.75} />
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={p.px} cy={p.py + 5} r={16} fill={color} opacity={0.22 * p.tw} />
          <circle cx={p.px} cy={p.py + 5} r={5.2} fill={color} opacity={0.95 * p.tw} />
        </g>
      ))}
    </g>
  );
};

// ---------- Cozy Terracotta Potted Plant / Trailing Pothos ----------
export const PottedPlant: React.FC<{ x: number; y: number; scale?: number; f?: number; trailing?: boolean }> = ({
  x,
  y,
  scale = 1,
  f = 0,
  trailing = false,
}) => {
  const sway = Math.sin(f * 0.08 + x * 0.02) * 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {trailing ? (
        <g>
          <path d={`M -12,-14 C ${-28 + sway},24 ${-22 - sway},74 ${-10 + sway},120`} stroke="#3a6e46" strokeWidth={3.5} fill="none" />
          <path d={`M 14,-14 C ${26 - sway},34 ${32 + sway},88 ${20 - sway},145`} stroke="#2f5e3b" strokeWidth={3.5} fill="none" />
          {[-14, 18, 52, 86, 114].map((ly, i) => (
            <ellipse
              key={i}
              cx={i % 2 ? 22 + (i % 3) * 4 : -18 - (i % 2) * 6}
              cy={ly}
              rx={11}
              ry={6.5}
              fill={i % 2 ? "#4fa362" : "#3f8550"}
              transform={`rotate(${i % 2 ? 28 : -32} ${i % 2 ? 22 : -18} ${ly})`}
            />
          ))}
        </g>
      ) : (
        <g transform={`rotate(${sway * 0.4})`}>
          <path d="M -2,-26 C -26,-62 -46,-68 -48,-96 C -22,-84 -10,-62 -2,-26 Z" fill="#3f8550" />
          <path d="M 2,-26 C 28,-66 48,-72 52,-100 C 24,-86 12,-62 2,-26 Z" fill="#4fa362" />
          <path d="M 0,-28 C -8,-78 0,-116 0,-124 C 12,-96 14,-62 0,-28 Z" fill="#5fb86f" />
        </g>
      )}
      <polygon points="-24,-28 24,-28 18,12 -18,12" fill="#b86042" stroke="#6e321e" strokeWidth={2} />
      <rect x={-27} y={-34} width={54} height={9} rx={3} fill="#cc704f" stroke="#6e321e" strokeWidth={2} />
    </g>
  );
};

// ---------- Woven Bangladeshi Floor Rug (Sotoronji) ----------
export const SotoronjiRug: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={0} y={0} width={w} height={h} rx={12} fill="#8c3b36" stroke="#521d1a" strokeWidth={3} />
    <rect x={16} y={10} width={w - 32} height={h - 20} rx={6} fill="#b55948" opacity={0.8} />
    <line x1={26} y1={h * 0.3} x2={w - 26} y2={h * 0.3} stroke="#f0c36d" strokeWidth={4} strokeDasharray="16 10" opacity={0.85} />
    <line x1={26} y1={h * 0.7} x2={w - 26} y2={h * 0.7} stroke="#f0c36d" strokeWidth={4} strokeDasharray="16 10" opacity={0.85} />
    <rect x={w * 0.25} y={h * 0.36} width={w * 0.5} height={h * 0.28} rx={4} fill="#266e6b" opacity={0.75} />
  </g>
);

// ---------- Classic Bangladeshi Hurricane Lantern (Hariken) ----------
export const LanternHariken: React.FC<{ f: number; x: number; y: number; scale?: number }> = ({ f, x, y, scale = 1 }) => {
  const flick = 0.85 + 0.15 * Math.sin(f * 0.33);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <Glow x={0} y={-2} r={95} warm opacity={0.55 * flick} />
      <path d="M -14,-22 C -14,-38 14,-38 14,-22" stroke="#423123" strokeWidth={2.5} fill="none" />
      <rect x={-10} y={-22} width={20} height={6} rx={2} fill="#6b4428" />
      <ellipse cx={0} cy={-2} rx={12} ry={16} fill="#fff3c4" stroke="#b87d32" strokeWidth={2} opacity={0.92} />
      <ellipse cx={0} cy={0} rx={5.5} ry={9} fill="#ffae34" opacity={flick} />
      <ellipse cx={0} cy={2} rx={3} ry={5} fill="#fff9d6" opacity={flick} />
      <rect x={-14} y={13} width={28} height={10} rx={4} fill="#5c3820" />
    </g>
  );
};

// ---------- Swaying Bangladeshi Kashful / River Reeds ----------
export const KashfulReed: React.FC<{ f: number; x: number; y: number; scale?: number; flip?: boolean }> = ({
  f,
  x,
  y,
  scale = 1,
  flip = false,
}) => {
  const sw = Math.sin(f * 0.06 + x * 0.03) * 14;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      {[
        { dx: -18, h: 170, w: 3 },
        { dx: 0, h: 225, w: 4 },
        { dx: 22, h: 155, w: 3 },
      ].map((r, i) => (
        <g key={i}>
          <path d={`M ${r.dx},0 Q ${r.dx + sw * 0.4},${-r.h * 0.55} ${r.dx + sw + (i - 1) * 16},${-r.h}`} stroke="#2c2433" strokeWidth={r.w} fill="none" />
          <ellipse
            cx={r.dx + sw + (i - 1) * 16}
            cy={-r.h - 24}
            rx={11}
            ry={32}
            fill="#f7ede0"
            opacity={0.9}
            transform={`rotate(${sw * 0.6 + (i - 1) * 8} ${r.dx + sw + (i - 1) * 16} ${-r.h - 24})`}
          />
        </g>
      ))}
    </g>
  );
};

// ---------- Floating Water-Lily / Lotus Pad ----------
export const LotusPad: React.FC<{ f: number; x: number; y: number; scale?: number; bloom?: boolean }> = ({
  f,
  x,
  y,
  scale = 1,
  bloom = false,
}) => {
  const bob = Math.sin(f * 0.08 + x * 0.05) * 3;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${scale})`}>
      <ellipse cx={0} cy={0} rx={36} ry={10} fill="#2d6b4f" stroke="#1b4532" strokeWidth={1.5} />
      <polygon points="0,0 32,-6 32,6" fill="#5e3e58" opacity={0.65} />
      {bloom && (
        <g transform="translate(-4 -8)">
          <ellipse cx={-9} cy={0} rx={10} ry={5} fill="#f29cb8" transform="rotate(-24 -9 0)" />
          <ellipse cx={9} cy={0} rx={10} ry={5} fill="#f29cb8" transform="rotate(24 9 0)" />
          <ellipse cx={0} cy={-4} rx={8} ry={10} fill="#ffc2d6" />
          <circle cx={0} cy={-2} r={3.5} fill="#ffd966" />
        </g>
      )}
    </g>
  );
};

// ---------- Hilltop Fluttering Triangular Buntings ----------
export const BuntingFlags: React.FC<{ f: number; x1: number; x2: number; y: number; sag?: number }> = ({ f, x1, x2, y, sag = 42 }) => {
  const colors = ["#ff6b6b", "#ffd93d", "#6bcb77", "#4d96ff", "#ff9f43"];
  const xm = (x1 + x2) / 2;
  const count = 12;
  return (
    <g>
      <path d={`M ${x1},${y} Q ${xm},${y + sag} ${x2},${y}`} stroke="#4f3728" strokeWidth={3} fill="none" />
      {Array.from({ length: count }, (_, i) => {
        const t = (i + 0.5) / count;
        const px = lerp(x1, x2, t);
        const py = (1 - t) * (1 - t) * y + 2 * (1 - t) * t * (y + sag) + t * t * y;
        const fl = Math.sin(f * 0.25 + i * 0.9) * 8;
        return (
          <polygon
            key={i}
            points={`${px - 14},${py} ${px + 14},${py} ${px + fl},${py + 30}`}
            fill={colors[i % colors.length]}
            opacity={0.92}
          />
        );
      })}
    </g>
  );
};

// ---------- Graceful Coconut / Palm Tree Silhouette ----------
export const PalmTree: React.FC<{ f: number; x: number; y: number; scale?: number; color?: string }> = ({
  f,
  x,
  y,
  scale = 1,
  color = "#1f3830",
}) => {
  const sway = Math.sin(f * 0.05 + x * 0.01) * 5;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d={`M 0,0 Q ${-12 + sway * 0.3},-95 ${-4 + sway},-190`} stroke={color} strokeWidth={13} fill="none" strokeLinecap="round" />
      {[-120, -65, -20, 25, 75, 130].map((a, i) => (
        <path
          key={i}
          transform={`translate(${-4 + sway} -190) rotate(${a + sway * 0.4})`}
          d="M 0,0 Q 32,-18 68,4 Q 34,0 0,6 Z"
          fill={color}
        />
      ))}
    </g>
  );
};
