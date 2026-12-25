// "The Hilsa Heist" — cartoon-shorts-skill (Comic / Bold 2D Cartoon Style, adapted to 16:9 1920x1080)
// Uses FX.* (gradients, halftone dots, burst, speed lines, spinning rays, camera, rain) + bold ink-outlined SVG puppets.
// Keyed cleanly to timeline lines: L0 (home), L1 (snatch), L2 (bolt), L3 (skid), L4 (laugh).

window.buildEpisode = (world, S) => {
  const { E, tr, scene, ov, T, ups, prog, eout, eio, clamp } = S;
  const INK = '#17111b';
  const lerp = (a, b, k) => a + (b - a) * k;

  // ---------- Comic SVG Helpers ----------
  const gEl = (p, attrs = {}) => E('g', attrs, p);
  const pathEl = (p, d, fill, sw = 6, extra = {}) =>
    E('path', Object.assign({ d, fill, stroke: sw ? INK : 'none', 'stroke-width': sw, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, extra), p);
  const rectEl = (p, x, y, w, h, fill, sw = 6, rx = 0, extra = {}) =>
    E('rect', Object.assign({ x, y, width: w, height: h, rx, fill, stroke: sw ? INK : 'none', 'stroke-width': sw }, extra), p);
  const ellEl = (p, cx, cy, rx, ry, fill, sw = 6, extra = {}) =>
    E('ellipse', Object.assign({ cx, cy, rx, ry, fill, stroke: sw ? INK : 'none', 'stroke-width': sw }, extra), p);
  const circEl = (p, cx, cy, r, fill, sw = 6, extra = {}) =>
    E('circle', Object.assign({ cx, cy, r, fill, stroke: sw ? INK : 'none', 'stroke-width': sw }, extra), p);
  const lineEl = (p, x1, y1, x2, y2, stroke, sw = 5, extra = {}) =>
    E('line', Object.assign({ x1, y1, x2, y2, stroke, 'stroke-width': sw, 'stroke-linecap': 'round' }, extra), p);

  // ---------- Shared Halftone Pattern ----------
  const addLungiPattern = (svg, id) => {
    const pat = E('pattern', { id, width: 18, height: 18, patternUnits: 'userSpaceOnUse' }, svg.defs);
    rectEl(pat, 0, 0, 18, 18, '#2d63b8', 0);
    rectEl(pat, 0, 0, 18, 4, '#1b3e78', 0);
    rectEl(pat, 0, 0, 4, 18, '#1b3e78', 0);
    rectEl(pat, 8, 8, 3, 10, '#85c1ff', 0, 0, { opacity: 0.75 });
    rectEl(pat, 8, 8, 10, 3, '#85c1ff', 0, 0, { opacity: 0.75 });
    return `url(#${id})`;
  };

  // ---------- Comic Fried Hilsa Slice ----------
  const drawHilsa = (parent, x, y, s = 1, rot = 0) => {
    const g = gEl(parent, { transform: `translate(${x} ${y}) rotate(${rot}) scale(${s})` });
    ellEl(g, 0, 0, 40, 20, '#804114', 5);
    ellEl(g, 0, -2, 34, 14, '#e8932c', 0);
    ellEl(g, -2, -5, 25, 8.5, '#ffd059', 0);
    ellEl(g, -7, -2, 10, 5.5, '#b85b18', 2.5);
    circEl(g, -7, -2, 2.8, '#fff6db', 0);
    pathEl(g, 'M -18,-8 Q 0,-13 18,-7', 'none', 3, { stroke: '#fff7d4', opacity: 0.85 });
    return g;
  };

  // ---------- Steam Curls ----------
  const makeSteam = (parent, x, y, s = 1) => {
    const g = gEl(parent, { transform: `translate(${x} ${y}) scale(${s})` });
    const paths = [0, 1, 2].map(() => pathEl(g, 'M 0,0 L 0,-20', 'none', 5, { stroke: '#fff7e8', opacity: 0.85 }));
    return (t) => {
      paths.forEach((p, i) => {
        const ph = (t * 0.85 + i * 0.33) % 1;
        const dx = Math.sin(ph * Math.PI * 2 + i * 1.4) * 12 + (i - 1) * 16;
        const dy = -ph * 86;
        p.setAttribute('d', `M ${dx},${dy} C ${dx - 12},${dy - 14} ${dx + 12},${dy - 26} ${dx},${dy - 40}`);
        p.setAttribute('opacity', String(Math.sin(ph * Math.PI) * 0.85));
      });
    };
  };

  // ---------- Comic Eyes/Face Helper ----------
  const drawFace = (parent, mood = 'smile', gap = 26, r = 6.5, lookX = 0, lookY = 0) => {
    const g = gEl(parent);
    [-1, 1].forEach((side) => {
      const ex = side * gap * 0.5;
      if (mood === 'smug') {
        pathEl(g, `M ${ex - 8},-2 Q ${ex},-11 ${ex + 8},-2`, 'none', 5);
      } else if (mood === 'wow') {
        circEl(g, ex, 0, r * 1.35, '#fff', 4);
        circEl(g, ex + lookX * 3, lookY * 3, r * 0.65, INK, 0);
      } else {
        ellEl(g, ex, 0, r * 0.95, r * 1.25, '#fff', 3.5);
        ellEl(g, ex + lookX * 2.5, lookY * 2.5, r * 0.62, r * 0.85, INK, 0);
        circEl(g, ex + 2 + lookX * 2, -3 + lookY * 2, r * 0.28, '#fff', 0);
      }
      // Expressive comic brows
      const browY = mood === 'wow' ? -r * 2.1 : mood === 'smug' ? -r * 1.6 : -r * 1.75;
      const browTilt = mood === 'wow' ? side * -3 : mood === 'laugh' ? side * -2 : side * 1.5;
      lineEl(g, ex - 8, browY + browTilt, ex + 8, browY - browTilt, INK, 4);
    });
    // Blush cheeks
    ellEl(g, -gap * 0.82, r * 1.4, 7.5, 4.5, '#ff7f94', 0, { opacity: 0.55 });
    ellEl(g, gap * 0.82, r * 1.4, 7.5, 4.5, '#ff7f94', 0, { opacity: 0.55 });
    // Mouth
    if (mood === 'laugh') {
      pathEl(g, `M -14,10 Q 0,32 14,10 Z`, '#8f1d2c', 4);
      pathEl(g, `M -7,20 Q 0,25 7,20`, 'none', 3, { stroke: '#ff96a3' });
    } else if (mood === 'wow') {
      ellEl(g, 0, 15, 7.5, 10, '#36161c', 4);
    } else if (mood === 'smile' || mood === 'smug') {
      pathEl(g, `M -10,12 Q 0,22 10,12`, 'none', 4.5);
    }
    return g;
  };

  // ---------- Bold Comic Mitu (Mustard Saree, Maroon Border, Low Bun, Red Bindi) ----------
  const makeMitu = (parent) => {
    const root = gEl(parent);
    const set = (x, y, s = 1, dir = 1, mood = 'smile', arm = 'plate', t = 0) => {
      root.innerHTML = '';
      const bob = mood === 'laugh' ? Math.abs(Math.sin(t * 10)) * 9 : Math.sin(t * 3.5) * 3;
      const g = gEl(root, { transform: `translate(${x} ${y - bob}) scale(${dir * s} ${s})` });
      ellEl(g, 0, bob + 8, 66, 12, '#000', 0, { opacity: 0.28 });
      // Saree skirt (mustard yellow)
      pathEl(g, 'M -52,-18 C -66,-126 -48,-222 -36,-246 L 36,-246 C 48,-222 66,-126 56,-18 Z', '#f0b624', 6.5);
      // Cel shade on skirt right edge
      pathEl(g, 'M 14,-242 L 36,-242 C 48,-218 64,-126 54,-20 L 22,-20 Z', '#d49a15', 0, { opacity: 0.65 });
      // Deep maroon saree border
      rectEl(g, -54, -52, 111, 34, '#7d1828', 6);
      lineEl(g, -54, -57, 57, -57, '#ffe066', 4.5);
      // Pleats
      pathEl(g, 'M -18,-236 L -28,-54 M 0,-236 L -4,-54 M 18,-236 L 20,-54', 'none', 3.5, { stroke: '#a6740d' });
      // Feet
      ellEl(g, -20, -4, 19, 8, '#b5744e', 5);
      ellEl(g, 18, -4, 19, 8, '#b5744e', 5);
      // Maroon blouse
      pathEl(g, 'M -40,-244 C -44,-294 -34,-330 -18,-338 L 18,-338 C 34,-330 44,-294 40,-244 Z', '#7d1828', 6.5);
      // Mustard anchal draped across shoulder
      pathEl(g, 'M -44,-232 C -26,-276 10,-316 34,-334 L 44,-318 C 18,-282 -12,-234 -30,-196 Z', '#f7c131', 6);
      pathEl(g, 'M -44,-232 C -26,-276 10,-316 34,-334', 'none', 7, { stroke: '#7d1828' });
      // Neck
      rectEl(g, -11, -358, 22, 26, '#c7855c', 5, 6);
      // Head
      const hg = gEl(g, { transform: 'translate(0 -398)' });
      circEl(hg, -36, 18, 24, '#1b1414', 6); // Low bun
      pathEl(hg, 'M -44,-4 C -46,-46 -22,-58 0,-58 C 26,-58 46,-44 44,-4 Z', '#1b1414', 6);
      ellEl(hg, 4, 4, 36, 40, '#cf8d63', 6);
      pathEl(hg, 'M -32,-10 C -18,-34 10,-36 38,-12 C 28,-42 -22,-46 -32,-10 Z', '#1b1414', 5);
      circEl(hg, 10, -13, 5, '#e62235', 2); // Red bindi
      circEl(hg, -30, 14, 5, '#ffd03d', 3); // Gold earring
      const fg = gEl(hg, { transform: 'translate(12 4)' });
      drawFace(fg, mood, 26, 6.2, mood === 'wow' ? 1 : 0.4, 0.2);
      // Front arm
      const ang = arm === 'napkin' ? 32 : arm === 'gasp' ? -52 : arm === 'laugh' ? -22 + Math.sin(t * 11) * 14 : 18;
      const ag = gEl(g, { transform: `translate(24 -312) rotate(${ang})` });
      pathEl(ag, 'M 0,0 L 22,18 L 54,40', 'none', 18, { stroke: INK });
      pathEl(ag, 'M 0,0 L 22,18 L 54,40', 'none', 12, { stroke: '#cf8d63' });
      pathEl(ag, 'M 0,0 L 22,18', 'none', 22, { stroke: INK });
      pathEl(ag, 'M 0,0 L 22,18', 'none', 15, { stroke: '#7d1828' });
      circEl(ag, 56, 42, 10, '#cf8d63', 4.5);
      if (arm === 'napkin') {
        pathEl(ag, 'M 52,40 C 70,42 78,64 64,82 L 42,76 Z', '#fbf5e8', 4.5);
        lineEl(ag, 48, 66, 66, 70, '#c93434', 3);
      }
    };
    return { set };
  };

  // ---------- Bold Comic Dadu (White Panjabi, Blue-Checkered Lungi, Wire Glasses, White Beard, Clay Cup) ----------
  const makeDadu = (parent, lungiFill) => {
    const root = gEl(parent);
    const set = (x, y, s = 1, dir = 1, seated = false, mood = 'smile', t = 0) => {
      root.innerHTML = '';
      const bob = mood === 'laugh' ? Math.abs(Math.sin(t * 9.5 + 0.7)) * 8 : Math.sin(t * 2.8) * 2.5;
      const g = gEl(root, { transform: `translate(${x} ${y - bob}) scale(${dir * s} ${s})` });
      ellEl(g, 0, bob + 8, 66, 12, '#000', 0, { opacity: 0.28 });
      // Blue-checkered lungi
      if (seated) {
        pathEl(g, 'M -52,-118 C -58,-128 38,-126 62,-92 L 68,-18 L 12,-14 L -48,-62 Z', lungiFill, 6.5);
      } else {
        pathEl(g, 'M -46,-184 L 44,-184 L 50,-18 L -48,-18 Z', lungiFill, 6.5);
      }
      ellEl(g, seated ? 42 : -18, -4, 20, 8, '#b5744e', 5);
      ellEl(g, seated ? 58 : 18, -4, 20, 8, '#b5744e', 5);
      // White cotton panjabi (slightly stooped)
      const bg = gEl(g, { transform: `translate(0 ${seated ? -112 : -170}) rotate(7)` });
      pathEl(bg, 'M -46,18 C -54,-66 -42,-144 -16,-156 L 28,-154 C 48,-136 54,-62 46,18 Z', '#faf6ed', 6.5);
      lineEl(bg, 4, -152, 10, -96, '#c4b8a1', 4);
      // Head
      const hg = gEl(bg, { transform: 'translate(20 -192) rotate(-4)' });
      pathEl(hg, 'M -34,-2 C -38,-36 -16,-50 6,-48 C 26,-46 38,-28 36,-6 Z', '#ebe7dd', 5.5);
      ellEl(hg, 4, 4, 34, 38, '#c28159', 6);
      pathEl(hg, 'M -22,12 C -22,42 2,52 18,46 C 32,42 36,24 32,12 C 22,24 0,26 -22,12 Z', '#f7f5f0', 5);
      const fg = gEl(hg, { transform: 'translate(10 0)' });
      drawFace(fg, mood, 24, 5.2, 0.5, 0.1);
      // Round wire-frame glasses
      circEl(fg, -12, 0, 11, 'none', 3.2, { stroke: '#423930' });
      circEl(fg, 12, 0, 11, 'none', 3.2, { stroke: '#423930' });
      lineEl(fg, -1, 0, 1, 0, '#423930', 3);
      lineEl(fg, -23, -1, -36, -5, '#423930', 3);
      // Arm holding clay tea cup
      const ag = gEl(bg, { transform: `translate(24 -116) rotate(${mood === 'wow' ? 22 : -8 + Math.sin(t * 2.4) * 5})` });
      pathEl(ag, 'M 0,0 C 20,16 34,24 50,14', 'none', 26, { stroke: INK });
      pathEl(ag, 'M 0,0 C 20,16 34,24 50,14', 'none', 18, { stroke: '#faf6ed' });
      circEl(ag, 54, 14, 10, '#c28159', 4.5);
      // Clay cup (matir bhar)
      const cg = gEl(ag, { transform: 'translate(58 -4)' });
      pathEl(cg, 'M -12,-14 L 12,-14 L 9,12 L -9,12 Z', '#c96232', 4.5);
      ellEl(cg, 0, -14, 12, 4, '#5e2c14', 3);
    };
    return { set };
  };

  // ---------- Bold Comic Bhutu (Ginger-and-White Cat, Notched Left Ear, Ringed Tail) ----------
  const makeBhutu = (parent) => {
    const root = gEl(parent);
    const set = (x, y, s = 1, dir = 1, pose = 'sit', hasFish = false, t = 0) => {
      root.innerHTML = '';
      const wag = Math.sin(t * (pose === 'run' ? 14 : 5)) * 18;
      const g = gEl(root, { transform: `translate(${x} ${y}) scale(${dir * s} ${s})` });
      if (pose !== 'leap') ellEl(g, 0, 6, 46, 9, '#000', 0, { opacity: 0.25 });
      // Ringed tail
      const tg = gEl(g, { transform: `translate(-34 -26) rotate(${-26 + wag})` });
      pathEl(tg, 'M 0,0 C -26,-16 -38,-46 -20,-70 C -12,-80 2,-84 4,-74', 'none', 18, { stroke: INK });
      pathEl(tg, 'M 0,0 C -26,-16 -38,-46 -20,-70 C -12,-80 2,-84 4,-74', 'none', 11, { stroke: '#eb7f2d' });
      lineEl(tg, -20, -22, -10, -28, '#87360d', 5.5);
      lineEl(tg, -30, -42, -18, -44, '#87360d', 5.5);
      lineEl(tg, -24, -62, -13, -58, '#87360d', 5.5);
      circEl(tg, 4, -74, 6, '#fff8ed', 3);
      // Body
      if (pose === 'sit' || pose === 'chew') {
        pathEl(g, 'M -32,-6 C -36,-46 -18,-70 8,-68 C 30,-66 36,-38 30,-6 Z', '#eb7f2d', 6);
        pathEl(g, 'M 6,-56 C 24,-54 28,-28 22,-6 L 2,-6 C -2,-26 -2,-44 6,-56 Z', '#fff8ed', 0);
        rectEl(g, 6, -34, 12, 34, '#eb7f2d', 5, 6);
        rectEl(g, 18, -30, 12, 30, '#fff8ed', 5, 6);
      } else {
        const stride = pose === 'run' ? Math.sin(t * 22) * 18 : 0;
        const lg = gEl(g, { transform: `translate(${-24 - stride * 0.5} -22) rotate(${pose === 'leap' ? 40 : -stride})` });
        rectEl(lg, -7, 0, 14, 28, '#d96e20', 5, 7);
        ellEl(g, 0, -28, 40, 22, '#eb7f2d', 6);
        ellEl(g, 8, -16, 25, 10, '#fff8ed', 0);
        const fg = gEl(g, { transform: `translate(${24 + stride * 0.5} -22) rotate(${pose === 'leap' ? -36 : stride})` });
        rectEl(fg, -6, 0, 13, 28, '#eb7f2d', 5, 7);
      }
      // Head
      const hx = pose === 'sit' || pose === 'chew' ? 12 : 34;
      const hy = (pose === 'sit' || pose === 'chew' ? -76 : -44) + (pose === 'chew' ? Math.sin(t * 14) * 3 : 0);
      const hg = gEl(g, { transform: `translate(${hx} ${hy})` });
      // Right ear (intact)
      pathEl(hg, 'M 8,-14 L 20,-38 L 28,-10 Z', '#eb7f2d', 5.5);
      // Left ear (DISTINCTIVE NOTCH!)
      pathEl(hg, 'M -24,-10 L -20,-36 L -12,-25 L -7,-31 L -2,-15 Z', '#eb7f2d', 5.5);
      ellEl(hg, 0, 0, 28, 24, '#eb7f2d', 6);
      ellEl(hg, 8, 8, 16, 12, '#fff8ed', 0);
      // Stripes
      pathEl(hg, 'M -7,-16 L -5,-9 M 1,-19 L 1,-9 M 9,-16 L 7,-9', 'none', 3.5, { stroke: '#87360d' });
      // Whiskers
      pathEl(hg, 'M 18,4 L 38,0 M 18,9 L 39,10 M -14,4 L -32,2', 'none', 2.8, { stroke: INK });
      // Eyes
      if (pose === 'chew') {
        pathEl(hg, 'M -13,-3 Q -6,-11 1,-3 M 6,-3 Q 13,-11 20,-3', 'none', 4.5);
      } else {
        ellEl(hg, -6, -4, 6, 7.2, '#ffe047', 3.5);
        ellEl(hg, -5, -4, 2.5, 5.2, INK, 0);
        ellEl(hg, 13, -4, 6, 7.2, '#ffe047', 3.5);
        ellEl(hg, 14, -4, 2.5, 5.2, INK, 0);
      }
      pathEl(hg, 'M 5,2 L 12,2 L 8.5,7 Z', '#de6c6c', 2.5);
      if (hasFish) drawHilsa(hg, 24, 14, 0.62, pose === 'chew' ? -12 : 8);
    };
    return { set };
  };

  // ---------- Bold Comic Rafi (Olive Shirt, Dark Trousers, Open Black Umbrella) ----------
  const makeRafi = (parent) => {
    const root = gEl(parent);
    const set = (x, y, s = 1, dir = 1, state = 'walk', umbDown = 0, mood = 'smile', t = 0) => {
      root.innerHTML = '';
      const bob = state === 'walk' ? Math.abs(Math.sin(t * 7)) * 8 : 0;
      const stride = state === 'walk' ? Math.sin(t * 7) * 18 : 0;
      const lean = state === 'lunge' ? 18 : state === 'skid' ? -18 : 0;
      const g = gEl(root, { transform: `translate(${x} ${y - bob}) scale(${dir * s} ${s})` });
      ellEl(g, 0, bob + 8, 68, 12, '#000', 0, { opacity: 0.3 });
      const bg = gEl(g, { transform: `rotate(${lean})` });
      // Dark trousers legs
      const l1 = gEl(bg, { transform: `translate(-16 -160) rotate(${state === 'lunge' ? -28 : state === 'skid' ? 32 : stride})` });
      rectEl(l1, -15, 0, 30, 156, '#27303d', 6, 12);
      ellEl(l1, 10, 158, 24, 10, '#14171c', 5);
      const l2 = gEl(bg, { transform: `translate(18 -160) rotate(${state === 'lunge' ? 34 : state === 'skid' ? -40 : -stride})` });
      rectEl(l2, -15, 0, 30, 156, '#1e252e', 6, 12);
      ellEl(l2, 10, 158, 24, 10, '#14171c', 5);
      // Olive-green short-sleeve shirt
      pathEl(bg, 'M -44,-158 C -50,-232 -46,-302 -22,-318 L 22,-318 C 46,-302 50,-232 44,-158 Z', '#5a7842', 6.5);
      pathEl(bg, 'M -12,-318 L 0,-296 L 12,-318', 'none', 5);
      lineEl(bg, 0, -296, 0, -160, '#364a27', 4);
      // Head
      const hs = state === 'grin' ? Math.sin(t * 9) * 8 : 0;
      const hg = gEl(bg, { transform: `translate(${hs * 0.4} -362) rotate(${hs * 0.5})` });
      ellEl(hg, 0, 4, 36, 40, '#c7855c', 6);
      pathEl(hg, 'M -38,-6 C -40,-46 -14,-56 4,-54 C 30,-52 40,-34 38,-8 C 22,-26 4,-32 -16,-24 Z', '#1b1715', 6);
      const fg = gEl(hg, { transform: 'translate(8 4)' });
      drawFace(fg, mood, 26, 6, state === 'grin' ? 0.8 : -0.5, 0.2);
      // Front reaching arm
      const fa = state === 'lunge' ? -44 : state === 'skid' ? -72 : state === 'grin' ? 28 : 10;
      const fag = gEl(bg, { transform: `translate(30 -286) rotate(${fa})` });
      pathEl(fag, 'M 0,0 L 22,18 L 62,38', 'none', 22, { stroke: INK });
      pathEl(fag, 'M 0,0 L 22,18 L 62,38', 'none', 15, { stroke: '#c7855c' });
      pathEl(fag, 'M 0,0 L 22,18', 'none', 28, { stroke: INK });
      pathEl(fag, 'M 0,0 L 22,18', 'none', 20, { stroke: '#5a7842' });
      circEl(fag, 66, 40, 11, '#c7855c', 4.5);
      // Back arm holding OPEN BLACK UMBRELLA cleanly outside torso!
      const uArm = gEl(bg, { transform: `translate(-32 -288) rotate(${lerp(-18, 28, umbDown)})` });
      pathEl(uArm, 'M 0,0 L -18,22 L -36,42', 'none', 22, { stroke: INK });
      pathEl(uArm, 'M 0,0 L -18,22 L -36,42', 'none', 15, { stroke: '#c7855c' });
      pathEl(uArm, 'M 0,0 L -18,22', 'none', 28, { stroke: INK });
      pathEl(uArm, 'M 0,0 L -18,22', 'none', 20, { stroke: '#4c6637' });
      const ug = gEl(uArm, { transform: `translate(${lerp(-36, -54, umbDown)} ${lerp(42, 46, umbDown)}) rotate(${lerp(-6, -52, umbDown)})` });
      lineEl(ug, 0, 16, 0, -188, INK, 11);
      lineEl(ug, 0, 16, 0, -188, '#404857', 5);
      pathEl(ug, 'M 0,16 C 0,32 -18,32 -18,16', 'none', 6.5);
      pathEl(ug, 'M -126,-128 C -112,-214 -46,-230 0,-230 C 46,-230 112,-214 126,-128 Q 96,-144 64,-128 Q 32,-144 0,-128 Q -32,-144 -64,-128 Q -96,-144 -126,-128 Z', '#1d2430', 6.5);
      pathEl(ug, 'M -108,-142 C -80,-206 -28,-220 0,-220', 'none', 5, { stroke: '#4b5a73' });
      lineEl(ug, 0, -230, 0, -248, INK, 7);
    };
    return { set };
  };

  // ---------- Colorful Bangladeshi Rickshaw Hood ----------
  const drawRickshaw = (parent, x, y, s = 1) => {
    const g = gEl(parent, { transform: `translate(${x} ${y}) scale(${s})` });
    [-72, 72].forEach((wx) => {
      circEl(g, wx, 0, 46, 'none', 10, { stroke: INK });
      circEl(g, wx, 0, 40, 'none', 4, { stroke: '#9aa5b1' });
      [0, 45, 90, 135].forEach((a) => {
        const dx = Math.cos((a * Math.PI) / 180) * 40, dy = Math.sin((a * Math.PI) / 180) * 40;
        lineEl(g, wx - dx, -dy, wx + dx, dy, '#4a5568', 2.5);
      });
      circEl(g, wx, 0, 9, '#ffd03d', 3.5);
    });
    rectEl(g, -78, -54, 156, 38, '#e63946', 6, 8);
    pathEl(g, 'M -82,-54 C -90,-172 -48,-224 0,-224 C 48,-224 90,-172 82,-54 Z', '#00b4a2', 6.5);
    pathEl(g, 'M -76,-104 C -72,-168 -36,-204 0,-204 C 36,-204 72,-168 76,-104 Z', '#d62828', 5);
    circEl(g, 0, -152, 24, '#ffd23f', 4.5);
    circEl(g, 0, -152, 12, '#ff4d94', 3.5);
    circEl(g, -38, -138, 12, '#ffd23f', 3.5);
    circEl(g, 38, -138, 12, '#ffd23f', 3.5);
    lineEl(g, -68, -74, 68, -74, '#2ecc71', 12);
    lineEl(g, -68, -66, 68, -66, '#ffd23f', 4, { 'stroke-dasharray': '10 7' });
    return g;
  };

  // ---------- Comic Sound Word Helper (text glued dead-center inside starburst!) ----------
  const soundWord = (sc, svg, text, x, y, at, dur, color = '#ffe047') => {
    const bg = gEl(svg);
    FX.burst(bg, x, y, 86, 136, 12, '#ff595e', INK, 8, text.length * 7);
    const txt = E('text', {
      x, y: y + 36, 'text-anchor': 'middle', fill: color, stroke: INK, 'stroke-width': 16,
      'paint-order': 'stroke fill', 'font-family': 'Bangers, Anton, sans-serif',
      'font-size': 108, 'letter-spacing': 4, transform: `rotate(-6 ${x} ${y})`,
    }, bg);
    txt.textContent = text;
    ups.push((t) => {
      bg.style.display = (t >= at && t < at + dur) ? '' : 'none';
      if (t >= at && t < at + dur) {
        const k = Math.min(1, (t - at) / 0.16);
        const scPop = 0.4 + 0.72 * Math.sin(k * Math.PI * 0.65);
        bg.setAttribute('transform', `translate(${x} ${y}) scale(${scPop}) translate(${-x} ${-y})`);
      }
    });
    return bg;
  };

  // =========================================================================
  // SCENE 1: HOME — Warm Bangladeshi Dining Room, Steaming Hilsa, Bhutu Watching
  // =========================================================================
  {
    const sc = scene(world, 'home', 'cut'), svg = sc.svg;
    const lungiPat = addLungiPattern(svg, 'lungi1');
    FX.rect(svg, 0, 0, 1920, 1080, FX.lin(svg, [[0, '#7d5a3b'], [0.5, '#ba8f64'], [1, '#6e4f33']], 0, 0, 0, 1));
    // Subtle halftone comic wall texture
    FX.rect(svg, 0, 0, 1920, 1080, FX.dots(svg, '#2b1b10', 28, 3, 0.08));
    const W = FX.g(svg);
    // Wainscoting & floor
    rectEl(W, -100, 650, 2120, 200, '#855c39', 6);
    rectEl(W, -100, 845, 2120, 300, '#4a2b19', 6);
    // Hanging warm bulb
    lineEl(W, 960, -60, 960, 110, INK, 7);
    pathEl(W, 'M 930,110 L 990,110 L 1004,142 L 916,142 Z', '#4d3629', 6);
    circEl(W, 960, 152, 20, '#fff29c', 5);
    circEl(W, 960, 152, 280, FX.rad(svg, [[0, '#ffd859', 0.42], [1, '#ff9900', 0]], 0.5, 0.5, 0.5), 0);
    // Wooden-grilled window with monsoon rain
    const win = gEl(W, { transform: 'translate(220 150)' });
    rectEl(win, 0, 0, 500, 420, FX.lin(svg, [[0, '#2a3d4f'], [1, '#58788f']], 0, 0, 0, 1), 18);
    pathEl(win, 'M 10,330 L 120,270 L 240,305 L 360,255 L 490,315 L 490,410 L 10,410 Z', '#213140', 0);
    const rainInWin = FX.g(win);
    for (let k = 0; k < 28; k++) {
      const rx = (k * 47) % 480, ry0 = (k * 73) % 420;
      const rl = lineEl(rainInWin, rx, ry0, rx - 8, ry0 + 26, '#d9f0ff', 2.5, { opacity: 0.45 });
      ups.push((t) => {
        if (t >= T('homee')) return;
        const y = (ry0 + t * 420) % 420;
        rl.setAttribute('y1', y); rl.setAttribute('y2', y + 26);
      });
    }
    [100, 200, 300, 400].forEach((gx) => rectEl(win, gx - 7, 0, 14, 420, '#613920', 5));
    rectEl(win, 0, 198, 500, 16, '#613920', 5);
    rectEl(win, -26, 412, 552, 32, '#734426', 6, 6);

    // Dadu chair + characters + table
    rectEl(W, 1340, 560, 22, 290, '#5c361d', 6, 6);
    rectEl(W, 1230, 742, 130, 22, '#734426', 6, 6);
    const dadu = makeDadu(W, lungiPat);
    const mitu = makeMitu(W);
    const bhutu = makeBhutu(W);

    // Wooden Dining Table
    const tbl = gEl(W, { transform: 'translate(650 660)' });
    rectEl(tbl, 34, 28, 24, 185, '#54311b', 6);
    rectEl(tbl, 492, 28, 24, 185, '#54311b', 6);
    rectEl(tbl, 0, 0, 550, 38, '#8c522c', 6.5, 8);
    rectEl(tbl, 16, 7, 518, 9, '#bf7a48', 0, 4, { opacity: 0.6 });

    // Steaming plate of fried hilsa
    const plate = gEl(W);
    ellEl(plate, 0, 10, 88, 20, '#7b8794', 6);
    ellEl(plate, 0, 5, 74, 14, '#dde4eb', 0);
    drawHilsa(plate, 24, -4, 0.94, 8);
    drawHilsa(plate, -28, -5, 0.95, -9);
    const updateSteam = makeSteam(plate, 0, -20, 0.95);
    const spoon = gEl(W);
    rectEl(spoon, -34, -4, 48, 8, '#cfd8e3', 4, 4);
    ellEl(spoon, 22, 0, 14, 8, '#e6edf5', 4);

    // Open doorway on right edge
    rectEl(W, 1740, 200, 220, 650, FX.lin(svg, [[0, '#2a3d4f'], [1, '#638096']], 0, 0, 0, 1), 10);
    pathEl(W, 'M 1740,200 L 1802,228 L 1802,832 L 1740,850 Z', '#6b4024', 6);

    ov(sc, 'DHAKA • MONSOON', 'left:64px;top:48px', 'pop@0.1', '0..homee', 'badge');

    ups.push((t) => {
      if (t >= T('homee')) return;
      const k = prog(t, 0, T('L0%45'));
      tr(plate, 910, lerp(575, 652, eio(k)));
      tr(spoon, 1020, 656, 1, 0);
      updateSteam(t);
      mitu.set(745, 860, 0.96, 1, 'smile', 'plate', t);
      dadu.set(1265, 855, 0.96, -1, true, 'smile', t);
      bhutu.set(470, 560, 1.06, 1, 'sit', false, t);
    });
    FX.cam(W, [['home', 960, 530, 1.0], ['homee', 940, 515, 1.07, 0, 'io']], 960, 540);
  }

  // =========================================================================
  // SCENE 2: HEIST — Mitu Turns, Bhutu Vaults, Spoon Rattles, Bolts Out!
  // =========================================================================
  {
    const sc = scene(world, 'heist', 'whip'), svg = sc.svg;
    const lungiPat = addLungiPattern(svg, 'lungi2');
    FX.rect(svg, 0, 0, 1920, 1080, FX.lin(svg, [[0, '#6e4e32'], [0.5, '#b5885c'], [1, '#61432a']], 0, 0, 0, 1));
    FX.rect(svg, 0, 0, 1920, 1080, FX.dots(svg, '#2b1b10', 28, 3, 0.08));
    // Radial comic speed lines during the bolt!
    FX.speed(FX.g(svg), 960, 540, 420, 1200, 32, '#fff5cc', 'L1%40', 'L2e', 5);
    const W = FX.g(svg);
    rectEl(W, -100, 650, 2120, 200, '#855c39', 6);
    rectEl(W, -100, 845, 2120, 300, '#4a2b19', 6);
    // Window
    const win = gEl(W, { transform: 'translate(220 150)' });
    rectEl(win, 0, 0, 500, 420, FX.lin(svg, [[0, '#2a3d4f'], [1, '#58788f']], 0, 0, 0, 1), 18);
    [100, 200, 300, 400].forEach((gx) => rectEl(win, gx - 7, 0, 14, 420, '#613920', 5));
    rectEl(win, 0, 198, 500, 16, '#613920', 5);
    rectEl(win, -26, 412, 552, 32, '#734426', 6, 6);
    // Open doorway
    rectEl(W, 1700, 190, 240, 660, FX.lin(svg, [[0, '#2a3d4f'], [1, '#638096']], 0, 0, 0, 1), 10);
    // Characters
    rectEl(W, 1340, 560, 22, 290, '#5c361d', 6, 6);
    rectEl(W, 1230, 742, 130, 22, '#734426', 6, 6);
    const dadu = makeDadu(W, lungiPat);
    const mitu = makeMitu(W);
    const tbl = gEl(W, { transform: 'translate(650 660)' });
    rectEl(tbl, 34, 28, 24, 185, '#54311b', 6);
    rectEl(tbl, 492, 28, 24, 185, '#54311b', 6);
    rectEl(tbl, 0, 0, 550, 38, '#8c522c', 6.5, 8);
    const plate = gEl(W, { transform: 'translate(910 652)' });
    ellEl(plate, 0, 10, 88, 20, '#7b8794', 6);
    ellEl(plate, 0, 5, 74, 14, '#dde4eb', 0);
    drawHilsa(plate, 24, -4, 0.94, 8);
    const stolenOnPlate = drawHilsa(plate, -28, -5, 0.95, -9);
    const spoon = gEl(W);
    rectEl(spoon, -34, -4, 48, 8, '#cfd8e3', 4, 4);
    ellEl(spoon, 22, 0, 14, 8, '#e6edf5', 4);
    const bhutu = makeBhutu(W);

    const snatchT = T('L1%55');
    soundWord(sc, svg, 'YOINK!', 1020, 330, snatchT, 1.0, '#ffe047');
    S.impact(snatchT, 3);
    S.shake(snatchT, 0.35, 22);
    S.flashAt(snatchT + 0.12, 0.45, 0.22);

    ups.push((t) => {
      if (t < T('heist') || t >= T('heiste')) return;
      const shocked = t >= snatchT + 0.2;
      mitu.set(745, 860, 0.96, 1, shocked ? 'wow' : 'smile', shocked ? 'gasp' : 'napkin', t);
      dadu.set(1265, 855, 0.96, -1, true, shocked ? 'wow' : 'smile', t);
      stolenOnPlate.style.display = t < snatchT ? '' : 'none';

      // Spoon rattles across table after snatch
      const spK = prog(t, snatchT, snatchT + 1.1);
      const sx = lerp(1020, 1175, eout(spK));
      const sy = 656 - Math.abs(Math.sin(spK * Math.PI * 3.5)) * (1 - spK) * 58;
      tr(spoon, sx, sy, 1, spK * 580);

      // Bhutu vaults onto table -> snatches fish -> bolts through doorway!
      if (t < snatchT) {
        const k = eio(prog(t, T('heist'), snatchT));
        bhutu.set(lerp(470, 885, k), lerp(560, 650, k) - Math.sin(k * Math.PI) * 195, 1.1, 1, 'leap', false, t);
      } else if (t < T('L2')) {
        const k = eio(prog(t, snatchT, T('L2')));
        bhutu.set(lerp(885, 1180, k), lerp(650, 845, k) - Math.sin(k * Math.PI) * 95, 1.1, 1, 'leap', true, t);
      } else {
        const k = prog(t, T('L2'), T('heiste'));
        bhutu.set(lerp(1180, 1980, k), 848 - Math.abs(Math.sin(k * Math.PI * 5)) * 26, 1.12, 1, 'run', true, t);
      }
    });
    FX.cam(W, [['heist', 950, 520, 1.06], [snatchT, 970, 515, 1.15, -1.5, 'out'], ['heiste', 1240, 535, 1.08, 0, 'io']], 960, 540);
  }

  // =========================================================================
  // SCENE 3: ALLEY — Rafi Lunges & Skids on Puddle, Bhutu on Wall, Everyone Laughs!
  // =========================================================================
  {
    const sc = scene(world, 'alley', 'whip'), svg = sc.svg;
    const lungiPat = addLungiPattern(svg, 'lungi3');
    FX.rect(svg, 0, 0, 1920, 1080, FX.lin(svg, [[0, '#273a4d'], [0.6, '#4f6d82'], [1, '#7e9cb0']], 0, 0, 0, 1));
    // Sunburst rays pop in behind the joyful ending!
    const raysG = FX.g(svg);
    FX.rays(raysG, 1460, 440, 16, '#ffe066', 0.2, 8, 1800);
    const W = FX.g(svg);
    // Distant skyline
    pathEl(W, 'M -100,560 L 320,400 L 580,400 L 640,510 L 1060,440 L 1380,440 L 1460,370 L 1820,370 L 2040,510 L 2040,920 L -100,920 Z', '#2a3947', 6);
    // Wet ground lane
    rectEl(W, -100, 835, 2120, 320, '#3e3534', 6);
    // Left house red-brick wall
    rectEl(W, -40, 180, 520, 665, '#994333', 7);
    for (let r = 0; r < 12; r++) {
      for (let c = 0; c < 5; c++) {
        rectEl(W, -20 + c * 96 + (r % 2) * 28, 200 + r * 52, 78, 36, (r + c) % 2 ? '#ad4d3b' : '#85382a', 2.5, 2, { opacity: 0.6 });
      }
    }
    // Doorway threshold on left
    const door = gEl(W, { transform: 'translate(90 270)' });
    rectEl(door, 0, 0, 290, 565, '#3b2416', 12);
    circEl(door, 145, 320, 260, FX.rad(svg, [[0, '#ffd859', 0.48], [1, '#ff9900', 0]], 0.5, 0.5, 0.5), 0);
    const mituEnd = makeMitu(door);
    const daduEnd = makeDadu(door, lungiPat);
    rectEl(door, -18, 558, 326, 26, '#635952', 6, 4);

    // Colorful Bangladeshi Rickshaw Hood resting cleanly in the open lane background!
    drawRickshaw(W, 1085, 790, 0.96);

    // Rainwater puddle with expanding comic ripples + splash droplets
    const pud = gEl(W, { transform: 'translate(810 878)' });
    ellEl(pud, 0, 0, 175, 26, '#668ca8', 5);
    const rips = [0, 1, 2].map(() => ellEl(pud, 0, -2, 30, 6, 'none', 3.5, { stroke: '#e1f4ff' }));
    const drops = Array.from({ length: 10 }, () => circEl(pud, 0, 0, 7, '#d4efff', 2.5));

    // Low red-brick boundary wall on right (Bhutu's perch)
    rectEl(W, 1210, 588, 690, 260, '#994333', 7);
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 8; c++) {
        rectEl(W, 1226 + c * 82 + (r % 2) * 18, 604 + r * 40, 68, 28, (r + c) % 2 ? '#ad4d3b' : '#85382a', 2.5, 2, { opacity: 0.65 });
      }
    }
    rectEl(W, 1198, 578, 714, 20, '#635952', 6, 5);

    const rafi = makeRafi(W);
    const bhutu = makeBhutu(W);

    // Comic rain across the alley
    const rainG = FX.g(svg);
    FX.rain(rainG, 'alley', 'alleye', 75, 'rgba(220,242,255,0.42)', 19);

    const skidT = T('L3%40');
    const laughT = T('L4');
    soundWord(sc, svg, 'SPLASH!', 840, 300, skidT, 1.0, '#6bd4ff');
    S.shake(skidT, 0.3, 18);

    ups.push((t) => {
      if (t < T('alley') || t >= T('alleye')) return;
      raysG.style.display = t >= laughT ? '' : 'none';
      // Puddle ripples
      rips.forEach((rp, i) => {
        const ph = (t * 0.9 + i * 0.33) % 1;
        rp.setAttribute('rx', 20 + ph * 64);
        rp.setAttribute('ry', 5 + ph * 12);
        rp.setAttribute('opacity', String((1 - ph) * 0.75));
      });
      // Splash drops on Rafi's skid
      const sk = prog(t, skidT, skidT + 0.85);
      drops.forEach((d, k) => {
        if (sk <= 0 || sk >= 1) { d.setAttribute('opacity', '0'); return; }
        const ang = -Math.PI * (0.14 + (k / 9) * 0.72);
        const dist = 30 + eout(sk) * (80 + (k % 3) * 35);
        d.setAttribute('cx', Math.cos(ang) * dist);
        d.setAttribute('cy', Math.sin(ang) * dist - 10);
        d.setAttribute('opacity', String(1 - sk));
      });
      // Rafi choreography
      const umbDown = eio(prog(t, T('alley') + 0.2, skidT));
      if (t < skidT) {
        const k = eout(prog(t, T('alley'), skidT));
        rafi.set(lerp(980, 815, k), 860, 0.96, 1, 'lunge', umbDown, 'wow', t);
      } else if (t < laughT) {
        const k = eout(prog(t, skidT, skidT + 0.7));
        rafi.set(lerp(815, 765, k), 860, 0.96, 1, 'skid', 1, 'wow', t);
      } else {
        rafi.set(765, 860, 0.96, 1, 'grin', 1, 'laugh', t);
      }
      // Bhutu hops over skid onto low red-brick wall!
      if (t < skidT + 0.95) {
        const k = eio(prog(t, T('alley'), skidT + 0.95));
        bhutu.set(lerp(420, 1460, k), lerp(850, 580, k) - Math.sin(k * Math.PI) * 230, 1.12, 1, 'leap', true, t);
      } else {
        bhutu.set(1460, 580, 1.12, -1, 'chew', true, t);
      }
      // Mitu & Dadu step out laughing at the doorway threshold!
      const thIn = eout(prog(t, laughT - 0.35, laughT + 0.35));
      if (thIn > 0.02) {
        mituEnd.set(96, 560 + (1 - thIn) * 60, 0.85, 1, 'laugh', 'laugh', t);
        daduEnd.set(192, 558 + (1 - thIn) * 60, 0.85, 1, false, 'laugh', t);
      } else {
        mituEnd.set(-999, -999, 0.01, 1, 'smile', 'plate', t);
        daduEnd.set(-999, -999, 0.01, 1, false, 'smile', t);
      }
    });
    FX.cam(W, [['alley', 960, 540, 1.02], [skidT, 940, 555, 1.09, 1.2, 'out'], ['alleye', 960, 535, 1.0, 0, 'io']], 960, 540);
  }
};
