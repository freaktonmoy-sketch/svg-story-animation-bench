// Auto-packs and synthesizes ALL 10 scenes of "সীমু — স্বপ্নের কোনো শ্রেণিবিভাগ নেই"
// using indic-tiny-tts-bengali (distinct female/male voices per character) + explainroo soundtrack.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { renderSoundtrack, encodeWav } from "../skill-repo/skills/story-animator/audio/soundtrack.js";
import { parseWav, toMono } from "../skill-repo/skills/story-animator/audio/pcm.js";

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(DIR, "public", "audio");
const SKILL_SCRIPTS = path.resolve(DIR, "..", "skill-repo", "skills", "story-animator", "scripts");
const BRIDGE = path.join(SKILL_SCRIPTS, "bangla_tts.py");
const PY = path.join(process.env.INDIC_TINY_TTS_DIR || path.join(os.homedir(), ".cache", "indic-tiny-tts-bengali"), ".venv", "bin", "python");

// Speaker voice profiles (distinct seeds for natural character differentiation!)
const CAST = {
  narrator: { voice: "female", seed: 2, label: "" },
  simu: { voice: "female", seed: 5, label: "সীমু" },
  ma: { voice: "female", seed: 8, label: "মা" },
  baba: { voice: "male", seed: 3, label: "বাবা" },
  husband: { voice: "male", seed: 9, label: "স্বামী" },
  family: { voice: "male", seed: 12, label: "পরিবারের একজন" },
  worker: { voice: "female", seed: 11, label: "স্বাস্থ্যকর্মী" },
  woman: { voice: "female", seed: 14, label: "নারী" },
  girl: { voice: "female", seed: 16, label: "মেয়েটি" },
};

