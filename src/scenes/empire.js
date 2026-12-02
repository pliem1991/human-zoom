// 2.000 năm trước — thời của các đế chế: La Mã và nhà Hán nối thế giới bằng đường sá và Con đường Tơ lụa (Sapiens, chương 11).
import { P, sheet, strip, patterned, slits, scallop, circle, ellipse, blob, ridge, peaks, rays, cloud, tuft, bird, rng, f, TAU } from '../paper.js';
import { drawBeast, drawDoll } from '../critters.js';

const C = { x: 0, y: -150, r: 78 };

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
// Mái cong kiểu Hán: rộng nửa w, cao h, đáy tại y.
const eave = (x, y, w, h) => `M${f(x - w)} ${f(y - 3)}Q${f(x - w * 0.55)} ${f(y - h * 0.2)} ${f(x - w * 0.4)} ${f(y - h)}H${f(x + w * 0.4)}Q${f(x + w * 0.55)} ${f(y - h * 0.2)} ${f(x + w)} ${f(y - 3)}L${f(x + w * 0.9)} ${f(y)}H${f(x - w * 0.9)}Z`;
const cypress = (x, y, w, h) => `M${x} ${y}Q${f(x - w)} ${f(y - h * 0.45)} ${x} ${f(y - h)}Q${f(x + w)} ${f(y - h * 0.45)} ${x} ${y}Z`;
// Vòng nguyệt quế: các lá nhỏ xếp nghiêng quanh tâm.
const laurel = (x, y, r, n, len) => {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU, b = a + 0.2;
    const x0 = x + Math.cos(a) * r, y0 = y + Math.sin(a) * r, x1 = x + Math.cos(b) * (r + len), y1 = y + Math.sin(b) * (r + len);
    const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, nx = -(y1 - y0) * 0.3, ny = (x1 - x0) * 0.3;
    d += `M${f(x0)} ${f(y0)}Q${f(mx + nx)} ${f(my + ny)} ${f(x1)} ${f(y1)}Q${f(mx - nx)} ${f(my - ny)} ${f(x0)} ${f(y0)}Z`;
  }
  return d;
};
const flag = (x, y, w, h, t, ph) => {
  const a = Math.sin(t * 2.4 + ph) * h * 0.25, b = Math.sin(t * 2.4 + ph + 1.6) * h * 0.25;
  return P(`M${x} ${y}Q${f(x + w * 0.5)} ${f(y + a)} ${f(x + w)} ${f(y + b)}L${f(x + w)} ${f(y + h + b)}Q${f(x + w * 0.5)} ${f(y + h + a)} ${x} ${y + h}Z`);
};

const CAMEL = mk([
  ['s', 'M-16 -40L-14 0M20 -40L18 0', 5, 2],
  ['s', 'M-28 -42L-32 0M30 -42L34 0', 6, 0],
  ['s', 'M-38 -56L-46 -34', 3, 0],
  ['f', ellipse(0, -52, 40, 17), 0],
  ['f', ellipse(-14, -70, 14, 13) + ellipse(12, -70, 14, 13), 0],
  ['s', 'M32 -56Q54 -62 54 -98', 9, 0],
  ['f', ellipse(62, -102, 13, 7), 0],
  ['f', 'M-30 -92h26v30h-26ZM2 -92h26v30h-26Z', 1],
  ['s', 'M-30 -80h26M2 -76h26', 4, 3],
]);
const SHIELD = mk([['f', 'M-11 -25Q0 -29 11 -25V25Q0 29 -11 25Z', 0], ['s', 'M0 -19V-8M0 8V19M-7 0H7', 2.2, 1], ['f', circle(0, 0, 4.5), 1]]);
const WHEEL = mk([['f', circle(0, 0, 27), 0], ['f', circle(0, 0, 21), 1], ['s', 'M-24 0H24M0 -24V24M-17 -17L17 17M-17 17L17 -17', 3, 0], ['f', circle(0, 0, 6), 0]]);
const HAT = mk([['f', 'M-17 -97L0 -113L17 -97Z', 0]]);
const CREST = mk([['s', 'M-9 -100Q0 -114 10 -100', 5, 0]]);

