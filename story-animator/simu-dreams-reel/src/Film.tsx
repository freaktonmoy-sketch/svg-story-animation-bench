import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/HindSiliguri";
import { SCENES, STORY, SUBS, getTalk } from "./story";
import { eback, eio, lerp, ramp, rnd } from "./kit/helpers";
import { Glow, StoryDefs } from "./kit/parts";
import { Subtitles } from "./kit/Subtitles";
import {
  Birds,
  BuntingFlags,
  ClayLamp,
  PalmTree,
  PottedPlant,
  SimuAdult,
  SimuYoung,
  SotoronjiRug,
  SparkleDust,
  Steam,
  StethoscopeIcon,
  TinHut,
  VillagePerson,
  VillageTree,
} from "./components";

const { fontFamily: bnFont } = loadFont("normal", { weights: ["500", "600", "700"] });

const SCENE_TITLES = [
  "দৃশ্য ১ • স্বপ্নের শুরু",
  "দৃশ্য ২ • স্বপ্নের পথে প্রথম বাধা",
  "দৃশ্য ৩ • অধিকার হারানো",
  "দৃশ্য ৪ • সবচেয়ে কঠিন সময়",
  "দৃশ্য ৫ • পরিবর্তনের প্রথম আলো",
  "দৃশ্য ৬ • নতুন করে পথচলা",
  "দৃশ্য ৭ • নিজের পায়ে দাঁড়ানো",
  "দৃশ্য ৮ • সীমু থেকে অনুপ্রেরণা",
  "দৃশ্য ৯ • সফলতার নতুন সংজ্ঞা",
  "দৃশ্য ১০ • স্বপ্ন বেঁচে থাকে",
];

const STARS = Array.from({ length: 42 }, (_, k) => ({
  x: rnd(`smstx${k}`) * 1080,
  y: rnd(`smsty${k}`) * 580,
  r: 1.0 + rnd(`smstr${k}`) * 2.1,
  p: rnd(`smstp${k}`) * 6.28,
}));

const RAIN = Array.from({ length: 44 }, (_, k) => ({
  x: rnd(`smrx${k}`) * 1160 - 40,
  y: rnd(`smry${k}`) * 1920,
  sp: 26 + rnd(`smrs${k}`) * 16,
  len: 28 + rnd(`smrl${k}`) * 22,
}));

// Subtle cinematic camera pan/zoom per scene (pure function of scene progress 0..1)
const sceneCam = (p: number, z0 = 1.0, z1 = 1.06, dx = 0, dy = 0) => {
  const t = eio(p);
  const z = lerp(z0, z1, t);
  const cx = 540 + lerp(-dx, dx, t);
  const cy = 960 + lerp(-dy, dy, t);
  return `translate(540 960) scale(${z}) translate(${-cx} ${-cy})`;
};

// Soft chapter pill at top of frame
const ChapterBadge: React.FC<{ title: string; opacity: number }> = ({ title, opacity }) => (
  <g transform="translate(540 120)" opacity={opacity}>
    <rect x={-260} y={-34} width={520} height={68} rx={34} fill="rgba(16, 22, 42, 0.72)" stroke="#ffd86e" strokeWidth={3} />
    <text x={0} y={10} fontSize={30} fontWeight={600} fill="#fff7e6" textAnchor="middle" fontFamily={bnFont}>
      {title}
    </text>
  </g>
);

