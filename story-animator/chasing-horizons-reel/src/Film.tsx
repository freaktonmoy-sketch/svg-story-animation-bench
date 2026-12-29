import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/HindSiliguri";
import { CAM_S1, CAM_S2, CAM_S3, CAM_S4, CAM_S5, CUES, STORY, SUBS } from "./story";
import { camera, worldTransform } from "./kit/camera";
import { eback, eio, eout, lerp, ramp, rnd } from "./kit/helpers";
import { Glow, StoryDefs } from "./kit/parts";
import { Subtitles } from "./kit/Subtitles";
import {
  Birds,
  BuntingFlags,
  Deba,
  FairyLights,
  KashfulReed,
  LanternHariken,
  LotusPad,
  PalmTree,
  PaperPlane,
  PottedPlant,
  RedCamera,
  Shita,
  SotoronjiRug,
  SparkleDust,
  Steam,
  WorldMap,
} from "./components";

const { fontFamily: bnFont } = loadFont("normal", { weights: ["500", "600", "700"] });

const STARS = Array.from({ length: 56 }, (_, k) => ({
  x: rnd(`rstx${k}`) * 1080,
  y: rnd(`rsty${k}`) * 640,
  r: 1.0 + rnd(`rstr${k}`) * 2.2,
  p: rnd(`rstp${k}`) * 6.28,
}));

const CODE_LINES = [
  { w: 142, c: "#78dce8" },
  { w: 96, c: "#ffd866" },
  { w: 168, c: "#a9dc76" },
  { w: 118, c: "#ff6188" },
  { w: 152, c: "#ab9df2" },
  { w: 88, c: "#78dce8" },
  { w: 156, c: "#ffd866" },
  { w: 124, c: "#a9dc76" },
];

const TEA_ROWS = Array.from({ length: 7 }, (_, k) => k);

const crossfade = (f: number, start: number, end: number, pad = 16) => {
  const enter = start === 0 ? 1 : ramp(f, start - pad * 0.5, start + pad * 0.5);
  const exit = end >= STORY.durationFrames ? 1 : 1 - ramp(f, end - pad * 0.5, end + pad * 0.5);
  return Math.min(enter, exit);
};

