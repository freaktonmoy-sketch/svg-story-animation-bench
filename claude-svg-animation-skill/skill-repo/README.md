# VídeoIA Styles — an SVG animation skill for Claude

A [Claude skill](https://docs.claude.com/en/docs/agents-and-tools/agent-skills/overview) with the **24 visual
styles of VídeoIA** for drawing and animating video scenes as vector SVG: palette, line work, shapes, light,
framing, how to animate, and a validated minimal example for every style. It also documents the animation
format (9:16 and 16:9 viewBox, animated groups, tracks and keyframes) and the SVG safety rules, and ships a
zero-dependency validator and an HTML preview player.

| | | | | | |
|---|---|---|---|---|---|
| ![2D Drawing](samples/desenho2d.jpg) | ![Anime](samples/anime.jpg) | ![Pixel art](samples/pixel.jpg) | ![Low-poly 3D](samples/lowpoly.jpg) | ![Paper cutout](samples/recorte.jpg) | ![Silhouette](samples/silhueta.jpg) |
| 2D Drawing | Anime | Pixel art | Low-poly 3D | Paper cutout | Silhouette |
| ![Children's book](samples/livro.jpg) | ![Stickers](samples/adesivos.jpg) | ![Notebook](samples/caderno.jpg) | ![3D animation](samples/animacao3d.jpg) | ![Claymation](samples/massinha.jpg) | ![Building blocks](samples/blocos.jpg) |
| Children's book | Stickers | Notebook | 3D animation | Claymation | Building blocks |
| ![2000s video game](samples/retro3d.jpg) | ![Miniature](samples/maquete.jpg) | ![Comics](samples/quadrinhos.jpg) | ![90s anime](samples/anime90.jpg) | ![Vintage poster](samples/cartaz.jpg) | ![Watercolor](samples/aquarela.jpg) |
| 2000s video game | Miniature | Comics | 90s anime | Vintage poster | Watercolor |
| ![Isometric](samples/isometrico.jpg) | ![Hologram](samples/holograma.jpg) | ![Neon cyberpunk](samples/neon.jpg) | ![Blueprint](samples/planta.jpg) | ![Thermal camera](samples/termica.jpg) | ![Green code](samples/codigo.jpg) |
| Isometric | Hologram | Neon cyberpunk | Blueprint | Thermal camera | Green code |

## Install

### Claude Code

```bash
git clone https://github.com/lcspaiva87/videoia-styles.git
```

```bash
cp -R videoia-styles/videoia-styles ~/.claude/skills/
```

For a single project, copy it to `.claude/skills/` inside the project instead. Restart Claude Code and ask,
for example: *"animate an SVG scene in the comics style: the hero opens the door"*.

### claude.ai (and the Claude apps)

1. Download `videoia-styles.zip` from the [Releases](https://github.com/lcspaiva87/videoia-styles/releases) page.
2. In **Settings › Capabilities › Skills**, click **Upload skill** and pick the `.zip`.
3. In a chat, ask for a scene in one of the styles. Without Node, Claude follows the rules and shows the frame as SVG.

## What's inside

```
videoia-styles/
├── SKILL.md                 when to use each style, step by step
├── styles/<id>.md           24 styles: palette, line work, light, framing, motion, example
├── references/format.md     the animation JSON, tracks, keyframes and validator rules
├── references/motion.md     articulated characters, walk and jump cycles, animation principles
├── scripts/validate.mjs     zero-dependency validator (Node 18+)
├── scripts/preview.mjs      builds an HTML player or a still SVG frame
├── scripts/frame.mjs        builds the SVG of one frame at second t
└── examples/                test scenes made only with the skill
```

```bash
node videoia-styles/scripts/validate.mjs scene.json
node videoia-styles/scripts/preview.mjs scene.json --out /tmp/scene.html        # player with play and a slider
node videoia-styles/scripts/preview.mjs scene.json --t 1.5 --out /tmp/frame.svg
```

## The format at a glance

```json
{
  "version": 1,
  "duration": 4,
  "background": "#1b2133",
  "svg": "<rect width='1080' height='1400' fill='#3a4258'/><g id='doorknob'><circle cx='610' cy='980' r='26' fill='#f3dfb0'/></g>",
  "tracks": [
    { "target": "doorknob", "origin": [610, 980],
      "keyframes": [ { "t": 0.4, "rotate": 0 }, { "t": 1.0, "rotate": 28 }, { "t": 1.6, "rotate": 0 } ] }
  ]
}
```

The drawing is plain, safe SVG: no `script`, `style`, `image`, `foreignObject`, links, `on…` events or
external `url()`. Details in [`references/format.md`](videoia-styles/references/format.md).

## Origin

The styles and rules come from VídeoIA, a SaaS that turns ideas into animated Shorts (Claude writes the script
and animates each scene in SVG; the server narrates, edits and publishes). This skill carries only the style
knowledge and the format, and it works without VídeoIA. The style ids (`desenho2d`, `quadrinhos`…) and the
sound names are kept from VídeoIA so scenes stay compatible with it.

The images in `samples/` were drawn by code for VídeoIA.

## License

[MIT](LICENSE)
