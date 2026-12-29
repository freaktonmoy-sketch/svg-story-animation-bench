import React from "react";
import { loadFont } from "@remotion/google-fonts/HindSiliguri";
import { eback, lerp, ramp } from "./helpers";

// Word-by-word pop-up Bangla reel subtitles with optional speaker badge (Hind Siliguri).
const { fontFamily } = loadFont("normal", { weights: ["500", "600", "700"] });

export type SubEntry = {
  start: number;
  end: number;
  text: string;
  label?: string;
  speaker?: string;
};

interface TimedWord {
  text: string;
  start: number;
  end: number;
  chunkIdx: number;
}

const SPEAKER_COLORS: Record<string, string> = {
  simu: "#22a699",
  ma: "#d96b83",
  baba: "#c98b3b",
  husband: "#9c4d5b",
  family: "#7d688a",
  worker: "#2e8f65",
  woman: "#c97b55",
  girl: "#4d96ff",
};

const computeTimedWords = (a: number, b: number, sentence: string): TimedWord[] => {
  const rawWords = sentence.trim().split(/\s+/).filter(Boolean);
  if (rawWords.length === 0) return [];

  const span = Math.max(10, b - a - 3);
  const weights = rawWords.map((w) => {
    const cleanLen = [...w.replace(/[.,।!?;:—–-]/g, "")].length;
    const base = Math.max(2.2, cleanLen);
    const hasComma = /[,;—–]/.test(w) ? 2.1 : 0;
    const hasEnd = /[।!?]/.test(w) ? 3.0 : 0;
    return base + hasComma + hasEnd;
  });
  const totalW = weights.reduce((acc, v) => acc + v, 0);

  // Compact reel chunks of 3–4 words for clean portrait readability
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
    if (/[,।!?—]/.test(w) && wordsInChunk >= 2 && i < rawWords.length - 1) {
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
  subs: SubEntry[];
  width: number;
  height: number;
}> = ({ f, subs, width, height }) => {
  const s = subs.find((item) => f >= item.start - 2 && f < item.end + 4);
  if (!s) return null;

  const timed = computeTimedWords(s.start, s.end, s.text);
  if (timed.length === 0) return null;

  let activeIdx = timed.findIndex((w) => f >= w.start && f < w.end);
  if (activeIdx === -1) activeIdx = f < timed[0].start ? 0 : timed.length - 1;

  const activeChunk = timed[activeIdx].chunkIdx;
  const chunkWords = timed.filter((w) => w.chunkIdx === activeChunk);

  const lineFade = Math.min(ramp(f, s.start - 2, s.start + 4), 1 - ramp(f, s.end - 3, s.end + 4));
  const chunkStart = chunkWords[0].start;
  const chunkEnd = chunkWords[chunkWords.length - 1].end;
  const chunkFade = Math.min(
    ramp(f, chunkStart - 2, chunkStart + 3),
    activeChunk === timed[timed.length - 1].chunkIdx ? 1 : 1 - ramp(f, chunkEnd - 2, chunkEnd + 4),
  );
  const o = Math.min(lineFade, chunkFade);
  const size = Math.round(0.0315 * height);
  const speakerColor = (s.speaker && SPEAKER_COLORS[s.speaker]) || "#e0a943";

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: height * 0.115,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
        opacity: o,
        paddingLeft: width * 0.055,
        paddingRight: width * 0.055,
        pointerEvents: "none",
      }}
    >
      {s.label && (
        <div
          style={{
            fontFamily,
            fontWeight: 700,
            fontSize: Math.round(size * 0.52),
            color: "#fffdf7",
            backgroundColor: speakerColor,
            padding: "4px 18px",
            borderRadius: 999,
            boxShadow: "0 4px 14px rgba(0,0,0,0.35)",
            border: "2px solid rgba(255,255,255,0.45)",
          }}
        >
          {s.label}
        </div>
      )}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          columnGap: Math.round(size * 0.28),
          rowGap: Math.round(size * 0.12),
          maxWidth: width * 0.9,
          padding: `${Math.round(size * 0.24)}px ${Math.round(size * 0.48)}px`,
          borderRadius: 24,
          backgroundColor: "rgba(12, 16, 34, 0.72)",
          border: "2px solid rgba(255, 224, 150, 0.3)",
          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.44)",
          backdropFilter: "blur(6px)",
        }}
      >
        {chunkWords
          .filter((w) => f >= w.start - 1)
          .map((w, idx) => {
            const popT = ramp(f, w.start - 1, w.start + 5);
            const popScale = lerp(0.6, 1.0, eback(popT));
            const popY = lerp(14, 0, eback(popT));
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
                  opacity: Math.min(1, popT * 1.45),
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
