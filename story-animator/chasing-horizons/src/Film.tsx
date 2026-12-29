import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/HindSiliguri";
import { CAM_S1, CAM_S2, CAM_S3, CAM_S4, CAM_S5, CUES, STORY, SUBS } from "./story";
import { camera, worldTransform } from "./kit/camera";
import { eback, eio, eout, lerp, ramp, rnd } from "./kit/helpers";
import { Glow, StoryDefs } from "./kit/parts";
import { Subtitles } from "./kit/Subtitles";
import { Birds, Deba, PaperPlane, RedCamera, Shita, SparkleDust, Steam, WorldMap } from "./components";

const { fontFamily: bnFont } = loadFont("normal", { weights: ["500", "600"] });

const STARS = Array.from({ length: 48 }, (_, k) => ({
  x: rnd(`stx${k}`) * 1920,
  y: rnd(`sty${k}`) * 380,
  r: 1.0 + rnd(`str${k}`) * 2.1,
  p: rnd(`stp${k}`) * 6.28,
}));

const CODE_LINES = [
  { w: 138, c: "#78dce8" },
  { w: 96, c: "#ffd866" },
  { w: 162, c: "#a9dc76" },
  { w: 118, c: "#ff6188" },
  { w: 148, c: "#ab9df2" },
  { w: 84, c: "#78dce8" },
  { w: 156, c: "#ffd866" },
];

const TEA_ROWS = Array.from({ length: 5 }, (_, k) => k);

const crossfade = (f: number, start: number, end: number, pad = 16) => {
  const enter = start === 0 ? 1 : ramp(f, start - pad * 0.5, start + pad * 0.5);
  const exit = end >= STORY.durationFrames ? 1 : 1 - ramp(f, end - pad * 0.5, end + pad * 0.5);
  return Math.min(enter, exit);
};

