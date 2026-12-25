import { writeFileSync } from "node:fs";

// Generates a strictly valid videoia-styles `desenho2d` (2D Drawing) scene.json
// 16:9 (1920x1080), 15 seconds, dark desaturated flat vector, no black outlines,
// soft radial glows, static camera, grain: true, vignette: true.
// Note: No quotes need escaping because all SVG attributes use single quotes.

const r = (n) => Math.round(n * 10) / 10;

// Helper to sample a parabolic jump arc per references/motion.md
const arcKeys = (t0, t1, height, steps = 8) => {
  const keys = [];
  for (let i = 0; i <= steps; i++) {
    const p = i / steps;
    keys.push({ t: r(t0 + (t1 - t0) * p), y: r(-height * 4 * p * (1 - p)) });
  }
  return keys;
};

// Bricks for exterior doorway column and low red-brick boundary wall
const brickRects = (x0, y0, cols, rows, bw, bh, gap, c1, c2) => {
  let out = "";
  for (let row = 0; row < rows; row++) {
    const off = (row % 2) * (bw * 0.45);
    for (let col = 0; col < cols; col++) {
      const bx = x0 + col * (bw + gap) + off;
      const by = y0 + row * (bh + gap);
      const colFill = (row + col) % 2 === 0 ? c1 : c2;
      out += `<rect x='${r(bx)}' y='${r(by)}' width='${bw}' height='${bh}' rx='2' fill='${colFill}' opacity='0.58'/>`;
    }
  }
  return out;
};

// Rain streak lines (repeating downward loop)
const rainLines = (x0, width, count, yMax, len, stroke, opacity) => {
  let out = "";
  for (let i = 0; i < count; i++) {
    const rx = x0 + ((i * 97 + 23) % width);
    const ry = ((i * 131 + 17) % yMax) - 200;
    out += `<line x1='${rx}' y1='${ry}' x2='${rx - 8}' y2='${ry + len}' stroke='${stroke}' stroke-width='2' stroke-linecap='round' opacity='${opacity}'/>`;
  }
  return out;
};

const svgParts = [];

// 1. Defs (soft glows, gradients, patterns, clips — NO external refs, NO comments)
svgParts.push(`<defs>
  <radialGradient id='lampGlow' cx='0.5' cy='0.5' r='0.5'>
    <stop offset='0' stop-color='#f3dfb0' stop-opacity='0.52'/>
    <stop offset='0.45' stop-color='#f3dfb0' stop-opacity='0.18'/>
    <stop offset='1' stop-color='#f3dfb0' stop-opacity='0'/>
  </radialGradient>
  <radialGradient id='doorGlow' cx='0.5' cy='0.5' r='0.5'>
    <stop offset='0' stop-color='#f3dfb0' stop-opacity='0.36'/>
    <stop offset='1' stop-color='#f3dfb0' stop-opacity='0'/>
  </radialGradient>
  <linearGradient id='skyMonsoon' x1='0' y1='0' x2='0' y2='1'>
    <stop offset='0' stop-color='#121622'/>
    <stop offset='0.6' stop-color='#1e273a'/>
    <stop offset='1' stop-color='#2a354b'/>
  </linearGradient>
  <linearGradient id='wallRoom' x1='0' y1='0' x2='0' y2='1'>
    <stop offset='0' stop-color='#2d3548'/>
    <stop offset='1' stop-color='#3d475f'/>
  </linearGradient>
  <pattern id='lungiCheck' width='14' height='14' patternUnits='userSpaceOnUse'>
    <rect width='14' height='14' fill='#2f4e78'/>
    <rect width='14' height='3' fill='#1f3554'/>
    <rect width='3' height='14' fill='#1f3554'/>
    <rect x='6' y='6' width='2' height='8' fill='#7ea4d4' opacity='0.55'/>
    <rect x='6' y='6' width='8' height='2' fill='#7ea4d4' opacity='0.55'/>
  </pattern>
  <clipPath id='winClip'><rect x='130' y='210' width='310' height='340' rx='6'/></clipPath>
  <clipPath id='alleyClip'><rect x='960' y='0' width='960' height='860'/></clipPath>
  <clipPath id='wallClip'><rect x='1530' y='652' width='390' height='208'/></clipPath>
  <clipPath id='houseColClip'><rect x='960' y='0' width='126' height='295'/></clipPath>
</defs>`);