// =========================================================================
// SCENE 1 (9:16): DHAKA DUSK ROOM — Dream Map, Fairy Lights, Bills, Jar & Dream Bubble
// =========================================================================
const Scene1: React.FC<{ f: number }> = ({ f }) => {
  const { width, height } = STORY;
  const cam = camera(f, CAM_S1);
  const billsHighlight = eio(ramp(f, CUES.billsFocus, CUES.billsFocus + 22));
  const dreamPop = eback(ramp(f, CUES.dreamStart, CUES.dreamStart + 26)) * (1 - eio(ramp(f, CUES.dreamEnd - 18, CUES.dreamEnd)));
  const planeT = (f % 260) / 260;
  const curtainSway = Math.sin(f * 0.06) * 10;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <StoryDefs />
      <defs>
        <linearGradient id="s1WallR" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1e2540" />
          <stop offset="0.52" stopColor="#353e61" />
          <stop offset="1" stopColor="#262c45" />
        </linearGradient>
        <linearGradient id="s1SkyR" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#121733" />
          <stop offset="0.6" stopColor="#3c4375" />
          <stop offset="1" stopColor="#bf786d" />
        </linearGradient>
        <linearGradient id="s1Cone" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0" stopColor="#ffe79e" stopOpacity="0.34" />
          <stop offset="1" stopColor="#ffe79e" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width={width} height={height} fill="url(#s1WallR)" />

      <g transform={worldTransform(cam, width, height)}>
        {/* Subtle vertical plaster paneling & crown molding */}
        <rect x={-120} y={0} width={1320} height={36} fill="#181e33" />
        {[120, 320, 520, 720, 920].map((px) => (
          <line key={px} x1={px} y1={36} x2={px} y2={1320} stroke="#44507a" strokeWidth={2} opacity={0.14} />
        ))}
        {/* Baseboard & warm wooden floor */}
        <rect x={-120} y={1320} width={1320} height={24} fill="#523728" />
        <rect x={-120} y={1344} width={1320} height={700} fill="#36241e" />
        {[1420, 1500, 1580, 1660, 1740].map((fy) => (
          <line key={fy} x1={-120} y1={fy} x2={1200} y2={fy} stroke="#241612" strokeWidth={3} opacity={0.55} />
        ))}
        {/* Woven Bangladeshi sotoronji floor rug */}
        <SotoronjiRug x={85} y={1405} w={910} h={108} />

        {/* Warm twinkling fairy string lights draped across top of wall */}
        <FairyLights f={f} x1={20} x2={1060} y={62} sag={82} bulbs={12} color="#ffe099" />

        {/* Tall wooden-grilled Dhaka window (left) */}
        <g transform="translate(56 225)">
          <rect width={356} height={540} rx={10} fill="url(#s1SkyR)" stroke="#4f3321" strokeWidth={22} />
          {STARS.slice(0, 18).map((s, k) => (
            <circle
              key={k}
              cx={((s.x * 0.34) % 330) + 12}
              cy={(s.y * 0.42) + 18}
              r={s.r}
              fill="#fff4cf"
              opacity={0.45 + 0.5 * Math.sin(f * 0.08 + s.p)}
            />
          ))}
          <circle cx={268} cy={104} r={32} fill="#fff2bd" />
          <circle cx={282} cy={94} r={27} fill="#21284a" />
          {/* Detailed Dhaka skyline w/ rooftop water tank & antenna */}
          <path d="M 0,440 L 50,440 L 50,340 L 118,340 L 118,390 L 178,390 L 178,295 L 250,295 L 250,360 L 308,360 L 308,315 L 356,315 L 356,540 L 0,540 Z" fill="#1b2138" />
          {/* Rooftop water tank */}
          <rect x={194} y={272} width={34} height={24} rx={3} fill="#141829" />
          <line x1={211} y1={244} x2={211} y2={272} stroke="#141829" strokeWidth={2.5} />
          {/* Warm lit apartment windows */}
          {[68, 92, 194, 222, 322, 322].map((lx, i) => (
            <rect key={i} x={lx} y={i === 5 ? 365 : 335 + (i % 3) * 38} width={14} height={18} rx={2} fill="#ffd578" opacity={0.78} />
          ))}
          {/* Wooden window grills */}
          {[89, 178, 267].map((gx) => <rect key={gx} x={gx - 5} y={0} width={10} height={540} fill="#523523" />)}
          {[180, 360].map((gy) => <rect key={gy} x={0} y={gy - 6} width={356} height={12} fill="#523523" />)}
          {/* Wooden sill */}
          <rect x={-20} y={534} width={396} height={28} rx={6} fill="#6e462d" />
          {/* Small potted succulent on windowsill */}
          <PottedPlant x={62} y={528} scale={0.58} f={f} />
          {/* Trailing hanging pothos from top-left */}
          <PottedPlant x={32} y={14} scale={0.78} f={f} trailing />
          {/* Soft swaying terracotta curtain on left edge */}
          <path
            d={`M -16,-16 L 56,-16 C ${48 + curtainSway},190 ${26 + curtainSway},380 ${44 + curtainSway},550 L -16,550 Z`}
            fill="#9e4c42"
            opacity={0.78}
          />
        </g>

        {/* Decorative Floating Wall Shelf (top-right) */}
        <g transform="translate(505 245)">
          <rect x={0} y={0} width={500} height={20} rx={5} fill="#69432c" stroke="#3d2415" strokeWidth={2.5} />
          {/* Books */}
          {[
            { x: 24, w: 26, h: 86, c: "#3c7a78" },
            { x: 52, w: 24, h: 98, c: "#d96b59" },
            { x: 78, w: 28, h: 78, c: "#e0b048" },
            { x: 108, w: 22, h: 92, c: "#4e5d82" },
          ].map((b, i) => (
            <rect key={i} x={b.x} y={-b.h} width={b.w} height={b.h} rx={3} fill={b.c} stroke="#2a1c17" strokeWidth={2} />
          ))}
          {/* Mini desk globe */}
          <g transform="translate(230 -44)">
            <circle r={30} fill="#4fa3a0" stroke="#2c3e45" strokeWidth={2.5} />
            <path d="M -14,-12 C -4,-18 10,-10 14,4 C 6,16 -10,12 -14,-12 Z" fill="#82ab86" />
            <path d="M -26,18 A 34 34 0 0 0 26,18" stroke="#c99a4b" strokeWidth={3.5} fill="none" />
            <rect x={-18} y={32} width={36} height={10} rx={3} fill="#6b4428" />
          </g>
          {/* Ceramic vase */}
          <ellipse cx={338} cy={-26} rx={18} ry={26} fill="#efe3d0" stroke="#857563" strokeWidth={2} />
          <rect x={330} y={-58} width={16} height={14} rx={3} fill="#efe3d0" stroke="#857563" strokeWidth={2} />
          {/* Trailing pothos hanging down right side */}
          <PottedPlant x={436} y={-10} scale={0.78} f={f} trailing />
        </g>

        {/* Pinned World Map corkboard prominently centered-right! */}
        <WorldMap f={f} x={476} y={400} scale={1.24} />

        {/* Wooden study desk on right foreground/midground with rich props */}
        <g transform="translate(465 1125)">
          <rect x={0} y={0} width={565} height={30} rx={6} fill="#70472c" stroke="#3d2415" strokeWidth={3} />
          <rect x={28} y={30} width={22} height={240} fill="#4f301d" />
          <rect x={515} y={30} width={22} height={240} fill="#4f301d" />
          {/* Under-desk drawer */}
          <rect x={380} y={32} width={132} height={68} rx={4} fill="#5e3b24" stroke="#3d2415" strokeWidth={2} />
          <circle cx={446} cy={66} r={6} fill="#e8c36b" />

          {/* Warm brass architect lamp + volumetric cone of golden light */}
          <g transform="translate(480 -12)">
            <polygon points="-44,-118 -295,12 10,12" fill="url(#s1Cone)" />
            <Glow x={-36} y={-90} r={390} warm opacity={0.62 + 0.06 * Math.sin(f * 0.25)} />
            <rect x={-30} y={-2} width={60} height={14} rx={5} fill="#d9a043" />
            <path d="M 0,-8 L 18,-102 L -48,-146" stroke="#424a5e" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M -86,-120 L -22,-160 L -8,-132 L -60,-100 Z" fill="#e0a943" stroke="#7d5514" strokeWidth={2.5} />
            <circle cx={-42} cy={-116} r={12} fill="#fff3bf" />
          </g>

          {/* Stacked Bills & Responsibilities Folder */}
          <g transform={`translate(105 -18) scale(${1 + billsHighlight * 0.1})`}>
            {billsHighlight > 0.05 && <Glow x={0} y={-10} r={110} warm opacity={billsHighlight * 0.4} />}
            <rect x={-56} y={-16} width={112} height={34} rx={3} fill="#e6dccb" stroke="#857563" strokeWidth={2} />
            <rect x={-52} y={-30} width={104} height={26} rx={3} fill="#fff9ef" stroke="#857563" strokeWidth={2} />
            <rect x={-44} y={-38} width={88} height={16} rx={2} fill="#d94e45" />
            <text x={0} y={-26} fontSize={11} fontWeight="bold" fill="#fff" textAnchor="middle" fontFamily="sans-serif" letterSpacing={0.6}>
              BILLS • RENT
            </text>
          </g>

          {/* Open budget notebook + pen */}
          <g transform="translate(220 -6)">
            <rect x={-38} y={-6} width={76} height={14} rx={2} fill="#f7f0e1" stroke="#7a6d5e" strokeWidth={1.8} />
            <line x1={0} y1={-6} x2={0} y2={8} stroke="#8f8171" strokeWidth={1.5} />
            <line x1={-28} y1={0} x2={-8} y2={0} stroke="#b09e8a" strokeWidth={2} />
            <line x1={8} y1={0} x2={28} y2={0} stroke="#b09e8a" strokeWidth={2} />
            <line x1={22} y1={-12} x2={48} y2={4} stroke="#36628c" strokeWidth={4} strokeLinecap="round" />
          </g>

          {/* Almost-empty glass savings coin jar */}
          <g transform={`translate(285 -16) scale(${1 + billsHighlight * 0.08})`}>
            <rect x={-30} y={-62} width={60} height={74} rx={12} fill="rgba(210,235,245,0.24)" stroke="#b3c7d4" strokeWidth={3} />
            <rect x={-23} y={-72} width={46} height={12} rx={3} fill="#9e6d43" />
            {/* Label */}
            <rect x={-24} y={-38} width={48} height={16} rx={2} fill="#fff4d6" opacity={0.85} />
            <text x={0} y={-27} fontSize={8.5} fontWeight="bold" fill="#6b4428" textAnchor="middle" fontFamily="sans-serif">
              TRAVEL
            </text>
            {/* Just 3 lonely coins at the bottom */}
            <ellipse cx={-10} cy={4} rx={10} ry={4} fill="#f2c44d" />
            <ellipse cx={8} cy={6} rx={10} ry={4} fill="#e0ab34" />
            <ellipse cx={-1} cy={1} rx={9} ry={3.8} fill="#ffd966" />
            <line x1={-18} y1={-50} x2={-18} y2={-8} stroke="#fff" strokeWidth={3} opacity={0.35} strokeLinecap="round" />
          </g>

          {/* Steaming clay tea cup */}
          <g transform="translate(362 -10)">
            <rect x={-14} y={-22} width={28} height={28} rx={6} fill="#c47451" stroke="#6e361f" strokeWidth={2} />
            <Steam f={f} x={0} y={-28} scale={0.58} seed={3} />
          </g>

          {/* The Token: little red camera waiting quietly! */}
          <RedCamera f={f} x={410} y={-22} scale={0.95} glow={0.45} />
        </g>

        {/* Small wooden floor stool on bottom-left with stacked travel magazines */}
        <g transform="translate(95 1295)">
          <rect x={0} y={0} width={118} height={18} rx={4} fill="#70472c" />
          <rect x={12} y={18} width={14} height={95} fill="#4d2f1c" />
          <rect x={92} y={18} width={14} height={95} fill="#4d2f1c" />
          <rect x={18} y={-14} width={82} height={14} rx={2} fill="#4fa89b" stroke="#224f49" strokeWidth={1.5} />
          <rect x={24} y={-26} width={72} height={12} rx={2} fill="#e0a943" stroke="#7d5514" strokeWidth={1.5} />
          <PottedPlant x={58} y={-32} scale={0.65} f={f} />
        </g>

        {/* Drifting paper airplane tracing Shita's dream across the tall room */}
        <PaperPlane
          x={lerp(70, 1040, planeT)}
          y={765 + Math.sin(planeT * Math.PI * 2) * 52}
          rotate={-14 + Math.cos(planeT * Math.PI * 2) * 10}
          scale={1.0}
          opacity={Math.sin(planeT * Math.PI) * 0.88}
        />

        {/* BIGGER Shita — very beautiful, warm dusky complexion, gazing up at the map! */}
        <Shita
          f={f}
          x={315}
          y={1420}
          scale={1.48}
          facing={1}
          mood={f >= CUES.billsFocus && f < CUES.dreamStart ? "sad" : "smile"}
          look={f >= CUES.billsFocus && f < CUES.dreamStart ? [0.7, 0.4] : [0.55, -0.6]}
          cameraPose="none"
          wind={0.22}
        />

        {/* Lush DREAM CLOUD BUBBLE high in the portrait frame showing Shita & Deba together! */}
        {dreamPop > 0.02 && (
          <g transform={`translate(400 445) scale(${dreamPop * 0.9})`}>
            {/* Thought trail dots leading down toward Shita's head */}
            <circle cx={-120} cy={355} r={16} fill="#fff6e0" opacity={0.88} />
            <circle cx={-95} cy={270} r={24} fill="#fff6e0" opacity={0.92} />
            <circle cx={-60} cy={180} r={30} fill="#fff6e0" opacity={0.94} />
            {/* Main soft glowing dream cloud */}
            <ellipse cx={0} cy={0} rx={275} ry={162} fill="#fff5e0" opacity={0.97} />
            <circle cx={-165} cy={-48} r={96} fill="#fff5e0" />
            <circle cx={160} cy={-38} r={100} fill="#fff5e0" />
            <circle cx={-24} cy={-108} r={98} fill="#fff5e0" />
            <clipPath id="dreamClipR"><ellipse cx={0} cy={0} rx={238} ry={130} /></clipPath>
            <g clipPath="url(#dreamClipR)">
              <rect x={-255} y={-145} width={510} height={290} fill="#2d4c66" />
              <circle cx={88} cy={-56} r={40} fill="#ffd98a" />
              <path d="M -255,46 L -120,-54 L -8,22 L 106,-70 L 255,34 L 255,145 L -255,145 Z" fill="#1e364a" />
              <path d="M -255,84 Q -60,34 255,86 L 255,145 L -255,145 Z" fill="#3a6e5c" />
              <g transform="translate(-8 82) scale(0.24)">
                <Shita f={f} x={-95} y={0} scale={1} facing={1} mood="happy" backpack />
                <Deba f={f} x={95} y={0} scale={1.04} facing={-1} mood="happy" />
              </g>
              <path
                transform={`translate(0 ${-46 + Math.sin(f * 0.14) * 5}) scale(1.2)`}
                d="M 0,10 C -13,1 -15,-11 -6.5,-11 C -2.5,-11 0,-7.5 0,-5 C 0,-7.5 2.5,-11 6.5,-11 C 15,-11 13,1 0,10 Z"
                fill="#ff6b7a"
              />
            </g>
            {/* Floating polaroid memory card accent */}
            <g transform="translate(228 -90) rotate(11)">
              <rect x={-38} y={-44} width={76} height={88} rx={5} fill="#fffaf0" stroke="#7d6e5d" strokeWidth={2} />
              <rect x={-30} y={-35} width={60} height={54} rx={3} fill="#4fa89b" />
              <path d="M -30,19 L -8,-10 L 12,10 L 30,-4 L 30,19 Z" fill="#2a6e63" />
              <circle cx={14} cy={-18} r={8} fill="#ffd56b" />
            </g>
          </g>
        )}

        <SparkleDust f={f} count={28} color="#ffe399" opacity={0.38} seedPrefix="rs1p" />
      </g>
    </svg>
  );
};