// Complete 10-scene script — ALL past-tense "ল" verb endings updated to "লো"
const SCRIPT = [
  // Scene 1: স্বপ্নের শুরু
  { scene: 1, speaker: "narrator", gapAfter: 0.35, text: "বাংলাদেশের একটি প্রত্যন্ত গ্রামের ছোট্ট মেয়ে সীমু। দরিদ্র পরিবারে জন্ম হলেও তার চোখে ছিলো অনেক বড় স্বপ্ন।" },
  { scene: 1, speaker: "narrator", gapAfter: 0.35, text: "ছোটবেলা থেকেই সে পড়াশোনায় আগ্রহী ছিলো। তার সবচেয়ে বড় ইচ্ছা ছিলো বড় হয়ে ডাক্তার হওয়া।" },
  { scene: 1, speaker: "narrator", gapAfter: 0.3, text: "গ্রামের অসুস্থ মানুষদের চিকিৎসার অভাবে কষ্ট পেতে দেখে সে প্রায়ই মাকে বলত—" },
  { scene: 1, speaker: "simu", gapAfter: 0.35, text: "মা, আমি বড় হয়ে ডাক্তার হব। গ্রামের কোনো মানুষ যেন চিকিৎসার অভাবে কষ্ট না পায়।" },
  { scene: 1, speaker: "ma", gapAfter: 0.4, text: "আল্লাহ তোর স্বপ্ন পূরণ করুক মা।" },
  { scene: 1, speaker: "narrator", gapAfter: 0.45, text: "কিন্তু সীমু তখনও জানত না, তার এই ছোট্ট স্বপ্ন পূরণের পথ কতটা কঠিন হতে চলেছে।" },
  { scene: 1, speaker: "narrator", gapAfter: 1.0, text: "প্রতিটি শিশুর মতো সীমুরও ছিলো একটি সুন্দর ভবিষ্যতের স্বপ্ন। কিন্তু দারিদ্র্য আর সামাজিক বাস্তবতা যে তার স্বপ্নের পথে একের পর এক বাধা হয়ে দাঁড়াবে, তা সে কল্পনাও করেনি।" },

  // Scene 2: স্বপ্নের পথে প্রথম বাধা
  { scene: 2, speaker: "narrator", gapAfter: 0.35, text: "সীমুর বাবা ছিলেন একজন দিনমজুর। প্রতিদিনের উপার্জনে কোনোমতে সংসার চলত। আর্থিক সংকটের কারণে একসময় সীমুর পড়াশোনার খরচ চালানো অসম্ভব হয়ে পড়ে।" },
  { scene: 2, speaker: "baba", gapAfter: 0.35, text: "মা, সংসারের অবস্থা তো বুঝিস। তোর পড়াশোনার খরচ আর চালানো সম্ভব হচ্ছে না।" },
  { scene: 2, speaker: "simu", gapAfter: 0.35, text: "বাবা, আমি পড়াশোনা ছাড়তে চাই না। আমি অনেক ভালো রেজাল্ট করব। আমাকে আরেকটু সুযোগ দাও।" },
  { scene: 2, speaker: "baba", gapAfter: 0.4, text: "মেয়েদের এত পড়াশোনা করে কী হবে মা? শেষ পর্যন্ত তো সংসারই করতে হবে।" },
  { scene: 2, speaker: "narrator", gapAfter: 0.4, text: "সীমু আর কোনো কথা বলে না। চুপচাপ নিজের বইগুলো বুকে জড়িয়ে ধরে। কিছুদিন পর তার স্কুলে যাওয়া বন্ধ হয়ে যায়।" },
  { scene: 2, speaker: "narrator", gapAfter: 1.0, text: "আজও দারিদ্র্য শুধু পেটের ক্ষুধা তৈরি করে না, কেড়ে নেয় মেয়েদের শিক্ষা, আত্মবিশ্বাস এবং নিজের পায়ে দাঁড়ানোর অধিকার। সীমুর স্বপ্নও থেমে গেলো একদিন।" },

  // Scene 3: নিজের জীবনের ওপর অধিকার হারানো
  { scene: 3, speaker: "narrator", gapAfter: 0.35, text: "সময়ের সঙ্গে সীমু বড় হতে থাকে। পরিবারের সিদ্ধান্তে অল্প বয়সেই তার বিয়ে হয়ে যায়।" },
  { scene: 3, speaker: "narrator", gapAfter: 0.35, text: "নতুন সংসারে গিয়ে সে ভেবেছিলো, হয়তো এবার নতুন করে জীবন শুরু করতে পারবে। কিন্তু বাস্তবতা ছিলো সম্পূর্ণ ভিন্ন।" },
  { scene: 3, speaker: "narrator", gapAfter: 0.35, text: "সংসারের সমস্ত দায়িত্ব তার ওপর। স্বামীর অবহেলা, মানসিক নির্যাতন এবং কখনো শারীরিক সহিংসতার শিকার হতে থাকে সে।" },
  { scene: 3, speaker: "simu", gapAfter: 0.35, text: "আমি যদি আবার পড়াশোনা করতে পারতাম, নিজের পায়ে দাঁড়াতে পারতাম..." },
  { scene: 3, speaker: "husband", gapAfter: 0.4, text: "এসব স্বপ্ন দেখা বন্ধ করো। সংসার সামলাও। তোমার এসব করার দরকার নেই।" },
  { scene: 3, speaker: "narrator", gapAfter: 1.0, text: "একসময় যে মেয়েটি নিজের ভবিষ্যৎ নিয়ে স্বপ্ন দেখত, সে এখন নিজের জীবনের সিদ্ধান্তটুকুও নিতে পারে না। নারী হওয়া, দরিদ্র হওয়া আর প্রান্তিক হওয়া—সবকিছু যেন তার সামনে একের পর এক দেয়াল তৈরি করেছিলো।" },

  // Scene 4: জীবনের সবচেয়ে কঠিন সময়
  { scene: 4, speaker: "narrator", gapAfter: 0.35, text: "সময়ের সঙ্গে সীমুর জীবনে আরও দায়িত্ব আসে। সন্তান জন্মের পর খরচ বাড়তে থাকে, কিন্তু স্বামীর নির্যাতন ও অবহেলা কমে না।" },
  { scene: 4, speaker: "narrator", gapAfter: 0.35, text: "পরিস্থিতি অসহনীয় হয়ে উঠলে সীমু সন্তানকে নিয়ে বাবার বাড়িতে ফিরে আসে। কিন্তু সেখানেও তাকে শুনতে হয় নানা কথা।" },
  { scene: 4, speaker: "family", gapAfter: 0.4, text: "মেয়েদের সংসার ভাঙলে সমাজে মুখ দেখানো যায় না। একটু মানিয়ে চলতে হয়।" },
  { scene: 4, speaker: "narrator", gapAfter: 0.35, text: "সীমু চুপ করে থাকে। জীবন চালানোর জন্য সে কখনো অন্যের বাড়িতে কাজ করে, কখনো কৃষিকাজ করে। সন্তানের খাবার ও ভবিষ্যৎ নিশ্চিত করতে প্রতিদিন সংগ্রাম করে।" },
  { scene: 4, speaker: "narrator", gapAfter: 1.0, text: "সীমু বুঝতে পারছিলো, তার কষ্টের যেন শেষ নেই। সমাজ তাকে বলেছিলো মানিয়ে নিতে, পরিবার বলেছিলো চুপ থাকতে। কিন্তু কেউ জানতে চায়নি, সীমু আসলে কী চায়?" },

  // Scene 5: পরিবর্তনের প্রথম আলো
  { scene: 5, speaker: "narrator", gapAfter: 0.35, text: "একদিন নিজের সন্তানকে নিয়ে সীমু গ্রামের কমিউনিটি ক্লিনিকে যায়। সেখানে একজন নারী স্বাস্থ্যকর্মী নারীদের স্বাস্থ্যসেবা, পুষ্টি ও মাতৃত্বকালীন যত্ন সম্পর্কে সচেতন করছিলেন।" },
  { scene: 5, speaker: "simu", gapAfter: 0.35, text: "আপা, আমি কি আপনাদের মতো মানুষের সেবা করার কাজ শিখতে পারব?" },
  { scene: 5, speaker: "worker", gapAfter: 0.35, text: "অবশ্যই পারবে। আমাদের এলাকায় প্রশিক্ষণের সুযোগ আছে। তুমি চাইলে অংশ নিতে পারো।" },
  { scene: 5, speaker: "simu", gapAfter: 0.35, text: "কিন্তু আপা, আমি তো বেশি পড়াশোনা করতে পারিনি।" },
  { scene: 5, speaker: "worker", gapAfter: 0.35, text: "পড়াশোনা গুরুত্বপূর্ণ, কিন্তু শেখার ইচ্ছাটাও গুরুত্বপূর্ণ। তোমার আগ্রহ থাকলে আমরা তোমাকে সাহায্য করব।" },
  { scene: 5, speaker: "narrator", gapAfter: 1.0, text: "সীমুর চোখে আবার আশার আলো জ্বলে ওঠে। কখনো কখনো জীবনের মোড় ঘুরিয়ে দেওয়ার জন্য একজন মানুষের একটু সহযোগিতা আর একটা সুযোগই যথেষ্ট।" },

  // Scene 6: নতুন করে পথচলা
  { scene: 6, speaker: "narrator", gapAfter: 0.35, text: "সীমু একটি স্থানীয় নারী উন্নয়ন সংস্থার প্রশিক্ষণ কার্যক্রমে অংশ নেওয়ার সুযোগ পায়। সন্তানের দায়িত্ব সামলিয়ে প্রশিক্ষণে যাওয়া সহজ ছিলো না।" },
  { scene: 6, speaker: "narrator", gapAfter: 0.35, text: "কিন্তু সে হাল ছাড়ে না। রাতে সন্তান ঘুমিয়ে গেলে সে পড়তে বসে। একসময় প্রাথমিক স্বাস্থ্যসেবা, মাতৃস্বাস্থ্য ও শিশুপুষ্টি বিষয়ে প্রশিক্ষণ সম্পন্ন করে।" },
  { scene: 6, speaker: "narrator", gapAfter: 1.0, text: "যে মেয়েটিকে একদিন বলা হয়েছিলো, মেয়েদের এত পড়াশোনার দরকার নেই, সেই মেয়েটিই এবার নিজের চেষ্টায় নতুন করে শেখা শুরু করলো। তার কাছে সাফল্য মানে অন্যের জীবনেও পরিবর্তন আনা।" },

  // Scene 7: নিজের পায়ে দাঁড়ানো
  { scene: 7, speaker: "narrator", gapAfter: 0.35, text: "সীমু এখন একজন প্রশিক্ষিত কমিউনিটি স্বাস্থ্যকর্মী। সে গ্রামের গর্ভবতী নারীদের পরীক্ষা, শিশুদের টিকাদান এবং পুষ্টি সম্পর্কে সচেতন করে।" },
  { scene: 7, speaker: "woman", gapAfter: 0.35, text: "আপা, আমার স্বামী আমাকে হাসপাতালে নিতে চায় না। বলে বাড়িতেই বাচ্চা হবে।" },
  { scene: 7, speaker: "simu", gapAfter: 0.35, text: "বোন, তোমার আর তোমার সন্তানের নিরাপত্তা সবার আগে। চলো, আমরা তোমার পরিবারের সঙ্গে কথা বলি। প্রয়োজন হলে স্বাস্থ্যকেন্দ্রের সাহায্য নেব।" },
  { scene: 7, speaker: "narrator", gapAfter: 1.0, text: "যে নারী একসময় নিজের জীবনের সিদ্ধান্ত নিতে পারত না, আজ সে অন্য নারীদের অধিকার সম্পর্কে সচেতন করছে। নিজের উপার্জনে সন্তানকে বড় করছে।" },

  // Scene 8: সীমু থেকে অনুপ্রেরণা
  { scene: 8, speaker: "narrator", gapAfter: 0.35, text: "সীমু গ্রামের নারীদের নিয়ে একটি সহায়তা দল গড়ে তোলে। তারা বাল্যবিবাহ প্রতিরোধ, নির্যাতনের বিরুদ্ধে সচেতনতা এবং মেয়েদের স্কুলে ফিরিয়ে আনতে কাজ করে।" },
  { scene: 8, speaker: "girl", gapAfter: 0.32, text: "আপা, আপনি কি ছোটবেলায় ডাক্তার হতে চেয়েছিলেন?" },
  { scene: 8, speaker: "simu", gapAfter: 0.32, text: "হ্যাঁ রে। অনেক স্বপ্ন ছিলো আমার।" },
  { scene: 8, speaker: "girl", gapAfter: 0.32, text: "তাহলে ডাক্তার হলেন না কেন?" },
  { scene: 8, speaker: "simu", gapAfter: 1.0, text: "সব স্বপ্ন হয়তো নিজের মতো করে পূরণ হয় না। কিন্তু স্বপ্ন দেখা বন্ধ করতে নেই। আমি ডাক্তার হতে পারিনি, কিন্তু আজ মানুষের পাশে দাঁড়াতে পারছি। আমি চাই, তোরা যেন মাঝপথে থেমে না যাস।" },

  // Scene 9: সফলতার নতুন সংজ্ঞা
  { scene: 9, speaker: "narrator", gapAfter: 0.35, text: "সময়ের সঙ্গে সীমু গ্রামের পরিচিত একজন নারী সংগঠক হয়ে ওঠে। একটি অনুষ্ঠানে সে গ্রামের নারীদের সামনে কথা বলে—" },
  { scene: 9, speaker: "simu", gapAfter: 0.32, text: "আমি জানি, আমাদের মতো নারীদের জীবনে কত বাধা। কেউ পড়াশোনা করতে পারে না, কেউ অল্প বয়সে বিয়ের শিকার হয়, কেউ নির্যাতিত হয়। আমিও তাদের একজন ছিলাম।" },
  { scene: 9, speaker: "simu", gapAfter: 0.32, text: "একদিন আমারও স্বপ্ন ছিলো ডাক্তার হওয়ার। সেই স্বপ্ন পূরণ হয়নি, কিন্তু আমি হেরে যাইনি।" },
  { scene: 9, speaker: "simu", gapAfter: 1.0, text: "আজ আমি চাই, কোনো মেয়েকে যেন শুধু মেয়ে বলে তার স্বপ্ন বিসর্জন দিতে না হয়। কারণ আমাদেরও স্বপ্ন আছে, আমাদেরও অধিকার আছে, আমাদেরও বেঁচে থাকার মতো একটা জীবন প্রাপ্য।" },

  // Scene 10: শেষ দৃশ্য — স্বপ্ন বেঁচে থাকে
  { scene: 10, speaker: "narrator", gapAfter: 0.4, text: "বিকেলের আলোয় গ্রামের মেঠোপথ ধরে সীমু কয়েকজন ছোট মেয়েকে নিয়ে স্কুলের দিকে হাঁটছে। তাদের হাতে বই, চোখে স্বপ্ন। সীমু তাদের দিকে তাকিয়ে হাসে।" },
  { scene: 10, speaker: "narrator", gapAfter: 0.38, text: "সীমু হয়তো ডাক্তার হতে পারেনি। কিন্তু সে আজ অনেক নারীর জীবনে আশার আলো হয়ে উঠেছে।" },
  { scene: 10, speaker: "narrator", gapAfter: 0.38, text: "একজন নারীকে পিছিয়ে রাখলে শুধু একজন মানুষ পিছিয়ে যায় না, পিছিয়ে যায় একটি পরিবার, একটি সমাজ, একটি প্রজন্ম।" },
  { scene: 10, speaker: "narrator", gapAfter: 0.45, text: "কারণ জন্ম, লিঙ্গ কিংবা আর্থিক অবস্থা কখনোই কোনো মানুষের স্বপ্নের সীমা নির্ধারণ করতে পারে না।" },
  { scene: 10, speaker: "narrator", gapAfter: 2.8, text: "সুযোগ পেলে প্রতিটি সীমুই পারে নিজের গল্প বদলে দিতে।" },
];