// =========================================================================
// SCENE 1: স্বপ্নের শুরু — Village Courtyard, Young Simu, Ma & Doctor Dream Cloud
// =========================================================================
const Scene1: React.FC<{ f: number; lf: number; dur: number }> = ({ f, lf, dur }) => {
  const p = lf / Math.max(1, dur);
  const simuTalk = getTalk(f, "simu");
  const maTalk = getTalk(f, "ma");
  const titleFade = 1 - ramp(lf, 84, 110);
  const dreamPop = eback(ramp(lf, 54, 84));

  return (
    <svg width={STORY.width} height={STORY.height} viewBox="0 0 1080 1920">
      <StoryDefs />
      <defs>
        <linearGradient id="sm1Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5aa0d6" />
          <stop offset="0.58" stopColor="#a8d6e8" />
          <stop offset="1" stopColor="#ffedc2" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#sm1Sky)" />
      <g transform={sceneCam(p, 1.0, 1.05, 16, -10)}>
        {/* Morning sun */}
        <circle cx={860} cy={310} r={105} fill="#fff3c4" />
        <Glow x={860} y={310} r={390} warm opacity={0.68} />
        <Birds f={f} count={6} yBase={220} color="#2f4d47" seedPrefix="s1b" />

        {/* Distant green village treeline & fields */}
        <path d="M -80,980 Q 260,860 580,930 T 1160,890 L 1160,1240 L -80,1240 Z" fill="#5e9c6f" />
        <PalmTree f={f} x={115} y={1085} scale={1.15} color="#2a5e3c" />
        <PalmTree f={f} x={975} y={1070} scale={1.08} color="#2a5e3c" />
        <VillageTree f={f} x={865} y={1140} scale={1.05} color="#34754a" />

        {/* Earthen village courtyard ground */}
        <rect x={-80} y={1140} width={1240} height={860} fill="#9e7652" />
        <path d="M -80,1140 Q 420,1115 1160,1150 L 1160,1215 L -80,1215 Z" fill="#5ea366" />
        {/* Woven bamboo fence */}
        <rect x={-60} y={1065} width={1200} height={12} fill="#7d5634" />
        {Array.from({ length: 16 }, (_, i) => (
          <rect key={i} x={i * 78} y={1035} width={10} height={105} fill="#6b4426" />
        ))}

        {/* Modest rural tin-roofed hut (chala ghor) */}
        <TinHut x={72} y={845} w={420} h={255} scale={1.12} color="#c4946c" />
        {/* Clay water pitcher (kolshi) & potted plant */}
        <g transform="translate(885 1295)">
          <ellipse cx={0} cy={-26} rx={30} ry={34} fill="#b86342" stroke="#6e321d" strokeWidth={2.5} />
          <rect x={-14} y={-68} width={28} height={14} rx={4} fill="#cc734f" stroke="#6e321d" strokeWidth={2} />
        </g>
        <PottedPlant x={155} y={1345} scale={0.95} f={f} />

        {/* Doctor Dream Cloud floating above Simu! */}
        {dreamPop > 0.02 && (
          <g transform={`translate(495 510) scale(${dreamPop * 1.08})`}>
            <circle cx={-120} cy={275} r={16} fill="#fff9ed" opacity={0.9} />
            <circle cx={-85} cy={205} r={24} fill="#fff9ed" opacity={0.94} />
            <ellipse cx={0} cy={0} rx={255} ry={146} fill="#fff9ed" opacity={0.96} />
            <circle cx={-145} cy={-38} r={88} fill="#fff9ed" />
            <circle cx={145} cy={-34} r={90} fill="#fff9ed" />
            <circle cx={-18} cy={-95} r={86} fill="#fff9ed" />
            <StethoscopeIcon x={-72} y={-10} scale={1.55} color="#0f7a5a" />
            {/* Red medical cross badge */}
            <g transform="translate(85 -10)">
              <circle r={44} fill="#e6f5ef" stroke="#0f7a5a" strokeWidth={4} />
              <rect x={-9} y={-24} width={18} height={48} rx={4} fill="#d94e45" />
              <rect x={-24} y={-9} width={48} height={18} rx={4} fill="#d94e45" />
            </g>
            <text x={0} y={84} fontSize={32} fontWeight={700} fill="#0f5c44" textAnchor="middle" fontFamily={bnFont}>
              স্বপ্ন: বড় হয়ে ডাক্তার
            </text>
          </g>
        )}

        {/* Young Simu happily talking to Ma (BIG, frame-accurate lipsync!) */}
        <SimuYoung
          f={f}
          x={335}
          y={1445}
          scale={1.56}
          facing={1}
          mood={simuTalk > 0.08 ? "happy" : "smile"}
          look={[0.6, -0.2]}
          holdBooks
          talk={simuTalk}
        />
        <VillagePerson
          f={f}
          x={745}
          y={1445}
          scale={1.38}
          facing={-1}
          role="ma"
          mood="smile"
          look={[-0.6, 0.1]}
          pose={maTalk > 0.08 ? "speak" : "stand"}
          talk={maTalk}
        />

        {/* Opening Story Title Banner */}
        {titleFade > 0.02 && (
          <g transform="translate(540 245)" opacity={titleFade}>
            <rect x={-445} y={-78} width={890} height={156} rx={28} fill="rgba(16, 26, 48, 0.88)" stroke="#ffd86e" strokeWidth={5} />
            <text x={0} y={-10} fontSize={54} fontWeight={700} fill="#ffd86e" textAnchor="middle" fontFamily={bnFont}>
              সীমু
            </text>
            <text x={0} y={48} fontSize={36} fontWeight={500} fill="#fff7e6" textAnchor="middle" fontFamily={bnFont}>
              স্বপ্নের কোনো শ্রেণিবিভাগ নেই
            </text>
          </g>
        )}
        <SparkleDust f={f} count={24} color="#fff4bf" opacity={0.45} seedPrefix="sm1s" />
      </g>
      <ChapterBadge title={SCENE_TITLES[0]} opacity={1 - titleFade} />
    </svg>
  );
};

// =========================================================================
// SCENE 2: স্বপ্নের পথে প্রথম বাধা — Day-laborer Father, Empty Savings Pot & Closed Books
// =========================================================================
const Scene2: React.FC<{ f: number; lf: number; dur: number }> = ({ f, lf, dur }) => {
  const p = lf / Math.max(1, dur);
  const babaTalk = getTalk(f, "baba");
  const simuTalk = getTalk(f, "simu");
  const schoolStopped = p > 0.72;

  return (
    <svg width={STORY.width} height={STORY.height} viewBox="0 0 1080 1920">
      <StoryDefs />
      <defs>
        <linearGradient id="sm2Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4c5c75" />
          <stop offset="0.55" stopColor="#8f7e75" />
          <stop offset="1" stopColor="#d1a68c" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#sm2Sky)" />
      <g transform={sceneCam(p, 1.0, 1.06, -18, 12)}>
        <Birds f={f} count={4} yBase={290} color="#3a3338" seedPrefix="s2b" />
        <path d="M -80,990 Q 320,900 680,960 T 1160,925 L 1160,1220 L -80,1220 Z" fill="#4f6b56" />
        <PalmTree f={f} x={95} y={1080} scale={1.1} color="#2c3d32" />
        <VillageTree f={f} x={955} y={1135} scale={1.08} color="#385240" />
        <rect x={-80} y={1140} width={1240} height={860} fill="#7d5d44" />
        <TinHut x={545} y={845} w={420} h={255} scale={1.08} color="#9e7858" />

        {/* Day-laborer spade/hoe & woven kula basket props */}
        <g transform="translate(885 1190)">
          <line x1={0} y1={0} x2={-38} y2={165} stroke="#4f331e" strokeWidth={8} strokeLinecap="round" />
          <polygon points="-55,155 -20,165 -32,195 -62,185" fill="#5e6875" stroke="#2c313b" strokeWidth={2} />
        </g>

        {/* Low wooden stool with empty clay bank (matir bank) & unpaid bills */}
        <g transform="translate(465 1315)">
          <rect x={-72} y={0} width={144} height={20} rx={4} fill="#5e3a22" />
          <rect x={-56} y={20} width={14} height={92} fill="#422716" />
          <rect x={42} y={20} width={14} height={92} fill="#422716" />
          {/* Empty clay bank savings pot */}
          <ellipse cx={-28} cy={-24} rx={24} ry={26} fill="#b86b49" stroke="#5e2d1a" strokeWidth={2.5} />
          <rect x={-36} y={-40} width={16} height={4} rx={1} fill="#2c170d" />
          {/* Bills paper stack */}
          <rect x={14} y={-18} width={48} height={18} rx={2} fill="#efe3ce" stroke="#7d6e5d" strokeWidth={1.8} />
          <rect x={18} y={-24} width={40} height={10} rx={2} fill="#d94e45" />
        </g>

        {/* Faded "খরচ চালানো সম্ভব নয়" / School closed card late in scene */}
        {schoolStopped && (
          <g transform="translate(540 435)">
            <rect x={-260} y={-88} width={520} height={176} rx={22} fill="rgba(34, 28, 38, 0.85)" stroke="#e08875" strokeWidth={4} />
            <text x={0} y={-12} fontSize={40} fontWeight={700} fill="#ffadad" textAnchor="middle" fontFamily={bnFont}>
              স্কুল যাওয়া বন্ধ...
            </text>
            <text x={0} y={40} fontSize={28} fontWeight={500} fill="#fff3e6" textAnchor="middle" fontFamily={bnFont}>
              থেমে গেলো একটি ছোট্ট স্বপ্ন
            </text>
          </g>
        )}

        {/* Young Simu hugging books tightly vs tired Day-laborer Father (Baba) */}
        <SimuYoung
          f={f}
          x={285}
          y={1445}
          scale={1.54}
          facing={1}
          mood={schoolStopped ? "sad" : simuTalk > 0.08 ? "o" : "sad"}
          look={[0.7, 0.1]}
          holdBooks
          pose="hug"
          talk={simuTalk}
        />
        <VillagePerson
          f={f}
          x={745}
          y={1445}
          scale={1.42}
          facing={-1}
          role="baba"
          mood={babaTalk > 0.08 ? "sad" : "sad"}
          look={[-0.7, 0.2]}
          pose={babaTalk > 0.08 ? "speak" : "stand"}
          talk={babaTalk}
        />
      </g>
      <ChapterBadge title={SCENE_TITLES[1]} opacity={1} />
    </svg>
  );
};

