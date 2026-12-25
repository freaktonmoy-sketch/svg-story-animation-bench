// "The Hilsa Heist" — line-art-animation skill (15s, 16:9 1920x1080, pure SVG + TypeScript).
// Uses lib/ink.ts (wobbly fountain-pen filter, open double-stroke limbs, paper fills, spot colour)
// and lib/gait.ts (solved planted-foot walking cycle for Rafi).
// Aesthetic: One thin wobbly ink line on warm cream paper, architectural straight-on cutaway elevation,
// faceless economical figures, muted spot-colour accents. No voiceover (skill has no VO system).

import { el, pen, shape, blot, paint, limb, solid, shoe, place, inkDefs, run, f, pt, type Vec } from '../lib/ink.ts';
import { gait } from '../lib/gait.ts';

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const smooth = (t: number) => t * t * (3 - 2 * t);
const ramp = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));
const eout = (t: number) => 1 - Math.pow(1 - t, 3);
const eio = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const svg = document.getElementById('scene') as unknown as SVGSVGElement;
const capEl = document.getElementById('cap') as HTMLDivElement;

const { defs, filter } = inkDefs(svg, 'ink');
const INK = '#1c1c1c';
const PAPER = '#f7f3e9';
const PEN_SCENE = 2.0;

// ---------- Subtle Paper Grain & Warm Interior Bulb Glow ----------
const bulbGlow = el('radialGradient', { id: 'bulbGlow', cx: '50%', cy: '50%', r: '50%' }, defs);
el('stop', { offset: '0%', 'stop-color': '#f5d47a', 'stop-opacity': '0.32' }, bulbGlow);
el('stop', { offset: '60%', 'stop-color': '#ebd08a', 'stop-opacity': '0.09' }, bulbGlow);
el('stop', { offset: '100%', 'stop-color': '#f7f3e9', 'stop-opacity': '0' }, bulbGlow);

const rainSky = el('linearGradient', { id: 'rainSky', x1: '0', y1: '0', x2: '0', y2: '1' }, defs);
el('stop', { offset: '0%', 'stop-color': '#d7dfe2' }, rainSky);
el('stop', { offset: '100%', 'stop-color': '#edeae1' }, rainSky);

// Blue-checkered lungi ink pattern
const lungiPat = el('pattern', { id: 'lungi', width: 10, height: 10, patternUnits: 'userSpaceOnUse' }, defs);
el('rect', { width: 10, height: 10, fill: '#3d6694' }, lungiPat);
el('rect', { width: 10, height: 2.2, fill: '#26456b' }, lungiPat);
el('rect', { width: 2.2, height: 10, fill: '#26456b' }, lungiPat);
el('rect', { x: 4.5, y: 4.5, width: 1.4, height: 5.5, fill: '#8db5e0', opacity: 0.7 }, lungiPat);
el('rect', { x: 4.5, y: 4.5, width: 5.5, height: 1.4, fill: '#8db5e0', opacity: 0.7 }, lungiPat);

// Subtle background paper wash
el('rect', { width: 1920, height: 1080, fill: PAPER }, svg);
const world = el('g', { filter }, svg);

// Delicate archival double-border frame
el('rect', { x: 44, y: 28, width: 1832, height: 970, fill: 'none', stroke: INK, 'stroke-width': 1.6, opacity: 0.35 }, world);
el('rect', { x: 52, y: 36, width: 1816, height: 954, fill: 'none', stroke: INK, 'stroke-width': 0.9, opacity: 0.25 }, world);

// =========================================================================
// ARCHITECTURAL CUTAWAY ELEVATION (Left: Interior Home | Right: Brick Goli)
// =========================================================================
const GROUND_Y = 856;

// --- EXTERIOR RAIN SKY (Right half: x=960..1868) ---
el('rect', { x: 960, y: 110, width: 908, height: GROUND_Y - 110, fill: 'url(#rainSky)', opacity: 0.8 }, world);

// Distant old-Dhaka rooftops drawn in fine architectural ink
const skyline = pen(world, 1.3);
skyline.setAttribute('d', 'M 960 560 L 1090 560 L 1090 420 L 1220 420 L 1220 480 L 1350 480 L 1350 400 L 1520 400 L 1520 490 L 1660 490 L 1660 440 L 1800 440 L 1800 520 L 1868 520');
skyline.setAttribute('opacity', '0.55');

// Delicate rooftop parapet & overhead utility wire in fine ink
const wire = pen(world, 1.0);
wire.setAttribute('d', 'M 960 210 Q 1400 285 1868 205');
wire.setAttribute('opacity', '0.45');

// --- INTERIOR HOME (Left half: x=52..960) ---
el('rect', { x: 52, y: 110, width: 908, height: GROUND_Y - 110, fill: '#f5efe2' }, world);
// Warm bulb glow circle
el('circle', { cx: 520, cy: 230, r: 340, fill: 'url(#bulbGlow)' }, world);
// Hanging bulb in ink
pen(world, 1.6).setAttribute('d', 'M 520 110 L 520 205');
const shade = shape(world, 1.8);
shade.setAttribute('d', 'M 498 205 L 542 205 L 552 224 L 488 224 Z');
el('circle', { cx: 520, cy: 232, r: 8, fill: '#f7de8d', stroke: INK, 'stroke-width': 1.4 }, world);

