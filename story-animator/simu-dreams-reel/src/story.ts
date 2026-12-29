import timings from "../public/audio/timings.json";
import lipsync from "./lipsync.json";
import type { SubEntry } from "./kit/Subtitles";

// "সীমু — স্বপ্নের কোনো শ্রেণিবিভাগ নেই"
// Native 9:16 portrait social media reel (1080x1920 @ 24 fps) — 10 full scenes, multi-voice Bangla + audio-driven lipsync!

export const FPS = 24;

export const STORY = {
  title: "Simu — Dreams Have No Class (Bangla 9:16)",
  fps: FPS,
  width: 1080,
  height: 1920,
  durationFrames: Math.ceil(timings.duration * FPS), // 444s * 24 = 10,656 frames
  audio: "audio/mix.wav" as string | null,
};

// Exact frame-synced scene spans derived directly from timings.json
export const SCENES = timings.scenes.map((s) => ({
  scene: s.scene,
  start: Math.round(s.start * FPS),
  end: Math.round(s.end * FPS),
}));

// Exact word-by-word subtitle entries with character speaker badges
export const SUBS: SubEntry[] = timings.lines.map((l) => ({
  start: Math.round(l.start * FPS),
  end: Math.round(l.end * FPS),
  text: l.text,
  speaker: l.speaker,
  label: l.label || undefined,
}));

// Frame-accurate audio-driven lip-sync lookup (0..1 speech energy for ONLY the active speaking character!)
const syncSpans = (lipsync as unknown as { fps: number; spans: Record<string, [number, number[]][]> }).spans;

export const getTalk = (f: number, speaker: string): number => {
  const list = syncSpans[speaker];
  if (!list) return 0;
  for (let i = 0; i < list.length; i++) {
    const [startF, vals] = list[i];
    const idx = f - startF;
    if (idx >= 0 && idx < vals.length) {
      return vals[idx] / 100;
    }
  }
  return 0;
};

// Helper: returns true while a speaker is actively delivering a line (for gesture/expression cues)
export const isSpeaking = (f: number, speaker: string): boolean => getTalk(f, speaker) > 0.08;
