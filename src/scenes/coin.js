// 2.500 năm trước — những đồng xu đầu tiên ở Lydia: tiền là niềm tin mà ai cũng chấp nhận (Sapiens, chương 10).
import { P, sheet, strip, patterned, slits, scallop, circle, ellipse, ridge, rays, cloud, flame, star4, bird, rng, f, TAU } from '../paper.js';
import { drawDoll } from '../critters.js';

const C = { x: 0, y: -110, r: 82 };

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
// Vò hai quai (amphora), đáy tại (x, y).
const amphora = (x, y, s) => `M${f(x - 7 * s)} ${f(y - 62 * s)}L${f(x - 6 * s)} ${f(y - 46 * s)}Q${f(x - 24 * s)} ${f(y - 36 * s)} ${f(x - 18 * s)} ${f(y - 14 * s)}Q${f(x - 12 * s)} ${f(y)} ${f(x)} ${f(y)}` +
  `Q${f(x + 12 * s)} ${f(y)} ${f(x + 18 * s)} ${f(y - 14 * s)}Q${f(x + 24 * s)} ${f(y - 36 * s)} ${f(x + 6 * s)} ${f(y - 46 * s)}L${f(x + 7 * s)} ${f(y - 62 * s)}Z`;
const handles = (x, y, s) => `M${f(x - 6 * s)} ${f(y - 58 * s)}Q${f(x - 20 * s)} ${f(y - 56 * s)} ${f(x - 16 * s)} ${f(y - 38 * s)}M${f(x + 6 * s)} ${f(y - 58 * s)}Q${f(x + 20 * s)} ${f(y - 56 * s)} ${f(x + 16 * s)} ${f(y - 38 * s)}`;
// Mái bạt kẻ sọc có diềm vỏ sò.
const awning = (x, y, w, h) => {
  let st = '', val = '';
  for (let i = 0; i * 26 < w + 40; i += 2) st += rect(x - w / 2 - 20 + i * 26, y - 10, 26, h + 40);
  for (let xx = x - w / 2 - 6; xx < x + w / 2 + 16; xx += 22) val += circle(xx, y + h, 11);
  return { top: P(`M${x - w / 2 + 14} ${y}H${x + w / 2 - 14}L${x + w / 2 + 16} ${y + h}H${x - w / 2 - 16}Z`), st: P(st), val: P(val) };
};
const flag = (x, y, w, h, t, ph) => {
  const a = Math.sin(t * 2.6 + ph) * h * 0.3, b = Math.sin(t * 2.6 + ph + 1.6) * h * 0.3;
  return P(`M${x} ${y}Q${f(x + w * 0.5)} ${f(y + a)} ${f(x + w)} ${f(y + h * 0.5 + b)}Q${f(x + w * 0.5)} ${f(y + h + a)} ${x} ${y + h}Z`);
};

const SHIP = mk([
  ['f', 'M-52 0Q0 16 52 0L66 -18H-60Z', 0],
  ['s', 'M0 -18V-94', 3, 0],
  ['f', 'M-36 -90H36L30 -30H-30Z', 1],
  ['f', 'M-34 -68H34L32 -52H-32Z', 2],
]);
const CAMEL = mk([
  ['s', 'M-16 -40L-14 0M20 -40L18 0', 5, 2],
  ['s', 'M-28 -42L-32 0M30 -42L34 0', 6, 0],
  ['s', 'M-38 -56L-46 -34', 3, 0],
  ['f', ellipse(0, -52, 40, 17), 0],
  ['f', ellipse(-2, -70, 19, 14), 0],
  ['s', 'M32 -56Q54 -62 54 -98', 9, 0],
  ['f', ellipse(62, -102, 13, 7), 0],
  ['f', 'M-27 -86h48v25h-48Z', 1],
  ['s', 'M-27 -74h48', 3, 3],
]);
const DONKEY = mk([
  ['s', 'M-12 -30L-12 0M14 -30L14 0', 5, 2],
  ['s', 'M-24 -32L-26 0M24 -32L26 0', 5.5, 0],
  ['s', 'M-34 -42L-42 -22', 3, 0],
  ['f', ellipse(0, -40, 34, 15), 0],
  ['s', 'M24 -44L40 -64', 13, 0],
  ['f', ellipse(50, -66, 15, 8), 0],
  ['s', 'M40 -72L36 -93M46 -72L47 -94', 4, 0],
  ['f', 'M-22 -64h36v24h-36Z', 1],
]);
const PAN = mk([['s', 'M0 0L-13 28M0 0L13 28', 1.6, 0], ['f', 'M-16 28Q0 42 16 28Z', 1]]);
const HAMMER = mk([['s', 'M0 0V-30', 4, 0], ['f', 'M-11 -40h22v12h-22Z', 1]]);