// Interior wainscoting line
pen(world, 1.3).setAttribute('d', 'M 52 670 L 960 670');
pen(world, 0.8).setAttribute('d', 'M 52 680 L 960 680');

// Architectural wooden-grilled window (janala)
const winG = el('g', {}, world);
el('rect', { x: 145, y: 240, width: 290, height: 320, fill: 'url(#rainSky)', stroke: INK, 'stroke-width': 2.4 }, winG);
el('rect', { x: 135, y: 230, width: 310, height: 340, fill: 'none', stroke: INK, 'stroke-width': 1.8 }, winG);
// Distant roof silhouette inside window
pen(winG, 1.1).setAttribute('d', 'M 145 480 L 220 445 L 310 468 L 435 435');
// Vertical wooden grills
for (let i = 1; i <= 4; i++) {
  pen(winG, 1.8).setAttribute('d', `M ${145 + i * 58} 240 L ${145 + i * 58} 560`);
}
pen(winG, 1.8).setAttribute('d', 'M 145 396 L 435 396');
// Window sill (Bhutu's perch)
el('rect', { x: 120, y: 558, width: 340, height: 18, fill: PAPER, stroke: INK, 'stroke-width': 2.2 }, winG);

// Rain streaks visible inside the window
const winRain = Array.from({ length: 18 }, (_, i) => {
  const rx = 158 + ((i * 39) % 268);
  const ry0 = (i * 57) % 300;
  const line = pen(winG, 1.0);
  line.setAttribute('opacity', '0.45');
  return { rx, ry0, len: 18 + (i % 3) * 8, line };
});

// Wooden dividing wall + OPEN DOORWAY (x=940..1085)
el('rect', { x: 944, y: 110, width: 28, height: 225, fill: '#b56c57', stroke: INK, 'stroke-width': 2.2 }, world);
// Door frame top & jamb
pen(world, 2.8).setAttribute('d', 'M 944 335 L 944 856');
pen(world, 2.2).setAttribute('d', 'M 932 325 L 1094 325 L 1094 856');
// Brick elevation column on exterior right of doorway
const houseBrick = el('g', {}, world);
el('rect', { x: 972, y: 110, width: 122, height: 215, fill: '#c97e68', opacity: 0.45, stroke: INK, 'stroke-width': 1.6 }, houseBrick);
for (let r = 0; r < 6; r++) {
  const y = 130 + r * 32;
  pen(houseBrick, 0.9).setAttribute('d', `M 972 ${y} L 1094 ${y}`);
  const off = (r % 2) * 28;
  for (let x = 972 + off; x < 1094; x += 56) {
    pen(houseBrick, 0.9).setAttribute('d', `M ${x} ${y} L ${x} ${y + 32}`);
  }
}

// Interior ground floor & exterior wet brick goli floor
pen(world, 2.8).setAttribute('d', `M 52 ${GROUND_Y} L 1868 ${GROUND_Y}`);
// Subtle floor hatching ticks in the wet brick goli
for (let x = 1000; x < 1840; x += 48) {
  const tick = pen(world, 0.9);
  tick.setAttribute('d', `M ${x} ${GROUND_Y + 14 + (x % 3) * 8} L ${x + 22} ${GROUND_Y + 14 + (x % 3) * 8}`);
  tick.setAttribute('opacity', '0.35');
}

// --- INTERIOR PROPS: Wooden Dining Table & Dadu's Chair ---
const tblG = el('g', {}, world);
el('rect', { x: 375, y: 695, width: 320, height: 18, fill: '#e6d8c3', stroke: INK, 'stroke-width': 2.2 }, tblG);
pen(tblG, 2.2).setAttribute('d', 'M 398 713 L 398 856');
pen(tblG, 2.2).setAttribute('d', 'M 672 713 L 672 856');
// Subtle wood grain line
pen(tblG, 0.9).setAttribute('d', 'M 405 704 Q 535 702 665 705');

// Dadu's wooden chair
const chairG = el('g', {}, world);
pen(chairG, 2.4).setAttribute('d', 'M 812 630 L 812 856');
pen(chairG, 2.4).setAttribute('d', 'M 730 755 L 812 755');
pen(chairG, 2.2).setAttribute('d', 'M 736 755 L 736 856');

// --- STEAMLING STEEL PLATE OF FRIED HILSA (The Token!) ---
const plateG = el('g', {}, world);
el('ellipse', { cx: 0, cy: 5, rx: 52, ry: 10, fill: '#dde2e5', stroke: INK, 'stroke-width': 2.0 }, plateG);
el('ellipse', { cx: 0, cy: 2, rx: 42, ry: 6, fill: 'none', stroke: INK, 'stroke-width': 1.0 }, plateG);