// 2. Right half: Monsoon exterior sky & distant old-Dhaka roofline
svgParts.push(`<rect x='960' y='0' width='960' height='860' fill='url(#skyMonsoon)'/>`);
svgParts.push(`<path d='M960,540 L1090,540 L1090,415 L1220,415 L1220,470 L1355,470 L1355,390 L1525,390 L1525,480 L1680,480 L1680,425 L1825,425 L1825,505 L1920,505 L1920,860 L960,860 Z' fill='#1a2233'/>`);
svgParts.push(`<rect x='960' y='860' width='960' height='220' fill='#212028'/>`);

// Exterior alley falling rain (ambient loop)
svgParts.push(`<g clip-path='url(#alleyClip)'><g id='rain_alley'>${rainLines(960, 960, 72, 1060, 34, '#9fb4d8', '0.28')}</g></g>`);

// Exterior house brick header above open doorway
svgParts.push(`<rect x='960' y='0' width='126' height='295' fill='#5b2a3c'/>`);
svgParts.push(`<g clip-path='url(#houseColClip)'>${brickRects(956, 8, 3, 9, 44, 24, 6, '#6f3545', '#4c2231')}</g>`);

// Low red-brick boundary wall on right
svgParts.push(`<rect x='1530' y='652' width='390' height='208' fill='#64322b'/>`);
svgParts.push(`<g clip-path='url(#wallClip)'>${brickRects(1522, 662, 8, 6, 48, 26, 6, '#783c33', '#522721')}</g>`);
svgParts.push(`<rect x='1522' y='642' width='398' height='16' rx='5' fill='#3e404a'/>`);

// Colorful vintage Bangladeshi rickshaw hood resting quietly in the goli background
svgParts.push(`<g transform='translate(1418 806) scale(0.95)'>
  <circle cx='-54' cy='0' r='44' fill='none' stroke='#161a24' stroke-width='9'/>
  <circle cx='-54' cy='0' r='36' fill='none' stroke='#485468' stroke-width='2'/>
  <circle cx='-54' cy='0' r='6' fill='#c9a342'/>
  <circle cx='54' cy='0' r='44' fill='none' stroke='#161a24' stroke-width='9'/>
  <circle cx='54' cy='0' r='36' fill='none' stroke='#485468' stroke-width='2'/>
  <circle cx='54' cy='0' r='6' fill='#c9a342'/>
  <rect x='-60' y='-46' width='120' height='30' rx='8' fill='#8c2f34'/>
  <path d='M-64,-44 C-70,-142 -36,-184 0,-184 C36,-184 70,-142 64,-44 Z' fill='#287873'/>
  <path d='M-58,-86 C-54,-138 -28,-166 0,-166 C28,-166 54,-138 58,-86 Z' fill='#8f3235'/>
  <circle cx='0' cy='-124' r='18' fill='#cfa032'/>
  <circle cx='0' cy='-124' r='8' fill='#b84c70'/>
  <circle cx='-28' cy='-112' r='8' fill='#cfa032'/>
  <circle cx='28' cy='-112' r='8' fill='#cfa032'/>
  <rect x='-52' y='-64' width='104' height='8' rx='4' fill='#2f6b47'/>
</g>`);

// Rainwater puddle on the wet brick goli + ripple + splash
svgParts.push(`<g transform='translate(1242 878)'>
  <ellipse cx='0' cy='0' rx='118' ry='16' fill='#3e556e' opacity='0.78'/>
  <g id='ripple'><ellipse cx='0' cy='-1' rx='36' ry='6' fill='none' stroke='#9fb4d8' stroke-width='2.5'/></g>
  <g id='splash'>
    <line x1='-18' y1='-4' x2='-46' y2='-34' stroke='#9fb4d8' stroke-width='4' stroke-linecap='round'/>
    <line x1='-6' y1='-8' x2='-16' y2='-48' stroke='#9fb4d8' stroke-width='4' stroke-linecap='round'/>
    <line x1='8' y1='-8' x2='20' y2='-46' stroke='#9fb4d8' stroke-width='4' stroke-linecap='round'/>
    <line x1='22' y1='-4' x2='52' y2='-30' stroke='#9fb4d8' stroke-width='4' stroke-linecap='round'/>
  </g>
</g>`);

