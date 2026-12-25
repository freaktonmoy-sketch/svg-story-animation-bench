# Voice, music and sound effects (local explainroo engine)

This skill uses the local, free, zero-API-key voiceover and procedural sound system ported from [`vincentsch/explainroo`](https://github.com/vincentsch/explainroo):

- **Voiceover (English & other languages):** **Kokoro-82M** (neural TTS running locally on CPU via `@huggingface/transformers` + `kokoro-js`, cached once under `~/.cache/explainroo/models`). Default voice: `af_heart` (warm storyteller).
- **Voiceover (Bangla — `"language": "bn"`):** **`indic-tiny-tts-bengali`** (`sulabhkatiyar/indic-tiny-tts-bengali`, ONNX Runtime CPU, cached once under `~/.cache/indic-tiny-tts-bengali`). Supports `"voice": "female"` and `"voice": "male"` (global or per line).
- **Music:** Built-in procedural stereo music (`audio/music.js`) — styles: `warm`, `upbeat`, `calm`, `tech`, `playful`. Automatically ducked **-8 dB** under narration.
- **Sound effects:** Built-in calibrated procedural SFX (`audio/sfx.js`): `pop`, `click`, `whoosh`, `swipe`, `tick`, `type`, `ding`, `chime`, `thud`, `scribble`, `chalk`, `rise`, `sparkle`, `blip`, `error`.
- **Mastering:** Mixed to 48 kHz stereo PCM WAV and loudness-normalized with `ffmpeg` to **-14 LUFS / -1 dBTP**.

## One-time runtime setup
```bash
mkdir -p ~/.cache/explainroo/runtime
npm install --prefix ~/.cache/explainroo/runtime @huggingface/transformers@3.8.1 kokoro-js@1.2.1
```

## Usage
Write `public/audio/audio_cues.json`:
```json
{
  "duration": 15.0,
  "voice": {
    "voice": "af_heart",
    "speed": 1.1,
    "lines": [
      { "start": 0.4, "text": "Your narration line here." }
    ]
  },
  "music": { "style": "warm", "volume": 0.48, "seed": 3 },
  "sfx": [
    { "name": "whoosh", "t": 3.9, "gain": 0.9 },
    { "name": "sparkle", "t": 11.4, "gain": 0.85 }
  ],
  "sfxVolume": 1.0
}
```
Then run:
```bash
node <skill>/scripts/audio.mjs public/audio/audio_cues.json
```
This outputs `public/audio/mix.wav` and `public/audio/timings.json`. Point `STORY.audio = "audio/mix.wav"` in `src/story.ts` before running `npm run render`.