const drawHilsaSlice = (parent: Element, x: number, y: number, s = 1, rot = 0) => {
  const g = el('g', { transform: `translate(${x} ${y}) rotate(${rot}) scale(${s})` }, parent);
  el('ellipse', { cx: 0, cy: 0, rx: 22, ry: 10.5, fill: '#cf8836', stroke: INK, 'stroke-width': 1.8 }, g);
  el('ellipse', { cx: -1, cy: -1.5, rx: 14, ry: 5.5, fill: '#e8b658', opacity: 0.75 }, g);
  el('ellipse', { cx: -4, cy: 0, rx: 6, ry: 3.2, fill: 'none', stroke: INK, 'stroke-width': 1.2 }, g);
  el('circle', { cx: -4, cy: 0, r: 1.4, fill: PAPER }, g);
  return g;
};
drawHilsaSlice(plateG, 16, -2, 0.9, 6);
const stolenOnPlate = drawHilsaSlice(plateG, -18, -3, 0.92, -8);

// Animated delicate ink steam curls above hilsa
const steamLines = [0, 1, 2].map(() => pen(plateG, 1.3));

// Steel Spoon (rattles across the table when Bhutu snatches!)
const spoonG = el('g', {}, world);
pen(spoonG, 2.2).setAttribute('d', 'M -20 0 L 10 0');
el('ellipse', { cx: 16, cy: 0, rx: 8, ry: 4.5, fill: '#e6eaed', stroke: INK, 'stroke-width': 1.6 }, spoonG);

// --- EXTERIOR PROPS: Colorful Rickshaw Hood, Puddle, Low Red-Brick Boundary Wall ---
// Vintage Bangladeshi Rickshaw Hood resting quietly in the goli background (muted ink-wash accents!)
const rickG = el('g', { transform: 'translate(1415 802) scale(0.95)' }, world);
[-54, 54].forEach((wx) => {
  el('circle', { cx: wx, cy: 0, r: 44, fill: 'none', stroke: INK, 'stroke-width': 3.2 }, rickG);
  el('circle', { cx: wx, cy: 0, r: 38, fill: 'none', stroke: INK, 'stroke-width': 1.0 }, rickG);
  for (let a = 0; a < 180; a += 30) {
    const r = (a * Math.PI) / 180;
    pen(rickG, 0.8).setAttribute('d', `M ${wx - Math.cos(r) * 38} ${-Math.sin(r) * 38} L ${wx + Math.cos(r) * 38} ${Math.sin(r) * 38}`);
  }
  el('circle', { cx: wx, cy: 0, r: 5, fill: PAPER, stroke: INK, 'stroke-width': 1.6 }, rickG);
});
// Seat box
el('rect', { x: -60, y: -46, width: 120, height: 28, rx: 4, fill: '#b84c45', stroke: INK, 'stroke-width': 2.0 }, rickG);
// Painted turquoise/red/mustard folded hood arch
paint(rickG, '#358c84', 2.2).setAttribute('d', 'M -64 -46 C -70 -142 -36 -184 0 -184 C 36 -184 70 -142 64 -46 Z');
paint(rickG, '#b0423c', 1.6).setAttribute('d', 'M -58 -86 C -54 -138 -28 -166 0 -166 C 28 -166 54 -138 58 -86 Z');
el('circle', { cx: 0, cy: -124, r: 17, fill: '#d9ad3f', stroke: INK, 'stroke-width': 1.5 }, rickG);
el('circle', { cx: 0, cy: -124, r: 7, fill: '#c75c7a', stroke: INK, 'stroke-width': 1.2 }, rickG);
el('circle', { cx: -28, cy: -112, r: 8, fill: '#d9ad3f', stroke: INK, 'stroke-width': 1.2 }, rickG);
el('circle', { cx: 28, cy: -112, r: 8, fill: '#d9ad3f', stroke: INK, 'stroke-width': 1.2 }, rickG);
pen(rickG, 4.5).setAttribute('d', 'M -52 -62 L 52 -62');
const rickStripe = pen(rickG, 2.2);
rickStripe.setAttribute('d', 'M -52 -62 L 52 -62');
rickStripe.setAttribute('stroke', '#e0bc55');

// Rainwater puddle on the wet brick goli
const puddleG = el('g', { transform: 'translate(1245 872)' }, world);
el('ellipse', { cx: 0, cy: 0, rx: 108, ry: 14, fill: '#bfd1d9', opacity: 0.65, stroke: INK, 'stroke-width': 1.4 }, puddleG);
const ripples = [0, 1, 2].map(() => {
  const r = el('ellipse', { cx: 0, cy: -1, rx: 16, ry: 3, fill: 'none', stroke: INK, 'stroke-width': 1.0, opacity: 0.4 }, puddleG);
  return r;
});
// Splash arc lines on Rafi's skid
const splashLines = Array.from({ length: 8 }, () => pen(puddleG, 1.5));

// Low red-brick boundary wall (right side, Bhutu's victorious perch)
const wallG = el('g', {}, world);
el('rect', { x: 1525, y: 658, width: 325, height: GROUND_Y - 658, fill: '#cc856e', opacity: 0.68, stroke: INK, 'stroke-width': 2.2 }, wallG);
for (let r = 0; r < 6; r++) {
  const y = 674 + r * 30;
  pen(wallG, 1.0).setAttribute('d', `M 1525 ${y} L 1850 ${y}`);
  const off = (r % 2) * 26;
  for (let x = 1525 + off; x < 1850; x += 54) {
    pen(wallG, 1.0).setAttribute('d', `M ${x} ${y} L ${x} ${Math.min(GROUND_Y, y + 30)}`);
  }
}
el('rect', { x: 1518, y: 648, width: 339, height: 14, fill: '#e0dbd1', stroke: INK, 'stroke-width': 2.0 }, wallG);

