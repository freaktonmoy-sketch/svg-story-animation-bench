---
name: story-animator
description: Make a narrated 2D animated story video (kids' story, bedtime story, fable, festival story, short animated film) where every frame is drawn in code with Remotion, voiced locally with Kokoro-82M and mixed with procedural music and sound effects ported from explainroo. No AI image or video generation, no paid APIs.
---

# Story Animator

You turn a one-line story idea into a finished, narrated 2D animated film (MP4). You write the story,
voice it locally with Kokoro-82M (ported from explainroo), draw every frame in code (SVG inside
Remotion), add ducked procedural music and sound effects (`audio/music.js` + `audio/sfx.js`), and render.
The look is a soft, flat storybook cartoon: cute characters with big eyes, warm light, gentle camera moves
and handwritten subtitles.

Two finished films are in `examples/` (a 55 s Diwali story and a 59 s robot story). Study their
**drawing and motion** (characters, light, weather, particles, camera) before you draw your first
film. They were built before this template existed, so they carry their own helpers and some raw
frame numbers. For **structure**, follow the template and the rules below, not the examples.

## The rules that never change
1. **Every frame is drawn in code.** SVG shapes, paths and gradients in React. Never generate or
   download images or video for the film. (Fonts from Google Fonts are fine.)
2. **The story comes first.** One character, one problem, one turn, one happy ending, and one small
   object (a "token") that matters at the start and pays off at the end. See `references/story.md`.
3. **The voice leads, the picture follows.** Every beat lands on the spoken word (per-line timings →
   frames). See `references/pipeline.md`.
4. **Something moves every second.** Breathing, blinking, flicker, drifting particles, a slow camera
   move. A frozen frame looks broken.
5. **The voice is always clearly on top.** Music auto-ducks -8 dB under narration and the mix masters to
   -14 LUFS. See `references/voice-and-sound.md`.
6. **Zero paid APIs.** Narration (Kokoro-82M), music, and sound effects all run 100% locally. You
   cannot hear audio or watch motion yourself: say what you checked by measurement and ask the user
   to watch and listen once.

## Step 0: Check the setup (once)
Check, and fix what you can, before anything else:
- **Node.js 20+** (`node -v`). If missing, tell the user to install it from nodejs.org (LTS).
- **ffmpeg** (`ffmpeg -version`). If missing: `brew install ffmpeg` (Mac), `winget install ffmpeg`
  (Windows) or the system package manager (Linux). Ask before installing.
- **Kokoro-82M voice runtime** (cached once under `~/.cache/explainroo/runtime`):
  ```bash
  mkdir -p ~/.cache/explainroo/runtime
  npm install --prefix ~/.cache/explainroo/runtime @huggingface/transformers@3.8.1 kokoro-js@1.2.1
  ```

## Step 1: Ask the questions (one message)
If the request doesn't already answer them, ask all of these in ONE short message, each with a
default, and say "reply 'go' to use the defaults":
1. **The story idea** (one line), or "surprise me".
2. **Length:** any length; suggest 30 s, 60 s (default) or 90 s.
3. **Shape:** 16:9 for YouTube (default), 9:16 for Reels/Shorts/TikTok, or 4:5 for an Instagram post.
4. **Narration:** language (default English) and voice feel (default: warm, gentle storyteller).
5. **Music and sound effects:** yes (default) or no.
6. **Audience:** young kids (default), older kids, or all ages.

Tell the user the expected ElevenLabs cost in the same message: the narration is made as **2 takes**,
about **2 × 6 credits per second of story** (a 60 s story ≈ 1,400–1,600 credits); music ≈ 900 per
60 s take; each sound effect ≈ 17. If the user says "you decide" or "go", use the defaults.

## Step 2: Write the story
Follow `references/story.md`. Produce:
- the spine in three sentences (setup → turn → payoff) and the token;
- the narration, about 2.2 words per second (25 s ≈ 50 words, 60 s ≈ 120–130), in short lines,
  one picture per line;
- a beat list: what we SEE on each line, and the camera move.

Show the narration and the beat list to the user and wait for an OK, unless they asked you to just go.

## Step 3: Set up the project
1. Copy this skill's `template/` folder to a new folder named after the story (e.g. `./paper-boat/`)
   in the user's current directory.
2. Run `npm install` there. (npm may warn that esbuild's postinstall script wasn't run; rendering
   still works, so ignore it.)
3. In `src/story.ts`, pick the shape (`SHAPES["9:16"]` etc.).

## Step 4 & 8: Make the voice, music, and sound effects (local explainroo engine)
See `references/voice-and-sound.md` for details.
1. Write `public/audio/audio_cues.json` with `duration`, `voice` (`model`/`voice`, `speed`, `lines`),
   `music` (`style`: `warm` | `upbeat` | `calm` | `tech` | `playful`, `volume`, `seed`), and `sfx` cues
   (`pop`, `click`, `whoosh`, `swipe`, `tick`, `ding`, `chime`, `thud`, `rise`, `sparkle`, `blip`, `error`).
2. Run:
   `node <skill>/scripts/audio.mjs public/audio/audio_cues.json`
   It synthesizes narration locally with **Kokoro-82M**, mixes ducked stereo music and calibrated SFX,
   masters to **-14 LUFS**, and writes `public/audio/mix.wav` + `public/audio/timings.json`.
3. Set `STORY.audio = "audio/mix.wav"` in `src/story.ts`.

## Step 9: Render and deliver
1. `npm run render` → `out/film.mp4` (H.264 + AAC, ready for YouTube and Instagram).
2. Check with `ffprobe`: video + audio, the right size and length. The opening fade from black should
   be 10 frames at most, and the voice should start at about 0.5 s.
3. Tell the user: where the file is, the story in one line, the voice used, the credits spent, what
   you verified by measurement, and ask them to watch and listen once.

## When something goes wrong
- A render fails with a missing font or a timeout: run it again once; Google Fonts load on first use.
- `transcribe.py` says faster-whisper is missing: run the one install command it prints.
- The voice reads a tag aloud or mispronounces a name: use the other take, or spell the name
  phonetically in the text (e.g. "Dee-ya") and generate again.
- The film feels static: add idle motion (blink, breathing, flicker, drifting dust) and a slow
  camera creep inside long beats.
- More fixes: `references/qa.md`.