// =========================================================================
// SCENE 1: DHAKA DUSK ROOM — Shita's Dream, Bills, Responsibilities & Dream Bubble
// =========================================================================
const Scene1: React.FC<{ f: number }> = ({ f }) => {
  const { width, height } = STORY;
  const cam = camera(f, CAM_S1);
  const billsHighlight = eio(ramp(f, CUES.billsFocus, CUES.billsFocus + 22));
  const dreamPop = eback(ramp(f, CUES.dreamStart, CUES.dreamStart + 26)) * (1 - eio(ramp(f, CUES.dreamEnd - 18, CUES.dreamEnd)));
  const planeT = (f % 260) / 260;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <StoryDefs />
      <defs>
        <linearGradient id="s1Wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#29314d" />
          <stop offset="0.6" stopColor="#3c4669" />
          <stop offset="1" stopColor="#2a314a" />
        </linearGradient>
        <linearGradient id="s1Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#141936" />
          <stop offset="0.65" stopColor="#3b4373" />
          <stop offset="1" stopColor="#b0736b" />
        </linearGradient>
      </defs>
      <rect width={width} height={height} fill="url(#s1Wall)" />

      <g transform={worldTransform(cam, width, height)}>
        {/* Floor */}
        <rect x={-200} y={845} width={2320} height={400} fill="#332320" />
        <rect x={-200} y={660} width={2320} height={190} fill="#3d2d29" opacity={0.65} />

        {/* Wooden-grilled Dhaka window looking out to twilight */}
        <g transform="translate(150 150)">
          <rect width={400} height={420} rx={8} fill="url(#s1Sky)" stroke="#4d3222" strokeWidth={20} />
          {/* Twinkling evening stars */}
          {STARS.slice(0, 14).map((s, k) => (
            <circle key={k} cx={(s.x * 0.2) % 380 + 10} cy={s.y * 0.55 + 16} r={s.r} fill="#fff4cf" opacity={0.4 + 0.5 * Math.sin(f * 0.08 + s.p)} />
          ))}
          {/* Crescent moon */}
          <circle cx={305} cy={92} r={28} fill="#fff2bd" />
          <circle cx={317} cy={84} r={24} fill="#252c4d" />
          {/* Soft Dhaka building skyline */}
          <path d="M 0,340 L 60,340 L 60,260 L 130,260 L 130,300 L 200,300 L 200,235 L 270,235 L 270,285 L 340,285 L 340,250 L 400,250 L 400,420 L 0,420 Z" fill="#1e243d" />
          {/* Tiny warm apartment lights */}
          {[78, 102, 218, 240, 355].map((lx, i) => (
            <rect key={i} x={lx} y={295 + (i % 2) * 28} width={14} height={16} rx={2} fill="#ffd578" opacity={0.75} />
          ))}
          {/* Window wooden grills */}
          {[100, 200, 300].map((gx) => <rect key={gx} x={gx - 5} y={0} width={10} height={420} fill="#523523" />)}
          <rect x={0} y={205} width={400} height={12} fill="#523523" />
          <rect x={-18} y={412} width={436} height={24} rx={5} fill="#69432c" />
        </g>

        {/* Pinned World Map on the wall */}
        <WorldMap f={f} x={680} y={210} scale={1.18} />

        {/* Desk with bills, nearly empty coin jar & untouched little red camera */}
        <g transform="translate(890 675)">
          <rect x={0} y={0} width={540} height={26} rx={6} fill="#6b442b" stroke="#3d2415" strokeWidth={3} />
          <rect x={28} y={26} width={20} height={165} fill="#4d2f1c" />
          <rect x={492} y={26} width={20} height={165} fill="#4d2f1c" />

          {/* Warm study lamp (primary light source!) */}
          <g transform="translate(460 -12)">
            <Glow x={-30} y={-80} r={340} warm opacity={0.55 + 0.06 * Math.sin(f * 0.25)} />
            <rect x={-26} y={-2} width={52} height={12} rx={4} fill="#d9a043" />
            <path d="M 0,-8 L 16,-92 L -46,-132" stroke="#424a5e" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M -78,-108 L -18,-146 L -6,-122 L -56,-92 Z" fill="#e0a943" stroke="#7d5514" strokeWidth={2.5} />
            <circle cx={-38} cy={-106} r={11} fill="#fff3bf" />
          </g>

          {/* Stacked bills & responsibilities folder */}
          <g transform={`translate(105 -16) scale(${1 + billsHighlight * 0.08})`}>
            {billsHighlight > 0.05 && <Glow x={0} y={-10} r={90} warm opacity={billsHighlight * 0.35} />}
            <rect x={-48} y={-16} width={96} height={32} rx={3} fill="#ebe2d3" stroke="#857563" strokeWidth={2} />
            <rect x={-44} y={-26} width={88} height={24} rx={3} fill="#fff9ef" stroke="#857563" strokeWidth={2} />
            <rect x={-36} y={-32} width={72} height={14} rx={2} fill="#e06f5e" />
            <text x={0} y={-21} fontSize={10} fontWeight="bold" fill="#fff" textAnchor="middle" fontFamily="sans-serif" letterSpacing={0.6}>
              BILLS
            </text>
          </g>

          {/* Almost-empty glass savings coin jar */}
          <g transform="translate(225 -14)">
            <rect x={-26} y={-52} width={52} height={64} rx={10} fill="rgba(210,235,245,0.22)" stroke="#b3c7d4" strokeWidth={3} />
            <rect x={-20} y={-60} width={40} height={10} rx={3} fill="#9e6d43" />
            {/* Just 2 lonely coins at the bottom */}
            <ellipse cx={-6} cy={4} rx={9} ry={4} fill="#f2c44d" />
            <ellipse cx={8} cy={6} rx={9} ry={4} fill="#e0ab34" />
            <line x1={-16} y1={-40} x2={-16} y2={-6} stroke="#fff" strokeWidth={3} opacity={0.35} strokeLinecap="round" />
          </g>

          {/* The Token: little red camera waiting quietly! */}
          <RedCamera f={f} x={330} y={-18} scale={0.78} glow={0.35} />
        </g>

        {/* Drifting paper airplane tracing Shita's dream across the room */}
        <PaperPlane
          x={lerp(220, 1740, planeT)}
          y={290 + Math.sin(planeT * Math.PI * 2) * 45}
          rotate={-12 + Math.cos(planeT * Math.PI * 2) * 8}
          scale={0.85}
          opacity={Math.sin(planeT * Math.PI) * 0.85}
        />

        {/* Shita — very beautiful, warm dusky complexion, gazing wistfully at the map! */}
        <Shita
          f={f}
          x={670}
          y={855}
          scale={1.06}
          facing={1}
          mood={f >= CUES.billsFocus && f < CUES.dreamStart ? "sad" : "smile"}
          look={f >= CUES.billsFocus && f < CUES.dreamStart ? [0.7, 0.5] : [0.5, -0.6]}
          cameraPose="none"
          wind={0.2}
        />

        {/* DREAM CLOUD BUBBLE: Shita & Deba travelling hand-in-hand with backpacks! */}
        {dreamPop > 0.02 && (
          <g transform={`translate(1415 245) scale(${dreamPop})`}>
            {/* Thought trail dots */}
            <circle cx={-375} cy={205} r={14} fill="#fff6e0" opacity={0.88} />
            <circle cx={-305} cy={155} r={22} fill="#fff6e0" opacity={0.92} />
            {/* Main soft glowing dream cloud */}
            <ellipse cx={0} cy={0} rx={250} ry={142} fill="#fff5e0" opacity={0.96} />
            <circle cx={-155} cy={-40} r={84} fill="#fff5e0" />
            <circle cx={150} cy={-30} r={90} fill="#fff5e0" />
            <circle cx={-30} cy={-95} r={88} fill="#fff5e0" />
            {/* Mini scenic twilight mountain world inside bubble */}
            <clipPath id="dreamClip"><ellipse cx={0} cy={0} rx={215} ry={115} /></clipPath>
            <g clipPath="url(#dreamClip)">
              <rect x={-230} y={-130} width={460} height={260} fill="#2d4c66" />
              <circle cx={75} cy={-50} r={34} fill="#ffd98a" />
              <path d="M -230,40 L -110,-48 L -10,20 L 95,-62 L 230,30 L 230,130 L -230,130 Z" fill="#1e364a" />
              <path d="M -230,72 Q -60,28 230,76 L 230,130 L -230,130 Z" fill="#3a6e5c" />
              {/* Tiny couple silhouettes walking hand-in-hand with backpacks */}
              <g transform="translate(-8 72) scale(0.19)">
                <Shita f={f} x={-95} y={0} scale={1} facing={1} mood="happy" backpack />
                <Deba f={f} x={95} y={0} scale={1.04} facing={-1} mood="happy" />
              </g>
              {/* Tiny golden/coral heart floating symmetrically between & ABOVE them */}
              <path
                transform={`translate(0 ${-40 + Math.sin(f * 0.14) * 5}) scale(1.1)`}
                d="M 0,10 C -13,1 -15,-11 -6.5,-11 C -2.5,-11 0,-7.5 0,-5 C 0,-7.5 2.5,-11 6.5,-11 C 15,-11 13,1 0,10 Z"
                fill="#ff6b7a"
              />
            </g>
            {/* Floating polaroid memory card accent */}
            <g transform="translate(210 -78) rotate(11)">
              <rect x={-36} y={-40} width={72} height={82} rx={5} fill="#fffaf0" stroke="#7d6e5d" strokeWidth={2} />
              <rect x={-28} y={-32} width={56} height={50} rx={3} fill="#4fa89b" />
              <path d="M -28,18 L -8,-10 L 12,10 L 28,-4 L 28,18 Z" fill="#2a6e63" />
              <circle cx={14} cy={-16} r={7} fill="#ffd56b" />
            </g>
          </g>
        )}

        <SparkleDust f={f} count={20} color="#ffe399" opacity={0.35} seedPrefix="s1p" />
      </g>
    </svg>
  );
};