// =========================================================================
// CHARACTERS (Built in figure space with open double-stroke limbs!)
// =========================================================================

// --- MITU: mustard-yellow saree, maroon border, low bun, red bindi ---
function createMitu() {
  const g = el('g', {}, world);
  const backArm = limb(g, 3.6);
  const skirt = paint(g, '#d8a232', 1.4);
  const border = paint(g, '#6e232c', 1.2);
  const blouse = paint(g, '#6e232c', 1.4);
  const anchal = paint(g, '#e0ab3c', 1.3);
  const neck = limb(g, 2.8);
  const head = shape(g, 1.4);
  const hair = blot(g);
  const bun = blot(g);
  const bindi = el('circle', { cx: 42.2, cy: 38.2, r: 0.9, fill: '#bd2634' }, g);
  const frontArm = limb(g, 3.6);
  const napkin = shape(g, 1.1);
  const shockTick = pen(g, 1.2);
  const footL = blot(g), footR = blot(g);

  return {
    draw(x: number, y: number, dir: 1 | -1, s: number, t: number, mode: 'place' | 'napkin' | 'shock' | 'laugh') {
      const bob = mode === 'laugh' ? Math.abs(Math.sin(t * 9)) * 1.4 : Math.sin(t * 2.5) * 0.4;
      place(g, x, y, dir, s);
      // Feet
      shoe(footL, [37.5, 118.4], 0);
      shoe(footR, [42.5, 118.4], 0);
      // Saree column
      skirt.setAttribute('d', `M 33 ${74 - bob} L 47 ${74 - bob} L 50 116 L 31 116 Z`);
      border.setAttribute('d', 'M 31.3 108 L 49.7 108 L 50 116 L 31 116 Z');
      // Blouse torso
      blouse.setAttribute('d', `M 33.5 ${48 - bob} Q 40 ${45 - bob} 46.5 ${48 - bob} L 47 ${74 - bob} L 33 ${74 - bob} Z`);
      // Draped anchal across torso
      anchal.setAttribute('d', `M 33 ${75 - bob} L 46 ${49 - bob} L 47.8 ${52 - bob} L 35.5 ${79 - bob} Z`);
      // Neck & faceless head
      neck.draw([[40, 48 - bob], [40, 43 - bob]], [0.2, 0.2]);
      head.setAttribute('d', `M 40 ${34 - bob} A 4.2 5.1 0 1 1 39.99 ${34 - bob} Z`);
      // Dark hair cap + low bun
      hair.setAttribute('d', `M 35.8 ${39 - bob} C 35.5 ${33 - bob} 43.5 ${32 - bob} 44.3 ${37 - bob} C 41 ${35 - bob} 37.5 ${36.5 - bob} 35.8 ${39 - bob} Z`);
      bun.setAttribute('d', `M 33.6 ${40.5 - bob} A 2.8 2.8 0 1 1 33.59 ${40.5 - bob} Z`);
      bindi.setAttribute('cy', f(38.2 - bob));
      // Arms
      backArm.draw([[35, 51 - bob], [31, 66 - bob], [33, 76 - bob]]);
      if (mode === 'napkin') {
        frontArm.draw([[45, 51 - bob], [55, 58 - bob], [66, 56 - bob]]);
        napkin.setAttribute('d', `M 64 ${55 - bob} L 73 ${57 - bob} L 71 ${67 - bob} L 63 ${64 - bob} Z`);
        shockTick.setAttribute('d', '');
      } else if (mode === 'shock') {
        frontArm.draw([[45, 51 - bob], [53, 44 - bob], [48, 39 - bob]]);
        napkin.setAttribute('d', '');
        shockTick.setAttribute('d', `M 48 ${28 - bob} L 52 ${22 - bob} M 52 ${31 - bob} L 58 ${28 - bob}`);
      } else if (mode === 'laugh') {
        frontArm.draw([[45, 51 - bob], [53, 56 - bob], [60, 50 - bob]]);
        napkin.setAttribute('d', '');
        shockTick.setAttribute('d', `M 47 ${29 - bob} Q 50 ${25 - bob} 53 ${29 - bob}`);
      } else {
        frontArm.draw([[45, 51 - bob], [53, 62 - bob], [62, 68 - bob]]);
        napkin.setAttribute('d', '');
        shockTick.setAttribute('d', '');
      }
    },
  };
}