function trimMono(samples, sr, threshold = 0.004, keep = 0.04) {
  const win = Math.max(1, Math.round(sr * 0.01));
  const loud = (i) => {
    let peak = 0;
    for (let k = i; k < Math.min(samples.length, i + win); k++) peak = Math.max(peak, Math.abs(samples[k]));
    return peak > threshold;
  };
  let a = 0;
  while (a < samples.length && !loud(a)) a += win;
  let b = samples.length - win;
  while (b > a && !loud(b)) b -= win;
  const pad = Math.round(sr * keep);
  return samples.subarray(Math.max(0, a - pad), Math.min(samples.length, b + win + pad));
}

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "simu-bn-"));
const jobs = SCRIPT.map((line, i) => {
  const c = CAST[line.speaker];
  return { text: line.text, voice: c.voice, seed: c.seed, out: path.join(tmpDir, `line_${i}.wav`) };
});
const batchFile = path.join(tmpDir, "jobs.json");
fs.writeFileSync(batchFile, JSON.stringify(jobs, null, 2));

console.log(`Synthesizing ${jobs.length} Bangla lines across 10 scenes (multi-voice male/female)...`);
const res = spawnSync(PY, [BRIDGE, "--batch", batchFile], { stdio: "inherit" });
if (res.status !== 0) {
  fs.rmSync(tmpDir, { recursive: true, force: true });
  throw new Error("indic-tiny-tts-bengali batch failed");
}