// 3. Left half: Interior home (slate blue-gray wall, wood dado, warm bulb glow, janala window)
svgParts.push(`<rect x='0' y='0' width='960' height='860' fill='url(#wallRoom)'/>`);
svgParts.push(`<rect x='0' y='668' width='960' height='192' fill='#3b2d26'/>`);
svgParts.push(`<rect x='0' y='860' width='960' height='220' fill='#2c201b'/>`);

// Doorway warm light spilling slightly onto the threshold
svgParts.push(`<g id='door_light'><circle cx='980' cy='600' r='260' fill='url(#doorGlow)'/></g>`);
// Doorway frame
svgParts.push(`<rect x='940' y='288' width='22' height='572' rx='4' fill='#4a3428'/>`);
svgParts.push(`<rect x='932' y='280' width='156' height='18' rx='4' fill='#4a3428'/>`);

// Hanging lamp & flickering warm glow
svgParts.push(`<g id='lamp_glow'><circle cx='510' cy='210' r='340' fill='url(#lampGlow)'/></g>`);
svgParts.push(`<rect x='507' y='0' width='6' height='176' fill='#1c2130'/>`);
svgParts.push(`<path d='M482,176 L538,176 L552,202 L468,202 Z' fill='#2b3142'/>`);
svgParts.push(`<circle cx='510' cy='208' r='16' fill='#f3dfb0'/>`);

// Wooden-grilled window (janala) with monsoon sky & rain inside
svgParts.push(`<rect x='116' y='196' width='338' height='368' rx='10' fill='#4a3428'/>`);
svgParts.push(`<g clip-path='url(#winClip)'>
  <rect x='130' y='210' width='310' height='340' fill='url(#skyMonsoon)'/>
  <path d='M130,470 L215,430 L315,455 L440,418 L440,550 L130,550 Z' fill='#182030'/>
  <g id='rain_win'>${rainLines(126, 320, 26, 460, 26, '#9fb4d8', '0.35')}</g>
</g>`);
svgParts.push(`<rect x='190' y='210' width='8' height='340' fill='#4a3428'/>
  <rect x='252' y='210' width='8' height='340' fill='#4a3428'/>
  <rect x='314' y='210' width='8' height='340' fill='#4a3428'/>
  <rect x='376' y='210' width='8' height='340' fill='#4a3428'/>
  <rect x='130' y='376' width='310' height='10' fill='#4a3428'/>
  <rect x='106' y='546' width='358' height='22' rx='6' fill='#5c4031'/>`);

// Interior floor shadows
svgParts.push(`<ellipse cx='526' cy='862' rx='185' ry='14' fill='#000000' opacity='0.28'/>`);
svgParts.push(`<ellipse cx='768' cy='862' rx='54' ry='10' fill='#000000' opacity='0.28'/>`);