// --- DADU: stooped 70s grandfather, white panjabi, blue-checkered lungi, wire glasses, white beard, clay cup ---
function createDadu() {
  const g = el('g', {}, world);
  const lungi = paint(g, 'url(#lungi)', 1.4);
  const footL = blot(g), footR = blot(g);
  const panjabi = shape(g, 1.4);
  const neck = limb(g, 2.8);
  const head = shape(g, 1.4);
  const hair = el('path', { fill: '#e8e5de', stroke: INK, 'stroke-width': 1.1 }, g);
  const beard = el('path', { fill: '#faf9f5', stroke: INK, 'stroke-width': 1.1 }, g);
  const glasses = pen(g, 1.0);
  const arm = limb(g, 3.8);
  const cup = paint(g, '#b86842', 1.2);
  const cupSteam = pen(g, 0.9);
  const shockTick = pen(g, 1.2);

  return {
    draw(x: number, y: number, dir: 1 | -1, s: number, t: number, seated: boolean, mode: 'sip' | 'shock' | 'laugh') {
      const bob = mode === 'laugh' ? Math.abs(Math.sin(t * 8.5 + 0.6)) * 1.4 : Math.sin(t * 2.0) * 0.35;
      place(g, x, y, dir, s);
      if (seated) {
        lungi.setAttribute('d', 'M 33 88 L 54 88 L 58 116 L 47 116 L 45 99 L 33 99 Z');
        shoe(footL, [53, 118.2], 0);
        shoe(footR, [57, 118.2], 0);
        panjabi.setAttribute('d', `M 31 ${53 - bob} Q 42 ${50 - bob} 48 ${55 - bob} L 49 ${92 - bob} L 31 ${92 - bob} Z`);
      } else {
        lungi.setAttribute('d', 'M 33 80 L 47 80 L 48 116 L 32 116 Z');
        shoe(footL, [36, 118.4], 0);
        shoe(footR, [44, 118.4], 0);
        panjabi.setAttribute('d', `M 32 ${50 - bob} Q 42 ${47 - bob} 48 ${52 - bob} L 48 ${84 - bob} L 32 ${84 - bob} Z`);
      }
      const hy = (seated ? 39 : 36) - bob;
      neck.draw([[43, hy + 13], [44.5, hy + 9]], [0.2, 0.2]);
      head.setAttribute('d', `M 44 ${hy} A 4.1 4.9 0 1 1 43.99 ${hy} Z`);
      hair.setAttribute('d', `M 40 ${hy + 3} C 39.5 ${hy - 1} 46 ${hy - 2} 48 ${hy + 2} Z`);
      beard.setAttribute('d', `M 42.5 ${hy + 6.5} C 43 ${hy + 12} 47.5 ${hy + 11.5} 48.2 ${hy + 6} Z`);
      glasses.setAttribute('d', `M 44.5 ${hy + 4.4} m -1.8 0 a 1.8 1.8 0 1 0 3.6 0 a 1.8 1.8 0 1 0 -3.6 0 M 40.5 ${hy + 4.2} L 42.7 ${hy + 4.4}`);
      // Arm holding clay cup
      const lift = mode === 'sip' ? Math.sin(t * 2.2) * 1.4 : 0;
      arm.draw([[44, hy + 17], [51, hy + 26 + lift], [58, hy + 22 + lift]]);
      cup.setAttribute('d', `M 57 ${hy + 17 + lift} L 61.5 ${hy + 17 + lift} L 60.8 ${hy + 24 + lift} L 57.7 ${hy + 24 + lift} Z`);
      const st = (t * 0.9) % 1;
      cupSteam.setAttribute('d', `M 59 ${hy + 15 - st * 8} Q 61 ${hy + 11 - st * 8} 58.5 ${hy + 7 - st * 8}`);
      cupSteam.setAttribute('opacity', f(Math.sin(st * Math.PI) * 0.65));
      shockTick.setAttribute('d', mode === 'shock' ? `M 49 ${hy - 5} L 53 ${hy - 11} M 53 ${hy - 2} L 59 ${hy - 5}` : '');
    },
  };
}

