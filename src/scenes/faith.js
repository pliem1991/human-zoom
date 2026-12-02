// 1.400 năm trước — các tôn giáo phổ quát lan theo đường buôn, nối những người xa lạ (Sapiens, chương 12).
import { P, sheet, strip, patterned, slits, scallop, circle, ellipse, ridge, peaks, rays, cloud, tuft, star4, bird, rng, f, TAU } from '../paper.js';
import { drawBeast, drawDoll } from '../critters.js';

const C = { x: 0, y: -90, r: 84 };

// Hình ghép cục bộ: ['f', path, slot] hoặc ['s', path, độ dày, slot].
const mk = (defs) => defs.map((d) => (d[0] === 'f' ? { p: P(d[1]), c: d[2] } : { p: P(d[1]), w: d[2], c: d[3] }));
const put = (ctx, parts, x, y, s, flip, cols, lift = 0, rot = 0) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(s * flip, s);
  for (const q of parts) {
    if (q.w) strip(ctx, q.p, cols[q.c] || cols[0], q.w, lift / s);
    else sheet(ctx, q.p, cols[q.c] || cols[0], lift / s);
  }
  ctx.restore();
};
const rect = (x, y, w, h) => `M${f(x)} ${f(y)}h${f(w)}v${f(h)}h${f(-w)}Z`;
const eave = (x, y, w, h) => `M${f(x - w)} ${f(y - 3)}Q${f(x - w * 0.55)} ${f(y - h * 0.2)} ${f(x - w * 0.4)} ${f(y - h)}H${f(x + w * 0.4)}Q${f(x + w * 0.55)} ${f(y - h * 0.2)} ${f(x + w)} ${f(y - 3)}L${f(x + w * 0.9)} ${f(y)}H${f(x - w * 0.9)}Z`;
const cypress = (x, y, w, h) => `M${x} ${y}Q${f(x - w)} ${f(y - h * 0.45)} ${x} ${f(y - h)}Q${f(x + w)} ${f(y - h * 0.45)} ${x} ${y}Z`;
const arch = (x, y, w, h) => `M${f(x - w)} ${y}V${f(y - h + w)}A${w} ${w} 0 0 1 ${f(x + w)} ${f(y - h + w)}V${y}Z`;

const CAMEL = mk([
  ['s', 'M-16 -40L-14 0M20 -40L18 0M-28 -42L-32 0M30 -42L34 0', 6, 0],
  ['f', ellipse(0, -52, 40, 17) + ellipse(-2, -70, 19, 14), 0],
  ['s', 'M32 -56Q54 -62 54 -98', 9, 0],
  ['f', ellipse(62, -102, 13, 7), 0],
  ['f', 'M-24 -86h44v24h-44Z', 1],
]);
// Áo choàng, mũ nón và đèn lồng của khách hành hương.
const ROBE = mk([['f', 'M-10 -80L-15 -10H15L10 -80Z', 0], ['s', 'M-9 -56H9', 3, 1]]);
const HATS = [
  null,
  mk([['f', 'M-17 -97L0 -113L17 -97Z', 0]]),
  mk([['f', ellipse(0, -101, 12, 7), 0]]),
  mk([['f', 'M-12 -90Q-14 -108 0 -108Q14 -108 12 -90Q0 -100 -12 -90Z', 0]]),
];
const FLAG = P('M-7 0H7V14L0 20L-7 14Z');
const LANTERN = mk([['s', 'M0 0L16 -14', 2, 1], ['f', 'M10 -12h12l2 6l-2 12h-12l-2 -12Z', 0], ['s', 'M9 -12h14', 2.5, 1]]);