// =========================================================================
// SCENE 3: অধিকার হারানো — Dim Interior, Clay Stove Chula, Homemaker Simu & Stern Husband
// =========================================================================
const Scene3: React.FC<{ f: number; lf: number; dur: number }> = ({ f, lf, dur }) => {
  const p = lf / Math.max(1, dur);
  const simuTalk = getTalk(f, "simu");
  const husbandTalk = getTalk(f, "husband");

  return (
    <svg width={STORY.width} height={STORY.height} viewBox="0 0 1080 1920">
      <StoryDefs />
      <defs>
        <linearGradient id="sm3Wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2c242e" />
          <stop offset="0.55" stopColor="#4a3a42" />
          <stop offset="1" stopColor="#2b2126" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#sm3Wall)" />
      <g transform={sceneCam(p, 1.0, 1.07, 15, 0)}>
        {/* Earthen floor */}
        <rect x={-80} y={1360} width={1240} height={640} fill="#3d2c28" />
        <SotoronjiRug x={85} y={1420} w={910} h={96} />

        {/* Barred wooden window with cool lonely dusk */}
        <g transform="translate(88 295)">
          <rect width={300} height={380} rx={8} fill="#1f2842" stroke="#4f3528" strokeWidth={18} />
          {[75, 150, 225].map((gx) => <rect key={gx} x={gx - 5} y={0} width={10} height={380} fill="#4f3528" />)}
          <rect x={0} y={185} width={300} height={12} fill="#4f3528" />
          <circle cx={220} cy={88} r={24} fill="#dbe8ff" opacity={0.8} />
        </g>

        {/* High wall shelf with Simu's dusty forgotten schoolbook */}
        <g transform="translate(520 515)">
          <rect width={420} height={20} rx={4} fill="#5c3e2c" />
          <rect x={44} y={-52} width={84} height={52} rx={4} fill="#2c7da0" stroke="#18475c" strokeWidth={2.5} />
          <line x1={58} y1={-30} x2={112} y2={-30} stroke="#fff8eb" strokeWidth={3} opacity={0.75} />
          {/* Steel plates / spice jars */}
          <rect x={210} y={-36} width={34} height={36} rx={6} fill="#9ca8b8" />
          <rect x={260} y={-44} width={40} height={44} rx={8} fill="#c48a5c" />
          <rect x={318} y={-32} width={30} height={32} rx={5} fill="#b86342" />
        </g>

        {/* Earthen clay cooking stove (chula) & steaming hari pot */}
        <g transform="translate(155 1295)">
          <rect x={-72} y={0} width={144} height={68} rx={12} fill="#7d5840" stroke="#3d271c" strokeWidth={3} />
          <ellipse cx={0} cy={46} rx={24} ry={16} fill="#d96b34" opacity={0.75} />
          <ellipse cx={0} cy={-26} rx={42} ry={30} fill="#363942" stroke="#1c1d21" strokeWidth={3} />
          <rect x={-28} y={-56} width={56} height={10} rx={3} fill="#4d525e" />
          <Steam f={f} x={0} y={-68} scale={0.95} opacity={0.55} seed={11} />
        </g>

        {/* Homemaker Simu vs Stern Bearded Husband */}
        <SimuAdult
          f={f}
          x={325}
          y={1440}
          scale={1.42}
          facing={1}
          mood="sad"
          look={[0.7, 0.2]}
          stage="homemaker"
          pose={simuTalk > 0.08 ? "speak" : "stand"}
          talk={simuTalk}
        />
        <VillagePerson
          f={f}
          x={745}
          y={1440}
          scale={1.44}
          facing={-1}
          role="husband"
          mood={husbandTalk > 0.08 ? "none" : "sad"}
          look={[-0.75, 0.1]}
          pose={husbandTalk > 0.08 ? "speak" : "stand"}
          talk={husbandTalk}
        />
      </g>
      <ChapterBadge title={SCENE_TITLES[2]} opacity={1} />
    </svg>
  );
};