// =========================================================================
// SCENE 2: DEBA — Handsome Game Developer w/ Salt-Grey Beard & Spectacles, Working 24/7
// =========================================================================
const Scene2: React.FC<{ f: number }> = ({ f }) => {
  const { width, height } = STORY;
  const cam = camera(f, CAM_S2);
  const minuteHand = f * 16; // spins fast to sell 24/7 crunch!
  const hourHand = f * 1.4;
  const jumpY = Math.abs(Math.sin(f * 0.22)) * 18;
  const coinY = Math.sin(f * 0.28) * 6;
  const screenGlow = 0.55 + 0.08 * Math.sin(f * 0.4);
  const shelfFocus = ramp(f, CUES.cameraShelf, CUES.cameraShelf + 28);

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <StoryDefs />
      <defs>
        <linearGradient id="s2Bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#141a2b" />
          <stop offset="1" stopColor="#222d47" />
        </linearGradient>
      </defs>
      <rect width={width} height={height} fill="url(#s2Bg)" />

      <g transform={worldTransform(cam, width, height)}>
        {/* Floor */}
        <rect x={-200} y={845} width={2320} height={400} fill="#1b1c26" />

        {/* Spinning 24/7 Wall Clock */}
        <g transform="translate(1060 220)">
          <circle r={66} fill="#f0eadc" stroke="#3c465c" strokeWidth={10} />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => (
            <line
              key={a}
              x1={Math.cos((a * Math.PI) / 180) * 48}
              y1={Math.sin((a * Math.PI) / 180) * 48}
              x2={Math.cos((a * Math.PI) / 180) * 56}
              y2={Math.sin((a * Math.PI) / 180) * 56}
              stroke="#3c465c"
              strokeWidth={3}
            />
          ))}
          <line x1={0} y1={0} x2={0} y2={-34} stroke="#232833" strokeWidth={5} strokeLinecap="round" transform={`rotate(${hourHand})`} />
          <line x1={0} y1={0} x2={0} y2={-48} stroke="#e05858" strokeWidth={3.5} strokeLinecap="round" transform={`rotate(${minuteHand})`} />
          <circle r={5} fill="#232833" />
          {/* Glowing 24/7 badge right under clock */}
          <rect x={-52} y={82} width={104} height={36} rx={18} fill="#ff6b6b" />
          <text x={0} y={107} fontSize={21} fontWeight="bold" fill="#fff" textAnchor="middle" fontFamily="sans-serif" letterSpacing={1}>
            24 / 7
          </text>
        </g>

        {/* Left Shelf holding Shita's Untouched Little Red Camera beside Bills */}
        <g transform="translate(430 620)">
          <rect x={-16} y={0} width={330} height={18} rx={5} fill="#593c2a" stroke="#2c1d14" strokeWidth={3} />
          {/* Stacked unpaid bills */}
          <rect x={28} y={-28} width={92} height={28} rx={3} fill="#e8dfd1" stroke="#7a6d5e" strokeWidth={2} />
          <rect x={34} y={-40} width={80} height={18} rx={3} fill="#fff7e8" stroke="#7a6d5e" strokeWidth={2} />
          <rect x={40} y={-42} width={68} height={12} rx={2} fill="#e06f5e" />
          {/* The Token Camera quietly waiting */}
          <RedCamera f={f} x={210} y={-22} scale={0.95} glow={0.3 + shelfFocus * 0.65} />
          {shelfFocus > 0.2 && <Glow x={210} y={-24} r={160} warm opacity={shelfFocus * 0.4} />}
        </g>

        {/* Shita glancing softly from left doorway/edge */}
        <Shita f={f} x={275} y={855} scale={0.94} facing={1} mood="sad" look={[0.8, 0.2]} />

        {/* Dual Monitor Game Dev Desk (cool cyan-indigo light source!) */}
        <g transform="translate(860 640)">
          <Glow x={320} y={-110} r={420} warm={false} opacity={screenGlow} />
          {/* Desk surface */}
          <rect x={0} y={0} width={720} height={28} rx={6} fill="#363d4f" stroke="#1e222e" strokeWidth={3} />
          <rect x={34} y={28} width={22} height={185} fill="#252b3b" />
          <rect x={664} y={28} width={22} height={185} fill="#252b3b" />

          {/* Monitor 1: Live Animated Code Editor */}
          <g transform="translate(215 -190)">
            <rect width={220} height={148} rx={10} fill="#181c29" stroke="#53607d" strokeWidth={5} />
            <rect x={96} y={148} width={28} height={42} fill="#363d4f" />
            {CODE_LINES.map((cl, i) => {
              const scrollY = (20 + i * 18 - (f * 0.45) % 18);
              return (
                <rect
                  key={i}
                  x={18 + (i % 2) * 16}
                  y={scrollY}
                  width={Math.min(cl.w, 180)}
                  height={8}
                  rx={4}
                  fill={cl.c}
                  opacity={0.85}
                />
              );
            })}
          </g>

          {/* Monitor 2: Live Animated 2D Platformer Game Preview */}
          <g transform="translate(465 -202)">
            <rect width={240} height={160} rx={10} fill="#22364d" stroke="#53607d" strokeWidth={5} />
            <rect x={106} y={160} width={28} height={42} fill="#363d4f" />
            {/* Mini game sky & green ground */}
            <rect x={10} y={10} width={220} height={140} rx={5} fill="#336b99" />
            <rect x={10} y={118} width={220} height={32} rx={3} fill="#4fa866" />
            {/* Floating platform */}
            <rect x={135} y={80} width={66} height={14} rx={4} fill="#8c5834" />
            {/* Bouncing gold coin */}
            <circle cx={168} cy={56 + coinY} r={10} fill="#ffd84d" stroke="#b38212" strokeWidth={2} />
            {/* Tiny jumping game hero */}
            <rect x={54} y={92 - jumpY} width={24} height={26} rx={5} fill="#ff6b6b" />
            <circle cx={68} cy={100 - jumpY} r={3} fill="#fff" />
          </g>

          {/* Stacked coffee mugs (24/7 grind!) */}
          <g transform="translate(115 -14)">
            <rect x={-18} y={-22} width={30} height={32} rx={4} fill="#ebe2d3" stroke="#7d6e5e" strokeWidth={2} />
            <rect x={22} y={-14} width={26} height={24} rx={4} fill="#d97a66" stroke="#7a372a" strokeWidth={2} />
            <Steam f={f} x={-3} y={-28} scale={0.55} seed={8} />
          </g>

          {/* Keyboard */}
          <rect x={190} y={-8} width={110} height={10} rx={3} fill="#5c667d" />
        </g>

        {/* Ergonomic dev desk chair under Deba */}
        <g transform="translate(918 640)">
          <rect x={-48} y={-20} width={22} height={130} rx={10} fill="#252c40" stroke="#3c465e" strokeWidth={2} />
          <rect x={-42} y={96} width={104} height={20} rx={8} fill="#2b334a" stroke="#3c465e" strokeWidth={2} />
          <rect x={4} y={116} width={14} height={82} fill="#1d2230" />
          <rect x={-32} y={194} width={86} height={12} rx={6} fill="#1d2230" />
        </g>

        {/* Handsome Deba (salt-grey beard & spectacles) seated, working seriously 24/7! */}
        <Deba f={f} x={950} y={850} scale={1.06} facing={1} seated typing mood="none" look={[0.8, 0.0]} />

        <SparkleDust f={f} count={18} color="#9ad9ff" opacity={0.28} seedPrefix="s2p" />
      </g>
    </svg>
  );
};