// 4. Characters inside (Mitu & Dadu)
// Mitu (mustard-ochre saree, deep maroon border, low bun, red bindi, rounded flat vector — no black outline)
svgParts.push(`<g id='mitu_in_wrap'>
  <g id='mitu_in_breath'>
    <ellipse cx='408' cy='860' rx='46' ry='10' fill='#000000' opacity='0.3'/>
    <rect x='374' y='674' width='68' height='176' rx='22' fill='#c79634'/>
    <rect x='374' y='818' width='68' height='26' rx='6' fill='#5e212b'/>
    <rect x='376' y='604' width='64' height='80' rx='22' fill='#5e212b'/>
    <path d='M374,690 L432,608 L442,622 L386,706 Z' fill='#d6a43e'/>
    <rect x='398' y='586' width='20' height='24' rx='8' fill='#d9a98c'/>
    <circle cx='376' cy='568' r='16' fill='#1c181a'/>
    <circle cx='408' cy='558' r='30' fill='#d9a98c'/>
    <path d='M378,554 C378,524 438,524 438,554 C422,538 394,538 378,554 Z' fill='#1c181a'/>
    <circle cx='418' cy='548' r='3.5' fill='#b8323e'/>
    <g id='mitu_eyes_in'>
      <circle cx='406' cy='560' r='4.5' fill='#f5f2eb'/><circle cx='407.5' cy='560' r='2.3' fill='#1c181a'/>
      <circle cx='424' cy='560' r='4.5' fill='#f5f2eb'/><circle cx='425.5' cy='560' r='2.3' fill='#1c181a'/>
    </g>
    <path d='M409,572 Q415,577 421,572' stroke='#5e212b' stroke-width='2.6' fill='none' stroke-linecap='round'/>
    <g id='mitu_arm_in'>
      <rect x='424' y='620' width='62' height='18' rx='9' fill='#d9a98c'/>
      <g id='napkin_in'><rect x='474' y='626' width='22' height='28' rx='4' fill='#ece6d8'/></g>
    </g>
  </g>
</g>`);

// Dadu's wooden chair + Dadu seated inside (white panjabi, blue-checkered lungi, wire glasses, white beard, clay cup)
svgParts.push(`<rect x='806' y='628' width='14' height='232' rx='5' fill='#4a3428'/>
  <rect x='726' y='746' width='90' height='16' rx='4' fill='#5c4031'/>
  <rect x='732' y='762' width='12' height='98' rx='4' fill='#4a3428'/>`);

svgParts.push(`<g id='dadu_in_wrap'>
  <g id='dadu_in_breath'>
    <path d='M734,740 L798,740 L798,772 L750,772 L746,852 L720,852 Z' fill='url(#lungiCheck)'/>
    <rect x='738' y='608' width='64' height='142' rx='24' fill='#e6e1d5'/>
    <circle cx='758' cy='568' r='28' fill='#d9a98c'/>
    <path d='M732,562 C734,536 786,536 786,562 Z' fill='#dcd9d0'/>
    <path d='M734,574 C736,600 768,602 778,574 Z' fill='#ebe8e1'/>
    <circle cx='748' cy='566' r='7.5' fill='none' stroke='#3d3a36' stroke-width='2.2'/>
    <circle cx='764' cy='566' r='7.5' fill='none' stroke='#3d3a36' stroke-width='2.2'/>
    <circle cx='748' cy='566' r='2.5' fill='#1c181a'/>
    <circle cx='764' cy='566' r='2.5' fill='#1c181a'/>
    <rect x='702' y='636' width='52' height='18' rx='9' fill='#e6e1d5'/>
    <rect x='692' y='618' width='16' height='24' rx='3' fill='#9e5838'/>
  </g>
</g>`);

// Wooden dining table & steaming steel plate of fried hilsa (The Token!)
svgParts.push(`<rect x='362' y='692' width='328' height='22' rx='6' fill='#5c4031'/>
  <rect x='388' y='714' width='16' height='146' rx='4' fill='#4a3428'/>
  <rect x='648' y='714' width='16' height='146' rx='4' fill='#4a3428'/>`);

svgParts.push(`<g id='plate_drop'>
  <ellipse cx='526' cy='690' rx='56' ry='11' fill='#8e9aa6'/>
  <ellipse cx='526' cy='687' rx='44' ry='7' fill='#c8d0d8'/>
  <ellipse cx='544' cy='682' rx='22' ry='10' fill='#cf8734'/>
  <ellipse cx='544' cy='680' rx='14' ry='5' fill='#e8b658'/>
  <g id='stolen_slice'>
    <ellipse cx='508' cy='681' rx='23' ry='10.5' fill='#cf8734'/>
    <ellipse cx='508' cy='679' rx='15' ry='5.5' fill='#e8b658'/>
  </g>
  <g id='steam_grp'>
    <path d='M512,664 Q504,648 512,632' stroke='#f3dfb0' stroke-width='3' fill='none' stroke-linecap='round' opacity='0.5'/>
    <path d='M534,660 Q542,642 534,624' stroke='#f3dfb0' stroke-width='3' fill='none' stroke-linecap='round' opacity='0.45'/>
  </g>
</g>`);