// =========================================================================
// SCENE 4: সবচেয়ে কঠিন সময় — Overcast Rainy Courtyard, Paddy Work, Child & Family Elder
// =========================================================================
const Scene4: React.FC<{ f: number; lf: number; dur: number }> = ({ f, lf, dur }) => {
  const p = lf / Math.max(1, dur);
  const famTalk = getTalk(f, "family");

  return (
    <svg width={STORY.width} height={STORY.height} viewBox="0 0 1080 1920">
      <StoryDefs />
      <defs>
        <linearGradient id="sm4Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2c3547" />
          <stop offset="0.55" stopColor="#4f5c70" />
          <stop offset="1" stopColor="#7a8494" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#sm4Sky)" />
      <g transform={sceneCam(p, 1.0, 1.05, -14, 10)}>
        {/* Distant monsoon clouds */}
        {[180, 560, 910].map((cx, i) => (
          <g key={i} transform={`translate(${cx + Math.sin(f * 0.02 + i) * 18} ${260 + (i % 2) * 55})`} opacity={0.6}>
            <ellipse rx={155} ry={48} fill="#3d4657" />
            <circle cx={-60} cy={-26} r={54} fill="#3d4657" />
            <circle cx={45} cy={-32} r={60} fill="#3d4657" />
          </g>
        ))}

        <path d="M -80,990 Q 300,895 680,960 T 1160,920 L 1160,1220 L -80,1220 Z" fill="#3a4f44" />
        <PalmTree f={f} x={105} y={1090} scale={1.12} color="#21332b" />
        <rect x={-80} y={1140} width={1240} height={860} fill="#5c493a" />
        {/* Muddy rainwater puddle */}
        <ellipse cx={540} cy={1465} rx={360} ry={42} fill="#4f6070" opacity={0.55} />
        <TinHut x={68} y={860} w={380} h={240} scale={1.04} color="#8c715c" />

        {/* Golden paddy (dhan) bundle representing hard agricultural labor (left side, clear of elder!) */}
        <g transform="translate(135 1385)">
          <ellipse cx={0} cy={0} rx={68} ry={34} fill="#d4ab48" stroke="#85651b" strokeWidth={3} />
          <path d="M -62,-6 L 62,-6 M -52,10 L 52,10" stroke="#85651b" strokeWidth={3} />
          <rect x={-8} y={-34} width={16} height={68} rx={4} fill="#7d532d" />
        </g>

        {/* Simu with her young Child facing stern Family Elder */}
        <SimuAdult f={f} x={275} y={1440} scale={1.4} facing={1} mood="sad" look={[0.7, 0.2]} stage="homemaker" pose="crop" />
        <VillagePerson f={f} x={465} y={1445} scale={1.05} facing={1} role="child" mood="sad" look={[0.4, -0.3]} />
        <VillagePerson
          f={f}
          x={785}
          y={1440}
          scale={1.4}
          facing={-1}
          role="family"
          mood={famTalk > 0.08 ? "none" : "sad"}
          look={[-0.75, 0.1]}
          pose={famTalk > 0.08 ? "speak" : "stand"}
          talk={famTalk}
        />

        {/* Gentle monsoon drizzle streaks */}
        {RAIN.map((r, k) => {
          const rx = (r.x - f * 4 + 2400) % 1160 - 40;
          const ry = (r.y + f * r.sp) % 1920;
          return <line key={k} x1={rx} y1={ry} x2={rx - 6} y2={ry + r.len} stroke="#d4e4f7" strokeWidth={2} opacity={0.28} />;
        })}
      </g>
      <ChapterBadge title={SCENE_TITLES[3]} opacity={1} />
    </svg>
  );
};

// =========================================================================
// SCENE 5: পরিবর্তনের প্রথম আলো — Community Clinic & Health Worker Bringing Hope!
// =========================================================================
const Scene5: React.FC<{ f: number; lf: number; dur: number }> = ({ f, lf, dur }) => {
  const p = lf / Math.max(1, dur);
  const simuTalk = getTalk(f, "simu");
  const workerTalk = getTalk(f, "worker");

  return (
    <svg width={STORY.width} height={STORY.height} viewBox="0 0 1080 1920">
      <StoryDefs />
      <defs>
        <linearGradient id="sm5Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4f95cf" />
          <stop offset="0.52" stopColor="#9cd1e8" />
          <stop offset="1" stopColor="#fff0c7" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#sm5Sky)" />
      <g transform={sceneCam(p, 1.0, 1.06, 16, -8)}>
        {/* Glowing sunrise rays breaking through — first light of change! */}
        <circle cx={540} cy={355} r={145} fill="#fff3bd" />
        <Glow x={540} y={355} r={540} warm opacity={0.78} />
        <Birds f={f} count={6} yBase={235} color="#2f4d47" seedPrefix="s5b" />

        <path d="M -80,990 Q 320,890 680,955 T 1160,910 L 1160,1220 L -80,1220 Z" fill="#4fa866" opacity={0.75} />
        <rect x={-80} y={1140} width={1240} height={860} fill="#a88a68" />
        <path d="M -80,1140 L 1160,1140 L 1160,1235 L -80,1235 Z" fill="#5da665" />

        {/* Community Clinic Facade (Bangladeshi white & emerald green rural clinic!) */}
        <g transform="translate(150 615)">
          <rect width={780} height={495} rx={12} fill="#f7f9f5" stroke="#0f7a5a" strokeWidth={8} />
          <rect x={-24} y={-28} width={828} height={58} rx={10} fill="#0f7a5a" />
          {/* Signboard */}
          <rect x={140} y={48} width={500} height={74} rx={12} fill="#e6f5ef" stroke="#0f7a5a" strokeWidth={4} />
          <text x={390} y={96} fontSize={36} fontWeight={700} fill="#0f5c44" textAnchor="middle" fontFamily={bnFont}>
            কমিউনিটি ক্লিনিক
          </text>
          {/* Red medical cross */}
          <g transform="translate(96 86)">
            <rect x={-8} y={-22} width={16} height={44} rx={3} fill="#d94e45" />
            <rect x={-22} y={-8} width={44} height={16} rx={3} fill="#d94e45" />
          </g>
          {/* Clinic arched doorway & windows */}
          <rect x={320} y={210} width={140} height={285} rx={10} fill="#2c6e5c" stroke="#164236" strokeWidth={6} />
          <rect x={68} y={205} width={168} height={140} rx={8} fill="#a8d6e8" stroke="#0f7a5a" strokeWidth={6} />
          <rect x={544} y={205} width={168} height={140} rx={8} fill="#a8d6e8" stroke="#0f7a5a" strokeWidth={6} />
        </g>

        <PottedPlant x={125} y={1145} scale={1.0} f={f} />
        <PottedPlant x={955} y={1145} scale={1.0} f={f} />

        {/* Simu & Child talking with inspiring Health Worker */}
        <SimuAdult
          f={f}
          x={285}
          y={1445}
          scale={1.42}
          facing={1}
          mood={p > 0.65 ? "happy" : "smile"}
          look={[0.7, -0.1]}
          stage="homemaker"
          pose={simuTalk > 0.08 ? "speak" : "stand"}
          talk={simuTalk}
        />
        <VillagePerson f={f} x={455} y={1450} scale={1.02} facing={1} role="child" mood="smile" look={[0.6, -0.2]} />
        <VillagePerson
          f={f}
          x={745}
          y={1445}
          scale={1.44}
          facing={-1}
          role="worker"
          mood="happy"
          look={[-0.7, 0.05]}
          pose="clipboard"
          talk={workerTalk}
        />

        <SparkleDust f={f} count={34} color="#fff6c7" opacity={0.62} seedPrefix="sm5s" />
      </g>
      <ChapterBadge title={SCENE_TITLES[4]} opacity={1} />
    </svg>
  );
};

