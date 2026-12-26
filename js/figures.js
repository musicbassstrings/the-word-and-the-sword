/* Lesson figures: original line drawings for the HEMA steps (no outside images,
   so they work offline and carry no copyright questions).
   A figure is drawn from a few numbers (a "pose"), so every picture of the
   same move matches. Colours come from CSS classes, so dark mode works.

   FIGURES[id] = { svg, caption, alt }   (a lesson step names one with figure: id) */
(function (root) {
  'use strict';

  const GROUND = 150;
  const D = { x: 0.94, y: -0.34 };          // direction the staff points (slightly up, at the cushion)
  const r1 = n => Math.round(n * 10) / 10;
  const P = (x, y) => r1(x) + ' ' + r1(y);

  /* A side view of the practiser, facing right.
     p.hands: how far the hands have pushed forward (0 = ready position)
     p.lean:  how far the hips have moved forward by bending the front knee
     p.step:  how far the front foot has slid forward */
  function pose(p) {
    const hands = p.hands || 0, lean = p.lean || 0, step = p.step || 0;
    const bf = { x: 50, y: GROUND };
    const ff = { x: 92 + step, y: GROUND };
    const hip = { x: 71 + lean + step * 0.7, y: 96 + lean * 0.25 };
    const sh = { x: hip.x + 4 + lean * 0.9, y: hip.y - 40 + lean * 0.2 };
    const head = { x: sh.x + 3, y: sh.y - 14 };
    const fk = { x: (hip.x + ff.x) / 2 + 6 + lean * 0.5, y: 123 + lean * 0.3 };
    const bk = { x: (hip.x + bf.x) / 2 - 2, y: 123 };
    const base = { x: hip.x + 10, y: hip.y - 4 };
    const bh = { x: base.x + D.x * hands, y: base.y + D.y * hands };
    const fh = { x: bh.x + D.x * 32, y: bh.y + D.y * 32 };
    const butt = { x: bh.x - D.x * 14, y: bh.y - D.y * 14 };
    const tip = { x: bh.x + D.x * 118, y: bh.y + D.y * 118 };
    // Elbows: bent in the ready position, nearly straight when the hands push out.
    const bend = Math.max(0.15, 1 - hands / 30);
    const be = { x: (sh.x + bh.x) / 2 - 9 * bend, y: (sh.y + bh.y) / 2 + 4 * bend };
    const fe = { x: (sh.x + fh.x) / 2 + 2 * bend, y: (sh.y + fh.y) / 2 + 9 * bend };
    const cls = 'fig-person' + (p.ghost ? ' ghost' : '') + (p.cls ? ' ' + p.cls : '');
    const svg = '<g class="' + cls + '">' +
      '<path class="limb" d="M' + P(hip.x, hip.y) + ' L' + P(bk.x, bk.y) + ' L' + P(bf.x, bf.y) + ' M' + P(hip.x, hip.y) + ' L' + P(fk.x, fk.y) + ' L' + P(ff.x, ff.y) + '"/>' +
      '<path class="foot" d="M' + P(bf.x - 4, bf.y) + ' h10 M' + P(ff.x - 3, ff.y) + ' h11"/>' +
      '<path class="limb" d="M' + P(hip.x, hip.y) + ' L' + P(sh.x, sh.y) + '"/>' +
      '<circle class="head" cx="' + r1(head.x) + '" cy="' + r1(head.y) + '" r="9"/>' +
      '<path class="staff" d="M' + P(butt.x, butt.y) + ' L' + P(tip.x, tip.y) + '"/>' +
      '<path class="limb arm" d="M' + P(sh.x, sh.y) + ' L' + P(be.x, be.y) + ' L' + P(bh.x, bh.y) + ' M' + P(sh.x, sh.y) + ' L' + P(fe.x, fe.y) + ' L' + P(fh.x, fh.y) + '"/>' +
      '<circle class="hand" cx="' + r1(bh.x) + '" cy="' + r1(bh.y) + '" r="3"/><circle class="hand" cx="' + r1(fh.x) + '" cy="' + r1(fh.y) + '" r="3"/>' +
      '</g>';
    return { svg, tip, ff, bh, fh, hip, sh, head };
  }

  function cushion(x, y) {
    return '<g class="fig-cushion"><rect x="' + r1(x) + '" y="' + r1(y - 22) + '" width="12" height="44" rx="5"/>' +
      '<path d="M' + P(x + 12, y + 22) + ' L' + P(x + 22, GROUND) + ' M' + P(x + 6, y + 22) + ' L' + P(x + 6, GROUND) + '"/></g>';
  }
  const ground = (w) => '<path class="fig-ground" d="M6 ' + GROUND + ' H' + (w - 6) + '"/>';
  const label = (x, y, text, anchor) => '<text class="fig-label" x="' + r1(x) + '" y="' + r1(y) + '"' + (anchor ? ' text-anchor="' + anchor + '"' : '') + '>' + text + '</text>';
  const arrow = (x1, y1, x2, y2, cls) => '<path class="fig-arrow' + (cls ? ' ' + cls : '') + '" d="M' + P(x1, y1) + ' L' + P(x2, y2) + '" marker-end="url(#fig-arrowhead)"/>';
  const tape = (x) => '<rect class="fig-tape" x="' + r1(x - 5) + '" y="' + (GROUND - 1) + '" width="10" height="4"/>' + label(x, GROUND + 13, 'tape', 'middle');
  const defs = '<defs><marker id="fig-arrowhead" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" class="fig-arrowhead"/></marker></defs>';
  const SIDE = '0 12 266 166';   // a close frame around a side-view figure and its cushion
  function svgWrap(w, h, alt, body, extraCls, vb) {
    return '<svg class="fig' + (extraCls ? ' ' + extraCls : '') + '" viewBox="' + (vb || ('0 0 ' + w + ' ' + h)) + '" role="img" aria-label="' + alt + '">' + defs + body + '</svg>';
  }

  /* The four stages of the full thrust, used by several figures. */
  const READY = { hands: 0 };
  const HANDS = { hands: 26 };
  const BODY = { hands: 26, lean: 12 };
  const FOOT = { hands: 26, lean: 12, step: 22 };

  /* ---------- Feet from above ---------- */
  function shoe(cx, cy, angle, text) {
    return '<g transform="translate(' + cx + ' ' + cy + ') rotate(' + angle + ')"><path class="fig-shoe" d="M-17 0 C-17 -7 -8 -9 2 -8 C12 -7 18 -4 18 0 C18 4 12 7 2 8 C-8 9 -17 7 -17 0 Z"/></g>' +
      (text ? label(cx, cy + 26, text, 'middle') : '');
  }
  const stanceTop = svgWrap(300, 130, 'Feet seen from above: the left foot in front pointing at the cushion, the right foot two shoe-lengths behind and turned out a little.',
    '<rect class="fig-floor" x="4" y="4" width="292" height="122" rx="8"/>' +
    shoe(70, 62, 30, 'back (right) foot') +
    shoe(162, 62, 0, 'front (left) foot') +
    '<path class="fig-measure" d="M88 30 H144 M88 25 v10 M144 25 v10"/>' + label(116, 22, '2 shoe-lengths', 'middle') +
    arrow(186, 62, 236, 62) +
    '<rect class="fig-cushion-top" x="248" y="44" width="14" height="36" rx="5"/>' + label(255, 98, 'cushion', 'middle') +
    label(200, 50, 'toes point here', 'middle'));

  /* ---------- Ready position, labelled ---------- */
  const g = pose(READY);
  const guardSide = svgWrap(300, 170, 'Side view of the ready position: left foot forward, knees slightly bent, back hand beside the hip, the stick pointing at the middle of the cushion.',
    ground(300) + cushion(g.tip.x + 22, g.tip.y) + g.svg +
    '<path class="fig-sight" d="M' + P(g.head.x + 8, g.head.y) + ' L' + P(g.tip.x + 22, g.tip.y) + '"/>' +
    label(g.head.x - 13, g.head.y - 2, 'eyes on', 'end') + label(g.head.x - 13, g.head.y + 11, 'the cushion', 'end') +
    label(g.bh.x - 18, g.bh.y + 8, 'hand by hip', 'end') +
    label(g.tip.x + 26, g.tip.y - 28, 'tip at the middle', 'end') +
    label(100, 138, 'knees soft') +
    label(54, 164, 'back foot', 'end') + label(88, 164, 'front foot'), '', SIDE);

  /* ---------- Two poses overlaid: before (faint) and after ---------- */
  function overlay(alt, from, to, extra) {
    const a = pose(Object.assign({ ghost: true }, from));
    const b = pose(to);
    return svgWrap(300, 170, alt, ground(300) + cushion(b.tip.x - 1, b.tip.y) + a.svg + b.svg + (extra ? extra(a, b) : ''), '', SIDE);
  }
  const handsOnly = overlay('The hands push forward until the tip touches the cushion. The feet and body stay still. Tape marks the front toe.',
    READY, HANDS, (a, b) => arrow(a.bh.x + 4, a.bh.y + 14, b.bh.x + 4, b.bh.y + 14) + label(b.bh.x + 10, b.bh.y + 18, 'hands only') + tape(b.ff.x + 4));
  const handsBody = overlay('Hands push first, then the front knee bends so the body leans forward. The feet stay where they are.',
    HANDS, BODY, (a, b) => arrow(a.sh.x - 2, a.sh.y - 26, b.sh.x + 2, b.sh.y - 26) + label(b.sh.x, b.sh.y - 32, 'then lean', 'middle') +
      label(b.hip.x + 30, 140, 'front knee bends'));

  /* ---------- Full move: animation plus a strip of the four stages ---------- */
  function frame(p, cls) { return '<g class="anim-frame ' + cls + '">' + pose(p).svg + '</g>'; }
  const fin = pose(FOOT);
  const fullAnim = svgWrap(300, 170, 'Animation of the full thrust: ready, hands push, body leans, front foot slides, then back to ready.',
    ground(300) + cushion(fin.tip.x - 1, fin.tip.y) +
    pose(Object.assign({ ghost: true }, READY)).svg +
    frame(READY, 'af1') + frame(HANDS, 'af2') + frame(BODY, 'af3') + frame(FOOT, 'af4') +
    '<g class="anim-frame af1">' + label(150, 24, '1. Ready', 'middle') + '</g>' +
    '<g class="anim-frame af2">' + label(150, 24, '2. Hands', 'middle') + '</g>' +
    '<g class="anim-frame af3">' + label(150, 24, '3. Body', 'middle') + '</g>' +
    '<g class="anim-frame af4">' + label(150, 24, '4. Foot', 'middle') + '</g>', 'fig-anim', SIDE);

  function mini(p, n, text, ok) {
    const q = pose(p);
    // Each small frame is 190 wide; the figure spans about x 44-226, so shift it left.
    return '<g transform="translate(' + (n * 190 - 46) + ' 0)">' + '<path class="fig-ground" d="M44 ' + GROUND + ' H226"/>' + q.svg +
      (ok === undefined ? '' : '<text class="fig-mark ' + (ok ? 'ok' : 'no') + '" x="215" y="40" text-anchor="middle">' + (ok ? '✓' : '✗') + '</text>') +
      '<text class="fig-label big" x="133" y="178" text-anchor="middle">' + text + '</text></g>';
  }
  // Strip of four small frames (scaled to fit), for still reading or printing.
  const fullStrip = svgWrap(776, 186, 'Four stages, in order: 1 ready, 2 hands push, 3 body leans, 4 front foot slides.',
    mini(READY, 0, '1. Ready') + mini(HANDS, 1, '2. Hands') + mini(BODY, 2, '3. Body') + mini(FOOT, 3, '4. Foot'), 'fig-strip');

  /* ---------- Wrong way and right way ---------- */
  const wrongRight = svgWrap(380, 186, 'Wrong way: the front foot steps while the hands are still back. Right way: the hands are already forward before the foot moves.',
    mini({ hands: 0, step: 22 }, 0, 'Foot first', false) + mini({ hands: 26, lean: 6, step: 0 }, 1, 'Tip first', true));

  /* ---------- Map: Britain in 1640 (chapter 1 introduction) ----------
     Coastline as simplified [longitude, latitude] points, drawn with a simple
     projection (longitude shrunk by cos 54 degrees), so the shape is true to life. */
  const MAP = { lon0: -6.6, lat0: 58.9, k: 47, cosLat: 0.588 };
  const prj = (lon, lat) => [r1(8 + (lon - MAP.lon0) * MAP.cosLat * MAP.k), r1(8 + (MAP.lat0 - lat) * MAP.k)];
  const poly = pts => 'M' + pts.map(p => prj(p[0], p[1]).join(' ')).join(' L') + ' Z';
  const line = pts => 'M' + pts.map(p => prj(p[0], p[1]).join(' ')).join(' L');
  const BRITAIN = [
    [-5.71, 50.07], [-5.2, 49.96], [-4.14, 50.36], [-3.64, 50.22], [-3.4, 50.62], [-2.45, 50.58], [-1.95, 50.7],
    [-1.3, 50.82], [-0.79, 50.73], [0.25, 50.74], [0.97, 50.91], [1.32, 51.12], [1.45, 51.38], [0.7, 51.47],
    [0.95, 51.62], [1.28, 51.94], [1.57, 52.08], [1.76, 52.48], [1.73, 52.62], [1.3, 52.94], [0.5, 52.96],
    [0.2, 52.8], [0.34, 53.14], [0.12, 53.6], [-0.08, 54.12], [-0.61, 54.49], [-1.15, 54.64], [-1.38, 54.9],
    [-1.6, 55.3], [-2.0, 55.77], [-2.13, 55.9], [-2.52, 56.0], [-3.2, 55.98], [-3.6, 56.02], [-3.0, 56.2],
    [-2.58, 56.28], [-2.9, 56.45], [-2.58, 56.56], [-2.46, 56.71], [-2.08, 57.15], [-1.78, 57.5], [-2.0, 57.69],
    [-2.52, 57.67], [-3.28, 57.72], [-4.2, 57.5], [-3.77, 57.86], [-3.65, 58.1], [-3.08, 58.44], [-3.02, 58.64],
    [-3.37, 58.67], [-5.0, 58.62], [-5.25, 58.15], [-5.2, 57.9], [-5.7, 57.73], [-5.72, 57.28], [-5.83, 56.98],
    [-6.23, 56.73], [-5.47, 56.42], [-5.6, 56.0], [-5.8, 55.3], [-5.45, 55.7], [-5.0, 55.95], [-4.75, 55.92],
    [-4.63, 55.46], [-4.86, 55.24], [-5.0, 54.9], [-4.86, 54.64], [-4.4, 54.7], [-4.05, 54.83], [-3.6, 54.9],
    [-3.2, 54.95], [-3.64, 54.5], [-3.2, 54.1], [-2.9, 54.07], [-3.05, 53.82], [-3.05, 53.45], [-3.2, 53.38],
    [-3.5, 53.32], [-3.86, 53.34], [-4.3, 53.42], [-4.68, 53.3], [-4.4, 53.1], [-4.77, 52.8], [-4.4, 52.88],
    [-4.05, 52.72], [-4.08, 52.41], [-4.7, 52.1], [-5.3, 51.88], [-5.05, 51.68], [-4.7, 51.67], [-4.3, 51.7],
    [-4.3, 51.56], [-3.95, 51.6], [-3.17, 51.45], [-2.7, 51.6], [-2.95, 51.45], [-2.98, 51.34], [-3.5, 51.2],
    [-4.2, 51.2], [-4.53, 51.02], [-4.94, 50.54], [-5.48, 50.21]
  ];
  const ISLANDS = [
    [[-1.58, 50.67], [-1.3, 50.77], [-1.07, 50.69], [-1.3, 50.58]],            // Isle of Wight
    [[-6.2, 57.7], [-5.65, 57.6], [-5.9, 57.15], [-6.5, 57.35]],               // Skye
    [[-6.3, 56.6], [-5.7, 56.5], [-5.85, 56.3], [-6.35, 56.3]],                // Mull
    [[-6.45, 55.9], [-6.05, 55.85], [-6.1, 55.6], [-6.45, 55.7]]               // Islay
  ];
  const BORDERS = [
    [[-3.05, 54.98], [-2.6, 55.15], [-2.2, 55.35], [-2.03, 55.8]],                         // England and Scotland
    [[-3.0, 53.25], [-3.1, 52.9], [-3.05, 52.5], [-3.0, 52.1], [-2.85, 51.75], [-2.65, 51.6]] // England and Wales
  ];
  function town(lon, lat, name, dx, dy, anchor, cls) {
    const p = prj(lon, lat);
    return '<g class="map-town' + (cls ? ' ' + cls : '') + '"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (cls ? 4.2 : 3) + '"/>' +
      '<text x="' + r1(p[0] + dx) + '" y="' + r1(p[1] + dy) + '" text-anchor="' + anchor + '">' + name + '</text></g>';
  }
  function area(lon, lat, name, cls) {
    const p = prj(lon, lat);
    return '<text class="' + (cls || 'map-country') + '" x="' + p[0] + '" y="' + p[1] + '" text-anchor="middle">' + name + '</text>';
  }
  const hunt = prj(-0.18, 52.33), lond = prj(-0.13, 51.51);
  const map1640 = '<svg class="fig fig-map" viewBox="0 0 258 440" role="img" aria-label="Map of Great Britain. Scotland is in the north, England in the south, Wales in the west. Edinburgh is marked in Scotland. In the east of England, Huntingdon is marked about sixty miles north of London, with Cambridge just to its south-east.">' +
    '<rect class="map-sea" x="0" y="0" width="258" height="440" rx="8"/>' +
    '<path class="map-land" d="' + poly(BRITAIN) + ISLANDS.map(poly).join(' ') + '"/>' +
    BORDERS.map(b => '<path class="map-border" d="' + line(b) + '"/>').join('') +
    area(-4.3, 57.1, 'SCOTLAND') + area(-1.3, 53.55, 'ENGLAND') + area(-3.8, 51.95, 'WALES', 'map-country small') +
    area(1.0, 56.3, 'North Sea', 'map-water') +
    // The road from London to Huntingdon, with its distance.
    '<path class="map-road" d="M' + lond.join(' ') + ' L' + hunt.join(' ') + '"/>' +
    town(-3.19, 55.95, 'Edinburgh', -6, -5, 'end') +
    town(-0.13, 51.51, 'London', -6, 12, 'end') +
    town(0.12, 52.2, 'Cambridge', 6, 11, 'start') +
    town(-0.18, 52.33, 'Huntingdon', 0, -9, 'middle', 'here') +
    '<text class="map-note" x="' + r1(lond[0] - 5) + '" y="' + r1((lond[1] + hunt[1]) / 2 + 3) + '" text-anchor="end">60 miles</text>' +
    '<text class="map-note" x="250" y="432" text-anchor="end">N ↑</text>' +
    '</svg>';

  root.FIGURES = {
    map_1640: { svg: map1640, caption: 'Britain in 1640: two kingdoms, England (with Wales) and Scotland, under one king. The story begins in Huntingdon.' },
    stance_top: { svg: stanceTop, caption: 'Your feet, seen from above.' },
    guard_side: { svg: guardSide, caption: 'The ready position (a guard), seen from the side.' },
    hands_only: { svg: handsOnly, caption: 'Faint figure: before. Dark figure: after. Only the hands moved.' },
    hands_body: { svg: handsBody, caption: 'Hands first, then the front knee bends. The feet do not move.' },
    full_thrust: { svg: fullAnim + fullStrip, caption: 'Hand, body, foot: the tip is already moving before the foot slides. Then slide back to the ready position.' },
    wrong_right: { svg: wrongRight, caption: 'If your foot moves first, the cushion gets a warning. Lead with the tip.' }
  };
})(typeof window !== 'undefined' ? window : globalThis);
