# SVG 2D Character Story Animation Skill Benchmark

Testing SVG-based 2D character story animation skills on the same story, format, and duration to compare visual quality, animation fluidity, tooling, and efficiency.

## Test Specification
- **Story:** *The Hilsa Heist* (Bangladeshi monsoon afternoon: Mitu, Dadu, Bhutu the ginger-and-white deshi street cat, and Rafi)
- **Format:** `16:9` (`1920x1080`)
- **Duration:** `15 seconds` (`450 frames @ 30fps`)
- **Voiceover rule:** Include voiceover only if the skill provides a free voiceover system; skip if it requires a paid API.

## Tested Skills

| # | Skill | Folder | Stack | Voiceover | Output | Notes |
|---|---|---|---|---|---|---|
| 1 | [deenukhan/story-animator](https://github.com/deenukhan/story-animator) | [`story-animator/`](./story-animator/) | Remotion + React SVG + Google Fonts (Patrick Hand) | Skipped (ElevenLabs paid/credit API) | `story-animator/film/out/film.mp4` | Clean modular template (`story.ts` cues/camera + `kit/` helpers + `Film.tsx`). Fast local headless render. |
| 2 | [Matteoikarieth96/cartoon-shorts-skill](https://github.com/Matteoikarieth96/cartoon-shorts-skill) | [`cartoon-shorts-skill/`](./cartoon-shorts-skill/) | Raw Chrome CDP + HTML/SVG (`toon.js` + `fx.js`, Comic/Cartoon style) + Anton/Bangers | Free local `espeak-ng` + synthesized music, rain ambience & SFX (`audio.py`) | `cartoon-shorts-skill/series/episodes/hilsa-heist/out/hilsa-heist.mp4` | Zero npm packages! Built-in halftone dots, starbursts, speed lines, sunburst rays & audio mixer. Default is 9:16; adapted copied `series/engine/` cleanly to 16:9 (`1920x1080`). |
| 3 | [JDhruv14/line-art-animation](https://github.com/JDhruv14/line-art-animation) | [`line-art-animation/`](./line-art-animation/) | Pure TypeScript + Vite + SVG (`lib/ink.ts` wobbly pen & open double-stroke limbs + `lib/gait.ts` walk solver) | None built in (skipped) | `line-art-animation/hilsa-heist/out/film.mp4` | Gorgeous editorial ink-on-paper architectural cutaway with muted spot colours, solved planted-foot gait, and deterministic CDP capture (`scripts/capture.ts`). |
| 4 | [lcspaiva87/claude-svg-animation-skill](https://github.com/lcspaiva87/claude-svg-animation-skill) | [`claude-svg-animation-skill/`](./claude-svg-animation-skill/) | Zero-dep declarative JSON (`videoia-styles` — `desenho2d` / 2D Drawing) + `validate.mjs` + `frame.mjs` | None built in (`sons` SFX tokens only; VO skipped) | `claude-svg-animation-skill/hilsa-heist/out/film.mp4` | Dark desaturated flat vector, no black outlines, soft radial glows, film grain & vignette, static camera. 24 built-in styles; 29 tracks, 35.9 KB JSON, zero validation errors. |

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

## Preview Keyframes (line-art-animation)
- `line-art-animation/hilsa-heist/out/look_home.png` — Archival ink-on-paper cutaway with Mitu, Dadu, Bhutu at the window, and Rafi walking up with `gait()`
- `line-art-animation/hilsa-heist/out/look_heist.png` — Bhutu vaulting onto the wooden dining table as Mitu turns with the napkin
- `line-art-animation/hilsa-heist/out/look_skid.png` — Rafi dropping his umbrella and skidding over the rainwater puddle with splash lines
- `line-art-animation/hilsa-heist/out/look_end.png` — Bhutu chewing hilsa atop the brick wall while Mitu & Dadu laugh at the doorway threshold

## Preview Keyframes (claude-svg-animation-skill — 2D Drawing / `desenho2d`)
- `claude-svg-animation-skill/hilsa-heist/out/look_home.png` — Dark flat-vector monsoon cutaway with warm flickering lamp glow, Mitu, Dadu, and Bhutu on window sill
- `claude-svg-animation-skill/hilsa-heist/out/look_heist.png` — Bhutu vaulting in a parabolic arc toward the steaming fried hilsa plate
- `claude-svg-animation-skill/hilsa-heist/out/look_skid.png` — Rafi bracing over the splashing rainwater puddle with umbrella swung cleanly outward
- `claude-svg-animation-skill/hilsa-heist/out/look_end.png` — Bhutu chewing atop the brick wall while Mitu & Dadu step onto the doorway threshold