// Steel spoon (rattles across the table!)
svgParts.push(`<g id='spoon_rattle'>
  <rect x='580' y='684' width='32' height='5' rx='2.5' fill='#bcc6cf'/>
  <ellipse cx='618' cy='686.5' rx='9' ry='5' fill='#dce2e8'/>
</g>`);

// 5. Mitu & Dadu stepping onto the doorway threshold at the ending!
svgParts.push(`<g id='threshold_pair'>
  <g transform='translate(972 860) scale(0.86)'>
    <rect x='-28' y='-172' width='56' height='152' rx='18' fill='#c79634'/>
    <rect x='-28' y='-42' width='56' height='22' rx='5' fill='#5e212b'/>
    <rect x='-26' y='-226' width='52' height='66' rx='18' fill='#5e212b'/>
    <circle cx='-24' cy='-256' r='13' fill='#1c181a'/>
    <circle cx='0' cy='-264' r='24' fill='#d9a98c'/>
    <path d='M-24,-268 C-24,-294 24,-294 24,-268 Z' fill='#1c181a'/>
    <circle cx='8' cy='-272' r='3' fill='#b8323e'/>
    <path d='M-4,-252 Q4,-243 12,-252' stroke='#5e212b' stroke-width='2.5' fill='none' stroke-linecap='round'/>
  </g>
  <g transform='translate(1038 860) scale(0.86)'>
    <rect x='-26' y='-142' width='52' height='122' rx='10' fill='url(#lungiCheck)'/>
    <rect x='-28' y='-238' width='56' height='118' rx='20' fill='#e6e1d5'/>
    <circle cx='2' cy='-266' r='23' fill='#d9a98c'/>
    <path d='M-20,-272 C-18,-292 22,-292 24,-272 Z' fill='#dcd9d0'/>
    <path d='M-18,-258 C-16,-238 14,-238 18,-258 Z' fill='#ebe8e1'/>
    <circle cx='22' cy='-172' r='7' fill='#9e5838'/>
  </g>
</g>`);

// 6. Rafi in the narrow goli (olive-green shirt, dark trousers, open black umbrella, articulated legs!)
svgParts.push(`<g transform='translate(1430 858)'>
  <g id='rafi_x'>
    <g id='rafi_tilt'>
      <ellipse cx='0' cy='2' rx='46' ry='9' fill='#000000' opacity='0.3'/>
      <g id='rafi_leg_back'><rect x='-10' y='-116' width='20' height='114' rx='10' fill='#1d222b'/></g>
      <g id='rafi_leg_front'><rect x='-10' y='-116' width='20' height='114' rx='10' fill='#282f3b'/></g>
      <rect x='-28' y='-234' width='56' height='126' rx='20' fill='#4a5d3e'/>
      <circle cx='0' cy='-264' r='27' fill='#d9a98c'/>
      <path d='M-27,-268 C-27,-298 27,-298 27,-268 C14,-282 -14,-282 -27,-268 Z' fill='#1a1a22'/>
      <circle cx='-9' cy='-262' r='3.5' fill='#f5f2eb'/><circle cx='-10' cy='-262' r='1.8' fill='#1a1a22'/>
      <circle cx='8' cy='-262' r='3.5' fill='#f5f2eb'/><circle cx='7' cy='-262' r='1.8' fill='#1a1a22'/>
      <g id='rafi_umb_arm'>
        <rect x='14' y='-226' width='18' height='62' rx='9' fill='#4a5d3e'/>
        <line x1='24' y1='-180' x2='24' y2='-358' stroke='#161a24' stroke-width='5' stroke-linecap='round'/>
        <path d='M-56,-316 C-46,-372 46,-372 104,-316 Q64,-328 24,-316 Q-16,-328 -56,-316 Z' fill='#181c24'/>
      </g>
      <g id='rafi_arm_front'><rect x='-22' y='-220' width='18' height='68' rx='9' fill='#d9a98c'/></g>
    </g>
  </g>
</g>`);