// =========================================================================
// SCENE 2 (9:16): DEBA — Handsome Game Developer, Salt-Grey Beard & Spectacles, 24/7
// =========================================================================
const Scene2: React.FC<{ f: number }> = ({ f }) => {
  const { width, height } = STORY;
  const cam = camera(f, CAM_S2);
  const minuteHand = f * 16;
  const hourHand = f * 1.4;
  const jumpY = Math.abs(Math.sin(f * 0.22)) * 20;
  const coinY = Math.sin(f * 0.28) * 6;
  const screenGlow = 0.58 + 0.08 * Math.sin(f * 0.4);
  const shelfFocus = ramp(f, CUES.cameraShelf, CUES.cameraShelf + 28);

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <StoryDefs />
      <defs>
        <linearGradient id="s2BgR" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#101629" />
          <stop offset="0.6" stopColor="#1e2742" />
          <stop offset="1" stopColor="#181e30" />
        </linearGradient>
      </defs>
      <rect width={width} height={height} fill="url(#s2BgR)" />

      <g transform={worldTransform(cam, width, height)}>
        {/* Subtle acoustic wall foam panels */}
        {[60, 190, 320, 450, 580, 710, 840, 970].map((ax, i) => (
          <rect
            key={i}
            x={ax}
            y={180 + (i % 2) * 58}
            width={104}
            height={104}
            rx={10}
            fill="#273252"
            opacity={0.35}
          />
        ))}
        {/* Neon LED ambient strip lighting across wall */}
        <line x1={0} y1={130} x2={1080} y2={130} stroke="#4ecdc4" strokeWidth={5} opacity={0.45} />
        <Glow x={540} y={130} r={420} warm={false} opacity={0.18} />
        {/* Floor */}
        <rect x={-120} y={1345} width={1320} height={680} fill="#181a26" />
        <SotoronjiRug x={90} y={1415} w={900} h={96} />

        {/* Spinning 24/7 Wall Clock centered-high */}
        <g transform="translate(540 285)">
          <Glow x={0} y={0} r={160} warm={false} opacity={0.28} />
          <circle r={82} fill="#f0eadc" stroke="#3c465c" strokeWidth={12} />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => (
            <line
              key={a}
              x1={Math.cos((a * Math.PI) / 180) * 60}
              y1={Math.sin((a * Math.PI) / 180) * 60}
              x2={Math.cos((a * Math.PI) / 180) * 70}
              y2={Math.sin((a * Math.PI) / 180) * 70}
              stroke="#3c465c"
              strokeWidth={3.5}
            />
          ))}
          <line x1={0} y1={0} x2={0} y2={-42} stroke="#232833" strokeWidth={6} strokeLinecap="round" transform={`rotate(${hourHand})`} />
          <line x1={0} y1={0} x2={0} y2={-60} stroke="#e05858" strokeWidth={4} strokeLinecap="round" transform={`rotate(${minuteHand})`} />
          <circle r={6.5} fill="#232833" />
          <rect x={-64} y={98} width={128} height={42} rx={21} fill="#ff6b6b" />
          <text x={0} y={127} fontSize={25} fontWeight="bold" fill="#fff" textAnchor="middle" fontFamily="sans-serif" letterSpacing={1.2}>
            24 / 7
          </text>
        </g>

        {/* Retro Indie Game Poster (top-right) */}
        <g transform="translate(745 210)">
          <rect width={250} height={310} rx={12} fill="#222a42" stroke="#53607d" strokeWidth={5} />
          <rect x={16} y={16} width={218} height={210} rx={6} fill="#362a5c" />
          <circle cx={125} cy={92} r={46} fill="#ff6b7a" />
          <path d="M 16,226 L 80,145 L 150,192 L 234,120 L 234,226 Z" fill="#1b1838" />
          {/* Pixel character silhouette */}
          <rect x={108} y={166} width={34} height={34} rx={4} fill="#ffd966" />
          <text x={125} y={265} fontSize={18} fontWeight="bold" fill="#78dce8" textAnchor="middle" fontFamily="sans-serif" letterSpacing={1.4}>
            INDIE QUEST
          </text>
          <text x={125} y={288} fontSize={13} fill="#a8b4cf" textAnchor="middle" fontFamily="sans-serif">
            DEADLINE: 24/7
          </text>
        </g>

        {/* Sticky Notes Cluster (top-left) */}
        <g transform="translate(95 255)">
          {[
            { x: 0, y: 0, r: -7, c: "#ffe382", t: "BUG FIX!" },
            { x: 118, y: 24, r: 6, c: "#ffadad", t: "SHIP v1" },
            { x: 46, y: 120, r: -3, c: "#a0f0ed", t: "COFFEE" },
          ].map((n, i) => (
            <g key={i} transform={`translate(${n.x} ${n.y}) rotate(${n.r})`}>
              <rect width={104} height={92} rx={5} fill={n.c} stroke="#424a5e" strokeWidth={1.5} />
              <circle cx={52} cy={12} r={5} fill="#d94e45" />
              <text x={52} y={54} fontSize={14} fontWeight="bold" fill="#2c313b" textAnchor="middle" fontFamily="sans-serif">
                {n.t}
              </text>
            </g>
          ))}
        </g>

        {/* Prominent Upper Wooden Shelf holding Bills & Shita's Untouched Little Red Camera */}
        <g transform="translate(88 645)">
          <rect x={-10} y={0} width={520} height={22} rx={5} fill="#593c2a" stroke="#2c1d14" strokeWidth={3} />
          {/* Dev books */}
          {[
            { x: 18, w: 28, h: 86, c: "#3f7d8a" },
            { x: 48, w: 24, h: 102, c: "#6c5b7b" },
            { x: 74, w: 26, h: 78, c: "#49587a" },
          ].map((b, i) => (
            <rect key={i} x={b.x} y={-b.h} width={b.w} height={b.h} rx={3} fill={b.c} stroke="#1f2533" strokeWidth={2} />
          ))}
          {/* Stacked unpaid bills */}
          <g transform="translate(178 -16)">
            <rect x={-48} y={-14} width={96} height={30} rx={3} fill="#e8dfd1" stroke="#7a6d5e" strokeWidth={2} />
            <rect x={-42} y={-28} width={84} height={20} rx={3} fill="#fff7e8" stroke="#7a6d5e" strokeWidth={2} />
            <rect x={-36} y={-32} width={72} height={14} rx={2} fill="#e06f5e" />
            <text x={0} y={-22} fontSize={9.5} fontWeight="bold" fill="#fff" textAnchor="middle" fontFamily="sans-serif">
              BILLS
            </text>
          </g>
          {/* Shita's Little Red Camera quietly waiting beside the bills! */}
          <RedCamera f={f} x={335} y={-28} scale={1.15} glow={0.35 + shelfFocus * 0.7} />
          {shelfFocus > 0.15 && <Glow x={335} y={-28} r={200} warm opacity={shelfFocus * 0.45} />}
          {/* Headphones hanging on right corner */}
          <g transform="translate(455 -28)">
            <path d="M -22,6 C -22,-32 22,-32 22,6" stroke="#8592ad" strokeWidth={6} fill="none" />
            <rect x={-28} y={0} width={14} height={26} rx={6} fill="#363d4f" />
            <rect x={14} y={0} width={14} height={26} rx={6} fill="#363d4f" />
          </g>
        </g>

        {/* Dual Monitor Game Dev Desk (rich cool cyan glow!) */}
        <g transform="translate(365 1132)">
          <Glow x={380} y={-145} r={460} warm={false} opacity={screenGlow} />
          <rect x={0} y={0} width={690} height={32} rx={6} fill="#363d4f" stroke="#1e222e" strokeWidth={3} />
          <rect x={30} y={32} width={24} height={212} fill="#252b3b" />
          <rect x={636} y={32} width={24} height={212} fill="#252b3b" />

          {/* PC Tower glowing beneath desk on floor */}
          <g transform="translate(520 38)">
            <rect width={104} height={196} rx={8} fill="#1d2233" stroke="#424e6b" strokeWidth={3} />
            <circle cx={52} cy={70} r={22} fill="none" stroke="#4ecdc4" strokeWidth={3} opacity={0.75} />
            <circle cx={52} cy={135} r={22} fill="none" stroke="#ab9df2" strokeWidth={3} opacity={0.75} />
            <rect x={18} y={18} width={12} height={6} rx={2} fill="#ff6b6b" />
          </g>

          {/* Monitor 1: Live Scrolling Code Editor (clear of Deba's face!) */}
          <g transform="translate(178 -242)">
            <rect width={244} height={172} rx={10} fill="#181c29" stroke="#53607d" strokeWidth={5} />
            <rect x={105} y={172} width={34} height={70} fill="#363d4f" />
            <rect x={12} y={12} width={220} height={18} rx={4} fill="#252d42" />
            <circle cx={24} cy={21} r={4} fill="#ff6188" />
            <circle cx={38} cy={21} r={4} fill="#ffd866" />
            <circle cx={52} cy={21} r={4} fill="#a9dc76" />
            {CODE_LINES.map((cl, i) => {
              const scrollY = 40 + i * 16 - ((f * 0.48) % 16);
              return (
                <rect
                  key={i}
                  x={20 + (i % 2) * 18}
                  y={scrollY}
                  width={Math.min(cl.w, 190)}
                  height={8}
                  rx={4}
                  fill={cl.c}
                  opacity={0.88}
                />
              );
            })}
          </g>

          {/* Monitor 2: Live Animated 2D Platformer Game Preview */}
          <g transform="translate(436 -256)">
            <rect width={250} height={186} rx={10} fill="#22364d" stroke="#53607d" strokeWidth={5} />
            <rect x={108} y={186} width={34} height={70} fill="#363d4f" />
            <rect x={10} y={10} width={230} height={166} rx={5} fill="#336b99" />
            <ellipse cx={60 + ((f * 0.8) % 130)} cy={42} rx={26} ry={10} fill="#fff" opacity={0.75} />
            <path d="M 10,134 L 68,92 L 125,134 L 185,88 L 240,134 Z" fill="#2c7559" opacity={0.65} />
            <rect x={10} y={134} width={230} height={42} rx={3} fill="#4fa866" />
            {[28, 48, 68].map((hx) => (
              <circle key={hx} cx={hx} cy={26} r={5.5} fill="#ff6b7a" />
            ))}
            <rect x={140} y={90} width={72} height={16} rx={4} fill="#8c5834" />
            <circle cx={176} cy={62 + coinY} r={11} fill="#ffd84d" stroke="#b38212" strokeWidth={2} />
            <rect x={54} y={104 - jumpY} width={26} height={30} rx={5} fill="#ff6b6b" />
            <circle cx={69} cy={114 - jumpY} r={3.5} fill="#fff" />
          </g>

          {/* Stack of 3 Coffee Mugs (clearly visible between monitors!) */}
          <g transform="translate(362 -12)">
            <rect x={-22} y={-24} width={32} height={36} rx={4} fill="#ebe2d3" stroke="#7d6e5e" strokeWidth={2} />
            <rect x={16} y={-16} width={28} height={28} rx={4} fill="#d97a66" stroke="#7a372a" strokeWidth={2} />
            <rect x={-8} y={-48} width={26} height={24} rx={4} fill="#6ea6a3" stroke="#2c4f4d" strokeWidth={2} />
            <Steam f={f} x={5} y={-54} scale={0.65} seed={8} />
          </g>

          {/* RGB Keyboard directly under Deba's typing hands */}
          <rect x={115} y={-10} width={155} height={12} rx={4} fill="#5c667d" />
          <line x1={124} y1={-4} x2={260} y2={-4} stroke="#4ecdc4" strokeWidth={3} strokeDasharray="10 6" opacity={0.85} />
        </g>

        {/* High-back Ergonomic Dev Chair cradling Deba cleanly */}
        <g transform="translate(382 1135)">
          <rect x={-62} y={-78} width={28} height={212} rx={12} fill="#252c40" stroke="#465270" strokeWidth={2.5} />
          <rect x={-52} y={120} width={142} height={24} rx={10} fill="#2b334a" stroke="#465270" strokeWidth={2.5} />
          <rect x={8} y={144} width={18} height={122} fill="#1d2230" />
          <rect x={-46} y={260} width={126} height={16} rx={8} fill="#1d2230" />
        </g>

        {/* BIGGER Shita peeking softly from left edge watching Deba & her untouched camera */}
        <Shita f={f} x={135} y={1420} scale={1.24} facing={1} mood="sad" look={[0.8, 0.1]} wind={0.1} />

        {/* BIGGER Handsome Deba (salt-grey beard & spectacles) seated, typing right on the keyboard! */}
        <Deba f={f} x={420} y={1415} scale={1.48} facing={1} seated typing mood="none" look={[0.85, -0.05]} />

        <SparkleDust f={f} count={24} color="#9ad9ff" opacity={0.32} seedPrefix="rs2p" />
      </g>
    </svg>
  );
};