// =========================================================================
// SCENE 6: নতুন করে পথচলা — Late-Night Study by Kupi Bati Oil Lamp, Sleeping Child
// =========================================================================
const Scene6: React.FC<{ f: number; lf: number; dur: number }> = ({ f, lf, dur }) => {
  const p = lf / Math.max(1, dur);

  return (
    <svg width={STORY.width} height={STORY.height} viewBox="0 0 1080 1920">
      <StoryDefs />
      <defs>
        <linearGradient id="sm6Wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#141a33" />
          <stop offset="0.6" stopColor="#262f52" />
          <stop offset="1" stopColor="#1c2138" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#sm6Wall)" />
      <g transform={sceneCam(p, 1.0, 1.08, 10, 18)}>
        {/* Floor */}
        <rect x={-80} y={1360} width={1240} height={640} fill="#2e211c" />
        <SotoronjiRug x={85} y={1420} w={910} h={98} />

        {/* Night window showing crescent moon & stars */}
        <g transform="translate(86 245)">
          <rect width={310} height={365} rx={10} fill="#0e1429" stroke="#523726" strokeWidth={18} />
          {STARS.slice(0, 16).map((s, i) => (
            <circle key={i} cx={(s.x * 0.28) % 280 + 14} cy={s.y * 0.55 + 18} r={s.r} fill="#fff4cf" opacity={0.45 + 0.5 * Math.sin(f * 0.08 + s.p)} />
          ))}
          <circle cx={230} cy={88} r={30} fill="#fff2bd" />
          <circle cx={244} cy={78} r={25} fill="#0e1429" />
          {[103, 206].map((gx) => <rect key={gx} x={gx - 5} y={0} width={10} height={365} fill="#523726" />)}
        </g>

        {/* Training syllabus poster on wall */}
        <g transform="translate(475 265)">
          <rect width={515} height={315} rx={16} fill="#fff8eb" stroke="#0f7a5a" strokeWidth={8} />
          <rect x={0} y={0} width={515} height={74} rx={10} fill="#0f7a5a" />
          <text x={257} y={48} fontSize={32} fontWeight={700} fill="#fff" textAnchor="middle" fontFamily={bnFont}>
            স্বাস্থ্যসেবা প্রশিক্ষণ
          </text>
          {["• প্রাথমিক স্বাস্থ্যসেবা", "• মাতৃস্বাস্থ্য ও যত্ন", "• শিশুপুষ্টি ও টিকা", "• স্বাস্থ্যবিধি সচেতনতা"].map((txt, idx) => (
            <text key={idx} x={48} y={130 + idx * 46} fontSize={28} fontWeight={600} fill="#1f4d3f" fontFamily={bnFont}>
              {txt}
            </text>
          ))}
        </g>

        {/* Peaceful sleeping child resting on floor mat with a soft cream pillow */}
        <ellipse cx={148} cy={1444} rx={42} ry={18} fill="#efe5d1" stroke="#c4b397" strokeWidth={2} />
        <g transform="translate(335 1442) rotate(-88) scale(0.88)">
          <VillagePerson f={f} x={0} y={0} scale={0.96} facing={1} role="child" mood="smile" look={[0, 0]} />
        </g>
        {/* Soft blue quilt draped snugly over sleeping child */}
        <path d="M 248,1418 Q 345,1378 442,1430 L 442,1468 L 248,1468 Z" fill="#5e7ca6" stroke="#3c5475" strokeWidth={2} opacity={0.95} />

        {/* Dedicated trainee Simu seated cleanly BEHIND the study desk */}
        <SimuAdult f={f} x={565} y={1455} scale={1.44} facing={1} seated mood="smile" look={[0.4, 0.5]} stage="trainee" pose="book" />

        {/* Low wooden study desk with glowing traditional kupi bati oil lamp & open books */}
        <g transform="translate(445 1235)">
          <rect x={-16} y={0} width={540} height={26} rx={6} fill="#6b4428" stroke="#362013" strokeWidth={3} />
          <rect x={20} y={26} width={22} height={190} fill="#4a2e1b" />
          <rect x={480} y={26} width={22} height={190} fill="#4a2e1b" />
          {/* Open health manual */}
          <rect x={45} y={-18} width={155} height={22} rx={3} fill="#fff8eb" stroke="#7d6e5d" strokeWidth={2} />
          <line x1={122} y1={-18} x2={122} y2={4} stroke="#8f8171" strokeWidth={2} />
          {/* Book stack */}
          <rect x={235} y={-34} width={96} height={34} rx={3} fill="#26737d" stroke="#154045" strokeWidth={2} />
          <rect x={245} y={-58} width={82} height={24} rx={3} fill="#d96b59" stroke="#752d22" strokeWidth={2} />
          {/* Traditional glowing oil lamp (kupi bati) */}
          <ClayLamp f={f} x={410} y={-6} scale={1.35} />
        </g>

        <SparkleDust f={f} count={26} color="#ffe399" opacity={0.5} seedPrefix="sm6s" />
      </g>
      <ChapterBadge title={SCENE_TITLES[5]} opacity={1} />
    </svg>
  );
};