// 7. Bhutu the ginger-and-white deshi street cat (notched left ear, ringed tail!)
// Placed at window sill (282, 546) using nested x / y / body groups for exact parabolic arcs!
svgParts.push(`<g transform='translate(282 546)'>
  <g id='bhutu_x'>
    <g id='bhutu_y'>
      <g id='bhutu_body'>
        <g id='bhutu_tail'>
          <path d='M-22,-18 C-40,-30 -44,-54 -26,-64' stroke='#c97338' stroke-width='8' fill='none' stroke-linecap='round'/>
          <line x1='-35' y1='-32' x2='-29' y2='-37' stroke='#6e3614' stroke-width='4' stroke-linecap='round'/>
          <line x1='-38' y1='-47' x2='-30' y2='-48' stroke='#6e3614' stroke-width='4' stroke-linecap='round'/>
        </g>
        <rect x='-24' y='-36' width='48' height='26' rx='13' fill='#c97338'/>
        <ellipse cx='4' cy='-16' rx='16' ry='7' fill='#e8e0d5'/>
        <rect x='-18' y='-14' width='8' height='16' rx='4' fill='#c97338'/>
        <rect x='10' y='-14' width='8' height='16' rx='4' fill='#e8e0d5'/>
        <circle cx='22' cy='-36' r='16' fill='#c97338'/>
        <ellipse cx='28' cy='-31' rx='9' ry='7' fill='#e8e0d5'/>
        <polygon points='28,-48 34,-62 38,-44' fill='#c97338'/>
        <polygon points='10,-46 13,-61 18,-53 21,-57 24,-46' fill='#c97338'/>
        <circle cx='18' cy='-38' r='3' fill='#f5d96e'/><circle cx='18.5' cy='-38' r='1.5' fill='#1c181a'/>
        <circle cx='28' cy='-38' r='3' fill='#f5d96e'/><circle cx='28.5' cy='-38' r='1.5' fill='#1c181a'/>
        <g id='cat_fish'>
          <ellipse cx='42' cy='-28' rx='16' ry='7.5' fill='#cf8734'/>
          <ellipse cx='42' cy='-29.5' rx='10' ry='3.5' fill='#e8b658'/>
        </g>
      </g>
    </g>
  </g>
</g>`);

// Build animation tracks (declarative keyframe tracks per references/format.md)
const bhutuYKeys = [
  { t: 0, y: 0 },
  { t: 4.0, y: 0 },
  ...arcKeys(4.0, 4.75, 110, 6).map((k) => ({ t: k.t, y: r(k.y + 135 * ((k.t - 4.0) / 0.75)) })),
  ...arcKeys(4.75, 5.9, 65, 5).map((k) => ({ t: k.t, y: r(135 + k.y + 175 * ((k.t - 4.75) / 1.15)) })),
  { t: 9.8, y: 310 },
  ...arcKeys(9.8, 11.1, 165, 6).map((k) => ({ t: k.t, y: r(310 + k.y - 214 * ((k.t - 9.8) / 1.3)) })),
  { t: 15.0, y: 96 },
];