// =========================================================================
// SCENE 3: COURAGEOUS DECISION — Golden Sunrise, Resignation Letter & Yellow Backpack
// =========================================================================
const Scene3: React.FC<{ f: number }> = ({ f }) => {
  const { width, height } = STORY;
  const cam = camera(f, CAM_S3);
  const quitProgress = eio(ramp(f, CUES.quitJob, CUES.quitJob + 40));
  const walkX = lerp(740, 1180, quitProgress);
  const letterPop = eback(ramp(f, CUES.s3Start + 30, CUES.s3Start + 58));

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <StoryDefs />
      <defs>
        <linearGradient id="s3Wall" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffdca8" />
          <stop offset="0.55" stopColor="#f5c08a" />
          <stop offset="1" stopColor="#d99b72" />
        </linearGradient>
        <linearGradient id="s3Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5e9ad6" />
          <stop offset="0.55" stopColor="#f5c27a" />
          <stop offset="1" stopColor="#ffeab3" />
        </linearGradient>
      </defs>
      <rect width={width} height={height} fill="url(#s3Wall)" />

      <g transform={worldTransform(cam, width, height)}>
        {/* Floor */}
        <rect x={-200} y={845} width={2320} height={400} fill="#7d5336" />

        {/* Big glowing sunrise doorway / window on right! */}
        <g transform="translate(1280 180)">
          <rect width={440} height={665} rx={10} fill="url(#s3Sky)" stroke="#5c3a22" strokeWidth={24} />
          <circle cx={220} cy={360} r={105} fill="#fff3c4" />
          <Glow x={220} y={360} r={420} warm opacity={0.72} />
          {/* Warm angled sunbeam pouring across the room */}
          <polygon points="0,0 -920,665 0,665" fill="#ffe89e" opacity={0.18} />
          <Birds f={f} count={4} yBase={140} color="#4d3d33" seedPrefix="s3b" />
        </g>

        {/* Office desk with RESIGNATION letter & dropped ID badge */}
        <g transform="translate(360 680)">
          <rect width={380} height={26} rx={6} fill="#6b4428" stroke="#3d2415" strokeWidth={3} />
          <rect x={28} y={26} width={20} height={160} fill="#4d2f1c" />
          <rect x={332} y={26} width={20} height={160} fill="#4d2f1c" />

          {/* Resignation envelope popping onto desk */}
          <g transform={`translate(135 -18) scale(${letterPop}) rotate(-6)`}>
            <rect x={-76} y={-44} width={152} height={58} rx={5} fill="#fffaf0" stroke="#7d6e5d" strokeWidth={2.5} />
            <path d="M -76,-44 L 0,-12 L 76,-44" stroke="#b09e8a" strokeWidth={2.5} fill="none" />
            <rect x={-56} y={-10} width={112} height={16} rx={4} fill="#d94e45" />
            <text x={0} y={2} fontSize={10.5} fontWeight="bold" fill="#fff" textAnchor="middle" fontFamily="sans-serif" letterSpacing={0.6}>
              RESIGNATION
            </text>
          </g>

          {/* Discarded office ID badge & lanyard */}
          <g transform="translate(278 -4) rotate(14)">
            <path d="M -20,-4 Q -4,-28 18,-6" stroke="#3c465c" strokeWidth={4} fill="none" />
            <rect x={-22} y={-14} width={44} height={30} rx={5} fill="#ebeef2" stroke="#53607d" strokeWidth={2} />
            <rect x={-14} y={-6} width={28} height={8} rx={2} fill="#3c465c" />
          </g>
        </g>

        {/* Brave Shita stepping toward the golden sunrise with her yellow backpack & red camera! */}
        <Shita
          f={f}
          x={walkX}
          y={855}
          scale={1.08}
          facing={1}
          mood="happy"
          look={[0.7, -0.2]}
          backpack={f >= CUES.quitJob - 8}
          cameraPose={f >= CUES.quitJob - 8 ? "hold" : "place"}
          wind={0.45}
        />

        <SparkleDust f={f} count={32} color="#fff2b0" opacity={0.55} seedPrefix="s3s" />
      </g>
    </svg>
  );
};

