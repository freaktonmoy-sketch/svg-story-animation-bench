#!/usr/bin/env node
// Local voiceover (Kokoro-82M) + procedural SFX & ducked music mixer ported from explainroo.
// Replaces the legacy audio.py (espeak-ng / OpenAI TTS) and check_voice.py.
//
// Usage:
//   node engine/audio.mjs episodes/<episode>
//
// Reads episodes/<episode>/short.json, generates Kokoro narration per line,
// maps legacy/comic SFX names onto explainroo's synthesized SFX library,
// mixes narration + auto-ducked music + calibrated SFX into audio/mix.wav (-14 LUFS),
// and writes timeline.js + timeline.json for render.mjs.

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { renderSoundtrack, encodeWav } from "./audio/soundtrack.js";
import { SFX_INFO } from "./audio/sfx.js";

const epDir = process.argv[2];
if (!epDir) {
  console.error("Usage: node engine/audio.mjs episodes/<episode>");
  process.exit(2);
}

const EP = path.resolve(epDir);
const cfg = JSON.parse(fs.readFileSync(path.join(EP, "short.json"), "utf8"));
const audioDir = path.join(EP, "audio");
fs.mkdirSync(audioDir, { recursive: true });

// Map comic/legacy SFX names to explainroo's synthesized SFX names
const SFX_MAP = {
  plop: "pop",
  swish: "whoosh",
  hit: "thud",
  squeak: "blip",
  whip: "swipe",
  splash: "whoosh",
  bell: "chime",
  impact: "thud",
  riser: "rise",
  riser3: "rise",
  buzzer: "error",
};

const MUSIC_MAP = {
  waltz: "warm",
  tense: "calm",
  groove: "playful",
  triumph: "upbeat",
  warm: "warm",
  playful: "playful",
  upbeat: "upbeat",
  calm: "calm",
  tech: "tech",
};

async function loadKokoro() {
  const cacheRoot = process.env.EXPLAINROO_CACHE || path.join(os.homedir(), ".cache", "explainroo");
  const runtimeDir = path.join(cacheRoot, "runtime");
  const kokoroEntry = path.join(runtimeDir, "node_modules", "kokoro-js", "dist", "kokoro.js");
  const tfEntry = path.join(runtimeDir, "node_modules", "@huggingface", "transformers", "dist", "transformers.js");
  if (!fs.existsSync(kokoroEntry)) {
    throw new Error(
      `Kokoro voice runtime not found at ${runtimeDir}. Install it once with:\n` +
      `  mkdir -p ~/.cache/explainroo/runtime && npm install --prefix ~/.cache/explainroo/runtime @huggingface/transformers@3.8.1 kokoro-js@1.2.1`
    );
  }
  const { env } = await import(pathToFileURL(tfEntry).href);
  env.cacheDir = path.join(cacheRoot, "models");
  env.allowRemoteModels = process.env.EXPLAINROO_OFFLINE !== "1";
  const { KokoroTTS } = await import(pathToFileURL(kokoroEntry).href);
  const dtype = process.env.EXPLAINROO_TTS_DTYPE || "q8";
  console.log(`Loading Kokoro-82M (${dtype})...`);
  return KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX", { dtype, device: "cpu" });
}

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

const voiceCfg = cfg.voice || {};
const voiceName = voiceCfg.engine === "kokoro" ? (voiceCfg.voice || "af_heart") : (voiceCfg.voice?.includes("_") ? voiceCfg.voice : "af_heart");
const speed = Number(voiceCfg.speed || 1.12);
const lead = Number(cfg.lead ?? 0.25);
const gap = Number(cfg.gap ?? 0.12);
const sceneGap = Number(cfg.scene_gap ?? 0.16);
const endHold = Number(cfg.end_hold ?? 1.2);

const tts = await loadKokoro();
const lines = cfg.lines || [];
const voiceEntries = [];
const voiceSpans = [];
const timelineLines = [];
const sceneOrder = [];
const sceneMap = new Map();

let cursor = lead;
let prevScene = null;