export default {
  id: 'empire',
  when: '2.000 năm trước',
  title: 'Thời của các đế chế: La Mã, nhà Hán và những con đường',
  portal: C,
  build() {
    const rnd = rng(2000);

    // Trời nhạt, mây và núi tím xa.
    const bands = [[-250, '#E6EDF1', 3], [-120, '#F0F1EC', 5]].map(([y, c, sd]) => [P(ridge({ seed: sd, y, amp: 18, steps: 6 })), c]);
    const rayA = P(rays(0, 0, 120, 350, 20, 0.36));
    const glow = P(scallop(C.x, C.y, 210, 26, 0.04));
    const clouds = [[-560, -340, 220], [-310, -270, 130], [470, -330, 210], [680, -240, 140], [230, -380, 110]].map(([x, y, w]) => P(cloud(x, y, w)));
    const mount = P(peaks({ seed: 6, y: -20, amp: 130, steps: 8 }));
    const mountPat = P(slits({ y0: -130, y1: 40, dx: 76, dy: 30, len: 26, h: 5, seed: 2 }));
    const mount2 = P(ridge({ seed: 13, y: 18, amp: 30, steps: 10 }));

    // Hai đầu thế giới: cầu dẫn nước La Mã bên trái, trường thành nhà Hán bên phải.
    const hills = P(ridge({ seed: 17, y: 64, amp: 22, steps: 9 }));
    let aq = rect(-1100, -30, 790, 180);
    for (let x = -1084; x < -350; x += 62) aq += `M${x} 150V34A22 22 0 0 1 ${x + 44} 34V150Z`;
    const aqueduct = P(aq);
    const aqTop = P('M-1100 -24H-312M-1100 -8H-312');
    const castellum = P(rect(-336, -52, 46, 200) + 'M-342 -52L-313 -76L-284 -52Z');
    const gwall = P('M300 70L400 34L500 52L630 4L760 36L900 -8L1100 26');
    const gwallTop = P('M300 62L400 26L500 44L630 -4L760 28L900 -16L1100 18');
    const gtowers = P(rect(612, -34, 38, 50) + rect(882, -46, 38, 50) + rect(384, 2, 30, 40));
    const groofs = P(eave(631, -34, 30, 14) + eave(901, -46, 30, 14) + eave(399, 2, 24, 12));
    const beacon = P(rect(894, -72, 14, 14));

    // Đồi giữa: đền La Mã và bách; vọng lâu nhà Hán và tre.
    const mid = P(ridge({ seed: 23, y: 116, amp: 12, steps: 8 }));
    const midPat = P(slits({ y0: 126, y1: 190, dx: 60, dy: 22, len: 24, h: 4, seed: 9 }));
    const tPodium = P(rect(-596, 108, 196, 14) + rect(-586, 20, 176, 10));
    const tCols = P('M-576 108V32M-548 108V32M-520 108V32M-476 108V32M-448 108V32M-420 108V32');
    const tCella = P(rect(-512, 44, 28, 64));
    const tPed = P('M-600 20L-498 -26L-396 20Z');
    const tPedIn = P('M-566 14L-498 -16L-430 14Z');
    const cyps = [[-650, 124, 16, 120], [-680, 126, 13, 90], [-372, 122, 15, 110], [-262, 120, 11, 76], [-760, 124, 15, 104]].map(([x, y, w, h]) => P(cypress(x, y, w, h)));
    const hBase = P('M440 132L450 38H530L540 132Z');
    const hBasePat = P(slits({ x0: 430, x1: 550, y0: 52, y1: 126, dx: 30, dy: 14, len: 16, h: 4, seed: 5 }));
    let hb = '', hr = '', hp = '';
    for (let i = 0; i < 3; i++) {
      const yb = 38 - i * 52, w = 36 - i * 6;
      hb += rect(490 - w, yb - 34, w * 2, 34);
      hp += `M${f(490 - w + 5)} ${yb}V${yb - 34}M${f(490 + w - 5)} ${yb}V${yb - 34}M490 ${yb}V${yb - 34}`;
      hr += eave(490, yb - 34, w + 24, 18);
    }
    const hBody = P(hb), hPosts = P(hp), hRoofs = P(hr);
    const hFinial = P('M490 -118V-142');
    const bamboo = P('M620 126Q626 60 618 -6M642 128Q640 70 650 20M664 126Q670 80 664 40');
    const bambooLeaf = P(tuft(618, -2, 30, 5, 3, 1.4) + tuft(650, 24, 26, 5, 5, 1.4) + tuft(664, 44, 22, 5, 7, 1.4) + tuft(626, 60, 20, 4, 9, 1.3));

    // Mặt đất, con đường lát đá, khải hoàn môn và chiếc khiên tròn (cổng).
    const ground = P(ridge({ seed: 29, y: 190, amp: 6, steps: 7 }));
    const road = P('M-1100 258Q-500 238 0 250Q500 262 1100 240V344Q500 362 0 350Q-500 338 -1100 356Z');
    const roadPat = P(slits({ y0: 252, y1: 350, dx: 44, dy: 17, len: 30, h: 7, seed: 12 }));
    const spur = P('M-56 194H56L86 254H-86Z');
    const arch = P('M-210 196V-40H210V196ZM-70 196V40A70 70 0 0 1 70 40V196Z');
    const archPat = P(slits({ x0: -205, x1: -85, y0: 56, y1: 150, dx: 34, dy: 20, len: 20, h: 5, seed: 4 }) + slits({ x0: 95, x1: 210, y0: 56, y1: 150, dx: 34, dy: 20, len: 20, h: 5, seed: 8 }));
    const attic = P(rect(-204, -272, 408, 232));
    const cornice = P(rect(-224, -50, 448, 14) + rect(-224, -286, 448, 16) + rect(-216, 24, 142, 10) + rect(74, 24, 142, 10));
    const archCols = P(rect(-200, -34, 18, 230) + rect(-100, -34, 18, 230) + rect(82, -34, 18, 230) + rect(182, -34, 18, 230));
    const archRing = P('M-80 196V40A80 80 0 0 1 80 40V196H70V40A70 70 0 0 0 -70 40V196Z');
    const panels = P(rect(-192, -258, 70, 30) + rect(122, -258, 70, 30) + rect(-192, -86, 70, 30) + rect(122, -86, 70, 30));
    const disc = P(scallop(C.x, C.y, 108, 30, 0.025));
    const leaves = P(laurel(C.x, C.y, 89, 30, 15));
    const rim = P(circle(C.x, C.y, 87));
    const rimIn = P(circle(C.x, C.y, 81));
    const topPoles = P('M-200 -286V-350M200 -286V-350');
    const plinth = P(rect(-60, -298, 120, 12));
    const stones = [[-700, 262], [-420, 252], [380, 256], [680, 250]].map(([x, y]) => P(`M${x - 9} ${y}V${y - 22}Q${x} ${y - 32} ${x + 9} ${y - 22}V${y}Z`));

    // Quân đoàn, đoàn buôn tơ lụa.
    const spear = P('M0 0L10 -92');
    const spearTip = P('M10 -92l-3 -1l5 -13l1 14Z');
    const aquilaPole = P('M-136 300V146M-152 176H-120');
    const aquila = P('M-154 148Q-144 132 -136 146Q-128 132 -118 148Q-128 144 -136 156Q-144 144 -154 148Z');
    const medals = P(circle(-136, 196, 6) + circle(-136, 212, 6));
    const hanPole = P('M150 310V170');
    const lead = P('M196 248L262 238');

    // Xe ngựa, cột mốc, hàng hoá.
    const near = P(ridge({ seed: 37, y: 356, amp: 8, steps: 8 }));
    const cart = P('M-476 392H-384L-378 364H-482Z');
    const shaft = P('M-384 386L-326 372');
    const mile = P('M300 404V340Q320 322 340 340V404Z');
    let mm = '';
    for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) mm += `M${308 + i * 9} ${350 + j * 13}l5 2l-5 3Z`;
    const mileMarks = P(mm);
    const bales = P(rect(430, 372, 56, 30) + rect(492, 376, 50, 26) + rect(452, 346, 52, 26));
    const baleTies = P('M448 372V402M468 372V402M510 376V402M470 346V372');
    const rolls = P(rect(560, 390, 64, 12) + rect(566, 378, 56, 12));

    // Tiền cảnh.
    const frontCyp = [[-752, 480, 78, 440], [-836, 490, 84, 540]].map(([x, y, w, h]) => P(cypress(x, y, w, h)));
    const bambooF = P('M700 470Q712 300 696 120M736 474Q730 320 748 170M770 470Q780 340 768 230');
    const bambooFL = P(tuft(696, 126, 70, 6, 3, 1.5) + tuft(748, 176, 60, 6, 5, 1.5) + tuft(768, 236, 54, 6, 7, 1.5) + tuft(712, 300, 44, 5, 9, 1.4));
    const front = P(ridge({ seed: 44, y: 428, amp: 16, steps: 6 }));
    const drum = P(rect(-640, 398, 96, 70) + rect(-150, 436, 70, 40));
    const drumFl = P('M-624 404V462M-608 404V462M-592 404V462M-576 404V462M-560 404V462M-138 440V472M-122 440V472M-106 440V472M-90 440V472');
    const capital = P(rect(-650, 388, 116, 12));
    const bush = P(blob(-470, 468, 46, 21, 8, 0.2) + blob(-420, 478, 34, 23, 8, 0.2));
    const bushLeaf = P(slits({ x0: -520, x1: -380, y0: 432, y1: 480, dx: 22, dy: 12, len: 14, h: 5, seed: 6 }));
    const silk = P(rect(440, 440, 150, 20) + rect(452, 422, 130, 18) + rect(468, 406, 100, 16));
    const silkTrim = P('M440 440H590M452 422H582');
    const tufts = [[-40, 496, 60, 3], [200, 498, 70, 5], [610, 492, 80, 8]].map(([x, y, h, sd]) => P(tuft(x, y, h, 8, sd)));

    const legion = [];
    for (let i = 0; i < 9; i++) legion.push(i < 4 ? [-530 + i * 72, 290, 0.74, 0] : [-560 + (i - 4) * 72, 306, 0.84, 1]);
    const camelCols = [['#C9A46E', '#B3262E', '#A68350', '#E3B341'], ['#BE9862', '#3E8F7A', '#9B7A48', '#F4EFE6'], ['#D2AE78', '#E3B341', '#AD8A56', '#B3262E']];

    return [
      { d: -1, draw(ctx, t) {
        ctx.fillStyle = '#D6E2EB';
        ctx.fillRect(-1500, -1100, 3000, 2200);
        for (const [p, c] of bands) sheet(ctx, p, c, 6);
        ctx.save();
        ctx.translate(C.x, C.y);
        ctx.rotate(t * 0.02);
        sheet(ctx, rayA, '#FBF8F1', 0);
        ctx.restore();
        sheet(ctx, glow, '#FBF3D6', 5);
      } },
      { d: -0.85, fine: true, draw(ctx, t) {
        clouds.forEach((p, i) => {
          ctx.save();
          ctx.translate(Math.sin(t * 0.06 + i * 1.7) * 26, 0);
          sheet(ctx, p, '#FFFFFF', 5);
          ctx.restore();
        });
        // Đại bàng lượn trên cổng khải hoàn.
        for (let i = 0; i < 2; i++) {
          const a = t * 0.28 + i * Math.PI;
          strip(ctx, P(bird(-380 + i * 700 + Math.cos(a) * 110, -330 + Math.sin(a) * 28, 1.5, 0.5 + 0.2 * Math.sin(a * 2))), '#4A3A4A', 5, 0);
        }
      } },
      { d: -0.7, draw(ctx) {
        patterned(ctx, mount, '#A794C8', mountPat, '#B9A8D4', 6);
        sheet(ctx, mount2, '#8E7CB6', 6);
      } },
      { d: -0.5, draw(ctx, t) {
        sheet(ctx, hills, '#B7B48A', 6);
        sheet(ctx, aqueduct, '#EFE7DA', 4, 'evenodd');
        strip(ctx, aqTop, '#D8CDBB', 3, 0);
        sheet(ctx, castellum, '#E6DCCB', 4);
        // Khói đài phong hoả.
        for (let i = 0; i < 5; i++) {
          const life = (t * 0.08 + i / 5) % 1;
          ctx.globalAlpha = Math.min(1, (1 - life) * 2);
          ctx.beginPath();
          ctx.arc(901 + life * 70 + Math.sin(i * 3 + t * 0.4) * 6, -80 - life * 130, 7 + life * 22, 0, TAU);
          ctx.fillStyle = i % 2 ? '#F4EFE6' : '#C9C0CF';
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        strip(ctx, gwall, '#D5C6A6', 18, 3);
        strip(ctx, gwallTop, '#E9DEC4', 4, 0);
        sheet(ctx, gtowers, '#DCCFB2', 3);
        sheet(ctx, beacon, '#E8623A', 0);
        sheet(ctx, groofs, '#4A5552', 2);
      } },
      { d: -0.25, draw(ctx) {
        patterned(ctx, mid, '#C9BF8F', midPat, '#D6CD9F', 6);
        cyps.forEach((p, i) => sheet(ctx, p, i % 2 ? '#2F5A3A' : '#24492F', 3));
        sheet(ctx, tCella, '#D8CDBB', 0);
        strip(ctx, tCols, '#F7F2E8', 9, 2);
        sheet(ctx, tPodium, '#EFE7DA', 3);
        sheet(ctx, tPed, '#B3262E', 4);
        sheet(ctx, tPedIn, '#F7F2E8', 0);
        strip(ctx, bamboo, '#5E8A4A', 5, 2);
        sheet(ctx, bambooLeaf, '#3E7A46', 2);
        patterned(ctx, hBase, '#E3D6BC', hBasePat, '#CFC0A2', 5);
        sheet(ctx, hBody, '#F4EFE6', 3);
        strip(ctx, hPosts, '#B3262E', 4, 0);
        sheet(ctx, hRoofs, '#3F4A48', 4);
        strip(ctx, hFinial, '#E3B341', 4, 1);
      } },
      { d: 0, draw(ctx) {
        sheet(ctx, ground, '#DCCB9E', 6);
        patterned(ctx, road, '#E9DDBF', roadPat, '#CDBB93', 3);
        sheet(ctx, spur, '#E9DDBF', 0);
        sheet(ctx, attic, '#FBF8F1', 8);
        patterned(ctx, arch, '#F4EFE6', archPat, '#E1D7C6', 8);
        sheet(ctx, archRing, '#E1D7C6', 0);
        sheet(ctx, archCols, '#FBF8F1', 4);
        sheet(ctx, cornice, '#E6DCCB', 4);
        sheet(ctx, panels, '#B3262E', 0);
        sheet(ctx, plinth, '#E6DCCB', 3);
        sheet(ctx, disc, '#E3B341', 6);
        sheet(ctx, leaves, '#2F5A3A', 0);
        sheet(ctx, rim, '#B3262E', 4);
        sheet(ctx, rimIn, '#E3B341', 0);
      } },
      { d: 0, fine: true, draw(ctx, t) {
        drawBeast(ctx, 'horse', -22, -298, 0.42, -1, ['#D9A93A', '#B98A22', '#B98A22'], 0);
        drawBeast(ctx, 'horse', 22, -298, 0.42, 1, ['#D9A93A', '#B98A22', '#B98A22'], 0);
        strip(ctx, topPoles, '#8A6420', 4, 0);
        sheet(ctx, flag(-200, -350, -54, 26, t, 0), '#B3262E', 2);
        sheet(ctx, flag(200, -350, 54, 26, t, 1.2), '#B3262E', 2);
        stones.forEach((p) => sheet(ctx, p, '#F4EFE6', 2));
        drawDoll(ctx, 'walk', -16, 214, 0.34, 1, '#7A5A3A', 1);
        drawDoll(ctx, 'walk', 14, 224, 0.4, -1, '#3E6E7A', 1);
        drawBeast(ctx, 'horse', -676, 240, 0.5, 1, ['#6E4A32', '#3A2A22', '#56382A'], 0);
        drawDoll(ctx, 'sit', -678, 216, 0.5, 1, '#B3262E', 1.5);
      } },
      { d: 0.15, fine: true, draw(ctx, t) {
        for (let i = 0; i < 5; i++) {
          const x = ((t * 24 + i * 420) % 2100) - 1050;
          strip(ctx, P(bird(x, -396 + (i % 2) * 18 + Math.sin(t * 0.6 + i) * 8, 0.8, Math.sin(t * 5 + i * 2))), '#5A4A5A', 3.5, 0);
        }
      } },
      { d: 0.25, draw(ctx, t) {
        // Quân đoàn hành quân: khiên đỏ, giáo dài, cờ hiệu đại bàng.
        legion.forEach(([x, y0, s, front], i) => {
          const y = y0 + Math.abs(Math.sin(t * 4.5 + i * 0.9)) * 2.5;
          ctx.save();
          ctx.translate(x + 16 * s, y - 44 * s);
          ctx.scale(s, s);
          strip(ctx, spear, '#5A4632', 3, 0);
          sheet(ctx, spearTip, '#C9CED2', 0);
          ctx.restore();
          drawDoll(ctx, 'walk', x, y, s, 1, front ? '#8F2A2C' : '#742226', front ? 3 : 0);
          put(ctx, CREST, x, y, s, 1, [front ? '#E3B341' : '#C9952E'], 0);
          put(ctx, SHIELD, x + 5 * s, y - 56 * s, s, 1, [front ? '#C2313A' : '#9E2A30', '#E3B341'], 0);
        });
        drawDoll(ctx, 'hold', -154, 308, 0.98, 1, '#8F2A2C', 3);
        put(ctx, CREST, -154, 308, 0.98, 1, ['#E3B341'], 0);
        strip(ctx, aquilaPole, '#8A6420', 4, 2);
        sheet(ctx, flag(-152, 180, 32, 34, t, 0.6), '#B3262E', 2);
        sheet(ctx, medals, '#E3B341', 1);
        sheet(ctx, aquila, '#E3B341', 2);
        // Hai đầu Con đường Tơ lụa gặp nhau: dải lụa bay giữa hai thương nhân.
        drawDoll(ctx, 'reach', -52, 318, 1.0, 1, '#6E4A32', 3);
        drawDoll(ctx, 'hold', 62, 318, 1.0, -1, '#2F6E6A', 3);
        put(ctx, HAT, 62, 318, 1.0, 1, ['#E6D6A8'], 1);
        const w1 = Math.sin(t * 1.8) * 9, w2 = Math.sin(t * 1.8 + 1.7) * 9;
        strip(ctx, P(`M-20 214Q${f(-4)} ${f(236 + w1)} 12 ${f(232 + w2)}T40 244`), '#3EA48F', 9, 2);
        strip(ctx, hanPole, '#5A4632', 4, 2);
        sheet(ctx, flag(150, 172, 26, 60, t, 2.2), '#E3B341', 2);
        strip(ctx, lead, '#5A4632', 2, 0);
        drawDoll(ctx, 'walk', 190, 314 + Math.abs(Math.sin(t * 2.2)) * 2, 0.95, -1, '#3E5A8A', 3);
        put(ctx, HAT, 190, 314, 0.95, 1, ['#E6D6A8'], 1);
        [[310, 308, 1.05], [440, 316, 1.15], [575, 308, 1.05]].forEach(([x, y, s], i) => {
          put(ctx, CAMEL, x, y + Math.abs(Math.sin(t * 2.2 + i * 1.2)) * 3, s, -1, camelCols[i], 3, Math.sin(t * 2.2 + i * 1.2) * 0.012);
        });
        drawDoll(ctx, 'walk', 668, 314, 0.9, -1, '#8A3A5A', 3);
        put(ctx, HAT, 668, 314, 0.9, 1, ['#E6D6A8'], 1);
      } },
      { d: 0.45, draw(ctx, t) {
        sheet(ctx, near, '#CBB687', 7);
        drawBeast(ctx, 'horse', -292, 416, 0.95, 1, ['#F4EFE6', '#C9C0B0', '#D8CDBB'], 3);
        strip(ctx, shaft, '#5A4632', 4, 2);
        drawDoll(ctx, 'sit', -440, 366, 0.85, 1, '#B3262E', 3);
        sheet(ctx, cart, '#8A5A38', 4);
        put(ctx, WHEEL, -430, 396, 1, 1, ['#5A4632', '#CBB687'], 3, t * 1.2);
        sheet(ctx, mile, '#F4EFE6', 4);
        sheet(ctx, mileMarks, '#8E7CB6', 0);
        sheet(ctx, bales, '#D8C49A', 4);
        strip(ctx, baleTies, '#8A6A3A', 2.5, 0);
        sheet(ctx, rolls, '#B3262E', 3);
        drawDoll(ctx, 'sit', 640, 404, 0.95, -1, '#3E5A8A', 3);
        put(ctx, HAT, 640, 404, 0.95, 1, ['#E6D6A8'], 1);
      } },
      { d: 0.7, draw(ctx) {
        frontCyp.forEach((p, i) => sheet(ctx, p, i ? '#1F3F2A' : '#2A5236', 6));
        strip(ctx, bambooF, '#5E8A4A', 11, 4);
        sheet(ctx, bambooFL, '#3E7A46', 4);
      } },
      { d: 1.3, draw(ctx) {
        sheet(ctx, front, '#7A5A3A', 9);
        sheet(ctx, drum, '#F4EFE6', 7);
        strip(ctx, drumFl, '#D8CDBB', 4, 0);
        sheet(ctx, capital, '#E6DCCB', 4);
        patterned(ctx, bush, '#2F5A3A', bushLeaf, '#4A7A4A', 6);
        sheet(ctx, silk, '#B3262E', 6);
        strip(ctx, silkTrim, '#E3B341', 3, 0);
        tufts.forEach((p) => sheet(ctx, p, '#5E6A32', 5));
      } },
    ];
  },
};