// =========================================================================
// SCENE 4: FIRST TRAVEL VLOG — Misty Green Hills of Bangladesh & 10,000 VIEWS!
// =========================================================================
const Scene4: React.FC<{ f: number }> = ({ f }) => {
  const { width, height } = STORY;
  const cam = camera(f, CAM_S4);
  const cardPop = eback(ramp(f, CUES.uploadPop, CUES.uploadPop + 24));
  const viewProgress = eout(ramp(f, CUES.uploadPop + 6, CUES.uploadPop + 52));
  const viewsNum = Math.round(lerp(0, 10000, viewProgress)).toLocaleString("en-US");

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <StoryDefs />
      <defs>
        <linearGradient id="s4Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5aa0d6" />
          <stop offset="0.55" stopColor="#9cd1e8" />
          <stop offset="1" stopColor="#fff0c7" />
        </linearGradient>
      </defs>
      <rect width={width} height={height} fill="url(#s4Sky)" />

      <g transform={worldTransform(cam, width, height)}>
        {/* Warm morning sun */}
        <circle cx={1460} cy={290} r={96} fill="#fff3bd" />
        <Glow x={1460} y={290} r={390} warm opacity={0.68} />

        {/* Drifting clouds */}
        {[0, 1, 2].map((i) => {
          const cx = ((260 + i * 620 + f * 0.65) % 2300) - 220;
          const cy = 175 + (i % 2) * 85;
          return (
            <g key={i} transform={`translate(${cx} ${cy})`} opacity={0.85}>
              <ellipse rx={92} ry={34} fill="#fffaf0" />
              <circle cx={-40} cy={-16} r={38} fill="#fffaf0" />
              <circle cx={28} cy={-24} r={44} fill="#fffaf0" />
            </g>
          );
        })}

        <Birds f={f} count={7} yBase={195} color="#2f4d47" seedPrefix="s4b" />

        {/* Layered Misty Green Hills of Bangladesh (Bandarban / Sreemangal tea gardens!) */}
        <path d="M -200,660 C 200,450 560,520 980,440 C 1380,360 1760,480 2180,420 L 2180,1150 L -200,1150 Z" fill="#5e9c85" />
        <path d="M -200,720 C 240,560 660,600 1080,530 C 1520,455 1860,610 2180,545 L 2180,1150 L -200,1150 Z" fill="#3f8562" />
        {/* Rolling curved tea-garden rows */}
        <path d="M -200,810 C 300,650 820,730 1320,660 C 1680,610 1980,680 2180,645 L 2180,1150 L -200,1150 Z" fill="#2d6e4a" />
        {TEA_ROWS.map((i) => (
          <path
            key={i}
            d={`M -160,${740 + i * 48} C 320,${660 + i * 46} 880,${760 + i * 44} 1420,${695 + i * 45} C 1760,${655 + i * 44} 1980,${720 + i * 42} 2140,${690 + i * 42}`}
            stroke="#56a66c"
            strokeWidth={6}
            fill="none"
            opacity={0.42}
          />
        ))}

        {/* Wooden hilltop viewpoint railing */}
        <g transform="translate(0 785)">
          <rect x={-120} y={0} width={2160} height={16} rx={4} fill="#8c5a37" />
          {Array.from({ length: 12 }, (_, i) => (
            <rect key={i} x={i * 180 + 40} y={10} width={16} height={140} fill="#6b4226" />
          ))}
          <rect x={-120} y={115} width={2160} height={240} fill="#5c3820" />
        </g>

        {/* Joyful Shita filming her very first travel vlog! */}
        <Shita
          f={f}
          x={650}
          y={895}
          scale={1.08}
          facing={1}
          mood="happy"
          look={[0.7, -0.3]}
          backpack
          cameraPose="film"
          wind={0.85}
        />

        {/* Glowing First Vlog Upload Card: 10,000 VIEWS! */}
        {cardPop > 0.02 && (
          <g transform={`translate(1320 475) scale(${cardPop})`}>
            <Glow x={0} y={0} r={280} warm opacity={0.45} />
            <rect x={-230} y={-148} width={460} height={296} rx={22} fill="#fffaf0" stroke="#2d3b38" strokeWidth={5} />
            {/* Video thumbnail */}
            <rect x={-204} y={-124} width={408} height={168} rx={12} fill="#3f8562" />
            <path d="M -204,44 C -120,-35 -20,10 60,-42 C 130,-80 180,-10 204,-20 L 204,44 Z" fill="#1e543a" />
            <circle cx={120} cy={-76} r={26} fill="#ffe07d" />
            {/* Play button */}
            <circle cx={0} cy={-40} r={34} fill="#e63946" />
            <polygon points="-10,-56 18,-40 -10,-24" fill="#fff" />
            {/* Animated 10,000 VIEWS Counter! */}
            <text x={0} y={96} fontSize={44} fontWeight="bold" fill="#c92434" textAnchor="middle" fontFamily="sans-serif">
              {viewsNum} VIEWS
            </text>
            <text x={0} y={128} fontSize={22} fontWeight={600} fill="#364a42" textAnchor="middle" fontFamily={bnFont}>
              প্রথম ট্রাভেল ভ্লগ • বাংলাদেশ
            </text>

            {/* Floating celebratory hearts & sparkles */}
            {[0, 1, 2, 3, 4].map((k) => {
              const p = ((f - CUES.uploadPop + k * 12) % 70) / 70;
              const hx = -160 + k * 82 + Math.sin(p * 6 + k) * 14;
              const hy = -155 - p * 95;
              return (
                <path
                  key={k}
                  transform={`translate(${hx} ${hy}) scale(${0.7 + (k % 2) * 0.25})`}
                  d="M 0,4 C 0,-4 -12,-4 -12,4 C -12,12 0,18 0,22 C 0,18 12,12 12,4 C 12,-4 0,-4 0,4 Z"
                  fill={k % 2 ? "#ff6b7a" : "#ffd24d"}
                  opacity={1 - p}
                />
              );
            })}
          </g>
        )}

        <SparkleDust f={f} count={28} color="#fff6c7" opacity={0.55} seedPrefix="s4s" />
      </g>
    </svg>
  );
};