let cursor = 1.0;
const voiceEntries = [];
const voiceSpans = [];
const timings = [];
const sceneStarts = {};
const sceneEnds = {};

try {
  for (let i = 0; i < SCRIPT.length; i++) {
    const line = SCRIPT[i];
    const wav = parseWav(fs.readFileSync(jobs[i].out).buffer);
    const mono = toMono(wav.channels);
    const trimmed = trimMono(mono, wav.sampleRate);
    const dur = trimmed.length / wav.sampleRate;
    const start = cursor;
    const end = start + dur;

    if (sceneStarts[line.scene] === undefined) sceneStarts[line.scene] = i === 0 ? 0 : +(start - 0.5).toFixed(3);
    sceneEnds[line.scene] = +(end + line.gapAfter).toFixed(3);

    voiceEntries.push({ data: trimmed, sampleRate: wav.sampleRate, start, gain: 1.0 });
    voiceSpans.push({ start, end });
    timings.push({
      i,
      scene: line.scene,
      speaker: line.speaker,
      label: CAST[line.speaker].label,
      voice: CAST[line.speaker].voice,
      start: +start.toFixed(3),
      end: +end.toFixed(3),
      duration: +dur.toFixed(3),
      text: line.text,
    });
    console.log(`  S${line.scene} L${i} [${line.speaker}:${CAST[line.speaker].voice}] ${start.toFixed(2)}s -> ${end.toFixed(2)}s (${dur.toFixed(2)}s)`);
    cursor = end + line.gapAfter;
  }

  const totalDuration = +Math.ceil(cursor + 0.5).toFixed(1);
  // Build gentle procedural SFX aligned cleanly to scene transitions & emotional turns
  const sfx = [];
  for (let sc = 2; sc <= 10; sc++) {
    sfx.push({ name: sc === 5 || sc === 9 || sc === 10 ? "chime" : "whoosh", t: Math.max(0.2, sceneStarts[sc] - 0.1), gain: sc === 5 || sc === 10 ? 0.65 : 0.4 });
  }
  sfx.push({ name: "sparkle", t: +(sceneStarts[5] + 2.0).toFixed(2), gain: 0.55 });
  sfx.push({ name: "rise", t: +(sceneStarts[6] + 0.2).toFixed(2), dur: 1.1, gain: 0.48 });
  sfx.push({ name: "ding", t: +(sceneStarts[7] + 1.0).toFixed(2), gain: 0.55 });
  sfx.push({ name: "sparkle", t: +(totalDuration - 4.0).toFixed(2), gain: 0.65 });
  sfx.push({ name: "chime", t: +(totalDuration - 2.6).toFixed(2), gain: 0.72 });

  console.log(`\nTotal film duration: ${totalDuration}s (${(totalDuration / 60).toFixed(2)} min). Rendering explainroo warm soundtrack...`);
  const mixBuf = await renderSoundtrack({
    duration: totalDuration,
    sampleRate: 48000,
    voice: voiceEntries,
    voiceSpans,
    music: { style: "warm", volume: 0.42, seed: 21 },
    sfx,
    sfxVolume: 0.85,
  });

  const rawWav = path.join(OUT_DIR, "mix.raw.wav");
  const finalWav = path.join(OUT_DIR, "mix.wav");
  fs.writeFileSync(rawWav, Buffer.from(encodeWav(mixBuf)));

  const ff = spawnSync("ffmpeg", [
    "-y", "-v", "error", "-i", rawWav,
    "-af", "loudnorm=I=-14:TP=-1.0:LRA=11",
    "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le", finalWav,
  ], { stdio: "inherit" });
  fs.rmSync(rawWav, { force: true });
  if (ff.status !== 0) throw new Error("ffmpeg loudnorm failed");

  const scenes = Array.from({ length: 10 }, (_, idx) => {
    const s = idx + 1;
    return { scene: s, start: sceneStarts[s], end: s === 10 ? totalDuration : sceneStarts[s + 1] };
  });

  fs.writeFileSync(
    path.join(OUT_DIR, "timings.json"),
    JSON.stringify({ duration: totalDuration, engine: "indic-tiny-tts-bengali", multiVoice: true, scenes, lines: timings }, null, 2)
  );
  fs.writeFileSync(
    path.join(OUT_DIR, "audio_cues.json"),
    JSON.stringify({
      duration: totalDuration,
      language: "bn",
      voice: { voice: "female", seed: 2, lines: timings.map((t) => ({ start: t.start, voice: t.voice, text: t.text })) },
      music: { style: "warm", volume: 0.42, seed: 21 },
      sfx,
      sfxVolume: 0.85,
    }, null, 2)
  );
  console.log(`Done! Wrote ${finalWav} (${totalDuration}s) and timings.json.`);
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
