import React from "react";
import { loadFont } from "@remotion/google-fonts/HindSiliguri";
import { eback, lerp, ramp } from "./helpers";

// Word-by-word pop-up Bangla reel subtitles using Hind Siliguri (crisp Bengali glyph shaping).
const { fontFamily } = loadFont("normal", { weights: ["500", "600", "700"] });

interface TimedWord {
  text: string;
  start: number;
  end: number;
  chunkIdx: number;
}

// Compute weighted word timings across [a, b] using grapheme/character weight + punctuation pauses
const computeTimedWords = (a: number, b: number, sentence: string): TimedWord[] => {
  const rawWords = sentence.trim().split(/\s+/).filter(Boolean);
  if (rawWords.length === 0) return [];

  // Slightly tighten end margin so the last word lands crisply right before fade-out
  const span = Math.max(12, b - a - 4);
  const weights = rawWords.map((w) => {
    const cleanLen = [...w.replace(/[.,।!?;:—–-]/g, "")].length;
    const base = Math.max(2.2, cleanLen);
    const hasComma = /[,;—–]/.test(w) ? 2.2 : 0;
    const hasEnd = /[।!?]/.test(w) ? 3.2 : 0;
    return base + hasComma + hasEnd;
  });
  const totalW = weights.reduce((acc, v) => acc + v, 0);

  // Split into compact reel-friendly chunks of 3–4 words (or break at punctuation)
  const chunkIds: number[] = [];
  let cIdx = 0;
  let wordsInChunk = 0;
  let charsInChunk = 0;
  for (let i = 0; i < rawWords.length; i++) {
    const w = rawWords[i];
    const wLen = [...w].length;
    if (i > 0 && (wordsInChunk >= 4 || (wordsInChunk >= 3 && charsInChunk + wLen > 23))) {
      cIdx++;
      wordsInChunk = 0;
      charsInChunk = 0;
    }
    chunkIds.push(cIdx);
    wordsInChunk++;
    charsInChunk += wLen + 1;
    if (/[,।!?]/.test(w) && wordsInChunk >= 2 && i < rawWords.length - 1) {
      cIdx++;
      wordsInChunk = 0;
      charsInChunk = 0;
    }
  }

  let cursor = a;
  return rawWords.map((text, i) => {
    const dur = (weights[i] / totalW) * span;
    const start = cursor;
    const end = cursor + dur;
    cursor = end;
    return { text, start, end, chunkIdx: chunkIds[i] };
  });
};

export const Subtitles: React.FC<{
  f: number;
  subs: [number, number, string][];
  width: number;
  height: number;
}> = ({ f, subs, width, height }) => {
  const s = subs.find(([a, b]) => f >= a - 2 && f < b + 4);
  if (!s) return null;

  const [a, b, line] = s;
  const timed = computeTimedWords(a, b, line);
  if (timed.length === 0) return null;

  // Determine active word & its chunk
  let activeIdx = timed.findIndex((w) => f >= w.start && f < w.end);
  if (activeIdx === -1) {
    activeIdx = f < timed[0].start ? 0 : timed.length - 1;
  }
  const activeChunk = timed[activeIdx].chunkIdx;
  const chunkWords = timed.filter((w) => w.chunkIdx === activeChunk);

  const lineFade = Math.min(ramp(f, a - 2, a + 4), 1 - ramp(f, b - 4, b + 4));
  const chunkStart = chunkWords[0].start;
  const chunkEnd = chunkWords[chunkWords.length - 1].end;
  const chunkFade = Math.min(
    ramp(f, chunkStart - 2, chunkStart + 3),
    activeChunk === timed[timed.length - 1].chunkIdx ? 1 : 1 - ramp(f, chunkEnd - 2, chunkEnd + 4),
  );
  const o = Math.min(lineFade, chunkFade);
  const size = Math.round(0.0325 * height); // ~62px on 1080x1920 — bold, crisp, reel-ready!

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: height * 0.125, // Reels/Shorts safe zone above bottom UI
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        opacity: o,
        paddingLeft: width * 0.055,
        paddingRight: width * 0.055,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          columnGap: Math.round(size * 0.28),
          rowGap: Math.round(size * 0.12),
          maxWidth: width * 0.89,
          padding: `${Math.round(size * 0.24)}px ${Math.round(size * 0.48)}px`,
          borderRadius: 24,
          backgroundColor: "rgba(12, 16, 34, 0.68)",
          border: "2px solid rgba(255, 224, 150, 0.28)",
          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.42)",
          backdropFilter: "blur(6px)",
        }}
      >
        {chunkWords
          .filter((w) => f >= w.start - 1)
          .map((w, idx) => {
            const popT = ramp(f, w.start - 1, w.start + 6);
            const popScale = lerp(0.58, 1.0, eback(popT));
            const popY = lerp(16, 0, eback(popT));
            const isActive = f >= w.start - 1 && f < w.end + 1;
            const activeBoost = isActive ? 1.08 : 1.0;

            return (
              <span
                key={`${activeChunk}-${idx}`}
                style={{
                  display: "inline-block",
                  fontFamily,
                  fontWeight: isActive ? 700 : 600,
                  fontSize: size,
                  lineHeight: 1.24,
                  color: isActive ? "#ffd966" : "#fff8eb",
                  opacity: Math.min(1, popT * 1.4),
                  transform: `translateY(${popY.toFixed(1)}px) scale(${(popScale * activeBoost).toFixed(3)})`,
                  transformOrigin: "center bottom",
                  textShadow: isActive
                    ? "0 3px 0 rgba(10,12,26,0.95), 0 0 18px rgba(255,212,96,0.55), 0 0 6px rgba(10,12,26,0.95)"
                    : "0 2.5px 0 rgba(10,12,26,0.95), 0 0 8px rgba(10,12,26,0.9)",
                }}
              >
                {w.text}
              </span>
            );
          })}
      </div>
    </div>
  );
};
