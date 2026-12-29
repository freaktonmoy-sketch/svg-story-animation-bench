# SVG 2D Character Story Animation Skills

Selected SVG-based 2D character story animation skills kept after benchmarking on the same 15s 16:9 Bangladeshi story (*The Hilsa Heist*).

## Benchmark Specification
- **Story:** *The Hilsa Heist* (Bangladeshi monsoon afternoon: Mitu, Dadu, Bhutu the ginger-and-white deshi street cat, and Rafi)
- **Format:** `16:9` (`1920x1080`)
- **Duration:** `15 seconds` (`450 frames @ 30fps`)
- **Voiceover rule:** Include voiceover only if the skill provides a free voiceover system; skip if it requires a paid API.

## Kept Skills

| # | Skill | Folder | Stack | Voiceover | Output | Notes |
|---|---|---|---|---|---|---|
| 1 | [deenukhan/story-animator](https://github.com/deenukhan/story-animator) | [`story-animator/`](./story-animator/) | Remotion + React SVG + Google Fonts (Patrick Hand) | `Kokoro-82M` (EN/other) · `indic-tiny-tts-bengali` F/M (Bangla `bn`) + `explainroo` `warm` music & SFX (`scripts/audio.mjs`, -14 LUFS) | `story-animator/film/out/film.mp4` | Clean modular template (`story.ts` cues/camera + `kit/` helpers + `Film.tsx`). Legacy ElevenLabs/`mix.py`/`transcribe.py` removed. |
| 2 | [Matteoikarieth96/cartoon-shorts-skill](https://github.com/Matteoikarieth96/cartoon-shorts-skill) | [`cartoon-shorts-skill/`](./cartoon-shorts-skill/) | Raw Chrome CDP + HTML/SVG (`toon.js` + `fx.js`, Comic/Cartoon style) + Anton/Bangers | `Kokoro-82M` (EN/other) · `indic-tiny-tts-bengali` F/M (Bangla `bn`) + `explainroo` `playful` music & SFX (`engine/audio.mjs`, -14 LUFS) | `cartoon-shorts-skill/series/episodes/hilsa-heist/out/hilsa-heist.mp4` | Zero npm packages! Legacy `audio.py` (OpenAI/`espeak-ng`) & `check_voice.py` removed. Default is 9:16; adapted copied `series/engine/` cleanly to 16:9 (`1920x1080`). |

## Preview Keyframes (story-animator)
- `story-animator/film/out/look_inside.png` — Establishing monsoon interior with Mitu, Dadu, Bhutu on window sill, steaming fried hilsa
- `story-animator/film/out/look_heist.png` — Bhutu vaulting onto the wooden dining table to snatch the fish
- `story-animator/film/out/look_skid.png` — Rafi skidding on the rainwater puddle with lowered umbrella and rickshaw hood behind
- `story-animator/film/out/look_end.png` — Bhutu triumphantly atop the red-brick wall while Mitu, Dadu, and Rafi laugh

## Preview Keyframes (cartoon-shorts-skill — Cartoon / Comic)
- `cartoon-shorts-skill/series/episodes/hilsa-heist/stills/t1.8.png` — Halftone monsoon interior with Mitu, Dadu, Bhutu watching, `DHAKA • MONSOON` badge
- `cartoon-shorts-skill/series/episodes/hilsa-heist/stills/t5.8.png` — Bold comic `YOINK!` starburst + speed lines as Bhutu snatches the hilsa & spoon flies
- `cartoon-shorts-skill/series/episodes/hilsa-heist/stills/t10.5.png` — `SPLASH!` starburst above Rafi skidding on the puddle while Bhutu vaults toward the brick wall
- `cartoon-shorts-skill/series/episodes/hilsa-heist/stills/t13.5.png` — Spinning sunburst ending with Bhutu chewing on the wall, Rafi grinning, Mitu & Dadu laughing

## Additional Films

### `story-animator/chasing-horizons/` — Shita & Deba (Bangla, 65s, 16:9)
- **Characters:** **Shita** (`শিতা`, warm dusky complexion) & **Deba** (`দেবা`, handsome, salt-grey beard, spectacles)
- **Language / Audio:** Bangla narration via `indic-tiny-tts-bengali` (`female`) + `explainroo` `warm` music & SFX (`-14 LUFS`, 48 kHz stereo) · `Hind Siliguri` subtitles
- **Output:** [`story-animator/chasing-horizons/out/film.mp4`](./story-animator/chasing-horizons/out/film.mp4) (`1920x1080`, `30fps`, `65.0s`, H.264 + AAC)
- **Preview Keyframes:**
  - `story-animator/chasing-horizons/out/look_1_dream.png` — Dhaka dusk room with bills, coin jar, world map, Shita, and dream cloud with Deba
  - `story-animator/chasing-horizons/out/look_2_deba.png` — Deba working 24/7 as a game developer on dual monitors with code & pixel game
  - `story-animator/chasing-horizons/out/look_3_quit.png` — Sunrise resignation envelope & ID badge as Shita steps out with backpack and red camera
  - `story-animator/chasing-horizons/out/look_4_10k.png` — First travel vlog in the misty green hills hitting `10,000 VIEWS`
  - `story-animator/chasing-horizons/out/look_5_finale.png` — One year later on a river *nouka* at sunset with Deba smiling proudly on video call

### `story-animator/chasing-horizons-reel/` — Shita & Deba Portrait Reel (Bangla, 65s, 9:16)
- **Format:** Native `9:16` (`1080x1920`, `30fps`, `65.0s`, H.264 + AAC) social media reel with larger characters, richer Bangladeshi props/details, and dynamic chunked **word-by-word pop-up Bangla subtitles** synced to the voiceover
- **Characters:** **Shita** (`শিতা`, warm dusky complexion) & **Deba** (`দেবা`, handsome, salt-grey beard, spectacles)
- **Language / Audio:** Bangla narration using `লো` past-tense endings (`ছিলো`, `নিলো`, `পড়লো`, `বানালো`, `এলো`, `উঠলো`) via `indic-tiny-tts-bengali` (`female`) + `explainroo` `warm` music & SFX (`-14 LUFS`, 48 kHz stereo) · `Hind Siliguri` subtitles
- **Output:** [`story-animator/chasing-horizons-reel/out/film.mp4`](./story-animator/chasing-horizons-reel/out/film.mp4) (`24.4 MB`)
- **Preview Keyframes:**
  - `story-animator/chasing-horizons-reel/out/look_1_dream.png` — Dhaka dusk room with fairy lights, sotoronji rug, bills, coin jar, world map, bigger Shita, and dream cloud with Deba
  - `story-animator/chasing-horizons-reel/out/look_2_deba.png` — Deba coding 24/7 with hands on RGB keyboard, dual monitors, PC tower, coffee mugs, sticky notes, and untouched red camera
  - `story-animator/chasing-horizons-reel/out/look_3_quit.png` — Golden arched sunrise balcony doorway, wind chime, `DREAM BIG`, `DAY 1`, resignation envelope, ID badge, suitcase & Shita
  - `story-animator/chasing-horizons-reel/out/look_4_10k.png` — Misty hills, village cottages, tea garden rows, bunting flags, Sajek/Sreemangal signpost, Shita vlogging & `10,000 VIEWS` card
  - `story-animator/chasing-horizons-reel/out/look_5_finale.png` — Golden river sunset, *nouka* boat with canopy & *hariken*, lotus pads, *kashful* reeds, `১ বছর পর` banner & Deba video call

### `story-animator/simu-dreams-reel/` — সীমু: স্বপ্নের কোনো শ্রেণিবিভাগ নেই (Bangla, 7m 24s, 9:16)
- **Format:** Native `9:16` (`1080x1920`, `24fps`, `444s`, H.264 CRF 24 + AAC) social media long-story reel covering **all 10 scenes**
- **Audio & Voices:** 51 multi-voice Bangla lines using `indic-tiny-tts-bengali` (`female` for Narrator/Simu/Ma/Health Worker/Woman/Girl, `male` for Baba/Husband/Family Elder, all past-tense endings converted to `লো`) + `explainroo` `warm` ducked music & SFX (`-14 LUFS`, 48 kHz stereo)
- **Lip-sync & Subtitles:** Frame-accurate **audio-driven lip-sync** (`src/lipsync.json`, band-pass RMS speech envelope animating articulated mouths only on the active speaking character) + speaker-badged **word-by-word pop-up Bangla subtitles** (`Hind Siliguri`)
- **Output:** [`story-animator/simu-dreams-reel/out/film.mp4`](./story-animator/simu-dreams-reel/out/film.mp4)
- **Preview Keyframes:** `s01.png`–`s10.png` + `s10_end.png` in `story-animator/simu-dreams-reel/out/`