export default {
  id: 'coin',
  when: '2.500 năm trước',
  title: 'Tiền xu ra đời: niềm tin mà ai cũng chấp nhận',
  portal: C,
  build() {
    const rnd = rng(640);

    // Trời kem ấm, quầng sáng quanh đồng xu lớn.
    const sky = [[600, '#F8EBD0', 36], [430, '#FBF1DC', 30], [270, '#FFF8E8', 24]].map(([r, c, n]) => [P(scallop(C.x, C.y, r, n, 0.03)), c]);
    const rayA = P(rays(0, 0, 122, 196, 24, 0.5));
    const rayB = P(rays(0, 0, 208, 236, 48, 0.3));
    const clouds = [[-540, -330, 210], [-300, -262, 120], [500, -320, 200], [690, -230, 130]].map(([x, y, w]) => P(cloud(x, y, w)));

    // Mũi đất, đền nhỏ, biển và thuyền buôn.
    const capeL = P('M-1100 -60Q-820 -140 -560 -86Q-400 -50 -280 -22V80H-1100Z');
    const capeR = P('M1100 -40Q860 -96 640 -60Q480 -36 360 -20V80H1100Z');
    const capePat = P(slits({ y0: -100, y1: 20, dx: 60, dy: 24, len: 22, h: 4, seed: 4 }));
    const temple = P(rect(-742, -118, 92, 8) + 'M-748 -158L-696 -182L-644 -158Z' + rect(-744, -158, 96, 7));
    const cols = P('M-734 -118V-151M-715 -118V-151M-696 -118V-151M-677 -118V-151M-658 -118V-151');
    const sea = P(rect(-1100, -24, 2200, 240));
    const seaIn = P('M-1100 30Q-400 18 100 30Q600 42 1100 26V220H-1100Z');
    const glints = P('M-520 -6h70M-180 12h50M130 -4h80M420 16h60M-380 50h90M250 56h110M-40 70h60M620 48h70');

    // Phố cảng: nhà tường kem và đất nung.
    let bA = '', bB = '', roofs = '', win = '', domes = '';
    for (let i = 0; i < 14; i++) {
      const side = i % 2 ? 1 : -1;
      const w = 96 + rnd() * 70, x = side * (300 + Math.floor(i / 2) * 118 + rnd() * 24), top = -150 + rnd() * 150;
      if (i % 3) bA += rect(x - w / 2, top, w, 340); else bB += rect(x - w / 2, top, w, 340);
      roofs += rect(x - w / 2 - 5, top - 8, w + 10, 10);
      for (let wy = top + 22; wy < 100; wy += 54) win += `M${f(x - 20)} ${f(wy + 26)}v-16a7 7 0 0 1 14 0v16ZM${f(x + 8)} ${f(wy + 26)}v-16a7 7 0 0 1 14 0v16Z`;
      if (i % 4 === 1) domes += `M${f(x - 26)} ${f(top - 8)}a26 24 0 0 1 52 0Z`;
    }
    const blockA = P(bA), blockB = P(bB), roofP = P(roofs), winP = P(win), domeP = P(domes);
    const quay = P(rect(-1100, 112, 2200, 80));

    // Quảng trường, cổng chợ và đồng xu treo (cổng).
    const plaza = P(ridge({ seed: 11, y: 160, amp: 5, steps: 7 }));
    const plazaPat = P(slits({ y0: 176, y1: 420, dx: 58, dy: 22, len: 30, h: 4, seed: 7 }));
    const pillars = P(rect(-232, -236, 36, 412) + rect(196, -236, 36, 412));
    const pillarEnds = P(rect(-240, -246, 52, 14) + rect(188, -246, 52, 14) + rect(-240, 164, 52, 14) + rect(188, 164, 52, 14));
    const flutes = P('M-220 -224V158M-208 -224V158M208 -224V158M220 -224V158');
    const beam = P(rect(-268, -282, 536, 38));
    const beamPat = P(slits({ x0: -270, x1: 270, y0: -272, y1: -252, dx: 30, dy: 14, len: 16, h: 5, seed: 3 }));
    let tl = '';
    for (let x = -256; x <= 256; x += 32) tl += circle(x, -284, 12);
    const tiles = P(tl);
    const chains = P('M-78 -244L-46 -205M78 -244L46 -205');
    const rimOut = P(scallop(C.x, C.y, 106, 44, 0.02));
    let bd = '';
    for (let i = 0; i < 30; i++) bd += circle(C.x + Math.cos((i / 30) * TAU) * 96, C.y + Math.sin((i / 30) * TAU) * 96, 5.5);
    const beads = P(bd);
    const rimIn = P(circle(C.x, C.y, 87));

    // Xưởng đúc tiền dưới cổng chợ.
    const anvil = P('M-2 252L4 228H-6V218H50V228H40L46 252Z');
    const blank = P(ellipse(22, 216, 11, 4));
    const kiln = P('M-150 252Q-154 196 -118 190Q-82 196 -86 252Z');
    const kilnMouth = P('M-132 252V232A14 14 0 0 1 -104 232V252Z');
    const lumps = P(ellipse(86, 250, 10, 6) + ellipse(102, 251, 9, 5) + ellipse(94, 242, 9, 5));
    let cs = '', cs2 = '';
    for (let i = 0; i < 46; i++) {
      const x = rnd() * 1200 - 600, y = 196 + rnd() * 200, r = 3.5 + rnd() * 2.5;
      cs += ellipse(x, y, r, r * 0.62);
      cs2 += ellipse(x, y, r * 0.5, r * 0.3);
    }
    for (let i = 0; i < 9; i++) cs += ellipse(118 + (i % 3) * 13 + (i > 5 ? 13 : i > 2 ? 6 : 0), 252 - Math.floor(i / 3) * 6, 8, 3.5);
    const coins = P(cs), coinsIn = P(cs2);

    // Sạp hàng.
    const stalls = [[-430, 44, 230, 46, 238, '#B5282E'], [430, 36, 240, 48, 238, '#1F5B46'], [-720, 70, 170, 40, 236, '#1F5B46'], [730, 74, 170, 40, 236, '#B5282E']].map(([x, y, w, h, base, c]) => ({
      aw: awning(x, y, w, h), c, x, y,
      posts: P(`M${x - w / 2} ${y + h}V${base}M${x + w / 2} ${y + h}V${base}`),
      counter: P(rect(x - w / 2 - 8, base - 50, w + 16, 50)),
      cloth: P(`M${x - w / 2 - 8} ${base - 50}h${w + 16}v16q${-(w + 16) / 4} 12 ${-(w + 16) / 2} 0q${-(w + 16) / 4} 12 ${-(w + 16) / 2} 0Z`),
    }));
    const goods = P(amphora(-500, 188, 0.62) + amphora(-474, 188, 0.5) + amphora(500, 188, 0.6) + amphora(-744, 186, 0.5));
    const fruit = P(circle(-400, 181, 7) + circle(-387, 182, 7) + circle(-393, 172, 7) + circle(-360, 182, 6) + circle(712, 180, 7) + circle(724, 181, 6));
    const cloths = P(rect(370, 172, 54, 9) + rect(376, 163, 46, 9) + rect(436, 174, 40, 8) + rect(-712, 176, 40, 8));
    const hang = P('M-520 92v34M-496 92v24M356 86v30M510 86v36');
    const hangBits = P(ellipse(-520, 134, 9, 12) + ellipse(-496, 124, 7, 9) + ellipse(356, 124, 8, 11) + ellipse(510, 130, 9, 12));

    // Bàn cân: vỏ ốc và lúa mạch là "tiền" cũ.
    const table = P(rect(-250, 270, 132, 10));
    const tableLegs = P('M-240 280V332M-128 280V332');
    const scalePost = P('M-184 270V208M-198 270H-170');
    const scaleBeam = P('M-44 0H44');
    const bowls = P('M-244 270q14 -16 28 0ZM-152 270q13 -15 26 0Z');
    const cowries = P(ellipse(-234, 262, 5, 3) + ellipse(-226, 259, 5, 3) + ellipse(-140, 388, 6, 3.5) + ellipse(-124, 394, 6, 3.5) + ellipse(-156, 396, 6, 3.5) + ellipse(-136, 402, 6, 3.5));
    const barley = P(circle(-142, 262, 3) + circle(-136, 260, 3) + circle(-130, 263, 3));
    const packLine = P('M184 244L262 226');

    // Tiền cảnh.
    const amph = P(amphora(-650, 470, 2.5) + amphora(-548, 480, 1.9) + amphora(-730, 484, 1.8));
    const amphH = P(handles(-650, 470, 2.5) + handles(-548, 480, 1.9) + handles(-730, 484, 1.8));
    const amphBand = P('M-688 380H-612M-690 398H-610M-574 414H-522');
    const baskets = P('M520 470L506 410H604L590 470ZM640 478L628 428H712L700 478Z');
    const basketPat = P(slits({ x0: 500, x1: 720, y0: 418, y1: 474, dx: 20, dy: 12, len: 12, h: 4, seed: 9 }));
    let sh = '', gr = '';
    for (let i = 0; i < 12; i++) sh += ellipse(516 + (i % 6) * 15 + (i > 5 ? 7 : 0), 408 - Math.floor(i / 6) * 8, 8, 5);
    for (let i = 0; i < 16; i++) gr += circle(636 + (i % 8) * 10, 426 - Math.floor(i / 8) * 7 - (i % 3), 5);
    const shells = P(sh), grain = P(gr);
    const ledge = P(ridge({ seed: 40, y: 432, amp: 10, steps: 5 }));
    const awnL = { top: P(rect(-1100, -560, 570, 200)), st: P((() => { let d = ''; for (let x = -1100; x < -530; x += 76) d += rect(x, -560, 38, 200); return d; })()), val: P((() => { let d = ''; for (let x = -1090; x < -520; x += 40) d += circle(x, -360, 20); return d; })()) };
    const awnR = { top: P(rect(560, -560, 540, 184)), st: P((() => { let d = ''; for (let x = 560; x < 1100; x += 76) d += rect(x, -560, 38, 184); return d; })()), val: P((() => { let d = ''; for (let x = 580; x < 1100; x += 40) d += circle(x, -376, 20); return d; })()) };
    let pile = '', pileIn = '';
    for (let i = 0; i < 26; i++) {
      const row = Math.floor(Math.sqrt(i)), x = 180 + (i - row * row) * 26 - row * 13 + rnd() * 6, y = 400 + row * 14;
      pile += ellipse(x, y, 17, 8);
      pileIn += ellipse(x, y - 1, 10, 4);
    }
    const pileP = P(pile), pileInP = P(pileIn);
    const sparks = [[176, 398, 9], [232, 426, 7], [150, 438, 8], [262, 452, 7]].map(([x, y, r]) => P(star4(x, y, r)));

    const camelCols = [['#C99A62', '#B5282E', '#A67C48', '#F6D56A'], ['#BF8E56', '#1F5B46', '#9C7340', '#F6D56A'], ['#D2A66E', '#E8B33A', '#AE8450', '#B5282E']];

    return [
      { d: -1, draw(ctx, t) {
        ctx.fillStyle = '#F4E3C2';
        ctx.fillRect(-1500, -1100, 3000, 2200);
        for (const [p, c] of sky) sheet(ctx, p, c, 6);
        ctx.save();
        ctx.translate(C.x, C.y);
        ctx.rotate(t * 0.03);
        sheet(ctx, rayB, '#F3D58A', 0);
        ctx.rotate(-t * 0.08);
        sheet(ctx, rayA, '#F6DC8F', 3);
        ctx.restore();
      } },
      { d: -0.85, fine: true, draw(ctx, t) {
        clouds.forEach((p, i) => {
          ctx.save();
          ctx.translate(Math.sin(t * 0.07 + i * 1.7) * 24, 0);
          sheet(ctx, p, '#FFFFFF', 4);
          ctx.restore();
        });
        // Hải âu lượn trên cảng.
        for (let i = 0; i < 5; i++) {
          const a = t * 0.3 + i * 1.3;
          strip(ctx, P(bird((i % 2 ? 420 : -430) + Math.cos(a) * 130, -250 + i * 12 + Math.sin(a) * 30, 0.8, Math.sin(t * 4 + i * 2))), '#7A6A72', 3.5, 0);
        }
      } },
      { d: -0.7, draw(ctx) {
        patterned(ctx, capeL, '#DDAE96', capePat, '#E6BDA6', 5);
        patterned(ctx, capeR, '#D6A28A', capePat, '#E0B49C', 5);
        sheet(ctx, temple, '#FFF8E8', 2);
        strip(ctx, cols, '#FFF8E8', 6, 1);
      } },
      { d: -0.55, draw(ctx, t) {
        sheet(ctx, sea, '#2E7DB3', 0);
        sheet(ctx, seaIn, '#3F93C4', 0);
        ctx.globalAlpha = 0.6 + 0.4 * Math.sin(t * 1.1);
        strip(ctx, glints, '#BFE3F0', 4, 0);
        ctx.globalAlpha = 1;
        [[-150, 4, 0.7, 1, '#B5282E'], [120, 40, 1.0, -1, '#1F5B46'], [-40, 84, 1.2, 1, '#E8B33A']].forEach(([x, y, s, fl, c], i) => {
          put(ctx, SHIP, x + Math.sin(t * 0.12 + i * 2) * 40, y + Math.sin(t * 1.2 + i * 1.7) * 2.5, s, fl, ['#7A4A32', '#FFF8E8', c], 3, Math.sin(t * 1.2 + i) * 0.02);
        });
      } },
      { d: -0.3, draw(ctx) {
        sheet(ctx, quay, '#E2C99A', 4);
        sheet(ctx, domeP, '#C8643F', 3);
        sheet(ctx, blockB, '#D98A5F', 5);
        sheet(ctx, blockA, '#F5E6C6', 5);
        sheet(ctx, roofP, '#B8553A', 2);
        sheet(ctx, winP, '#8A4A3A', 0);
      } },
      { d: 0, draw(ctx) {
        patterned(ctx, plaza, '#EBD3A2', plazaPat, '#DEC08A', 6);
        sheet(ctx, pillars, '#FBF3E0', 7);
        strip(ctx, flutes, '#E6D9BC', 3, 0);
        sheet(ctx, pillarEnds, '#F1E2C2', 3);
        sheet(ctx, tiles, '#B8553A', 3);
        patterned(ctx, beam, '#C8643F', beamPat, '#F5E6C6', 7);
        strip(ctx, chains, '#8A6420', 5, 2);
        sheet(ctx, rimOut, '#C9942B', 7);
        sheet(ctx, beads, '#F6D56A', 2);
        sheet(ctx, rimIn, '#E8B33A', 3);
      } },
      { d: 0, fine: true, draw(ctx, t) {
        sheet(ctx, coins, '#D9A22E', 1.5);
        sheet(ctx, coinsIn, '#F6D56A', 0);
        drawDoll(ctx, 'walk', -150, 186, 0.46, 1, '#8A4A3A', 1.5);
        drawDoll(ctx, 'walk', -128, 188, 0.4, 1, '#1F5B46', 1.5);
        drawDoll(ctx, 'stand', 146, 186, 0.46, -1, '#B5282E', 1.5);
        sheet(ctx, kiln, '#B8553A', 4);
        sheet(ctx, kilnMouth, '#4A2A22', 0);
        sheet(ctx, P(flame(-118, 250, 16, 22 + Math.sin(t * 8) * 4, Math.sin(t * 3) * 2)), '#F6A93A', 0);
        // Thợ đúc giáng búa lên khuôn; đồng xu mới nảy ra.
        sheet(ctx, anvil, '#5A4A4A', 4);
        sheet(ctx, blank, '#F6D56A', 0);
        drawDoll(ctx, 'knap', -24, 254, 1.25, 1, '#6E3A2E', 4);
        const hit = Math.max(0, Math.sin(t * 3.4));
        put(ctx, HAMMER, 8, 226, 1.1, 1, ['#6A4528', '#4A3A3A'], 2, -0.4 + hit * 1.5);
        const hop = ((t * 3.4) / TAU + 0.75) % 1;
        ctx.globalAlpha = 1 - hop;
        sheet(ctx, P(ellipse(44 + hop * 40, 214 - Math.sin(hop * Math.PI) * 34, 7, 4.5)), '#F6D56A', 0);
        ctx.globalAlpha = 1;
        sheet(ctx, lumps, '#9A8A80', 2);
        drawDoll(ctx, 'sit', 150, 256, 1.0, -1, '#7C4534', 4);
      } },
      { d: 0.2, draw(ctx, t) {
        drawDoll(ctx, 'tell', -430, 236, 0.95, 1, '#7C4534', 3);
        drawDoll(ctx, 'hold', 440, 236, 0.95, -1, '#5A2E28', 3);
        drawDoll(ctx, 'stand', -716, 234, 0.85, 1, '#6E3A2E', 3);
        for (const s of stalls) {
          strip(ctx, s.posts, '#6A4528', 7, 3);
          sheet(ctx, s.counter, '#B5764A', 5);
          sheet(ctx, s.cloth, '#F5E6C6', 2);
          sheet(ctx, s.aw.val, s.c, 3);
          patterned(ctx, s.aw.top, s.c, s.aw.st, '#F5E6C6', 6);
        }
        sheet(ctx, goods, '#C8643F', 2);
        sheet(ctx, fruit, '#E8932F', 1.5);
        sheet(ctx, cloths, '#2E7DB3', 1.5);
        strip(ctx, hang, '#6A4528', 2, 0);
        sheet(ctx, hangBits, '#D9A22E', 2);
        sheet(ctx, flag(-430, 14, 30, 16, t, 0), '#E8B33A', 2);
        sheet(ctx, flag(430, 6, 30, 16, t, 1.4), '#E8B33A', 2);
        strip(ctx, P('M-430 44V12M430 36V4'), '#6A4528', 3, 0);
        drawDoll(ctx, 'reach', -350, 252, 0.95, -1, '#1F5B46', 3);
        drawDoll(ctx, 'hold', 360, 252, 0.95, 1, '#B5282E', 3);
      } },
      { d: 0.4, draw(ctx, t) {
        // Cân đĩa đung đưa giữa hai người mặc cả.
        strip(ctx, tableLegs, '#6A4528', 6, 3);
        sheet(ctx, table, '#8A5A38', 4);
        sheet(ctx, bowls, '#C8643F', 2);
        sheet(ctx, cowries, '#FFF8E8', 1);
        sheet(ctx, barley, '#E8B33A', 0);
        strip(ctx, scalePost, '#8A6420', 5, 2);
        const a = Math.sin(t * 1.1) * 0.12;
        ctx.save();
        ctx.translate(-184, 208);
        ctx.rotate(a);
        strip(ctx, scaleBeam, '#C9942B', 4, 2);
        ctx.restore();
        put(ctx, PAN, -184 - Math.cos(a) * 44, 208 - Math.sin(a) * 44, 1, 1, ['#8A6420', '#E8B33A'], 1);
        put(ctx, PAN, -184 + Math.cos(a) * 44, 208 + Math.sin(a) * 44, 1, 1, ['#8A6420', '#E8B33A'], 1);
        drawDoll(ctx, 'tell', -296, 334, 1.25, 1, '#8A2F2A', 4);
        drawDoll(ctx, 'reach', -82, 334, 1.25, -1, '#2A5A6E', 4);
        put(ctx, DONKEY, -500, 338, 1.1, 1, ['#8E8590', '#B5764A', '#746B76'], 3);
        drawDoll(ctx, 'walk', -420, 340, 0.8, 1, '#6E3A2E', 3);
        // Đoàn lạc đà vào chợ.
        strip(ctx, packLine, '#6A4528', 2, 0);
        drawDoll(ctx, 'walk', 176, 336 + Math.abs(Math.sin(t * 2.2)) * 2, 1.15, -1, '#3F5A3A', 4);
        [[330, 334, 1.2], [470, 344, 1.3], [610, 336, 1.15]].forEach(([x, y, s], i) => {
          put(ctx, CAMEL, x, y + Math.abs(Math.sin(t * 2.2 + i * 1.2)) * 3, s, -1, camelCols[i], 3, Math.sin(t * 2.2 + i * 1.2) * 0.012);
        });
      } },
      { d: 0.7, draw(ctx) {
        sheet(ctx, amph, '#B5532F', 6);
        strip(ctx, amphH, '#B5532F', 8, 3);
        strip(ctx, amphBand, '#F5E6C6', 5, 0);
        patterned(ctx, baskets, '#B98A4A', basketPat, '#9A6E36', 5);
        sheet(ctx, shells, '#FFF8E8', 2);
        sheet(ctx, grain, '#E8B33A', 2);
      } },
      { d: 1.3, draw(ctx, t) {
        sheet(ctx, awnL.val, '#B5282E', 6);
        patterned(ctx, awnL.top, '#B5282E', awnL.st, '#F5E6C6', 9);
        sheet(ctx, awnR.val, '#1F5B46', 6);
        patterned(ctx, awnR.top, '#1F5B46', awnR.st, '#F5E6C6', 9);
        sheet(ctx, ledge, '#8E4B34', 9);
        sheet(ctx, pileP, '#C9942B', 3);
        sheet(ctx, pileInP, '#F6D56A', 0);
        sparks.forEach((p, i) => {
          ctx.globalAlpha = Math.max(0, Math.sin(t * 1.7 + i * 1.9));
          sheet(ctx, p, '#FFFFFF', 0);
        });
        ctx.globalAlpha = 1;
      } },
    ];
  },
};