// =========================================================================
// SCENE 3 (9:16): COURAGEOUS DECISION — Golden Sunrise, Resignation Letter & Backpack
// =========================================================================
const Scene3: React.FC<{ f: number }> = ({ f }) => {
  const { width, height } = STORY;
  const cam = camera(f, CAM_S3);
  const quitProgress = eio(ramp(f, CUES.quitJob, CUES.quitJob + 42));
  const walkX = lerp(335, 650, quitProgress);
  const letterPop = eback(ramp(f, CUES.s3Start + 26, CUES.s3Start + 56));
  const curtainWave = Math.sin(f * 0.1) * 14;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <StoryDefs />
      <defs>
        <linearGradient id="s3WallR" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffe1b0" />
          <stop offset="0.55" stopColor="#f5be87" />
          <stop offset="1" stopColor="#d9966c" />
        </linearGradient>
        <linearGradient id="s3SkyR" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#589bd9" />
          <stop offset="0.5" stopColor="#f7c47a" />
          <stop offset="1" stopColor="#ffebb8" />
        </linearGradient>
      </defs>
      <rect width={width} height={height} fill="url(#s3WallR)" />

      <g transform={worldTransform(cam, width, height)}>
        {/* Floor */}
        <rect x={-120} y={1345} width={1320} height={680} fill="#7a4e32" />
        <SotoronjiRug x={85} y={1405} w={910} h={108} />

        {/* Tall Arched Golden Sunrise Balcony Doorway (right) */}
        <g transform="translate(520 205)">
          <rect width={485} height={1140} rx={220} fill="url(#s3SkyR)" stroke="#5c3a22" strokeWidth={28} />
          <circle cx={245} cy={520} r={145} fill="#fff3c4" />
          <Glow x={245} y={520} r={520} warm opacity={0.78} />
          {/* Distant hazy hills visible outside balcony */}
          <path d="M 10,960 Q 150,820 290,900 T 475,860 L 475,1135 L 10,1135 Z" fill="#c98d66" opacity={0.55} />
          {/* Balcony wrought-iron railing */}
          <rect x={12} y={965} width={461} height={14} rx={4} fill="#423026" />
          {[70, 140, 210, 280, 350, 420].map((bx) => (
            <rect key={bx} x={bx} y={975} width={8} height={160} fill="#423026" />
          ))}
          {/* Marigold flower pot on balcony */}
          <PottedPlant x={385} y={955} scale={0.95} f={f} />
          {/* Warm angled golden sunbeams pouring dramatically across room */}
          <polygon points="0,120 -660,1140 160,1140" fill="#ffe89e" opacity={0.2} />
          {/* Flying morning birds */}
          <Birds f={f} count={5} yBase={195} spanW={460} color="#4d3d33" seedPrefix="rs3b" />
          {/* Brass wind chime hanging from arch frame */}
          <g transform="translate(172 22)">
            <rect x={-18} y={0} width={36} height={8} rx={3} fill="#a87a38" />
            {[-12, 0, 12].map((cx, i) => (
              <line key={i} x1={cx} y1={8} x2={cx + Math.sin(f * 0.14 + i) * 6} y2={60 + i * 14} stroke="#ffd266" strokeWidth={4} strokeLinecap="round" />
            ))}
          </g>
          {/* Fluttering sheer morning curtain */}
          <path
            d={`M -16,220 L 82,190 C ${76 + curtainWave},520 ${104 + curtainWave},860 ${62 + curtainWave},1135 L -16,1135 Z`}
            fill="#fff8e8"
            opacity={0.5}
          />
        </g>

        {/* Wall Calendar & Framed "DREAM BIG" Art (left wall) */}
        <g transform="translate(88 260)">
          {/* Framed travel quote poster */}
          <rect width={250} height={175} rx={10} fill="#fff8eb" stroke="#6b4428" strokeWidth={10} />
          <PaperPlane x={125} y={66} scale={0.85} rotate={-10} />
          <text x={125} y={132} fontSize={26} fontWeight="bold" fill="#2c5e5b" textAnchor="middle" fontFamily="sans-serif" letterSpacing={1.2}>
            DREAM BIG
          </text>
          {/* Mini calendar with circled TODAY */}
          <g transform="translate(30 225)">
            <rect width={156} height={170} rx={8} fill="#fffaf0" stroke="#7d6e5d" strokeWidth={3} />
            <rect width={156} height={38} rx={6} fill="#d94e45" />
            <text x={78} y={26} fontSize={17} fontWeight="bold" fill="#fff" textAnchor="middle" fontFamily="sans-serif">
              DAY 1
            </text>
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((idx) => (
              <rect
                key={idx}
                x={22 + (idx % 3) * 40}
                y={58 + Math.floor(idx / 3) * 34}
                width={26}
                height={20}
                rx={3}
                fill={idx === 4 ? "#ffd866" : "#ebe2d3"}
              />
            ))}
            <circle cx={75} cy={102} r={20} fill="none" stroke="#d94e45" strokeWidth={3.5} />
          </g>
        </g>

        {/* Office Wooden Desk (left-mid) with Closed Laptop, Tea, RESIGNATION Letter & Dropped ID Badge */}
        <g transform="translate(45 1095)">
          <rect width={460} height={30} rx={6} fill="#6b4428" stroke="#3d2415" strokeWidth={3} />
          <rect x={28} y={30} width={22} height={240} fill="#4d2f1c" />
          <rect x={410} y={30} width={22} height={240} fill="#4d2f1c" />

          {/* Closed laptop pushed aside */}
          <rect x={26} y={-14} width={128} height={14} rx={4} fill="#5c667d" stroke="#2c313b" strokeWidth={2} />
          <rect x={48} y={-20} width={84} height={6} rx={2} fill="#8f9cb8" />

          {/* Resignation Envelope with Wax Seal popping onto desk */}
          <g transform={`translate(222 -28) scale(${letterPop * 1.12}) rotate(-6)`}>
            <rect x={-82} y={-48} width={164} height={64} rx={5} fill="#fffaf0" stroke="#7d6e5d" strokeWidth={2.5} />
            <path d="M -82,-48 L 0,-12 L 82,-48" stroke="#b09e8a" strokeWidth={2.5} fill="none" />
            <circle cx={0} cy={-16} r={10} fill="#c92434" />
            <rect x={-62} y={-4} width={124} height={18} rx={4} fill="#d94e45" />
            <text x={0} y={9} fontSize={11.5} fontWeight="bold" fill="#fff" textAnchor="middle" fontFamily="sans-serif" letterSpacing={0.6}>
              RESIGNATION
            </text>
          </g>

          {/* Discarded office ID badge & lanyard */}
          <g transform="translate(382 -8) rotate(16)">
            <path d="M -22,-4 Q -4,-30 20,-6" stroke="#3c465c" strokeWidth={4.5} fill="none" />
            <rect x={-26} y={-16} width={52} height={36} rx={5} fill="#ebeef2" stroke="#53607d" strokeWidth={2} />
            <rect x={-16} y={-7} width={32} height={9} rx={2} fill="#3c465c" />
            <circle cx={-10} cy={10} r={4} fill="#8f9cb8" />
          </g>
        </g>

        {/* Small packed rolling suitcase resting by Shita's feet */}
        <g transform="translate(888 1280)">
          <line x1={38} y1={-40} x2={38} y2={0} stroke="#3c465c" strokeWidth={5} />
          <line x1={68} y1={-40} x2={68} y2={0} stroke="#3c465c" strokeWidth={5} />
          <rect x={32} y={-46} width={42} height={10} rx={4} fill="#2c313b" />
          <rect x={0} y={0} width={108} height={128} rx={14} fill="#1f7f7d" stroke="#134d4b" strokeWidth={3} />
          <rect x={16} y={24} width={76} height={14} rx={3} fill="#ffd866" />
          <circle cx={22} cy={136} r={10} fill="#2c313b" />
          <circle cx={86} cy={136} r={10} fill="#2c313b" />
        </g>

        {/* BIGGER Brave Shita stepping toward the golden sunrise with backpack & red camera! */}
        <Shita
          f={f}
          x={walkX}
          y={1420}
          scale={1.5}
          facing={1}
          mood="happy"
          look={[0.75, -0.25]}
          backpack={f >= CUES.quitJob - 8}
          cameraPose={f >= CUES.quitJob - 8 ? "hold" : "place"}
          wind={0.48}
        />

        <SparkleDust f={f} count={36} color="#fff2b0" opacity={0.62} seedPrefix="rs3s" />
      </g>
    </svg>
  );
};