// =========================================================================
// SCENE 7: নিজের পায়ে দাঁড়ানো — Health Worker Simu Counseling Pregnant Woman
// =========================================================================
const Scene7: React.FC<{ f: number; lf: number; dur: number }> = ({ f, lf, dur }) => {
  const p = lf / Math.max(1, dur);
  const womanTalk = getTalk(f, "woman");
  const simuTalk = getTalk(f, "simu");

  return (
    <svg width={STORY.width} height={STORY.height} viewBox="0 0 1080 1920">
      <StoryDefs />
      <defs>
        <linearGradient id="sm7Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#589bd6" />
          <stop offset="0.55" stopColor="#a8d8e8" />
          <stop offset="1" stopColor="#fff2c9" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#sm7Sky)" />
      <g transform={sceneCam(p, 1.0, 1.06, -15, -6)}>
        <circle cx={210} cy={290} r={100} fill="#fff3bd" />
        <Glow x={210} y={290} r={370} warm opacity={0.65} />
        <Birds f={f} count={6} yBase={220} color="#2f4d47" seedPrefix="s7b" />
        <path d="M -80,990 Q 320,895 680,955 T 1160,910 L 1160,1220 L -80,1220 Z" fill="#4fa866" />
        <PalmTree f={f} x={105} y={1085} scale={1.15} color="#234f36" />
        <VillageTree f={f} x={955} y={1135} scale={1.12} color="#2d6e4a" />
        <rect x={-80} y={1140} width={1240} height={860} fill="#a88462" />
        <TinHut x={540} y={845} w={420} h={255} scale={1.08} color="#c79a72" />

        {/* Maternal Care Awareness Card floating above them */}
        <g transform="translate(540 455)">
          <rect x={-325} y={-88} width={650} height={176} rx={24} fill="rgba(255, 250, 240, 0.94)" stroke="#0f7a5a" strokeWidth={5} />
          <circle cx={-235} cy={0} r={38} fill="#e6f5ef" stroke="#0f7a5a" strokeWidth={4} />
          <rect x={-243} y={-20} width={16} height={40} rx={3} fill="#d94e45" />
          <rect x={-255} y={-8} width={40} height={16} rx={3} fill="#d94e45" />
          <text x={45} y={-10} fontSize={36} fontWeight={700} fill="#0f5c44" textAnchor="middle" fontFamily={bnFont}>
            নিরাপদ মাতৃত্ব ও টিকাদান
          </text>
          <text x={45} y={40} fontSize={26} fontWeight={500} fill="#364a42" textAnchor="middle" fontFamily={bnFont}>
            মা ও শিশুর নিরাপত্তা সবার আগে
          </text>
        </g>

        {/* Confident Health Worker Simu with Medical Bag & Stethoscope */}
        <SimuAdult
          f={f}
          x={315}
          y={1445}
          scale={1.48}
          facing={1}
          mood="happy"
          look={[0.7, 0]}
          stage="healthworker"
          pose={simuTalk > 0.08 ? "speak" : "stand"}
          talk={simuTalk}
        />
        <VillagePerson
          f={f}
          x={745}
          y={1445}
          scale={1.42}
          facing={-1}
          role="woman"
          mood={p > 0.6 ? "smile" : "sad"}
          look={[-0.7, 0.05]}
          pose={womanTalk > 0.08 ? "speak" : "stand"}
          talk={womanTalk}
        />

        <SparkleDust f={f} count={24} color="#fff7cc" opacity={0.45} seedPrefix="sm7s" />
      </g>
      <ChapterBadge title={SCENE_TITLES[6]} opacity={1} />
    </svg>
  );
};

// =========================================================================
// SCENE 8: সীমু থেকে অনুপ্রেরণা — Women's Support Group & Curious Little Girl
// =========================================================================
const Scene8: React.FC<{ f: number; lf: number; dur: number }> = ({ f, lf, dur }) => {
  const p = lf / Math.max(1, dur);
  const girlTalk = getTalk(f, "girl");
  const simuTalk = getTalk(f, "simu");

  return (
    <svg width={STORY.width} height={STORY.height} viewBox="0 0 1080 1920">
      <StoryDefs />
      <defs>
        <linearGradient id="sm8Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4f95cf" />
          <stop offset="0.55" stopColor="#9cd1e8" />
          <stop offset="1" stopColor="#ffe8b0" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#sm8Sky)" />
      <g transform={sceneCam(p, 1.0, 1.05, 12, -8)}>
        <Birds f={f} count={7} yBase={215} color="#2f4d47" seedPrefix="s8b" />
        <VillageTree f={f} x={540} y={1200} scale={1.85} color="#2d6e4a" />
        <rect x={-80} y={1160} width={1240} height={860} fill="#9e7a57" />
        <SotoronjiRug x={70} y={1425} w={940} h={96} />
        <BuntingFlags f={f} x1={0} x2={1080} y={535} sag={46} />

        {/* Support Group Banner */}
        <g transform="translate(540 375)">
          <rect x={-350} y={-68} width={700} height={136} rx={22} fill="#0f7a5a" stroke="#ffd86e" strokeWidth={5} />
          <text x={0} y={-8} fontSize={40} fontWeight={700} fill="#ffd86e" textAnchor="middle" fontFamily={bnFont}>
            নারী সহায়তা দল
          </text>
          <text x={0} y={40} fontSize={26} fontWeight={500} fill="#fff7e6" textAnchor="middle" fontFamily={bnFont}>
            বাল্যবিবাহ প্রতিরোধ • শিক্ষা • অধিকার
          </text>
        </g>

        {/* Background women smiling softly in support circle */}
        <VillagePerson f={f} x={155} y={1385} scale={1.06} facing={1} role="ma" mood="smile" look={[0.6, 0]} />
        <VillagePerson f={f} x={925} y={1385} scale={1.06} facing={-1} role="woman" mood="smile" look={[-0.6, 0]} />

        {/* Main Heartwarming Conversation: Simu & Little Schoolgirl */}
        <SimuAdult
          f={f}
          x={375}
          y={1445}
          scale={1.48}
          facing={1}
          mood="happy"
          look={[0.7, 0.25]}
          stage="healthworker"
          pose={simuTalk > 0.08 ? "speak" : "stand"}
          talk={simuTalk}
        />
        <SimuYoung
          f={f}
          x={725}
          y={1445}
          scale={1.42}
          facing={-1}
          mood={girlTalk > 0.08 ? "o" : "happy"}
          look={[-0.7, -0.25]}
          holdBooks
          talk={girlTalk}
        />

        <SparkleDust f={f} count={28} color="#fff2b0" opacity={0.55} seedPrefix="sm8s" />
      </g>
      <ChapterBadge title={SCENE_TITLES[7]} opacity={1} />
    </svg>
  );
};