// --- BHUTU: scruffy ginger-and-white deshi street cat, notched left ear, ringed tail ---
function createBhutu() {
  const g = el('g', {}, world);
  const tail = pen(g, 3.0);
  const tailRings = pen(g, 1.4);
  const body = shape(g, 1.8);
  const gingerPatch = paint(g, '#cf7538', 0);
  const head = shape(g, 1.7);
  const earR = paint(g, '#cf7538', 1.4);
  const earL = paint(g, '#cf7538', 1.4); // NOTCHED left ear!
  const whiskers = pen(g, 0.9);
  const legs = pen(g, 2.0);
  const fishG = el('g', {}, g);
  drawHilsaSlice(fishG, 0, 0, 0.72, 10);

  return {
    draw(x: number, y: number, dir: 1 | -1, s: number, t: number, mode: 'sit' | 'crouch' | 'leap' | 'run' | 'chew', hasFish: boolean) {
      g.setAttribute('transform', `translate(${f(x)} ${f(y)}) scale(${f(dir * s)} ${f(s)})`);
      const wag = Math.sin(t * (mode === 'run' ? 14 : 4.2)) * 12;
      tail.setAttribute('d', `M -24 -14 C -40 -26 -44 ${-48 + wag * 0.4} -28 ${-58 + wag * 0.3}`);
      tail.setAttribute('stroke', '#cf7538');
      tailRings.setAttribute('d', `M -35 -25 L -30 -30 M -39 -41 L -32 -42 M -33 -54 L -28 -50`);
      if (mode === 'sit' || mode === 'chew') {
        body.setAttribute('d', 'M -20 0 C -22 -24 -10 -38 6 -36 C 20 -34 22 -18 18 0 Z');
        gingerPatch.setAttribute('d', 'M -18 -26 Q -4 -36 10 -26 L 6 -8 Q -6 -10 -18 -14 Z');
        legs.setAttribute('d', 'M 6 -16 L 6 0 M 14 -14 L 14 0');
        const chew = mode === 'chew' ? Math.sin(t * 14) * 1.8 : 0;
        head.setAttribute('d', `M -8 ${-42 + chew} A 14 12 0 1 1 20 ${-42 + chew} A 14 12 0 1 1 -8 ${-42 + chew} Z`);
        earR.setAttribute('d', `M 11 ${-51 + chew} L 18 ${-64 + chew} L 21 ${-48 + chew} Z`);
        // Notched left ear!
        earL.setAttribute('d', `M -6 ${-48 + chew} L -4 ${-63 + chew} L 1 ${-57 + chew} L 4 ${-60 + chew} L 6 ${-51 + chew} Z`);
        whiskers.setAttribute('d', `M 14 ${-38 + chew} L 26 ${-40 + chew} M 14 ${-35 + chew} L 26 ${-34 + chew}`);
        fishG.setAttribute('transform', `translate(22 ${-34 + chew})`);
      } else {
        const str = mode === 'run' ? Math.sin(t * 20) * 11 : 8;
        const cr = mode === 'crouch' ? 6 : 0;
        body.setAttribute('d', `M -28 ${-16 + cr} C -26 -30 22 -30 24 ${-16 + cr} C 22 -4 -26 -4 -28 ${-16 + cr} Z`);
        gingerPatch.setAttribute('d', `M -20 ${-24 + cr} Q -4 -28 14 ${-22 + cr} L 10 ${-13 + cr} Q -6 -12 -18 ${-16 + cr} Z`);
        legs.setAttribute('d', `M -16 ${-8 + cr} L ${-22 - str} 0 M 14 ${-8 + cr} L ${20 + str} 0`);
        head.setAttribute('d', `M 16 ${-24 + cr} A 13 11 0 1 1 42 ${-24 + cr} A 13 11 0 1 1 16 ${-24 + cr} Z`);
        earR.setAttribute('d', `M 34 ${-33 + cr} L 40 ${-45 + cr} L 42 ${-30 + cr} Z`);
        earL.setAttribute('d', `M 18 ${-31 + cr} L 20 ${-44 + cr} L 25 ${-38 + cr} L 28 ${-41 + cr} L 30 ${-33 + cr} Z`);
        whiskers.setAttribute('d', `M 36 ${-20 + cr} L 48 ${-22 + cr} M 36 ${-17 + cr} L 48 ${-16 + cr}`);
        fishG.setAttribute('transform', `translate(44 ${-16 + cr})`);
      }
      fishG.setAttribute('opacity', hasFish ? '1' : '0');
    },
  };
}

// --- RAFI: uses lib/gait.ts solved walk cycle + olive-green shirt + dark trousers + open black umbrella! ---
const rafiWalk = gait({ kind: 'walk', period: 0.95, stride: 22 });
function createRafi() {
  const g = el('g', {}, world);
  const backLeg = solid(limb(g, 4.2, 1.35), '#2f343c');
  const frontLeg = solid(limb(g, 4.2, 1.35), '#252a30');
  const shoeB = blot(g), shoeF = blot(g);
  const shirt = paint(g, '#5a6e47', 1.4);
  const backArm = limb(g, 3.6);
  const neck = limb(g, 2.8);
  const head = shape(g, 1.4);
  const hair = blot(g);
  const umbG = el('g', {}, g);
  pen(umbG, 1.4).setAttribute('d', 'M 0 2 L 0 -36');
  const canopy = blot(umbG);
  canopy.setAttribute('d', 'M -24 -24 C -20 -42 20 -42 24 -24 Q 12 -28 0 -24 Q -12 -28 -24 -24 Z');
  const frontArm = limb(g, 3.6);
  const sweatTick = pen(g, 1.1);

  return {
    draw(x: number, y: number, dir: 1 | -1, s: number, phase: number, go: number, umbDown: number, tilt: number, mode: 'walk' | 'lunge' | 'skid' | 'grin', t: number) {
      g.setAttribute('transform', `translate(${f(x)} ${f(y)}) rotate(${f(tilt)}) scale(${f(dir * s)} ${f(s)}) translate(-40 -120)`);
      const p = rafiWalk.pose(phase, go);
      const [hip, f0, f1] = [p.hip, p.feet[0], p.feet[1]];
      if (mode === 'lunge' || mode === 'skid') {
        const sgn = mode === 'skid' ? -1 : 1;
        backLeg.draw([[40, 74], [32, 96], [28, 118]]);
        frontLeg.draw([[40, 74], [52, 95], [58 + sgn * 4, 116]]);
        shoe(shoeB, [28, 118.4], 0);
        shoe(shoeF, [58 + sgn * 4, 116], -14 * sgn);
      } else {
        backLeg.draw([hip, f1.knee, f1.ankle]);
        frontLeg.draw([hip, f0.knee, f0.ankle]);
        shoe(shoeB, f1.ankle, f1.pitch);
        shoe(shoeF, f0.ankle, f0.pitch);
      }
      const bob = mode === 'walk' ? p.bob : 0;
      shirt.setAttribute('d', `M 33 ${48 + bob} Q 40 ${45 + bob} 47 ${48 + bob} L 47.5 ${76 + bob} L 32.5 ${76 + bob} Z`);
      const hShake = mode === 'grin' ? Math.sin(t * 7) * 1.4 : 0;
      neck.draw([[40, 48 + bob], [40, 42 + bob]], [0.2, 0.2]);
      head.setAttribute('d', `M ${40 + hShake} ${33 + bob} A 4.3 5.1 0 1 1 ${39.99 + hShake} ${33 + bob} Z`);
      hair.setAttribute('d', `M ${35.5 + hShake} ${38 + bob} C ${35 + hShake} ${31 + bob} ${44.5 + hShake} ${31 + bob} ${44.5 + hShake} ${37 + bob} C ${41 + hShake} ${35 + bob} ${37.5 + hShake} ${36 + bob} ${35.5 + hShake} ${38 + bob} Z`);
      // Back arm holds the open black umbrella cleanly outside his shoulder!
      const ux = lerp(47, 30, umbDown);
      const uy = lerp(46 + bob, 68 + bob, umbDown);
      backArm.draw([[35, 51 + bob], [31, 60 + bob], [ux, uy]]);
      umbG.setAttribute('transform', `translate(${f(ux)} ${f(uy)}) rotate(${f(lerp(-8, -58, umbDown))})`);
      // Front reaching arm
      if (mode === 'lunge') {
        frontArm.draw([[45, 51 + bob], [58, 48 + bob], [70, 52 + bob]]);
      } else if (mode === 'skid') {
        frontArm.draw([[45, 51 + bob], [56, 42 + bob], [66, 36 + bob]]);
      } else {
        frontArm.draw([[45, 51 + bob], [49, 64 + bob], [46 + Math.sin(phase * Math.PI * 2) * 5, 76 + bob]]);
      }
      sweatTick.setAttribute('d', mode === 'skid' ? 'M 47 26 L 52 21 M 50 30 L 56 28' : '');
    },
  };
}