for (let i = 0; i < lines.length; i++) {
  const l = lines[i];
  if (prevScene !== null && l.scene !== prevScene) cursor += sceneGap;
  if (l.pause) cursor += Number(l.pause);
  const raw = await tts.generate(String(l.say || "").trim(), { voice: l.voice || voiceName, speed: Number(l.speed || speed) });
  const trimmed = trimMono(raw.audio, raw.sampling_rate);
  const dur = trimmed.length / raw.sampling_rate;
  const start = +cursor.toFixed(3);
  const end = +(start + dur).toFixed(3);

  voiceEntries.push({ data: trimmed, sampleRate: raw.sampling_rate, start, gain: 1.0 });
  voiceSpans.push({ start, end });
  timelineLines.push({ i, scene: l.scene, t: start, d: +dur.toFixed(3), cap: l.cap ?? null });

  if (!sceneMap.has(l.scene)) {
    sceneOrder.push(l.scene);
    sceneMap.set(l.scene, { id: l.scene, start: i === 0 ? 0 : +(start - sceneGap * 0.5).toFixed(3), end });
  }
  sceneMap.get(l.scene).end = end;
  cursor = end + gap + Number(l.after || 0);
  prevScene = l.scene;
  console.log(`  L${i}  ${start.toFixed(2)} +${dur.toFixed(2)}s  [${l.scene}] ${l.cap || l.say}`);
}

const total = +(cursor - gap + endHold).toFixed(3);
const scenes = sceneOrder.map((id, idx) => {
  const s = sceneMap.get(id);
  const next = idx < sceneOrder.length - 1 ? sceneMap.get(sceneOrder[idx + 1]) : null;
  return { id, start: s.start, end: next ? next.start : total };
});

// Time expression resolver matching engine/core.js (e.g. L1%55, heist, alleye, 2.5)
const resolveTime = (expr) => {
  const s = String(expr).trim();
  const num = Number(s);
  if (Number.isFinite(num)) return num;
  const m = /^L(\d+)(?:%(\d+)|e)?([+-]\d*\.?\d+)?$/.exec(s);
  if (m) {
    const ln = timelineLines[Number(m[1])];
    if (!ln) return 0;
    let t = ln.t;
    if (m[2] !== undefined) t = ln.t + ln.d * (Number(m[2]) / 100);
    else if (s.includes("e")) t = ln.t + ln.d;
    if (m[3]) t += Number(m[3]);
    return t;
  }
  const sc = scenes.find((x) => `${x.id}e` === s);
  if (sc) return sc.end;
  const scS = scenes.find((x) => x.id === s);
  if (scS) return scS.start;
  return 0;
};

// Map SFX cues to explainroo SFX_INFO
const sfxCues = (cfg.sfx || [])
  .map((item) => {
    const [when, rawName, gain = 1] = item;
    const name = SFX_INFO[rawName] ? rawName : (SFX_MAP[rawName] || "pop");
    return { name, t: +resolveTime(when).toFixed(3), gain: Number(gain) };
  })
  .filter((c) => c.t >= 0 && c.t < total);

// Pick explainroo music style from cfg.music_style or first score entry
const firstMood = cfg.score?.[0]?.[1];
const style = cfg.music_style || MUSIC_MAP[firstMood] || "playful";
const music = { style, volume: Number(cfg.music_volume ?? 0.52), seed: Number(cfg.music_seed ?? 7) };

console.log(`Rendering explainroo mix (${total.toFixed(2)}s, music=${style}, sfx=${sfxCues.length})...`);
const mixBuf = await renderSoundtrack({
  duration: total,
  sampleRate: 48000,
  voice: voiceEntries,
  voiceSpans,
  music,
  sfx: sfxCues,
  sfxVolume: Number(cfg.fx_gain ? cfg.fx_gain * 1.8 : 1.0),
});

const rawWav = path.join(audioDir, "mix.raw.wav");
const finalWav = path.join(audioDir, "mix.wav");
fs.writeFileSync(rawWav, Buffer.from(encodeWav(mixBuf)));

const ff = spawnSync("ffmpeg", [
  "-y", "-v", "error", "-i", rawWav,
  "-af", "loudnorm=I=-14:TP=-1.0:LRA=11",
  "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le", finalWav,
], { stdio: "inherit" });
fs.rmSync(rawWav, { force: true });
if (ff.status !== 0) throw new Error("ffmpeg loudnorm failed");

const timeline = { voice: `kokoro:${voiceName}`, total, scenes, lines: timelineLines };
fs.writeFileSync(path.join(EP, "timeline.json"), JSON.stringify(timeline, null, 2));
fs.writeFileSync(path.join(EP, "timeline.js"), `window.TIMELINE = ${JSON.stringify(timeline)};\n`);
console.log(`voice: kokoro ${voiceName}`);
console.log(`total ${total.toFixed(2)} s -> ${finalWav}`);