// =========================================================================
// SCENE 4 (9:16): FIRST TRAVEL VLOG — Misty Green Hills & 10,000 VIEWS!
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
        <linearGradient id="s4SkyR" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4f95cf" />
          <stop offset="0.48" stopColor="#9cd1e8" />
          <stop offset="1" stopColor="#fff0c7" />
        </linearGradient>
      </defs>
      <rect width={width} height={height} fill="url(#s4SkyR)" />

      <g transform={worldTransform(cam, width, height)}>
        {/* Warm morning sun high in portrait sky */}
        <circle cx={810} cy={295} r={118} fill="#fff3bd" />
        <Glow x={810} y={295} r={440} warm opacity={0.72} />

        {/* Fluffy drifting clouds */}
        {[0, 1, 2, 3].map((i) => {
          const cx = ((140 + i * 330 + f * (0.5 + (i % 2) * 0.25)) % 1360) - 160;
          const cy = 190 + (i % 3) * 105;
          return (
            <g key={i} transform={`translate(${cx} ${cy})`} opacity={0.88}>
              <ellipse rx={96} ry={34} fill="#fffaf0" />
              <circle cx={-42} cy={-16} r={38} fill="#fffaf0" />
              <circle cx={30} cy={-24} r={46} fill="#fffaf0" />
            </g>
          );
        })}

        <Birds f={f} count={8} yBase={235} spanW={1280} color="#2f4d47" seedPrefix="rs4b" />

        {/* 4 Parallax Layers of Misty Green Bangladeshi Hills (Sajek / Bandarban / Sreemangal!) */}
        <path d="M -120,900 C 160,670 460,760 720,660 C 900,590 1060,700 1200,640 L 1200,1920 L -120,1920 Z" fill="#7bb0a0" />
        {/* Soft drifting valley mist band */}
        <ellipse cx={480 + Math.sin(f * 0.02) * 60} cy={835} rx={720} ry={65} fill="#eef7f2" opacity={0.35} />
        <path d="M -120,990 C 180,790 480,870 760,775 C 940,715 1080,820 1200,770 L 1200,1920 L -120,1920 Z" fill="#509475" />
        {/* Tiny misty village cottages nestled on the hill ridge! */}
        {[
          { x: 760, y: 810 },
          { x: 812, y: 822 },
          { x: 255, y: 895 },
        ].map((h, i) => (
          <g key={i} transform={`translate(${h.x} ${h.y})`}>
            <rect x={-16} y={-12} width={32} height={18} fill="#f2eadb" opacity={0.85} />
            <polygon points="-22,-12 0,-28 22,-12" fill="#b85a42" opacity={0.9} />
          </g>
        ))}
        <path d="M -120,1115 C 200,910 560,1015 860,920 C 1020,870 1120,955 1200,910 L 1200,1920 L -120,1920 Z" fill="#377d59" />
        {/* Rolling curved tea-garden rows */}
        {TEA_ROWS.map((i) => (
          <path
            key={i}
            d={`M -100,${1040 + i * 52} C 220,${955 + i * 48} 560,${1070 + i * 46} 880,${995 + i * 46} C 1040,${960 + i * 45} 1120,${1025 + i * 44} 1200,${1000 + i * 44}`}
            stroke="#5cb073"
            strokeWidth={7}
            fill="none"
            opacity={0.44}
          />
        ))}
        {/* Graceful swaying hill palms flanking edges */}
        <PalmTree f={f} x={110} y={1185} scale={1.15} color="#214f38" />
        <PalmTree f={f} x={985} y={1145} scale={1.08} color="#214f38" />

        {/* Colorful Hilltop Festival Bunting Flags fluttering across the viewpoint */}
        <BuntingFlags f={f} x1={0} x2={1080} y={1135} sag={46} />

        {/* Wooden Hilltop Viewpoint Deck & Trail Signpost */}
        <g transform="translate(0 1245)">
          {/* Signpost on right */}
          <g transform="translate(885 -165)">
            <rect x={-8} y={0} width={16} height={240} rx={3} fill="#6b4226" />
            <polygon points="-80,22 65,22 86,40 65,58 -80,58" fill="#efe3c8" stroke="#6b4226" strokeWidth={3} />
            <text x={-4} y={46} fontSize={18} fontWeight={600} fill="#2d4f3d" textAnchor="middle" fontFamily={bnFont}>
              সাজেক ভ্যালি
            </text>
            <polygon points="75,78 -68,78 -88,96 -68,114 75,114" fill="#ffe8b0" stroke="#6b4226" strokeWidth={3} />
            <text x={0} y={102} fontSize={17} fontWeight={600} fill="#2d4f3d" textAnchor="middle" fontFamily={bnFont}>
              শ্রীমঙ্গল চা বাগান
            </text>
          </g>
          {/* Railing */}
          <rect x={-60} y={0} width={1200} height={18} rx={4} fill="#8c5a37" />
          <rect x={-60} y={76} width={1200} height={12} rx={3} fill="#7a4d2f" />
          {Array.from({ length: 8 }, (_, i) => (
            <rect key={i} x={i * 155 + 30} y={12} width={18} height={195} fill="#6b4226" />
          ))}
          {/* Wooden deck floor */}
          <rect x={-60} y={165} width={1200} height={580} fill="#5c3820" />
          {/* Wildflowers sprouting along the foreground railing */}
          {[72, 118, 960, 1005].map((fx, i) => (
            <g key={i} transform={`translate(${fx} 165)`}>
              <path d="M 0,0 Q -6,-26 -14,-44 M 0,0 Q 8,-30 14,-48" stroke="#4fa362" strokeWidth={4} fill="none" />
              <circle cx={-14} cy={-44} r={7} fill={i % 2 ? "#ffd966" : "#ff85a1"} />
              <circle cx={14} cy={-48} r={6} fill={i % 2 ? "#ff85a1" : "#ffe07d"} />
            </g>
          ))}
        </g>

        {/* BIGGER Joyful Shita filming her very first travel vlog! */}
        <Shita
          f={f}
          x={435}
          y={1425}
          scale={1.48}
          facing={1}
          mood="happy"
          look={[0.75, -0.3]}
          backpack
          cameraPose="film"
          wind={0.85}
        />

        {/* Prominent First Vlog Upload Card: 10,000 VIEWS! floating in sky */}
        {cardPop > 0.02 && (
          <g transform={`translate(540 535) scale(${cardPop * 1.18})`}>
            <Glow x={0} y={0} r={320} warm opacity={0.5} />
            <rect x={-250} y={-178} width={500} height={374} rx={26} fill="#fffaf0" stroke="#2d3b38" strokeWidth={6} />
            {/* Video thumbnail */}
            <rect x={-222} y={-152} width={444} height={186} rx={14} fill="#3f8562" />
            <path d="M -222,34 C -130,-48 -20,6 65,-52 C 140,-96 190,-16 222,-26 L 222,34 Z" fill="#1e543a" />
            <circle cx={132} cy={-92} r={30} fill="#ffe07d" />
            {/* Play button */}
            <circle cx={0} cy={-56} r={38} fill="#e63946" />
            <polygon points="-11,-74 20,-56 -11,-38" fill="#fff" />
            {/* Animated 10,000 VIEWS Counter! */}
            <text x={0} y={92} fontSize={48} fontWeight="bold" fill="#c92434" textAnchor="middle" fontFamily="sans-serif">
              {viewsNum} VIEWS
            </text>
            <text x={0} y={128} fontSize={23} fontWeight={600} fill="#364a42" textAnchor="middle" fontFamily={bnFont}>
              প্রথম ট্রাভেল ভ্লগ • বাংলাদেশ
            </text>
            {/* Floating engagement pills with comfortable bottom breathing room */}
            <g transform="translate(-145 162)">
              <rect x={-58} y={-15} width={116} height={30} rx={15} fill="#ff6b7a" />
              <text x={0} y={5} fontSize={14} fontWeight="bold" fill="#fff" textAnchor="middle" fontFamily="sans-serif">
                2.4K LIKES
              </text>
            </g>
            <g transform="translate(145 162)">
              <rect x={-62} y={-15} width={124} height={30} rx={15} fill="#2d7a6e" />
              <text x={0} y={5} fontSize={14} fontWeight="bold" fill="#fff" textAnchor="middle" fontFamily="sans-serif">
                +480 SUBS
              </text>
            </g>

            {/* Floating celebratory hearts & sparkles */}
            {[0, 1, 2, 3, 4, 5].map((k) => {
              const p = ((f - CUES.uploadPop + k * 11) % 70) / 70;
              const hx = -190 + k * 76 + Math.sin(p * 6 + k) * 16;
              const hy = -175 - p * 105;
              return (
                <path
                  key={k}
                  transform={`translate(${hx} ${hy}) scale(${0.8 + (k % 2) * 0.25})`}
                  d="M 0,10 C -13,1 -15,-11 -6.5,-11 C -2.5,-11 0,-7.5 0,-5 C 0,-7.5 2.5,-11 6.5,-11 C 15,-11 13,1 0,10 Z"
                  fill={k % 2 ? "#ff6b7a" : "#ffd24d"}
                  opacity={1 - p}
                />
              );
            })}
          </g>
        )}

        <SparkleDust f={f} count={32} color="#fff6c7" opacity={0.58} seedPrefix="rs4s" />
      </g>
    </svg>
  );
};