// =========================================================================
// SCENE 9: সফলতার নতুন সংজ্ঞা — Community Stage Speech at Podium with Microphone!
// =========================================================================
const Scene9: React.FC<{ f: number; lf: number; dur: number }> = ({ f, lf, dur }) => {
  const p = lf / Math.max(1, dur);
  const simuTalk = getTalk(f, "simu");

  return (
    <svg width={STORY.width} height={STORY.height} viewBox="0 0 1080 1920">
      <StoryDefs />
      <defs>
        <linearGradient id="sm9Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#263b5e" />
          <stop offset="0.48" stopColor="#7a5473" />
          <stop offset="1" stopColor="#e8a468" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#sm9Sky)" />
      <g transform={sceneCam(p, 1.0, 1.08, 0, -14)}>
        {/* Festive stage pandal cloth backdrop */}
        <rect x={45} y={320} width={990} height={1060} rx={16} fill="#165448" stroke="#ffd266" strokeWidth={8} />
        <Glow x={540} y={760} r={540} warm opacity={0.5} />
        <BuntingFlags f={f} x1={45} x2={1035} y={340} sag={38} />

        {/* Stage overhead banner */}
        <g transform="translate(540 500)">
          <rect x={-410} y={-78} width={820} height={156} rx={22} fill="rgba(22, 26, 44, 0.9)" stroke="#ffd86e" strokeWidth={5} />
          <text x={0} y={-10} fontSize={40} fontWeight={700} fill="#ffd86e" textAnchor="middle" fontFamily={bnFont}>
            নারীর শিক্ষা ও অধিকার
          </text>
          <text x={0} y={42} fontSize={30} fontWeight={500} fill="#fff7e6" textAnchor="middle" fontFamily={bnFont}>
            আমরা সবাই সমান • আমাদেরও স্বপ্ন আছে
          </text>
        </g>

        {/* Wooden stage deck */}
        <rect x={-40} y={1365} width={1160} height={620} fill="#4d3222" />
        <rect x={40} y={1365} width={1000} height={24} fill="#ffd266" opacity={0.75} />

        {/* Proud Health Worker Simu speaking powerfully at podium */}
        <SimuAdult
          f={f}
          x={520}
          y={1425}
          scale={1.58}
          facing={1}
          mood="happy"
          look={[0, -0.05]}
          stage="healthworker"
          pose={simuTalk > 0.08 ? "speak" : "stand"}
          talk={simuTalk}
        />

        {/* Wooden podium & standing microphone clear of Simu's badge & stethoscope */}
        <g transform="translate(530 1190)">
          <line x1={82} y1={-12} x2={68} y2={-92} stroke="#2c313b" strokeWidth={5} />
          <ellipse cx={64} cy={-96} rx={12} ry={16} fill="#363c4a" stroke="#c0c8d4" strokeWidth={2} />
          <rect x={-92} y={0} width={184} height={245} rx={10} fill="#6b4428" stroke="#3d2415" strokeWidth={4} />
          <rect x={-108} y={-16} width={216} height={28} rx={6} fill="#8c5a37" stroke="#3d2415" strokeWidth={3} />
          <circle cx={0} cy={110} r={34} fill="#0f7a5a" stroke="#ffd86e" strokeWidth={3} />
          <text x={0} y={120} fontSize={26} fontWeight={700} fill="#ffd86e" textAnchor="middle" fontFamily={bnFont}>
            সীমু
          </text>
        </g>

        {/* Warm silhouettes of inspired women watching along lower corners */}
        {[120, 240, 840, 960].map((ax, i) => (
          <g key={i} transform={`translate(${ax} 1525)`} opacity={0.62}>
            <circle cx={0} cy={-46} r={36} fill="#181c2e" />
            <ellipse cx={0} cy={30} rx={58} ry={66} fill="#181c2e" />
          </g>
        ))}

        <SparkleDust f={f} count={36} color="#ffe8a3" opacity={0.58} seedPrefix="sm9s" />
      </g>
      <ChapterBadge title={SCENE_TITLES[8]} opacity={1} />
    </svg>
  );
};