export default {
  id: 'faith',
  when: '1.400 năm trước',
  title: 'Tôn giáo phổ quát nối những người xa lạ',
  portal: C,
  build() {
    const rnd = rng(1400);

    // Hoàng hôn tím: các vòng giấy sáng dần về phía ô cửa tròn.
    const sky = [[660, '#33286A', 40], [540, '#40307C', 36], [430, '#51398C', 32], [330, '#6A4698', 28], [240, '#8A58A4', 24], [170, '#B274A6', 20]]
      .map(([r, c, n]) => [P(scallop(C.x, C.y, r, n, 0.035)), c]);
    const rayA = P(rays(0, 0, 138, 226, 24, 0.4));
    let sA = '', sB = '', sC = '';
    for (let i = 0; i < 54; i++) {
      const x = rnd() * 1900 - 950, y = -470 + rnd() * 330, r = 4 + rnd() * 6;
      if (Math.hypot(x - C.x, y - C.y) < 250) continue;
      if (i % 3 === 0) sA += star4(x, y, r); else if (i % 3 === 1) sB += star4(x, y, r); else sC += circle(x, y, r * 0.3);
    }
    const stars = [P(sA), P(sB), P(sC)];
    const clouds = [[-560, -250, 240], [520, -280, 260], [-760, -150, 160], [700, -170, 170]].map(([x, y, w]) => P(cloud(x, y, w)));

    // Núi xa và đường buôn có đoàn lạc đà.
    const mount = P(peaks({ seed: 5, y: -10, amp: 120, steps: 8 }));
    const mountPat = P(slits({ y0: -110, y1: 40, dx: 74, dy: 30, len: 26, h: 5, seed: 2 }));
    const farRidge = P(ridge({ seed: 11, y: 26, amp: 12, steps: 6 }));
    const trail = P('M-1100 14L1100 -8');

    // Đồi sau: nhà thờ đá có cửa sổ tròn, chùa tháp nhiều tầng.
    const back = P(ridge({ seed: 18, y: 70, amp: 12, steps: 8 }));
    const nave = P(rect(-314, 2, 124, 80));
    const naveRoof = P('M-322 2L-252 -44L-182 2Z');
    const belfry = P(rect(-212, -64, 44, 146));
    const belfryRoof = P('M-218 -64L-190 -110L-162 -64Z');
    const bellArch = P(arch(-190, -24, 11, 32));
    const churchWin = P(circle(-252, -12, 13));
    const churchWinIn = P(circle(-252, -12, 8.5) + arch(-290, 50, 6, 24) + arch(-268, 50, 6, 24));
    const churchDoor = P(arch(-236, 82, 12, 36));
    const bell = P('M-6 0Q-6 -12 0 -13Q6 -12 6 0Z');
    let pb = '', pr = '', pw = '';
    for (let i = 0; i < 4; i++) {
      const yb = 80 - i * 44, w = 50 - i * 8;
      pb += rect(250 - w, yb - 30, w * 2, 30);
      pr += eave(250, yb - 30, w + 22, 16);
      pw += arch(250, yb - 2, 6, 18);
    }
    const pagBody = P(pb), pagRoofs = P(pr), pagWin = P(pw);
    const pagSpire = P('M250 -98V-140');
    const pagRings = P(ellipse(250, -112, 8, 3) + ellipse(250, -122, 6, 2.5) + circle(250, -142, 4));

    // Đồi chính: cổng tròn hoa văn (cổng), toà nhà mái vòm có tháp mảnh, bảo tháp.
    const hill = P(ridge({ seed: 26, y: 142, amp: 10, steps: 8 }));
    const hillPat = P(slits({ y0: 160, y1: 440, dx: 62, dy: 30, len: 24, h: 5, seed: 7 }));
    const path = P('M0 138Q-150 164 -40 214Q110 262 -30 318Q-190 372 -40 480');
    const steps = [P(rect(-214, 78, 428, 70)), P(rect(-184, 54, 368, 26)), P(rect(-152, 30, 304, 26))];
    const ring = P(scallop(C.x, C.y, 124, 24, 0.035));
    const petals = P(rays(C.x, C.y, 91, 121, 12, 0.92));
    const petalsIn = P(rays(C.x, C.y, 91, 108, 12, 0.5));
    let pd = '';
    for (let i = 0; i < 12; i++) pd += circle(C.x + Math.cos(((i + 0.5) / 12) * TAU) * 113, C.y + Math.sin(((i + 0.5) / 12) * TAU) * 113, 6);
    const petalDots = P(pd);
    const rim = P(circle(C.x, C.y, 93));
    const rimIn = P(circle(C.x, C.y, 87));
    const hall = P(rect(-482, 72, 164, 84));
    const dome = P('M-466 72Q-474 0 -400 -26Q-326 0 -334 72Z');
    const domePat = P(slits({ x0: -470, x1: -330, y0: -14, y1: 70, dx: 26, dy: 15, len: 16, h: 5, seed: 4 }));
    const domeBand = P(rect(-470, 66, 140, 9));
    const finials = P('M-400 -26V-46M-522 -112V-126M400 -46V-60');
    const finialBalls = P(circle(-400, -49, 5) + circle(-522, -129, 4) + circle(400, -63, 5));
    const hallDoor = P(arch(-400, 156, 15, 50));
    const hallWin = P(arch(-450, 132, 8, 30) + arch(-350, 132, 8, 30));
    const tower = P(rect(-533, -74, 22, 232));
    const towerCap = P('M-536 -74L-522 -114L-508 -74Z');
    const balcony = P(rect(-540, -22, 36, 8) + rect(-538, -78, 32, 6));
    const towerWin = P(arch(-522, -34, 4, 16) + arch(-522, 40, 4, 16));
    const stupaBase = P(rect(308, 128, 184, 30) + rect(330, 104, 140, 26));
    const stupaDome = P('M340 104A60 60 0 0 1 460 104Z');
    const stupaBand = P('M344 92Q400 108 456 92');
    const harmika = P(rect(385, 28, 30, 18));
    const spire = P('M387 28L400 -46L413 28Z');
    const spireRings = P('M389 16H411M392 0H408M395 -16H405');
    const stupaNiche = P(arch(400, 104, 9, 26));
    const flagStr = P('M400 -44Q340 20 286 96M400 -44Q460 20 514 96M286 96V150M514 96V150');
    const flags = [];
    for (let i = 1; i < 6; i++) {
      const k = i / 6, u = 1 - k, x = u * u * 400 + 2 * u * k * 340 + k * k * 286, y = u * u * -44 + 2 * u * k * 20 + k * k * 96;
      flags.push([x, y, i], [800 - x, y, i + 2]);
    }

    // Miếu nhỏ ven đường, lư hương, cây.
    const shrinePost = P(rect(296, 300, 28, 40));
    const shrineBox = P(rect(284, 262, 52, 40));
    const shrineRoof = P('M272 264L310 236L348 264Z');
    const shrineWin = P(arch(310, 300, 8, 24));
    const burnerBowl = P('M212 318Q212 336 234 336Q256 336 256 318Z');
    const burnerLegs = P('M226 334L220 348M242 334L248 348');
    const sticks = P('M228 318L224 296M234 318V292M240 318L244 296');
    const midTrees = [[-560, 330, 24, 150], [-600, 336, 20, 110], [470, 330, 22, 140], [520, 336, 18, 100]].map(([x, y, w, h]) => P(cypress(x, y, w, h)));
    const bigTrees = [[-730, 470, 80, 520], [-830, 480, 70, 420], [760, 470, 84, 500], [850, 480, 70, 400]].map(([x, y, w, h]) => P(cypress(x, y, w, h)));
    const treePat = P(slits({ y0: -40, y1: 460, dx: 36, dy: 30, len: 18, h: 6, seed: 9 }));

    // Tiền cảnh: đèn đá, dây cờ, hoa.
    const front = P(ridge({ seed: 44, y: 428, amp: 16, steps: 6 }));
    const stoneL = P(rect(-548, 400, 16, 70) + rect(-566, 368, 52, 34) + 'M-576 370L-540 344L-504 370Z' + rect(-560, 466, 40, 10));
    const stoneR = P(rect(560, 410, 16, 70) + rect(542, 378, 52, 34) + 'M532 380L568 354L604 380Z' + rect(548, 474, 40, 10));
    const stoneWin = P(rect(-550, 376, 20, 20) + rect(558, 386, 20, 20));
    const halos = [[-540, 386], [568, 396]];
    const tufts = [[-380, 494, 80, 3], [-180, 500, 56, 5], [220, 500, 60, 8], [400, 494, 84, 11], [-680, 490, 90, 13], [700, 492, 96, 17]].map(([x, y, h, sd]) => P(tuft(x, y, h, 8, sd)));
    let fl = '';
    for (let i = 0; i < 20; i++) fl += circle(rnd() * 1500 - 750, 430 + rnd() * 30, 3 + rnd() * 2);
    const flowers = P(fl);
    const cornerStr = P('M-1100 -440Q-800 -300 -470 -400M1100 -440Q800 -300 470 -400');
    const cornerFlags = [];
    for (let i = 1; i < 10; i++) {
      const k = i / 10, u = 1 - k;
      const x = u * u * -1100 + 2 * u * k * -800 + k * k * -470, y = u * u * -440 + 2 * u * k * -300 + k * k * -400;
      cornerFlags.push([x, y, i], [-x, y, i + 3]);
    }
    const flagCols = ['#F2A33A', '#F4EEF8', '#2FA7A0', '#E06A7A', '#F2C45A'];

    // Khách hành hương dọc lối mòn: [x, y, cỡ, hướng, màu áo, kiểu mũ, có đèn].
    const pilgrims = [[-88, 170, 0.5, 1, '#F2A33A', 0, 1], [-56, 206, 0.58, -1, '#F4EEF8', 2, 0], [-22, 222, 0.62, 1, '#3E6FB0', 1, 1], [40, 268, 0.8, -1, '#F2A33A', 0, 1],
      [78, 284, 0.84, -1, '#8E4A6E', 3, 0], [-36, 326, 0.98, 1, '#F4EEF8', 2, 1], [-118, 392, 1.18, 1, '#2FA7A0', 1, 1], [-176, 404, 1.22, 1, '#C8642F', 3, 0]];
    const drawFlags = (ctx, list, t, s) => {
      for (const [x, y, i] of list) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(Math.sin(t * 2.2 + i * 1.3) * 0.22);
        ctx.scale(s, s);
        sheet(ctx, FLAG, flagCols[i % 5], 0);
        ctx.restore();
      }
    };
    const glowDot = (ctx, x, y, r, t, ph) => {
      ctx.globalAlpha = 0.22 + 0.1 * Math.sin(t * 2 + ph);
      ctx.beginPath();
      ctx.arc(x, y, r, 0, TAU);
      ctx.fillStyle = '#FFE08A';
      ctx.fill();
      ctx.globalAlpha = 1;
    };

    return [
      { d: -1, draw(ctx, t) {
        ctx.fillStyle = '#2A2158';
        ctx.fillRect(-1500, -1100, 3000, 2200);
        for (const [p, c] of sky) sheet(ctx, p, c, 7);
        ctx.save();
        ctx.translate(C.x, C.y);
        ctx.rotate(t * 0.04);
        sheet(ctx, rayA, '#F2C9A8', 0);
        ctx.restore();
      } },
      { d: -0.9, fine: true, draw(ctx, t) {
        stars.forEach((p, i) => {
          ctx.globalAlpha = 0.55 + 0.45 * Math.sin(t * 1.1 + i * 2.1);
          sheet(ctx, p, '#FFE9B0', 0);
        });
        ctx.globalAlpha = 1;
        clouds.forEach((p, i) => {
          ctx.save();
          ctx.translate(Math.sin(t * 0.05 + i * 1.7) * 30, 0);
          sheet(ctx, p, i % 2 ? '#7A559E' : '#5E4490', 5);
          ctx.restore();
        });
      } },
      { d: -0.7, draw(ctx) {
        patterned(ctx, mount, '#4A4A9A', mountPat, '#5A5AAC', 6);
        sheet(ctx, farRidge, '#3A3F8A', 5);
        strip(ctx, trail, '#6A6AB8', 5, 0);
      } },
      { d: -0.7, fine: true, draw(ctx, t) {
        // Đoàn lạc đà nhỏ đi ngang đường buôn.
        for (let i = 0; i < 5; i++) {
          const x = ((t * 7 + i * 62) % 2300) - 1150;
          put(ctx, CAMEL, x, 4 - x * 0.01 + Math.abs(Math.sin(t * 2 + i)) * 1.2, 0.34, 1, ['#1F1B4A', i % 2 ? '#F2A33A' : '#2FA7A0'], 0);
        }
        drawDoll(ctx, 'walk', ((t * 7 + 330) % 2300) - 1150, 3, 0.3, 1, '#1F1B4A', 0);
      } },
      { d: -0.3, draw(ctx, t) {
        sheet(ctx, back, '#39327A', 6);
        sheet(ctx, belfry, '#A9A0C6', 4);
        sheet(ctx, belfryRoof, '#6E4B7A', 3);
        sheet(ctx, bellArch, '#2A2158', 0);
        ctx.save();
        ctx.translate(-190, -44);
        ctx.rotate(Math.sin(t * 1.6) * 0.35);
        ctx.translate(0, 13);
        sheet(ctx, bell, '#F2C45A', 0);
        ctx.restore();
        sheet(ctx, nave, '#B9B0D2', 4);
        sheet(ctx, naveRoof, '#6E4B7A', 4);
        sheet(ctx, churchWin, '#6E4B7A', 0);
        sheet(ctx, churchWinIn, '#FFD877', 0);
        sheet(ctx, churchDoor, '#4A3566', 0);
        strip(ctx, pagSpire, '#F2C45A', 4, 1);
        sheet(ctx, pagRings, '#F2C45A', 0);
        sheet(ctx, pagBody, '#E6D8E0', 3);
        sheet(ctx, pagWin, '#FFD877', 0);
        sheet(ctx, pagRoofs, '#8A3250', 4);
      } },
      { d: 0, draw(ctx) {
        patterned(ctx, hill, '#473C88', hillPat, '#53479A', 7);
        strip(ctx, path, '#BBA4D8', 46, 0);
        strip(ctx, path, '#D2C0E6', 30, 0);
        steps.forEach((p, i) => sheet(ctx, p, ['#8E84BE', '#A39ACC', '#B9B0DA'][i], 5));
        // Cổng tròn: vòng hoa văn cánh hình học quanh ô cửa sáng.
        sheet(ctx, ring, '#5B4BA0', 8);
        sheet(ctx, petals, '#F2C45A', 0);
        sheet(ctx, petalsIn, '#5B4BA0', 0);
        sheet(ctx, petalDots, '#F4EEF8', 0);
        sheet(ctx, rim, '#F4EEF8', 4);
        sheet(ctx, rimIn, '#F2A33A', 0);
        sheet(ctx, tower, '#EDE6F2', 4);
        sheet(ctx, towerCap, '#2FA7A0', 3);
        sheet(ctx, balcony, '#D8CCE6', 2);
        sheet(ctx, towerWin, '#FFD877', 0);
        patterned(ctx, dome, '#2FA7A0', domePat, '#58C4B8', 6);
        sheet(ctx, hall, '#EDE6F2', 5);
        sheet(ctx, domeBand, '#F2C45A', 0);
        sheet(ctx, hallDoor, '#FFD877', 0);
        sheet(ctx, hallWin, '#FFD877', 0);
        sheet(ctx, stupaDome, '#F4EEF8', 6);
        strip(ctx, stupaBand, '#F2A33A', 5, 0);
        sheet(ctx, stupaBase, '#D8CCE6', 5);
        sheet(ctx, stupaNiche, '#FFD877', 0);
        sheet(ctx, spire, '#F2A33A', 3);
        strip(ctx, spireRings, '#C8642F', 3, 0);
        sheet(ctx, harmika, '#F2C45A', 3);
        strip(ctx, finials, '#F2C45A', 3, 0);
        sheet(ctx, finialBalls, '#F2C45A', 0);
      } },
      { d: 0, fine: true, draw(ctx, t) {
        strip(ctx, flagStr, '#2A2158', 2, 0);
        drawFlags(ctx, flags, t, 0.8);
        drawDoll(ctx, 'stand', -372, 158, 0.42, 1, '#F4EEF8', 1.5);
        drawDoll(ctx, 'walk', -340, 162, 0.42, -1, '#3E6FB0', 1.5);
        drawDoll(ctx, 'sit', 330, 162, 0.5, 1, '#F2A33A', 1.5);
        drawDoll(ctx, 'sit', 296, 166, 0.5, 1, '#C8642F', 1.5);
        drawDoll(ctx, 'tell', -150, 78, 0.34, 1, '#F4EEF8', 1);
        drawDoll(ctx, 'stand', 156, 78, 0.34, -1, '#F2A33A', 1);
      } },
      { d: 0.15, fine: true, draw(ctx, t) {
        // Bồ câu trắng lượn quanh tháp.
        for (let i = 0; i < 6; i++) {
          const a = t * 0.4 + (i * TAU) / 6, side = i % 2 ? 1 : -1;
          strip(ctx, P(bird(side * 400 + Math.cos(a) * 120, -230 + (i % 3) * 16 + Math.sin(a) * 30, 0.75, Math.sin(t * 6 + i * 2))), '#F4EEF8', 4, 0);
        }
      } },
      { d: 0.3, draw(ctx, t) {
        pilgrims.forEach(([x, y0, s, fl2, robe, hat, lamp], i) => {
          const y = y0 + Math.abs(Math.sin(t * 2 + i * 1.4)) * 2 * s;
          drawDoll(ctx, lamp ? 'hold' : 'walk', x, y, s, fl2, '#2A1F4A', 3);
          put(ctx, ROBE, x, y, s, fl2, [robe, '#2A1F4A'], 0);
          if (HATS[hat]) put(ctx, HATS[hat], x, y, s, fl2, [hat === 1 ? '#E6D6A8' : hat === 2 ? '#F4EEF8' : robe], 0);
          if (lamp) {
            const lx = x + fl2 * 22 * s, ly = y - 76 * s;
            glowDot(ctx, lx + fl2 * 16 * s, ly - 8 * s, 20 * s, t, i);
            put(ctx, LANTERN, lx, ly, s, fl2, ['#FFD877', '#2A1F4A'], 0);
          }
        });
      } },
      { d: 0.5, draw(ctx, t) {
        midTrees.forEach((p, i) => sheet(ctx, p, i % 2 ? '#1F3A5A' : '#274B63', 4));
        drawBeast(ctx, 'horse', -420, 338, 0.8, -1, ['#8A7A9A', '#4A3A5A', '#6E5F7E'], 2);
        drawDoll(ctx, 'sit', -330, 340, 0.9, -1, '#3E6FB0', 3);
        drawDoll(ctx, 'stand', -500, 340, 0.9, 1, '#8E4A6E', 3);
        // Khói hương bay lên rồi tan.
        for (let i = 0; i < 5; i++) {
          const life = (t * 0.09 + i / 5) % 1;
          ctx.globalAlpha = Math.min(1, (1 - life) * 1.6) * 0.8;
          ctx.beginPath();
          ctx.arc(234 + Math.sin(life * 5 + i * 2) * 14, 290 - life * 120, 5 + life * 14, 0, TAU);
          ctx.fillStyle = i % 2 ? '#D2C0E6' : '#BBA4D8';
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        strip(ctx, sticks, '#C8642F', 2, 0);
        strip(ctx, burnerLegs, '#8A6420', 4, 1);
        sheet(ctx, burnerBowl, '#C9942B', 3);
        sheet(ctx, shrinePost, '#8E84BE', 3);
        sheet(ctx, shrineBox, '#B9B0DA', 4);
        sheet(ctx, shrineRoof, '#8A3250', 4);
        glowDot(ctx, 310, 288, 22, t, 2);
        sheet(ctx, shrineWin, '#FFD877', 0);
        drawDoll(ctx, 'sit', 392, 344, 0.95, -1, '#F2A33A', 3);
        drawDoll(ctx, 'knap', 170, 346, 0.95, 1, '#C8642F', 3);
      } },
      { d: 0.75, draw(ctx) {
        bigTrees.forEach((p, i) => patterned(ctx, p, i % 2 ? '#16294A' : '#1C3554', treePat, i % 2 ? '#1E3760' : '#26456A', 6));
      } },
      { d: 1.3, draw(ctx, t) {
        sheet(ctx, front, '#1B163F', 9);
        tufts.forEach((p, i) => sheet(ctx, p, i % 2 ? '#2A2560' : '#15112F', 5));
        sheet(ctx, flowers, '#F4EEF8', 0);
        sheet(ctx, stoneL, '#6A5F9E', 6);
        sheet(ctx, stoneR, '#6A5F9E', 6);
        halos.forEach(([x, y], i) => glowDot(ctx, x, y, 44, t, i * 2));
        sheet(ctx, stoneWin, '#FFD877', 0);
        strip(ctx, cornerStr, '#15112F', 3, 0);
        drawFlags(ctx, cornerFlags, t, 2.2);
      } },
    ];
  },
};
