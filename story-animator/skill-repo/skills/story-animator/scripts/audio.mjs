#!/usr/bin/env node
// Local voiceover + procedural SFX & ducked music mixer ported from explainroo.
//   - English & other languages: Kokoro-82M (default, ~/.cache/explainroo/runtime)
//   - Bangla ("bn" / "bangla" / "bengali"): indic-tiny-tts-bengali (female / male, ~/.cache/indic-tiny-tts-bengali)
//
// Usage:
//   node <skill>/scripts/audio.mjs public/audio/audio_cues.json
//
// Reads audio_cues.json:
//   {
//     "duration": 15.0,
//     "language": "en", // set "bn" for Bangla (uses indic-tiny-tts-bengali)
//     "voice": { "voice": "af_heart", "speed": 1.05, "lines": [{ "start": 0.4, "text": "..." }] },
//     "music": { "style": "warm", "volume": 0.48, "seed": 1 },
//     "sfx": [{ "name": "whoosh", "t": 3.9, "gain": 0.9 }],
//     "sfxVolume": 1.0
//   }
// Writes:
//   public/audio/mix.wav (48 kHz stereo, mastered to -14 LUFS)
//   public/audio/timings.json (per-line start/end/duration)

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { renderSoundtrack, encodeWav } from "../audio/soundtrack.js";
import { parseWav, toMono } from "../audio/pcm.js";

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const cuesPath = process.argv[2];
if (!cuesPath) {
  console.error("Usage: node audio.mjs <path/to/audio_cues.json>");
  process.exit(2);
}

const absCues = path.resolve(cuesPath);
const outDir = path.dirname(absCues);
const cues = JSON.parse(fs.readFileSync(absCues, "utf8"));
const duration = Number(cues.duration);
if (!Number.isFinite(duration) || duration <= 0) {
  throw new Error("audio_cues.json needs a positive numeric duration");
}

const voiceCfg = cues.voice || {};
const lang = String(cues.language || cues.lang || voiceCfg.language || "en").trim().toLowerCase();
const engine = String(voiceCfg.engine || "").trim().toLowerCase();
const isBangla = ["bn", "bangla", "bengali"].includes(lang) || engine.startsWith("indic-tiny-tts");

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

function runBanglaBatch(lines, defaultVoice, defaultSeed = 0) {
  const baseDir = process.env.INDIC_TINY_TTS_DIR || path.join(os.homedir(), ".cache", "indic-tiny-tts-bengali");
  const py = path.join(baseDir, ".venv", "bin", "python");
  const bridge = path.join(SCRIPT_DIR, "bangla_tts.py");
  if (!fs.existsSync(py)) {
    throw new Error(`indic-tiny-tts-bengali venv not found at ${py}.`);
  }
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bn-tts-"));
  const jobs = lines.map((line, i) => ({
    text: String(line.text || "").trim(),
    voice: line.voice || defaultVoice || "female",
    seed: Number(line.seed ?? defaultSeed),
    out: path.join(tmpDir, `line_${i}.wav`),
  }));
  const batchFile = path.join(tmpDir, "jobs.json");
  fs.writeFileSync(batchFile, JSON.stringify(jobs, null, 2));
  console.log(`Generating ${jobs.length} Bangla line(s) with indic-tiny-tts-bengali (voice=${defaultVoice})...`);
  const res = spawnSync(py, [bridge, "--batch", batchFile], { stdio: "inherit" });
  if (res.status !== 0) {
    fs.rmSync(tmpDir, { recursive: true, force: true });
    throw new Error("indic-tiny-tts-bengali synthesis failed");
  }
  return { tmpDir, jobs };
}

const lines = Array.isArray(voiceCfg.lines) ? voiceCfg.lines : [];
const voiceModel = voiceCfg.voice || voiceCfg.model || (isBangla ? "female" : "af_heart");
const speed = Number(voiceCfg.speed || 1.0);

const voiceEntries = [];
const voiceSpans = [];
const timings = [];

if (lines.length > 0) {
  if (isBangla) {
    const validLines = lines.filter((l) => String(l.text || "").trim());
    const { tmpDir, jobs } = runBanglaBatch(validLines, voiceModel, Number(voiceCfg.seed ?? 0));
    try {
      for (let i = 0; i < validLines.length; i++) {
        const line = validLines[i];
        const wav = parseWav(fs.readFileSync(jobs[i].out).buffer);
        const mono = toMono(wav.channels);
        const trimmed = trimMono(mono, wav.sampleRate);
        const dur = trimmed.length / wav.sampleRate;
        const start = Number(line.start ?? 0.4);
        voiceEntries.push({ data: trimmed, sampleRate: wav.sampleRate, start, gain: Number(line.gain ?? 1) });
        voiceSpans.push({ start, end: start + dur });
        timings.push({ i, start: +start.toFixed(3), end: +(start + dur).toFixed(3), duration: +dur.toFixed(3), text: jobs[i].text });
        console.log(`  L${i} [bn:${jobs[i].voice}] ${start.toFixed(2)}s -> ${(start + dur).toFixed(2)}s (${dur.toFixed(2)}s): ${jobs[i].text}`);
      }
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  } else {
    const tts = await loadKokoro();
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const text = String(line.text || "").trim();
      if (!text) continue;
      const raw = await tts.generate(text, { voice: line.voice || voiceModel, speed: Number(line.speed || speed) });
      const trimmed = trimMono(raw.audio, raw.sampling_rate);
      const dur = trimmed.length / raw.sampling_rate;
      const start = Number(line.start ?? 0.4);
      voiceEntries.push({ data: trimmed, sampleRate: raw.sampling_rate, start, gain: Number(line.gain ?? 1) });
      voiceSpans.push({ start, end: start + dur });
      timings.push({ i, start: +start.toFixed(3), end: +(start + dur).toFixed(3), duration: +dur.toFixed(3), text });
      console.log(`  L${i} [kokoro:${line.voice || voiceModel}] ${start.toFixed(2)}s -> ${(start + dur).toFixed(2)}s (${dur.toFixed(2)}s): ${text}`);
    }
  }
}

console.log(`Rendering explainroo soundtrack (${duration.toFixed(2)}s, music=${cues.music?.style || "none"}, sfx=${(cues.sfx || []).length})...`);
const mixBuf = await renderSoundtrack({
  duration,
  sampleRate: 48000,
  voice: voiceEntries,
  voiceSpans,
  music: cues.music || null,
  sfx: cues.sfx || [],
  sfxVolume: cues.sfxVolume ?? 1.0,
});

const rawWav = path.join(outDir, "mix.raw.wav");
const finalWav = path.join(outDir, "mix.wav");
fs.writeFileSync(rawWav, Buffer.from(encodeWav(mixBuf)));

const ff = spawnSync("ffmpeg", [
  "-y", "-v", "error", "-i", rawWav,
  "-af", "loudnorm=I=-14:TP=-1.0:LRA=11",
  "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le", finalWav,
], { stdio: "inherit" });
fs.rmSync(rawWav, { force: true });
if (ff.status !== 0) throw new Error("ffmpeg loudnorm failed");

fs.writeFileSync(path.join(outDir, "timings.json"), JSON.stringify({ duration, engine: isBangla ? "indic-tiny-tts-bengali" : "kokoro", voice: voiceModel, lines: timings }, null, 2));
console.log(`Wrote ${finalWav}`);