// =========================================================================
// SCENE 5 (9:16): ONE YEAR LATER — Golden River Sunset, Nouka Boat & Deba Call
// =========================================================================
const Scene5: React.FC<{ f: number }> = ({ f }) => {
  const { width, height } = STORY;
  const cam = camera(f, CAM_S5);
  const badgePop = eback(ramp(f, CUES.s5Start + 22, CUES.s5Start + 50));
  const callPop = eback(ramp(f, CUES.s5Start + 42, CUES.s5Start + 70));
  const boatBob = Math.sin(f * 0.08) * 7;
  const boatDrift = lerp(-30, 55, eio(ramp(f, CUES.s5Start, STORY.durationFrames)));

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <StoryDefs />
      <defs>
        <linearGradient id="s5SkyR" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#262e5e" />
          <stop offset="0.34" stopColor="#9c4d6e" />
          <stop offset="0.68" stopColor="#f08f60" />
          <stop offset="1" stopColor="#ffd885" />
        </linearGradient>
        <linearGradient id="s5WaterR" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e69268" />
          <stop offset="0.42" stopColor="#7a4c6e" />
          <stop offset="1" stopColor="#26274d" />
        </linearGradient>
      </defs>
      <rect width={width} height={height} fill="url(#s5SkyR)" />

      <g transform={worldTransform(cam, width, height)}>
        {/* Warm giant golden sunset */}
        <circle cx={540} cy={955} r={195} fill="#ffe49e" opacity={0.96} />
        <Glow x={540} y={955} r={590} warm opacity={0.8} />

        {/* Wispy sunset clouds */}
        {[0, 1, 2].map((i) => (
          <ellipse
            key={i}
            cx={220 + i * 310 + Math.sin(f * 0.015 + i) * 35}
            cy={465 + (i % 2) * 105}
            rx={140}
            ry={24}
            fill="#ffd1a6"
            opacity={0.34}
          />
        ))}

        <Birds f={f} count={9} yBase={420} spanW={1280} color="#3b2638" seedPrefix="rs5b" />

        {/* Distant green Bangladeshi shoreline with palms & thatched hut */}
        <path d="M -120,1115 C 140,1040 380,1085 620,1065 C 860,1045 1040,1025 1200,1085 L 1200,1175 L -120,1175 Z" fill="#2c4f44" />
        <PalmTree f={f} x={135} y={1088} scale={0.88} color="#1f3b32" />
        <PalmTree f={f} x={955} y={1068} scale={0.92} color="#1f3b32" />
        <PalmTree f={f} x={865} y={1082} scale={0.68} color="#234237" />
        {/* Tiny distant thatched village hut */}
        <g transform="translate(260 1076)">
          <rect x={-22} y={-12} width={44} height={22} fill="#3c3330" />
          <polygon points="-28,-12 0,-30 28,-12" fill="#261f1e" />
        </g>

        {/* Tranquil wide river water with shimmering golden sunset reflections */}
        <rect x={-120} y={1140} width={1320} height={880} fill="url(#s5WaterR)" />
        {Array.from({ length: 12 }, (_, k) => (
          <rect
            key={k}
            x={390 + Math.sin(f * 0.09 + k * 1.3) * 32 - (10 - k) * 18}
            y={1162 + k * 34}
            width={320 - k * 18}
            height={7}
            rx={3.5}
            fill="#ffe49e"
            opacity={0.58 - k * 0.04}
          />
        ))}

        {/* Floating water-lily / lotus pads */}
        <LotusPad f={f} x={165} y={1495} scale={1.15} bloom />
        <LotusPad f={f} x={895} y={1480} scale={1.08} bloom />
        <LotusPad f={f} x={245} y={1545} scale={0.82} />

        {/* Classic richly detailed curved Bangladeshi nouka boat cradling BIGGER Shita! */}
        <g transform={`translate(${445 + boatDrift} ${1385 + boatBob})`}>
          {/* Bamboo curved canopy arch (chhoi) behind Shita */}
          <path d="M -265,-25 C -235,-165 -115,-165 -85,-25 Z" fill="#8c6239" stroke="#4f331e" strokeWidth={4} opacity={0.92} />
          <path d="M -230,-25 C -205,-140 -145,-140 -120,-25" stroke="#5c3a1e" strokeWidth={3} fill="none" />
          {/* Wooden resting oar */}
          <line x1={80} y1={-4} x2={265} y2={62} stroke="#4f331e" strokeWidth={7} strokeLinecap="round" />

          {/* BIGGER Shita waving joyfully with her backpack! */}
          <Shita
            f={f}
            x={16}
            y={30}
            scale={1.42}
            facing={1}
            mood="happy"
            look={[0.55, -0.25]}
            backpack
            cameraPose="wave"
            wind={0.68}
          />

          {/* Bamboo mast with fluttering red-and-green Bangladesh pennant! */}
          <line x1={-195} y1={-22} x2={-195} y2={-225} stroke="#4f331e" strokeWidth={6} strokeLinecap="round" />
          <path d={`M -195,-222 Q -138,${-212 + Math.sin(f * 0.25) * 8} -95,-195 L -195,-176 Z`} fill="#006a4e" />
          <circle cx={-162} cy={-198} r={10} fill="#f42a41" />

          {/* Curved wooden boat hull */}
          <path d="M -310,-42 Q 0,26 310,-48 Q 252,66 0,74 Q -248,62 -310,-42 Z" fill="#5c361e" stroke="#2e190c" strokeWidth={4} />
          <path d="M -288,-28 Q 0,28 288,-32" stroke="#a67247" strokeWidth={5} fill="none" opacity={0.6} />

          {/* Warm classic Bangladeshi hurricane lantern (hariken) on bow! */}
          <LanternHariken f={f} x={242} y={-52} scale={1.15} />
        </g>

        {/* Swaying tall foreground kashful reeds framing bottom corners */}
        <KashfulReed f={f} x={68} y={1880} scale={1.25} />
        <KashfulReed f={f} x={1012} y={1880} scale={1.2} flip />

        {/* Pair of paper airplanes soaring across the sunset sky BEHIND the video call card */}
        <PaperPlane x={lerp(-60, 1140, ((f - CUES.s5Start) % 240) / 240)} y={525 + Math.sin(f * 0.06) * 30} rotate={-10} scale={1.08} opacity={0.92} />
        <PaperPlane x={lerp(-140, 1080, ((f - CUES.s5Start + 60) % 240) / 240)} y={595 + Math.cos(f * 0.05) * 24} rotate={-12} scale={0.78} opacity={0.75} />

        {/* Celebratory Banner Card at top */}
        {badgePop > 0.02 && (
          <g transform={`translate(540 270) scale(${badgePop})`}>
            <Glow x={0} y={0} r={380} warm opacity={0.44} />
            <rect x={-430} y={-92} width={860} height={184} rx={30} fill="rgba(26,22,42,0.9)" stroke="#ffd266" strokeWidth={5} />
            <text x={0} y={-18} fontSize={54} fontWeight={700} fill="#ffd86e" textAnchor="middle" fontFamily={bnFont}>
              ১ বছর পর • শিতা
            </text>
            <text x={0} y={52} fontSize={36} fontWeight={500} fill="#fff7e6" textAnchor="middle" fontFamily={bnFont}>
              বাংলাদেশের প্রতিশ্রুতিশীল ট্রাভেল ভ্লগার
            </text>
          </g>
        )}

        {/* Warm Video-Call Inset: Handsome Deba (salt-grey beard & spectacles) smiling proudly! */}
        {callPop > 0.02 && (
          <g transform={`translate(815 655) scale(${callPop})`}>
            <rect x={-168} y={-178} width={336} height={282} rx={28} fill="#232c45" stroke="#ffe09e" strokeWidth={6} />
            <clipPath id="debaCallClipR">
              <rect x={-159} y={-169} width={318} height={264} rx={22} />
            </clipPath>
            <g clipPath="url(#debaCallClipR)">
              <Glow x={0} y={-35} r={220} warm opacity={0.42} />
              <Deba f={f} x={0} y={295} scale={1.18} facing={1} mood="happy" look={[-0.4, -0.1]} coffee />
            </g>
            {/* Live call indicator */}
            <circle cx={-136} cy={-144} r={9} fill="#4cd964" />
            {/* Centered symmetric white heart badge */}
            <g transform="translate(148 -155)">
              <circle r={28} fill="#ff6b7a" stroke="#fff7e6" strokeWidth={3.5} />
              <path
                transform="translate(0 1)"
                d="M 0,10 C -13,1 -15,-11 -6.5,-11 C -2.5,-11 0,-7.5 0,-5 C 0,-7.5 2.5,-11 6.5,-11 C 15,-11 13,1 0,10 Z"
                fill="#fff"
              />
            </g>
          </g>
        )}

        <SparkleDust f={f} count={42} color="#ffe8a3" opacity={0.6} seedPrefix="rs5s" />
      </g>
    </svg>
  );
};

// =========================================================================
// MAIN FILM — Seamless Crossfaded 5-Scene 9:16 Reel + Word-by-Word Bangla Subs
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

      {/* Subtle global vignette & soft lower scrim */}
      <svg width={width} height={height} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <StoryDefs />
        <rect width={width} height={height} fill="url(#vignette)" />
        <rect y={height * 0.7} width={width} height={height * 0.3} fill="url(#subScrim)" opacity={eio(ramp(f, 10, 22)) * 0.65} />
      </svg>

      <Subtitles f={f} subs={SUBS} width={width} height={height} />
      {STORY.audio && <Audio src={staticFile(STORY.audio)} />}
      <AbsoluteFill style={{ backgroundColor: "#000", opacity: fade }} />
    </AbsoluteFill>
  );
};