// Exterior slanted ink rain streaks
const alleyRain = Array.from({ length: 68 }, (_, i) => {
  const rx = 980 + ((i * 83) % 870);
  const ry0 = (i * 97) % 760;
  const line = pen(world, 1.0);
  line.setAttribute('opacity', '0.32');
  return { rx, ry0, len: 20 + (i % 4) * 9, line };
});

// Instantiate characters
const mitu = createMitu();
const dadu = createDadu();
const bhutu = createBhutu();
const rafi = createRafi();
const mituEnd = createMitu();
const daduEnd = createDadu();

// Captions synced to the 15s editorial story beats
const CAPTIONS: [number, number, string][] = [
  [0.1, 3.6, 'On a humid monsoon afternoon, Mitu serves steaming fried hilsa beside Dadu.'],
  [3.6, 6.4, 'The moment she turns with a napkin—Bhutu vaults onto the table and snatches the fish!'],
  [6.4, 9.2, 'Spoon rattling behind him, the street cat bolts through the open doorway into the goli.'],
  [9.2, 11.9, 'Rafi drops his umbrella and lunges—only to skid slightly on a rainwater puddle.'],
  [11.9, 15.1, 'Atop the low brick wall, Bhutu feasts while Mitu, Dadu, and Rafi laugh at the heist.'],
];