// =========================================================================
// SCENE 5: ONE YEAR LATER — Promising Travel Vlogger of Bangladesh!
// =========================================================================
const Scene5: React.FC<{ f: number }> = ({ f }) => {
  const { width, height } = STORY;
  const cam = camera(f, CAM_S5);
  const badgePop = eback(ramp(f, CUES.s5Start + 24, CUES.s5Start + 52));
  const callPop = eback(ramp(f, CUES.s5Start + 44, CUES.s5Start + 72));
  const boatBob = Math.sin(f * 0.08) * 6;
  const boatDrift = lerp(0, 95, eio(ramp(f, CUES.s5Start, STORY.durationFrames)));

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <StoryDefs />
      <defs>
        <linearGradient id="s5Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2c3566" />
          <stop offset="0.35" stopColor="#9c4d6e" />
          <stop offset="0.72" stopColor="#f08f60" />
          <stop offset="1" stopColor="#ffd885" />
        </linearGradient>
        <linearGradient id="s5Water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e69268" />
          <stop offset="0.45" stopColor="#7a4c6e" />
          <stop offset="1" stopColor="#2c2d54" />
        </linearGradient>
      </defs>
      <rect width={width} height={height} fill="url(#s5Sky)" />

      <g transform={worldTransform(cam, width, height)}>
        {/* Warm golden sunset */}
        <circle cx={960} cy={595} r={145} fill="#ffe49e" opacity={0.95} />
        <Glow x={960} y={595} r={520} warm opacity={0.78} />

        <Birds f={f} count={8} yBase={240} color="#3b2638" seedPrefix="s5b" />

        {/* Distant green Bangladeshi shoreline & palms */}
        <path d="M -200,665 C 220,585 520,625 840,615 C 1220,605 1540,565 2180,635 L 2180,715 L -200,715 Z" fill="#2c4f44" />

        {/* Serene river water with shimmering sunset reflections */}
        <rect x={-200} y={695} width={2320} height={500} fill="url(#s5Water)" />
        {Array.from({ length: 8 }, (_, k) => (
          <rect
            key={k}
            x={820 + Math.sin(f * 0.09 + k * 1.4) * 28 - (8 - k) * 18}
            y={712 + k * 28}
            width={280 - k * 22}
            height={6}
            rx={3}
            fill="#ffe49e"
            opacity={0.55 - k * 0.05}
          />
        ))}

        {/* Classic curved wooden Bangladeshi nouka boat floating softly with Shita! */}
        <g transform={`translate(${760 + boatDrift} ${792 + boatBob})`}>
          <Shita
            f={f}
            x={-16}
            y={8}
            scale={1.0}
            facing={1}
            mood="happy"
            look={[0.5, -0.2]}
            backpack
            cameraPose="wave"
            wind={0.65}
          />
          {/* Small bamboo mast with red-and-green Bangladesh pennant! */}
          <line x1={-155} y1={-12} x2={-155} y2={-155} stroke="#4f331e" strokeWidth={5} strokeLinecap="round" />
          <path d={`M -155,-152 Q -110,${-145 + Math.sin(f * 0.25) * 6} -78,-132 L -155,-116 Z`} fill="#006a4e" />
          <circle cx={-128} cy={-134} r={8} fill="#f42a41" />
          {/* Curved wooden boat hull (deep enough to cradle Shita cleanly) */}
          <path d="M -275,-34 Q 0,24 275,-38 Q 225,54 0,62 Q -220,52 -275,-34 Z" fill="#5c361e" stroke="#2e190c" strokeWidth={3.5} />
          <path d="M -255,-22 Q 0,26 255,-26" stroke="#a67247" strokeWidth={4} fill="none" opacity={0.55} />
        </g>

        {/* Celebratory Banner: 1 Year Later — Promising Travel Vlogger of Bangladesh! */}
        {badgePop > 0.02 && (
          <g transform={`translate(960 225) scale(${badgePop})`}>
            <Glow x={0} y={0} r={340} warm opacity={0.4} />
            <rect x={-350} y={-76} width={700} height={152} rx={26} fill="rgba(28,24,42,0.88)" stroke="#ffd266" strokeWidth={4} />
            <text x={0} y={-16} fontSize={44} fontWeight={600} fill="#ffd86e" textAnchor="middle" fontFamily={bnFont}>
              ১ বছর পর • শিতা
            </text>
            <text x={0} y={42} fontSize={32} fontWeight={500} fill="#fff7e6" textAnchor="middle" fontFamily={bnFont}>
              বাংলাদেশের প্রতিশ্রুতিশীল ট্রাভেল ভ্লগার
            </text>
          </g>
        )}

        {/* Warm Video-Call Inset: Handsome Deba (salt-grey beard & spectacles) smiling proudly! */}
        {callPop > 0.02 && (
          <g transform={`translate(1585 520) scale(${callPop})`}>
            <rect x={-145} y={-155} width={290} height={240} rx={24} fill="#232c45" stroke="#ffe09e" strokeWidth={5} />
            <clipPath id="debaCallClip">
              <rect x={-137} y={-147} width={274} height={224} rx={19} />
            </clipPath>
            <g clipPath="url(#debaCallClip)">
              <Glow x={0} y={-30} r={190} warm opacity={0.38} />
              <Deba f={f} x={0} y={248} scale={0.96} facing={1} mood="happy" look={[-0.4, -0.1]} coffee />
            </g>
            {/* Centered symmetric white heart badge on corner */}
            <g transform="translate(125 -135)">
              <circle r={24} fill="#ff6b7a" stroke="#fff7e6" strokeWidth={3} />
              <path
                transform="translate(0 1)"
                d="M 0,10 C -13,1 -15,-11 -6.5,-11 C -2.5,-11 0,-7.5 0,-5 C 0,-7.5 2.5,-11 6.5,-11 C 15,-11 13,1 0,10 Z"
                fill="#fff"
              />
            </g>
          </g>
        )}

        {/* Paper airplanes soaring together into the sunset */}
        <PaperPlane x={lerp(220, 1780, ((f - CUES.s5Start) % 240) / 240)} y={365 + Math.sin(f * 0.06) * 28} rotate={-10} scale={0.95} opacity={0.9} />
        <SparkleDust f={f} count={36} color="#ffe8a3" opacity={0.55} seedPrefix="s5s" />
      </g>
    </svg>
  );
};