const scene = {
  version: 1,
  duration: 15,
  background: "#12151f",
  grain: true,
  vignette: true,
  svg: svgParts.join(""),
  tracks: [
    // Ambient rain loops
    { target: "rain_win", easing: "linear", repeatUntil: 15, keyframes: [{ t: 0, y: 0 }, { t: 1.0, y: 260 }] },
    { target: "rain_alley", easing: "linear", repeatUntil: 15, keyframes: [{ t: 0, y: 0 }, { t: 1.2, y: 360 }] },
    // Ambient warm lamp & doorway glow flicker (desenho2d signature)
    { target: "lamp_glow", easing: "linear", repeatUntil: 15, keyframes: [{ t: 0, opacity: 1 }, { t: 0.4, opacity: 0.86 }, { t: 0.8, opacity: 1 }] },
    { target: "door_light", easing: "linear", repeatUntil: 15, keyframes: [{ t: 0, opacity: 0.92 }, { t: 0.6, opacity: 0.76 }, { t: 1.2, opacity: 0.92 }] },
    // Steam gently rising from fried hilsa
    { target: "steam_grp", easing: "linear", repeatUntil: 15, keyframes: [{ t: 0, y: 0, opacity: 0.6 }, { t: 1.4, y: -26, opacity: 0.08 }] },
    // Puddle ripple loop
    { target: "ripple", origin: [0, -1], easing: "ease-out", repeatUntil: 15, keyframes: [{ t: 0, scale: 0.5, opacity: 0.75 }, { t: 1.5, scale: 2.2, opacity: 0 }] },
    // Puddle splash on Rafi's skid
    { target: "splash", origin: [0, 0], easing: "ease-out", keyframes: [{ t: 0, opacity: 0, scale: 0.4 }, { t: 9.69, opacity: 0, scale: 0.4 }, { t: 9.75, opacity: 1, scale: 0.7 }, { t: 10.35, opacity: 0, scale: 1.4 }] },
    // Plate placed on table
    { target: "plate_drop", easing: "ease-in-out", keyframes: [{ t: 0, y: -48 }, { t: 1.5, y: 0 }] },
    // Stolen hilsa slice vanishes from plate and appears in Bhutu's mouth
    { target: "stolen_slice", easing: "linear", keyframes: [{ t: 0, opacity: 1 }, { t: 4.74, opacity: 1 }, { t: 4.75, opacity: 0 }] },
    { target: "cat_fish", easing: "linear", keyframes: [{ t: 0, opacity: 0 }, { t: 4.74, opacity: 0 }, { t: 4.75, opacity: 1 }] },
    // Steel spoon rattles across the table
    { target: "spoon_rattle", origin: [596, 686], easing: "ease-out", keyframes: [{ t: 0, x: 0, y: 0, rotate: 0 }, { t: 4.75, x: 0, y: 0, rotate: 0 }, { t: 5.05, x: 34, y: -26, rotate: 180 }, { t: 5.4, x: 64, y: 0, rotate: 360 }] },
    // Mitu & Dadu ambient breathing + turn + disappear inside when stepping to threshold
    { target: "mitu_in_breath", origin: [408, 860], easing: "ease-in-out", repeatUntil: 15, keyframes: [{ t: 0, scaleY: 1 }, { t: 1.5, scaleY: 1.016 }, { t: 3.0, scaleY: 1 }] },
    { target: "dadu_in_breath", origin: [768, 860], easing: "ease-in-out", repeatUntil: 15, keyframes: [{ t: 0, scaleY: 1 }, { t: 1.7, scaleY: 1.014 }, { t: 3.4, scaleY: 1 }] },
    { target: "mitu_eyes_in", origin: [415, 560], easing: "linear", repeatUntil: 15, keyframes: [{ t: 0, scaleY: 1 }, { t: 3.2, scaleY: 1 }, { t: 3.28, scaleY: 0.1 }, { t: 3.36, scaleY: 1 }] },
    { target: "mitu_arm_in", origin: [426, 629], easing: "ease-in-out", keyframes: [{ t: 0, rotate: 22 }, { t: 3.1, rotate: 22 }, { t: 3.7, rotate: 0 }, { t: 4.85, rotate: 0 }, { t: 5.15, rotate: -48 }] },
    { target: "napkin_in", easing: "linear", keyframes: [{ t: 0, opacity: 0 }, { t: 3.2, opacity: 0 }, { t: 3.6, opacity: 1 }, { t: 4.9, opacity: 1 }, { t: 5.1, opacity: 0 }] },
    { target: "mitu_in_wrap", easing: "linear", keyframes: [{ t: 0, opacity: 1 }, { t: 11.15, opacity: 1 }, { t: 11.2, opacity: 0 }] },
    { target: "dadu_in_wrap", easing: "linear", keyframes: [{ t: 0, opacity: 1 }, { t: 11.15, opacity: 1 }, { t: 11.2, opacity: 0 }] },
    { target: "threshold_pair", easing: "ease-out", keyframes: [{ t: 0, opacity: 0, y: 18 }, { t: 11.15, opacity: 0, y: 18 }, { t: 11.7, opacity: 1, y: 0 }] },
    // Bhutu tail wag + horizontal run + parabolic vertical arcs + crouch/stretch!
    { target: "bhutu_tail", origin: [-22, -18], easing: "ease-in-out", repeatUntil: 15, keyframes: [{ t: 0, rotate: -10 }, { t: 0.65, rotate: 12 }, { t: 1.3, rotate: -10 }] },
    { target: "bhutu_x", easing: "linear", keyframes: [{ t: 0, x: 0 }, { t: 4.0, x: 0 }, { t: 4.75, x: 222 }, { t: 5.9, x: 420 }, { t: 9.8, x: 1060 }, { t: 11.1, x: 1365 }, { t: 15.0, x: 1365 }] },
    { target: "bhutu_y", easing: "linear", keyframes: bhutuYKeys },
    { target: "bhutu_body", origin: [0, 0], easing: "ease-in-out", keyframes: [{ t: 0, scaleY: 1, scaleX: 1 }, { t: 3.6, scaleY: 1, scaleX: 1 }, { t: 3.95, scaleY: 0.84, scaleX: 1.1 }, { t: 4.35, scaleY: 1.12, scaleX: 0.94 }, { t: 4.75, scaleY: 0.88, scaleX: 1.08 }, { t: 5.1, scaleY: 1, scaleX: 1 }] },
    // Rafi walking in, swinging legs, dropping umbrella, lunging, skidding, grinning!
    { target: "rafi_x", easing: "ease-out", keyframes: [{ t: 0, x: 120 }, { t: 5.8, x: 120 }, { t: 8.6, x: -130 }, { t: 9.7, x: -195 }, { t: 10.4, x: -222 }] },
    { target: "rafi_leg_front", origin: [0, -116], easing: "ease-in-out", repeatUntil: 10.4, keyframes: [{ t: 0, rotate: 0 }, { t: 0.25, rotate: 24 }, { t: 0.5, rotate: 0 }, { t: 0.75, rotate: -24 }, { t: 1.0, rotate: 0 }] },
    { target: "rafi_leg_back", origin: [0, -116], easing: "ease-in-out", repeatUntil: 10.4, keyframes: [{ t: 0, rotate: 0 }, { t: 0.25, rotate: -24 }, { t: 0.5, rotate: 0 }, { t: 0.75, rotate: 24 }, { t: 1.0, rotate: 0 }] },
    { target: "rafi_tilt", origin: [0, 0], easing: "ease-in-out", keyframes: [{ t: 0, rotate: 0 }, { t: 8.8, rotate: 0 }, { t: 9.4, rotate: -10 }, { t: 9.75, rotate: 11 }, { t: 10.8, rotate: 0 }] },
    { target: "rafi_umb_arm", origin: [24, -220], easing: "ease-in-out", keyframes: [{ t: 0, rotate: 0 }, { t: 8.6, rotate: 0 }, { t: 9.2, rotate: 46 }] },
    { target: "rafi_arm_front", origin: [-14, -212], easing: "ease-in-out", keyframes: [{ t: 0, rotate: 0 }, { t: 8.8, rotate: 0 }, { t: 9.5, rotate: 52 }, { t: 10.2, rotate: 82 }, { t: 11.4, rotate: 12 }] },
  ],
  sons: [
    { t: 4.75, som: "whoosh", volume: 0.8 },
    { t: 5.05, som: "clique", volume: 0.65 },
    { t: 9.75, som: "carimbo", volume: 0.75 },
    { t: 11.2, som: "brilho", volume: 0.6 },
  ],
};

writeFileSync("scene.json", JSON.stringify(scene, null, 2));
console.log("Wrote scene.json — bytes:", JSON.stringify(scene).length, "tracks:", scene.tracks.length);