// =========================================================================
// MAIN DETERMINISTIC ANIMATION LOOP (compatible with scripts/capture.ts ?debug)
// =========================================================================
run((t) => {
  // Caption update
  const active = CAPTIONS.find(([a, b]) => t >= a && t < b);
  capEl.textContent = active ? active[2] : '';

  // Rain in window & brick alleyway
  winRain.forEach((r) => {
    const y = 240 + ((r.ry0 + t * 340) % 300);
    r.line.setAttribute('d', `M ${r.rx} ${y} L ${r.rx - 7} ${y + r.len}`);
  });
  alleyRain.forEach((r) => {
    const y = 110 + ((r.ry0 + t * 400) % 730);
    r.line.setAttribute('d', `M ${r.rx} ${y} L ${r.rx - 9} ${y + r.len}`);
  });

  // Puddle ripples
  ripples.forEach((rp, i) => {
    const ph = (t * 0.8 + i * 0.33) % 1;
    rp.setAttribute('rx', f(14 + ph * 46));
    rp.setAttribute('ry', f(2.5 + ph * 6.5));
    rp.setAttribute('opacity', f((1 - ph) * 0.55));
  });

  // Plate placement & steam
  const py = lerp(652, 689, eio(ramp(t, 0.3, 1.8)));
  plateG.setAttribute('transform', `translate(532 ${f(py)})`);
  steamLines.forEach((sl, i) => {
    const ph = (t * 0.75 + i * 0.33) % 1;
    const ox = (i - 1) * 16 + Math.sin(ph * Math.PI * 2 + i) * 5;
    sl.setAttribute('d', `M ${ox} ${-8 - ph * 44} C ${ox - 6} ${-16 - ph * 44} ${ox + 6} ${-24 - ph * 44} ${ox} ${-32 - ph * 44}`);
    sl.setAttribute('opacity', f(Math.sin(ph * Math.PI) * 0.6));
  });

  // Spoon rattle after Bhutu snatches the hilsa (t = 4.65s)
  const snatchT = 4.65;
  stolenOnPlate.setAttribute('opacity', t < snatchT ? '1' : '0');
  const spK = ramp(t, snatchT, snatchT + 1.0);
  const spX = lerp(592, 668, eout(spK));
  const spY = 690 - Math.abs(Math.sin(spK * Math.PI * 3.5)) * (1 - spK) * 26;
  spoonG.setAttribute('transform', `translate(${f(spX)} ${f(spY)}) rotate(${f(spK * 420)})`);

  // --- Mitu & Dadu INSIDE ---
  const showInside = t < 11.4;
  if (showInside) {
    const mMode = t < 2.8 ? 'place' : t < snatchT + 0.35 ? 'napkin' : 'shock';
    mitu.draw(415, 856, 1, 2.35, t, mMode);
    dadu.draw(765, 856, -1, 2.35, t, true, t >= snatchT + 0.4 ? 'shock' : 'sip');
  } else {
    mitu.draw(-400, 856, 1, 0.1, t, 'place');
    dadu.draw(-400, 856, -1, 0.1, t, true, 'sip');
  }

  // --- Mitu & Dadu at DOORWAY THRESHOLD (ending laugh!) ---
  const thK = smooth(ramp(t, 11.2, 12.1));
  if (thK > 0.01) {
    mituEnd.draw(975, 856 + (1 - thK) * 18, 1, 2.15, t, 'laugh');
    daduEnd.draw(1042, 856 + (1 - thK) * 18, 1, 2.15, t, false, 'laugh');
  } else {
    mituEnd.draw(-400, 856, 1, 0.1, t, 'laugh');
    daduEnd.draw(-400, 856, 1, 0.1, t, false, 'laugh');
  }

  // --- Bhutu Choreography (window -> table -> doorway -> goli -> wall!) ---
  if (t < 3.4) {
    bhutu.draw(285, 558, 1, 1.05, t, 'sit', false);
  } else if (t < 4.0) {
    bhutu.draw(290, 558, 1, 1.05, t, 'crouch', false);
  } else if (t < snatchT) {
    const k = eio(ramp(t, 4.0, snatchT));
    bhutu.draw(lerp(290, 515, k), lerp(558, 690, k) - Math.sin(k * Math.PI) * 125, 1, 1.08, t, 'leap', false);
  } else if (t < 6.0) {
    const k = eio(ramp(t, snatchT, 6.0));
    bhutu.draw(lerp(515, 700, k), lerp(690, 856, k) - Math.sin(k * Math.PI) * 65, 1, 1.08, t, 'leap', true);
  } else if (t < 9.9) {
    const k = ramp(t, 6.0, 9.9);
    bhutu.draw(lerp(700, 1340, k), 856 - Math.abs(Math.sin(k * Math.PI * 5)) * 14, 1, 1.1, t, 'run', true);
  } else if (t < 11.4) {
    const k = eio(ramp(t, 9.9, 11.4));
    bhutu.draw(lerp(1340, 1650, k), lerp(856, 648, k) - Math.sin(k * Math.PI) * 155, 1, 1.12, t, 'leap', true);
  } else {
    bhutu.draw(1650, 648, -1, 1.14, t, 'chew', true);
  }

  // --- Rafi Choreography (walks in with gait(), spots Bhutu, drops umbrella, lunges & skids, grins!) ---
  const skidT = 9.75;
  const umbDown = eio(ramp(t, 8.6, 9.4));
  if (t < 8.6) {
    const k = ramp(t, 5.5, 8.6);
    const rx = lerp(1460, 1295, k);
    rafi.draw(rx, 856, -1, 2.35, t / rafiWalk.period, 1, 0, 0, 'walk', t);
  } else if (t < skidT) {
    const k = eout(ramp(t, 8.6, skidT));
    rafi.draw(lerp(1295, 1245, k), 856, -1, 2.35, 0, 0, umbDown, -6, 'lunge', t);
  } else if (t < 11.6) {
    const k = eout(ramp(t, skidT, skidT + 0.6));
    rafi.draw(lerp(1245, 1218, k), 856, -1, 2.35, 0, 0, 1, 10 * (1 - k * 0.4), 'skid', t);
  } else {
    rafi.draw(1218, 856, -1, 2.35, 0, 0, 1, 0, 'grin', t);
  }

  // Puddle splash lines on Rafi's skid
  const spR = ramp(t, skidT, skidT + 0.75);
  splashLines.forEach((sl, k) => {
    if (spR <= 0 || spR >= 1) { sl.setAttribute('opacity', '0'); return; }
    const ang = -Math.PI * (0.15 + (k / 7) * 0.7);
    const r0 = 12 + eout(spR) * 28;
    const r1 = r0 + 18 * (1 - spR * 0.5);
    sl.setAttribute('d', `M ${f(Math.cos(ang) * r0)} ${f(Math.sin(ang) * r0)} L ${f(Math.cos(ang) * r1)} ${f(Math.sin(ang) * r1)}`);
    sl.setAttribute('opacity', f(1 - spR));
  });
});
