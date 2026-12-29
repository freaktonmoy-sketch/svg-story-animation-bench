import React from "react";
import { lerp, rnd, wobble } from "./kit/helpers";
import { Face, Glow } from "./kit/parts";

// =========================================================================
// RURAL BANGLADESHI CHARACTER CAST — Simu's Journey
// =========================================================================

// Young Simu (bright rural girl in blue-white school frock, two braids & books)
export const SimuYoung: React.FC<{
  f: number;
  x: number;
  y: number;
  scale?: number;
  facing?: 1 | -1;
  mood?: "smile" | "happy" | "sad" | "o";
  look?: [number, number];
  holdBooks?: boolean;
  pose?: "stand" | "hug" | "walk" | "point";
  talk?: number;
}> = ({ f, x, y, scale = 1, facing = 1, mood = "happy", look = [0.2, 0], holdBooks = false, pose = "stand", talk = 0 }) => {
  const breath = 1 + 0.025 * wobble(f, 5);
  const walkSwing = pose === "walk" ? Math.sin(f * 0.25) * 14 : 0;
  const talkTilt = talk > 0.1 ? Math.sin(f * 0.28) * talk * 2.2 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${facing * scale} ${scale})`}>
      <ellipse cx={0} cy={6} rx={42} ry={9} fill="#0e101c" opacity={0.28} />
      <g transform={`scale(${1 / breath} ${breath})`}>
        {/* Braids with white school ribbons */}
        <path d="M -26,-230 C -44,-202 -46,-168 -36,-142" stroke="#1c1514" strokeWidth={12} strokeLinecap="round" fill="none" />
        <path d="M 26,-230 C 42,-202 44,-168 34,-142" stroke="#1c1514" strokeWidth={12} strokeLinecap="round" fill="none" />
        <circle cx={-37} cy={-152} r={5} fill="#fff8eb" />
        <circle cx={35} cy={-152} r={5} fill="#fff8eb" />

        {/* Legs */}
        <rect x={-18} y={-86 + walkSwing * 0.2} width={15} height={82} rx={7} fill="#a86f4c" />
        <rect x={5} y={-86 - walkSwing * 0.2} width={15} height={82} rx={7} fill="#96603f" />
        {/* Sandals */}
        <ellipse cx={-10} cy={-4} rx={17} ry={7} fill="#6b3d2e" />
        <ellipse cx={14} cy={-4} rx={17} ry={7} fill="#593124" />

        {/* School frock (Bangladesh rural sky-blue & crisp white collar/hem) */}
        <path d="M -24,-196 L 24,-196 L 42,-78 L -42,-78 Z" fill="#2c7da0" stroke="#1a4e66" strokeWidth={2} />
        <rect x={-40} y={-90} width={80} height={11} rx={3} fill="#fff8eb" />
        {/* White collar & ribbon */}
        <path d="M -20,-196 L 0,-172 L 20,-196 Z" fill="#fff8eb" />

        {/* Neck */}
        <rect x={-7} y={-212} width={14} height={18} rx={6} fill="#9c6443" />

        {/* Head */}
        <g transform={`translate(0 ${-240 + talk * 1.4}) rotate(${talkTilt})`}>
          <path d="M -32,-4 C -36,-42 -12,-50 4,-50 C 24,-50 36,-36 32,-4 Z" fill="#1c1514" />
          <ellipse cx={2} cy={4} rx={29} ry={31} fill="#a86f4c" />
          <path d="M -28,-6 C -14,-28 10,-32 30,-8 C 22,-36 -18,-38 -28,-10 Z" fill="#1c1514" />
          <circle cx={6} cy={-9} r={2.8} fill="#c92434" />
          <ellipse cx={-6} cy={12} rx={5.5} ry={3} fill="#d66b6b" opacity={0.35} />
          <ellipse cx={20} cy={12} rx={5.5} ry={3} fill="#d66b6b" opacity={0.35} />
          <g transform="translate(6 4)">
            <Face f={f} seed={7} size={5.2} gap={20} look={look} mood={mood} ink="#21130e" talk={talk} />
          </g>
        </g>

        {/* Arms + Schoolbooks */}
        {holdBooks ? (
          <g transform="translate(8 -150)">
            <rect x={-22} y={-22} width={44} height={36} rx={4} fill="#d9534f" stroke="#7a2421" strokeWidth={2} />
            <rect x={-18} y={-14} width={40} height={32} rx={4} fill="#4fa866" stroke="#225730" strokeWidth={2} />
            <line x1={-12} y1={-6} x2={14} y2={-6} stroke="#fff8eb" strokeWidth={2.5} />
            <path d={pose === "hug" ? "M -28,-20 Q -6,8 14,4" : "M -26,-26 Q -4,0 16,-4"} stroke="#a86f4c" strokeWidth={12} strokeLinecap="round" fill="none" />
            <circle cx={14} cy={pose === "hug" ? 4 : -4} r={7} fill="#a86f4c" />
          </g>
        ) : pose === "point" ? (
          <path d="M 22,-180 Q 44,-204 58,-228" stroke="#a86f4c" strokeWidth={11} strokeLinecap="round" fill="none" />
        ) : (
          <path d={`M 22,-180 L ${34 + walkSwing * 0.4},-132`} stroke="#a86f4c" strokeWidth={11} strokeLinecap="round" fill="none" />
        )}
      </g>
    </g>
  );
};

// Adult Simu (three wardrobe stages: homemaker / trainee / healthworker)
export const SimuAdult: React.FC<{
  f: number;
  x: number;
  y: number;
  scale?: number;
  facing?: 1 | -1;
  mood?: "smile" | "happy" | "sad" | "o" | "none";
  look?: [number, number];
  stage: "homemaker" | "trainee" | "healthworker";
  pose?: "stand" | "speak" | "walk" | "book" | "bag" | "crop";
  seated?: boolean;
  talk?: number;
}> = ({ f, x, y, scale = 1, facing = 1, mood = "smile", look = [0.2, 0], stage, pose = "stand", seated = false, talk = 0 }) => {
  const breath = 1 + 0.022 * wobble(f, 3);
  const walkSwing = pose === "walk" ? Math.sin(f * 0.2) * 8 : 0;
  const waveArm = pose === "speak" ? Math.sin(f * 0.18) * 14 : 0;
  const talkTilt = talk > 0.1 ? Math.sin(f * 0.24) * talk * 2.0 : 0;

  const palette =
    stage === "healthworker"
      ? { body: "#f7f5ed", border: "#0f7a5a", pallu: "#0f7a5a", accent: "#c92434" }
      : stage === "trainee"
      ? { body: "#26737d", border: "#e8b44c", pallu: "#e0a943", accent: "#fff3d6" }
      : { body: "#b55a4a", border: "#6e2e24", pallu: "#944234", accent: "#e8c28e" };

  return (
    <g transform={`translate(${x} ${y}) scale(${facing * scale} ${scale})`}>
      <ellipse cx={0} cy={6} rx={52} ry={10} fill="#0e101c" opacity={0.28} />
      <g transform={`scale(${1 / breath} ${breath})`}>
        {/* Flowing saree pallu behind */}
        <path d={`M -28,-258 C -58,-215 -64,-160 -46,-110 L -24,-122 C -38,-168 -32,-215 -14,-248 Z`} fill={palette.pallu} />

        {/* Saree skirt / pleated drape */}
        {seated ? (
          <path d="M -38,-122 L 42,-122 L 50,-10 L -32,-10 Z" fill={palette.body} stroke={palette.border} strokeWidth={2.5} />
        ) : (
          <g>
            <path d="M -34,-118 L 36,-118 L 44,-12 L -42,-12 Z" fill={palette.body} stroke={palette.border} strokeWidth={2} />
            <rect x={-42} y={-28} width={86} height={15} rx={3} fill={palette.border} />
            <ellipse cx={-12 + walkSwing * 0.4} cy={-4} rx={18} ry={7} fill="#6b4432" />
            <ellipse cx={18 - walkSwing * 0.4} cy={-4} rx={18} ry={7} fill="#5c3929" />
          </g>
        )}

        {/* Blouse & saree torso */}
        <path d="M -36,-116 C -42,-180 -38,-242 -24,-262 L 24,-262 C 38,-242 42,-180 38,-116 Z" fill={palette.body} stroke={palette.border} strokeWidth={2} />
        {/* Diagonal saree drape across torso */}
        <path d="M -28,-260 L 32,-206 L 34,-166 L -34,-236 Z" fill={palette.pallu} />
        <line x1={-28} y1={-258} x2={34} y2={-198} stroke={palette.accent} strokeWidth={3} opacity={0.8} />

        {/* Health worker ID lanyard + Stethoscope */}
        {stage === "healthworker" && (
          <g>
            <path d="M -16,-260 C -18,-222 18,-222 16,-260" stroke="#2c3e45" strokeWidth={4} fill="none" />
            <circle cx={0} cy={-218} r={6.5} fill="#c0c8d4" stroke="#2c3e45" strokeWidth={2} />
            <rect x={-12} y={-198} width={24} height={16} rx={3} fill="#fff" stroke="#0f7a5a" strokeWidth={1.8} />
            <rect x={-8} y={-194} width={16} height={4} rx={1} fill="#0f7a5a" />
          </g>
        )}

        {/* Neck */}
        <rect x={-9} y={-282} width={18} height={24} rx={7} fill="#9c6443" />

        {/* Head — warm dusky dignified Bangladeshi woman */}
        <g transform={`translate(0 ${-318 + talk * 1.3}) rotate(${talkTilt})`}>
          {/* Graceful low bun */}
          <circle cx={-34} cy={8} r={18} fill="#1c1514" />
          <path d="M -38,-4 C -40,-44 -16,-54 4,-54 C 28,-54 42,-36 38,-4 Z" fill="#1c1514" />
          <ellipse cx={4} cy={5} rx={33} ry={36} fill="#9c6443" />
          <path d="M -25,12 C -21,34 2,42 25,33 C 12,36 -12,32 -25,12 Z" fill="#824f33" opacity={0.4} />
          <path d="M -31,-6 C -18,-32 10,-35 36,-10 C 26,-42 -22,-44 -34,-12 Z" fill="#1c1514" />
          {/* Delicate bindi & gold earring */}
          <circle cx={10} cy={-11} r={3.4} fill={stage === "homemaker" ? "#a63b3b" : "#c92434"} />
          <circle cx={-26} cy={12} r={3.5} fill="#f5cc5d" />
          <g transform="translate(10 4)">
            <Face f={f} seed={4} size={5.8} gap={22} look={look} mood={mood === "none" ? "smile" : mood} ink="#21130e" talk={talk} />
          </g>
        </g>

        {/* Crossbody medical kit bag for healthworker */}
        {stage === "healthworker" && (
          <g transform="translate(26 -160)">
            <rect x={-18} y={-2} width={44} height={36} rx={6} fill="#ffffff" stroke="#0f7a5a" strokeWidth={2.5} />
            <rect x={-1} y={8} width={10} height={18} rx={1.5} fill="#d94e45" />
            <rect x={-5} y={12} width={18} height={10} rx={1.5} fill="#d94e45" />
            <line x1={-36} y1={-96} x2={-4} y2={0} stroke="#0f7a5a" strokeWidth={5} />
          </g>
        )}

        {/* Arms & action poses */}
        {pose === "speak" ? (
          <g transform={`translate(24 -240) rotate(${-38 + waveArm})`}>
            <path d="M 0,0 L 44,-14" stroke="#9c6443" strokeWidth={13} strokeLinecap="round" />
            <circle cx={46} cy={-15} r={8} fill="#9c6443" />
          </g>
        ) : pose === "book" ? (
          <g transform="translate(20 -226)">
            <path d="M 0,0 L 32,20" stroke="#9c6443" strokeWidth={13} strokeLinecap="round" />
            <rect x={22} y={8} width={44} height={28} rx={3} fill="#f5ebd6" stroke="#6b4428" strokeWidth={2} />
            <line x1={44} y1={8} x2={44} y2={36} stroke="#8f7d69" strokeWidth={1.8} />
          </g>
        ) : pose === "crop" ? (
          <g transform="translate(24 -226)">
            <path d="M 0,0 L 38,24" stroke="#9c6443" strokeWidth={13} strokeLinecap="round" />
            <ellipse cx={46} cy={22} rx={26} ry={12} fill="#e0b84c" stroke="#9c781f" strokeWidth={2} transform="rotate(-18 46 22)" />
          </g>
        ) : (
          <path d={`M 24,-236 L ${40 + walkSwing},-168`} stroke="#9c6443" strokeWidth={13} strokeLinecap="round" fill="none" />
        )}
      </g>
    </g>
  );
};

// Supporting Village Cast (Mother, Father, Husband, Elder, HealthWorker, PregnantWoman, Child, SchoolGirl)
export const VillagePerson: React.FC<{
  f: number;
  x: number;
  y: number;
  scale?: number;
  facing?: 1 | -1;
  role: "ma" | "baba" | "husband" | "family" | "worker" | "woman" | "girl" | "child";
  mood?: "smile" | "happy" | "sad" | "o" | "none";
  look?: [number, number];
  seated?: boolean;
  pose?: "stand" | "speak" | "clipboard" | "walk";
  talk?: number;
}> = ({ f, x, y, scale = 1, facing = 1, role, mood = "none", look = [0.2, 0], seated = false, pose = "stand", talk = 0 }) => {
  const breath = 1 + 0.02 * wobble(f, role.length * 3);
  const isChild = role === "child" || role === "girl";
  const s = isChild ? scale * 0.72 : scale;
  const walk = pose === "walk" ? Math.sin(f * 0.22 + x * 0.05) * 10 : 0;
  const talkTilt = talk > 0.1 ? Math.sin(f * 0.25 + role.length) * talk * 2.0 : 0;

  const cfg: Record<string, { skin: string; top: string; bot: string; hair: string; extra?: string }> = {
    ma: { skin: "#9c6443", top: "#efe3ce", bot: "#8c323e", hair: "#262020" },
    baba: { skin: "#8f5939", top: "#d9d2c5", bot: "#2f5f73", hair: "#4f4d4f", extra: "gamcha" },
    husband: { skin: "#965e3d", top: "#424a5e", bot: "#363b47", hair: "#1e1a1a", extra: "beard" },
    family: { skin: "#8c5636", top: "#dfd5c0", bot: "#4d3e34", hair: "#6b6c70", extra: "glasses" },
    worker: { skin: "#9e6644", top: "#faf8f2", bot: "#187559", hair: "#1c1514", extra: "badge" },
    woman: { skin: "#a36a47", top: "#d9a94c", bot: "#4e7a5e", hair: "#1c1514", extra: "pregnant" },
    girl: { skin: "#a66d4a", top: "#3b82b8", bot: "#fff8eb", hair: "#1c1514", extra: "braids" },
    child: { skin: "#ad7450", top: "#e07a5f", bot: "#2d4059", hair: "#1c1514" },
  };
  const c = cfg[role];
  const isFemale = ["ma", "worker", "woman", "girl"].includes(role);

  return (
    <g transform={`translate(${x} ${y}) scale(${facing * s} ${s})`}>
      <ellipse cx={0} cy={6} rx={46} ry={9} fill="#0e101c" opacity={0.26} />
      <g transform={`scale(${1 / breath} ${breath})`}>
        {/* Bottoms (lungi/saree/trousers) */}
        {seated ? (
          <path d="M -34,-100 L 40,-100 L 48,-12 L -32,-12 Z" fill={c.bot} />
        ) : (
          <g>
            <path d="M -32,-118 L 34,-118 L 40,-10 L -38,-10 Z" fill={c.bot} />
            {role === "baba" && (
              <path d="M -34,-82 L 36,-82 M -36,-48 L 38,-48 M -10,-118 L -10,-10 M 14,-118 L 14,-10" stroke="#fff8eb" strokeWidth={2} opacity={0.3} />
            )}
            <ellipse cx={-12 + walk * 0.4} cy={-4} rx={17} ry={7} fill="#4d3222" />
            <ellipse cx={16 - walk * 0.4} cy={-4} rx={17} ry={7} fill="#3d2619" />
          </g>
        )}

        {/* Torso */}
        <path
          d={`M ${c.extra === "pregnant" ? -38 : -36},-114 C ${c.extra === "pregnant" ? -42 : -44},-175 -38,-242 -24,-262 L 24,-262 C ${c.extra === "pregnant" ? 56 : 42},-238 ${c.extra === "pregnant" ? 58 : 44},-168 38,-114 Z`}
          fill={c.top}
          stroke="#2c2420"
          strokeWidth={2}
        />

        {/* Role-specific attire details */}
        {c.extra === "gamcha" && (
          <path d="M -28,-258 C -10,-212 -10,-180 -22,-130 L -6,-132 C 6,-182 4,-216 -12,-260 Z" fill="#c93b3b" stroke="#801d1d" strokeWidth={1.5} />
        )}
        {isFemale && (
          <path d="M -28,-258 L 32,-206 L 34,-170 L -32,-232 Z" fill={c.bot} opacity={0.92} />
        )}
        {c.extra === "badge" && (
          <g>
            <rect x={-10} y={-204} width={22} height={16} rx={3} fill="#fff" stroke="#187559" strokeWidth={2} />
            <rect x={-6} y={-200} width={14} height={4} rx={1} fill="#187559" />
          </g>
        )}

        {/* Neck & Head */}
        <rect x={-8} y={-282} width={16} height={24} rx={6} fill={c.skin} />
        <g transform={`translate(0 ${-316 + talk * 1.2}) rotate(${talkTilt})`}>
          {isFemale && <circle cx={-32} cy={8} r={16} fill={c.hair} />}
          <path d="M -36,-4 C -38,-44 -14,-52 4,-52 C 26,-52 38,-36 36,-4 Z" fill={c.hair} />
          <ellipse cx={4} cy={5} rx={32} ry={35} fill={c.skin} />
          <path d="M -30,-8 C -16,-30 12,-32 34,-10 C 26,-40 -20,-42 -32,-12 Z" fill={c.hair} />
          {c.extra === "beard" && (
            <path d="M -18,22 C -16,41 0,46 14,46 C 28,46 34,37 32,20 C 22,30 4,32 -18,22 Z" fill="#2b2727" />
          )}
          {role === "ma" && <circle cx={10} cy={-11} r={3} fill="#8c323e" />}
          {c.extra === "glasses" && (
            <g transform="translate(8 3)">
              <rect x={-19} y={-7} width={17} height={13} rx={4} fill="rgba(220,240,255,0.2)" stroke="#2c313b" strokeWidth={2.5} />
              <rect x={2} y={-7} width={17} height={13} rx={4} fill="rgba(220,240,255,0.2)" stroke="#2c313b" strokeWidth={2.5} />
              <line x1={-2} y1={-1} x2={2} y2={-1} stroke="#2c313b" strokeWidth={2} />
            </g>
          )}
          <g transform="translate(8 4)">
            <Face f={f} seed={role.length * 7} size={5.2} gap={21} look={look} mood={mood === "none" ? "none" : mood} ink="#21130e" talk={talk} />
          </g>
        </g>

        {/* Arm props */}
        {pose === "clipboard" ? (
          <g transform="translate(22 -224)">
            <path d="M 0,0 L 32,16" stroke={c.skin} strokeWidth={12} strokeLinecap="round" />
            <rect x={26} y={-6} width={34} height={46} rx={4} fill="#8c5a34" stroke="#4f331e" strokeWidth={2} />
            <rect x={31} y={0} width={24} height={34} rx={2} fill="#fffaf0" />
            <line x1={35} y1={10} x2={50} y2={10} stroke="#0f7a5a" strokeWidth={2.5} />
            <line x1={35} y1={18} x2={50} y2={18} stroke="#8f9cb8" strokeWidth={2} />
          </g>
        ) : pose === "speak" ? (
          <path d={`M 24,-236 L 56,${-214 + Math.sin(f * 0.2) * 10}`} stroke={c.skin} strokeWidth={12} strokeLinecap="round" fill="none" />
        ) : (
          <path d={`M 24,-236 L ${38 + walk},-174`} stroke={c.skin} strokeWidth={12} strokeLinecap="round" fill="none" />
        )}
      </g>
    </g>
  );
};

// =========================================================================
// RICH RURAL BANGLADESHI ENVIRONMENT PROPS
// =========================================================================

// Classic corrugated tin-roofed Bangladeshi village house (chala ghor)
export const TinHut: React.FC<{ x: number; y: number; w?: number; h?: number; scale?: number; color?: string }> = ({
  x,
  y,
  w = 340,
  h = 220,
  scale = 1,
  color = "#b88a63",
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {/* Earthen plinth */}
    <rect x={-18} y={h} width={w + 36} height={24} rx={4} fill="#6e4d37" />
    {/* Woven bamboo/mud wall */}
    <rect x={0} y={0} width={w} height={h} fill={color} stroke="#593c28" strokeWidth={3} />
    {[38, 76, 114, 152, 190].map((ly) => (
      <line key={ly} x1={0} y1={ly} x2={w} y2={ly} stroke="#8c623d" strokeWidth={2} opacity={0.35} />
    ))}
    {/* Wooden doorway */}
    <rect x={w * 0.56} y={h - 148} width={76} height={148} rx={4} fill="#4a2e1d" stroke="#2c1a10" strokeWidth={3} />
    {/* Grilled small window */}
    <rect x={36} y={56} width={78} height={74} rx={4} fill="#2d384f" stroke="#4a2e1d" strokeWidth={5} />
    <line x1={62} y1={56} x2={62} y2={130} stroke="#4a2e1d" strokeWidth={3} />
    <line x1={88} y1={56} x2={88} y2={130} stroke="#4a2e1d" strokeWidth={3} />
    {/* Corrugated tin sloped roof */}
    <polygon points={`-36,12 ${w * 0.5},-86 ${w + 36},12`} fill="#7c8a99" stroke="#3d4652" strokeWidth={4} />
    {Array.from({ length: 10 }, (_, i) => {
      const rx = -10 + i * ((w + 20) / 10);
      return <line key={i} x1={rx} y1={10} x2={lerp(w * 0.5, rx, 0.25)} y2={-78} stroke="#a6b4c4" strokeWidth={2.5} opacity={0.5} />;
    })}
  </g>
);

// Traditional Bangladeshi oil lamp (kupi bati) for night-study scene!
export const ClayLamp: React.FC<{ f: number; x: number; y: number; scale?: number }> = ({ f, x, y, scale = 1 }) => {
  const fl = 0.85 + 0.15 * Math.sin(f * 0.38);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <Glow x={0} y={-22} r={220} warm opacity={0.62 * fl} />
      <ellipse cx={0} cy={0} rx={24} ry={10} fill="#9c5438" stroke="#522616" strokeWidth={2} />
      <ellipse cx={0} cy={-16} rx={16} ry={18} fill="#b86b49" stroke="#522616" strokeWidth={2} />
      <rect x={-5} y={-38} width={10} height={8} rx={2} fill="#4d3222" />
      <ellipse cx={0} cy={-48} rx={8} ry={14} fill="#ffae34" opacity={fl} />
      <ellipse cx={0} cy={-45} rx={4} ry={8} fill="#fff8c4" opacity={fl} />
    </g>
  );
};

// Stethoscope icon motif (for Scene 1 doctor dream!)
export const StethoscopeIcon: React.FC<{ x: number; y: number; scale?: number; color?: string }> = ({
  x,
  y,
  scale = 1,
  color = "#1f7a73",
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path d="M -22,-32 C -22,6 22,6 22,-32" stroke={color} strokeWidth={7} fill="none" strokeLinecap="round" />
    <path d="M 0,-4 C 0,34 30,42 36,16" stroke={color} strokeWidth={6} fill="none" strokeLinecap="round" />
    <circle cx={38} cy={12} r={12} fill="#e6ecf2" stroke={color} strokeWidth={4} />
    <circle cx={-22} cy={-34} r={5} fill="#2c313b" />
    <circle cx={22} cy={-34} r={5} fill="#2c313b" />
  </g>
);

// Graceful Coconut / Palm Tree
export const PalmTree: React.FC<{ f: number; x: number; y: number; scale?: number; color?: string }> = ({
  f,
  x,
  y,
  scale = 1,
  color = "#1f3d2d",
}) => {
  const sway = Math.sin(f * 0.05 + x * 0.01) * 5;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d={`M 0,0 Q ${-12 + sway * 0.3},-95 ${-4 + sway},-190`} stroke={color} strokeWidth={14} fill="none" strokeLinecap="round" />
      {[-120, -65, -20, 25, 75, 130].map((a, i) => (
        <path
          key={i}
          transform={`translate(${-4 + sway} -190) rotate(${a + sway * 0.4})`}
          d="M 0,0 Q 34,-18 72,4 Q 36,0 0,6 Z"
          fill={color}
        />
      ))}
    </g>
  );
};

// Flying Birds
export const Birds: React.FC<{ f: number; count?: number; yBase?: number; spanW?: number; color?: string; seedPrefix?: string }> = ({
  f,
  count = 6,
  yBase = 240,
  spanW = 1240,
  color = "#2f3d4c",
  seedPrefix = "sb",
}) => (
  <g>
    {Array.from({ length: count }, (_, k) => {
      const x = ((rnd(`${seedPrefix}x${k}`) * spanW + f * (1.0 + rnd(`${seedPrefix}s${k}`) * 1.1)) % spanW) - 100;
      const y = yBase + rnd(`${seedPrefix}y${k}`) * 180 + Math.sin(f * 0.06 + k) * 10;
      const flap = Math.sin(f * 0.24 + k * 1.7) * 8;
      const s = 0.6 + rnd(`${seedPrefix}z${k}`) * 0.65;
      return (
        <path
          key={k}
          transform={`translate(${x} ${y}) scale(${s})`}
          d={`M -16,${flap} Q -7,-9 0,0 Q 7,-9 16,${flap}`}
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

// Floating Sparkles / Dust Motes
export const SparkleDust: React.FC<{ f: number; count?: number; color?: string; opacity?: number; seedPrefix?: string }> = ({
  f,
  count = 28,
  color = "#ffe89e",
  opacity = 0.55,
  seedPrefix = "ssp",
}) => (
  <g>
    {Array.from({ length: count }, (_, k) => {
      const x = rnd(`${seedPrefix}x${k}`) * 1080;
      const y = (rnd(`${seedPrefix}y${k}`) * 1920 - f * (0.4 + rnd(`${seedPrefix}v${k}`) * 0.7) + 8000) % 1920;
      const r = 1.6 + rnd(`${seedPrefix}r${k}`) * 3.0;
      const tw = 0.4 + 0.6 * Math.abs(Math.sin(f * 0.07 + k * 2.1));
      return <circle key={k} cx={x} cy={y} r={r} fill={color} opacity={opacity * tw} />;
    })}
  </g>
);

// Soft Steam Curl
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
      const dy = -p * 42;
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

// Fluttering Bunting Flags
export const BuntingFlags: React.FC<{ f: number; x1: number; x2: number; y: number; sag?: number }> = ({ f, x1, x2, y, sag = 42 }) => {
  const colors = ["#ff6b6b", "#ffd93d", "#6bcb77", "#4d96ff", "#ff9f43"];
  const xm = (x1 + x2) / 2;
  const count = 11;
  return (
    <g>
      <path d={`M ${x1},${y} Q ${xm},${y + sag} ${x2},${y}`} stroke="#4f3728" strokeWidth={3} fill="none" />
      {Array.from({ length: count }, (_, i) => {
        const t = (i + 0.5) / count;
        const px = lerp(x1, x2, t);
        const py = (1 - t) * (1 - t) * y + 2 * (1 - t) * t * (y + sag) + t * t * y;
        const fl = Math.sin(f * 0.22 + i * 0.9) * 7;
        return <polygon key={i} points={`${px - 14},${py} ${px + 14},${py} ${px + fl},${py + 28}`} fill={colors[i % colors.length]} />;
      })}
    </g>
  );
};

// Woven Bangladeshi Floor Rug (Sotoronji)
export const SotoronjiRug: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width={w} height={h} rx={12} fill="#8c3b36" stroke="#521d1a" strokeWidth={3} />
    <rect x={16} y={10} width={w - 32} height={h - 20} rx={6} fill="#b55948" opacity={0.8} />
    <line x1={26} y1={h * 0.3} x2={w - 26} y2={h * 0.3} stroke="#f0c36d" strokeWidth={4} strokeDasharray="16 10" opacity={0.85} />
    <line x1={26} y1={h * 0.7} x2={w - 26} y2={h * 0.7} stroke="#f0c36d" strokeWidth={4} strokeDasharray="16 10" opacity={0.85} />
    <rect x={w * 0.25} y={h * 0.36} width={w * 0.5} height={h * 0.28} rx={4} fill="#266e6b" opacity={0.75} />
  </g>
);

// Lush Green Tree
export const VillageTree: React.FC<{ x: number; y: number; scale?: number; f?: number; color?: string }> = ({
  x,
  y,
  scale = 1,
  f = 0,
  color = "#2d6e4a",
}) => {
  const sw = Math.sin(f * 0.04 + x * 0.01) * 4;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x={-14} y={-120} width={28} height={125} rx={6} fill="#5c3a22" />
      <g transform={`translate(${sw} 0)`}>
        <circle cx={0} cy={-185} r={78} fill={color} />
        <circle cx={-56} cy={-148} r={54} fill={color} opacity={0.92} />
        <circle cx={58} cy={-152} r={56} fill={color} opacity={0.92} />
        <circle cx={-22} cy={-215} r={42} fill="#4fa866" opacity={0.35} />
      </g>
    </g>
  );
};

// Potted Plant
export const PottedPlant: React.FC<{ x: number; y: number; scale?: number; f?: number }> = ({ x, y, scale = 1, f = 0 }) => {
  const sway = Math.sin(f * 0.07 + x * 0.02) * 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g transform={`rotate(${sway * 0.4})`}>
        <path d="M -2,-26 C -26,-62 -46,-68 -48,-96 C -22,-84 -10,-62 -2,-26 Z" fill="#3f8550" />
        <path d="M 2,-26 C 28,-66 48,-72 52,-100 C 24,-86 12,-62 2,-26 Z" fill="#4fa362" />
        <path d="M 0,-28 C -8,-78 0,-116 0,-124 C 12,-96 14,-62 0,-28 Z" fill="#5fb86f" />
      </g>
      <polygon points="-24,-28 24,-28 18,12 -18,12" fill="#b86042" stroke="#6e321e" strokeWidth={2} />
      <rect x={-27} y={-34} width={54} height={9} rx={3} fill="#cc704f" stroke="#6e321e" strokeWidth={2} />
    </g>
  );
};