// =========================================================================
// SCENE 10: স্বপ্ন বেঁচে থাকে — Golden Village Path, Schoolgirls, School Flag & Closing Quote
// =========================================================================
const Scene10: React.FC<{ f: number; lf: number; dur: number }> = ({ f, lf, dur }) => {
  const p = lf / Math.max(1, dur);
  const walkShift = lerp(-40, 80, eio(p));
  const endCardAlpha = eio(ramp(lf, dur - Math.round(6.5 * STORY.fps), dur - Math.round(5.0 * STORY.fps)));

  return (
    <svg width={STORY.width} height={STORY.height} viewBox="0 0 1080 1920">
      <StoryDefs />
      <defs>
        <linearGradient id="sm10Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#353d73" />
          <stop offset="0.34" stopColor="#b05e70" />
          <stop offset="0.68" stopColor="#f29b5e" />
          <stop offset="1" stopColor="#ffe08f" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#sm10Sky)" />
      <g transform={sceneCam(p, 1.0, 1.04, 10, -10)}>
        {/* Giant golden afternoon sun */}
        <circle cx={540} cy={835} r={190} fill="#ffe89e" opacity={0.95} />
        <Glow x={540} y={835} r={580} warm opacity={0.8} />
        <Birds f={f} count={10} yBase={320} color="#3b2638" seedPrefix="s10b" />

        {/* Distant rural Bangladeshi primary school + fluttering national flag! */}
        <g transform="translate(650 880)">
          <rect width={330} height={180} rx={6} fill="#efe5d1" stroke="#0f7a5a" strokeWidth={5} />
          <polygon points="-24,6 165,-68 354,6" fill="#0f7a5a" stroke="#084231" strokeWidth={4} />
          <rect x={125} y={76} width={76} height={104} fill="#5c3a22" />
          <rect x={28} y={62} width={66} height={58} fill="#78a6c8" stroke="#364a5e" strokeWidth={4} />
          <rect x={236} y={62} width={66} height={58} fill="#78a6c8" stroke="#364a5e" strokeWidth={4} />
          <text x={165} y={40} fontSize={22} fontWeight={700} fill="#0f5c44" textAnchor="middle" fontFamily={bnFont}>
            প্রাথমিক বিদ্যালয়
          </text>
          {/* Bangladesh Flag */}
          <line x1={-40} y1={-90} x2={-40} y2={180} stroke="#423026" strokeWidth={6} />
          <path d={`M -40,-86 Q 15,${-82 + Math.sin(f * 0.25) * 6} 62,-82 L 62,-26 Q 15,${-22 + Math.sin(f * 0.25) * 6} -40,-26 Z`} fill="#006a4e" />
          <circle cx={10} cy={-55} r={16} fill="#f42a41" />
        </g>

        <PalmTree f={f} x={105} y={1080} scale={1.18} color="#244032" />
        <PalmTree f={f} x={230} y={1100} scale={0.92} color="#2a4a39" />

        {/* Lush green paddy fields & golden dirt path (metho-poth) */}
        <rect x={-80} y={1045} width={1240} height={940} fill="#3d7d52" />
        <polygon points="360,1045 640,1045 980,1920 100,1920" fill="#c79e6b" opacity={0.95} />

        {/* Inspiring Simu walking proudly with 3 happy schoolgirls carrying books! */}
        <g transform={`translate(${walkShift} 0)`}>
          <SimuAdult f={f} x={305} y={1445} scale={1.46} facing={1} mood="happy" look={[0.6, 0.1]} stage="healthworker" pose="walk" />
          <SimuYoung f={f} x={535} y={1450} scale={1.26} facing={1} mood="happy" holdBooks pose="walk" />
          <VillagePerson f={f} x={695} y={1455} scale={1.18} facing={1} role="girl" mood="happy" pose="walk" />
          <VillagePerson f={f} x={835} y={1460} scale={1.06} facing={1} role="girl" mood="smile" pose="walk" />
        </g>

        <SparkleDust f={f} count={44} color="#ffe8a3" opacity={0.65} seedPrefix="sm10s" />
      </g>
      <ChapterBadge title={SCENE_TITLES[9]} opacity={1 - endCardAlpha} />

      {/* Moving Closing Quote End Card */}
      {endCardAlpha > 0.02 && (
        <g opacity={endCardAlpha}>
          <rect width={1080} height={1920} fill="rgba(16, 20, 42, 0.82)" />
          <g transform="translate(540 880)">
            <Glow x={0} y={0} r={460} warm opacity={0.45} />
            <rect x={-455} y={-230} width={910} height={460} rx={36} fill="rgba(20, 26, 52, 0.92)" stroke="#ffd86e" strokeWidth={6} />
            <text x={0} y={-78} fontSize={44} fontWeight={700} fill="#ffd86e" textAnchor="middle" fontFamily={bnFont}>
              “সুযোগ পেলে প্রতিটি সীমুই
            </text>
            <text x={0} y={-8} fontSize={44} fontWeight={700} fill="#ffd86e" textAnchor="middle" fontFamily={bnFont}>
              পারে নিজের গল্প বদলে দিতে।”
            </text>
            <line x1={-160} y1={52} x2={160} y2={52} stroke="#ffd86e" strokeWidth={3} opacity={0.65} />
            <text x={0} y={128} fontSize={54} fontWeight={700} fill="#fff7e6" textAnchor="middle" fontFamily={bnFont}>
              সমাপ্ত
            </text>
          </g>
        </g>
      )}
    </svg>
  );
};

// =========================================================================
// MAIN FILM — Seamless Crossfaded 10-Scene 9:16 Reel + Lipsync + Word-by-Word Subs
// =========================================================================
export const Film: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = STORY;

  // Determine active scene(s) with smooth 16-frame crossfades
  const PAD = 16;
  const renderScene = (idx: number, lf: number, dur: number) => {
    switch (idx) {
      case 0: return <Scene1 f={f} lf={lf} dur={dur} />;
      case 1: return <Scene2 f={f} lf={lf} dur={dur} />;
      case 2: return <Scene3 f={f} lf={lf} dur={dur} />;
      case 3: return <Scene4 f={f} lf={lf} dur={dur} />;
      case 4: return <Scene5 f={f} lf={lf} dur={dur} />;
      case 5: return <Scene6 f={f} lf={lf} dur={dur} />;
      case 6: return <Scene7 f={f} lf={lf} dur={dur} />;
      case 7: return <Scene8 f={f} lf={lf} dur={dur} />;
      case 8: return <Scene9 f={f} lf={lf} dur={dur} />;
      default: return <Scene10 f={f} lf={lf} dur={dur} />;
    }
  };

  const fade = Math.max(1 - ramp(f, 0, 12), ramp(f, STORY.durationFrames - 28, STORY.durationFrames - 1));

  return (
    <AbsoluteFill style={{ backgroundColor: "#14182a" }}>
      {SCENES.map((sc, idx) => {
        const enter = idx === 0 ? 1 : ramp(f, sc.start - PAD * 0.5, sc.start + PAD * 0.5);
        const exit = idx === SCENES.length - 1 ? 1 : 1 - ramp(f, sc.end - PAD * 0.5, sc.end + PAD * 0.5);
        const op = Math.min(enter, exit);
        if (op <= 0.01) return null;
        return (
          <AbsoluteFill key={sc.scene} style={{ opacity: op }}>
            {renderScene(idx, Math.max(0, f - sc.start), sc.end - sc.start)}
          </AbsoluteFill>
        );
      })}

      {/* Subtle global vignette & soft lower subtitle scrim */}
      <svg width={width} height={height} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <StoryDefs />
        <rect width={width} height={height} fill="url(#vignette)" />
        <rect y={height * 0.72} width={width} height={height * 0.28} fill="url(#subScrim)" opacity={0.62} />
      </svg>

      <Subtitles f={f} subs={SUBS} width={width} height={height} />
      {STORY.audio && <Audio src={staticFile(STORY.audio)} />}
      <AbsoluteFill style={{ backgroundColor: "#000", opacity: fade }} />
    </AbsoluteFill>
  );
};