// =========================================================================
// MAIN FILM — Seamless Crossfaded 5-Scene Storybook Journey + Bangla Audio & Subtitles
// =========================================================================
export const Film: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = STORY;
  const o1 = crossfade(f, CUES.s1Start, CUES.s2Start);
  const o2 = crossfade(f, CUES.s2Start, CUES.s3Start);
  const o3 = crossfade(f, CUES.s3Start, CUES.s4Start);
  const o4 = crossfade(f, CUES.s4Start, CUES.s5Start);
  const o5 = crossfade(f, CUES.s5Start, STORY.durationFrames);
  const fade = Math.max(1 - ramp(f, 0, 10), ramp(f, STORY.durationFrames - 24, STORY.durationFrames - 1));

  return (
    <AbsoluteFill style={{ backgroundColor: "#14182a" }}>
      {o1 > 0.01 && <AbsoluteFill style={{ opacity: o1 }}><Scene1 f={f} /></AbsoluteFill>}
      {o2 > 0.01 && <AbsoluteFill style={{ opacity: o2 }}><Scene2 f={f} /></AbsoluteFill>}
      {o3 > 0.01 && <AbsoluteFill style={{ opacity: o3 }}><Scene3 f={f} /></AbsoluteFill>}
      {o4 > 0.01 && <AbsoluteFill style={{ opacity: o4 }}><Scene4 f={f} /></AbsoluteFill>}
      {o5 > 0.01 && <AbsoluteFill style={{ opacity: o5 }}><Scene5 f={f} /></AbsoluteFill>}

      {/* Subtle global vignette & subtitle scrim */}
      <svg width={width} height={height} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <StoryDefs />
        <rect width={width} height={height} fill="url(#vignette)" />
        <rect y={height * 0.74} width={width} height={height * 0.26} fill="url(#subScrim)" opacity={eio(ramp(f, 10, 22))} />
      </svg>

      <Subtitles f={f} subs={SUBS} width={width} height={height} />
      {STORY.audio && <Audio src={staticFile(STORY.audio)} />}
      <AbsoluteFill style={{ backgroundColor: "#000", opacity: fade }} />
    </AbsoluteFill>
  );
};
