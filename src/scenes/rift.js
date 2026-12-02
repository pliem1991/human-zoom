// 2,5 triệu năm trước — chi Homo xuất hiện ở Đông Phi, những công cụ đá đầu tiên (Sapiens, chương 1).
import { P, sheet, strip, patterned, slits, scallop, circle, ellipse, blob, ridge, peaks, rays, cloud, tuft, acacia, bird, rng, TAU } from '../paper.js';
import { drawBeast, drawDoll } from '../critters.js';

const C = { x: 0, y: -110, r: 90 };

export default {
  id: 'rift',
  when: '2,5 triệu năm trước',
  title: 'Chi Người xuất hiện ở Đông Phi, cầm lên hòn đá đầu tiên',
  portal: C,
  build() {
    const rnd = rng(77);

    // Bầu trời: các vòng giấy viền vỏ sò quanh mặt trời.
    const sky = [[650, '#F2B49A', 40], [530, '#F2A283', 36], [420, '#F1916A', 32], [318, '#F4A859', 28], [232, '#F8C365', 24], [166, '#FBDB8B', 20]]
      .map(([r, c, n]) => [P(scallop(C.x, C.y, r, n, 0.035)), c]);
    const halo = P(scallop(C.x, C.y, 106, 22, 0.03));
    const rayA = P(rays(0, 0, 124, 198, 18, 0.5));
    const rayB = P(rays(0, 0, 214, 250, 36, 0.3));
    let dotRing = '';
    for (let i = 0; i < 30; i++) dotRing += circle(Math.cos((i / 30) * TAU) * 280, Math.sin((i / 30) * TAU) * 280, 5);
    const dots = P(dotRing);
    const clouds = [[-520, -318, 210], [-300, -238, 130], [480, -292, 230], [240, -356, 120], [640, -196, 150], [-690, -180, 150]].map(([x, y, w]) => P(cloud(x, y, w)));

    // Núi lửa xa và các dãy núi.
    const volcano = P('M-860 70L-628 -150Q-606 -166 -584 -150L-566 -154Q-544 -166 -522 -148L-300 70Z');
    const lava = P('M-628 -150Q-606 -166 -584 -150L-566 -154Q-544 -166 -522 -148L-540 -118L-560 -134L-580 -110L-600 -132L-616 -120Z');
    const far = P(peaks({ seed: 4, y: 40, amp: 62, steps: 8 }));
    const farPat = P(slits({ y0: -30, y1: 90, dx: 70, dy: 30, len: 22, h: 5, seed: 2 }));
    const far2 = P(ridge({ seed: 9, y: 62, amp: 30, steps: 10 }));
    const hill = P(ridge({ seed: 14, y: 110, amp: 26, steps: 9 }));
    const hillPat = P(slits({ y0: 90, y1: 170, dx: 54, dy: 24, len: 24, h: 6, seed: 5 }));

    // Đồng cỏ và hồ.
    const plain = P(ridge({ seed: 21, y: 150, amp: 12, steps: 7 }));
    const lake = P(ellipse(40, 198, 340, 32));
    const lakeIn = P(ellipse(60, 202, 250, 20));
    const sunPath = P('M-46 182h92M-66 192h132M-34 202h68M-18 211h36');
    const glints = P('M-210 190h70M150 196h110M-150 208h50M220 208h60M-260 200h40');
    const reeds = [[-300, 214, 34, 3], [-250, 226, 30, 5], [360, 214, 36, 7], [320, 228, 28, 9], [-120, 232, 22, 11]].map(([x, y, hh, sd]) => P(tuft(x, y, hh, 6, sd, 0.5)));
    const plain2 = P(ridge({ seed: 30, y: 245, amp: 16, steps: 8 }));
    const plain2Pat = P(slits({ y0: 262, y1: 340, dx: 46, dy: 26, len: 20, h: 4, seed: 8 }));
    const plain3 = P(ridge({ seed: 37, y: 330, amp: 20, steps: 7 }));
    const mound = P('M430 318Q436 250 452 236Q462 262 470 244Q488 270 494 318Z');
    const rocks = [[250, 322, 26], [286, 332, 16], [-420, 336, 22], [-620, 300, 30], [650, 330, 24]].map(([x, y, r], i) => P(blob(x, y, r, 80 + i, 7, 0.18)));
    let fp = '';
    for (let i = 0; i < 12; i++) {
      const x = 130 + i * 38, y = 356 + i * 6 + (i % 2 ? 9 : -9);
      fp += ellipse(x, y, 9, 4.5) + circle(x + 10, y - 1, 2.6);
    }
    const footprints = P(fp);

    const farTrees = [];
    for (let i = 0; i < 9; i++) {
      const x = -760 + i * 190 + rnd() * 80;
      if (Math.abs(x) < 150) continue;
      farTrees.push(acacia(x, 152 + rnd() * 10, 0.22 + rnd() * 0.1));
    }
    const herd = [];
    for (let i = 0; i < 7; i++) herd.push([-470 + i * 46 + rnd() * 20, 240 + rnd() * 10, 0.36 + rnd() * 0.08, rnd() > 0.5 ? 1 : -1]);
    const flamingos = [];
    for (let i = 0; i < 14; i++) flamingos.push([-190 + i * 34 + rnd() * 16, 214 + rnd() * 12, 0.42 + rnd() * 0.14, rnd() > 0.4 ? 1 : -1]);

    // Cây keo lớn và tổ chim.
    const treeL = acacia(-545, 300, 1.25);
    const treeR = acacia(590, 262, 0.85);
    const leafL = P(slits({ x0: -810, x1: -300, y0: 20, y1: 78, dx: 34, dy: 16, len: 16, h: 5, seed: 12 }));
    const nests = P(circle(-640, 96, 9) + circle(-610, 102, 8) + circle(-470, 92, 9) + circle(-430, 100, 8));
    const nestStr = P('M-640 70v18M-610 74v20M-470 66v18M-430 72v20');

    // Nhóm người: đồ nghề đá.
    const core = P(blob(-104, 300, 15, 3, 6, 0.2));
    const anvil = P(ellipse(-100, 322, 30, 10));
    const flakes = P('M-66 318l10 -5l2 8zM-128 328l8 -6l5 7zM-78 332l9 -3l-1 8zM-140 316l6 -6l5 6z');
    const stick = P('M-298 196L-286 322');
    const carcass = P(ellipse(-420, 318, 46, 14));
    const ribs = P('M-440 306v20M-426 304v24M-412 304v24M-398 306v20');

    // Tiền cảnh.
    const front = P(ridge({ seed: 44, y: 410, amp: 22, steps: 6 }));
    const tufts = [[-710, 470, 160, 3], [-570, 482, 115, 5], [700, 470, 170, 8], [545, 486, 110, 11], [-255, 492, 72, 13], [305, 494, 84, 17], [60, 500, 60, 19]].map(([x, y, hh, sd]) => P(tuft(x, y, hh, 9, sd)));
    const aloe = P(tuft(-420, 468, 96, 7, 23, 1.15));
    const aloeFl = P('M-420 380L-424 310M-408 384L-396 322');
    const aloeBud = P(ellipse(-424, 304, 7, 16) + ellipse(-395, 316, 6, 14));
    let fl = '';
    for (let i = 0; i < 22; i++) fl += circle(rnd() * 1500 - 750, 418 + rnd() * 40, 3 + rnd() * 2.5);
    const flowers = P(fl);
    const boulder = P(blob(480, 452, 70, 31, 8, 0.16));
    const boulderHi = P(blob(466, 436, 40, 33, 7, 0.16));

    const drawTree = (ctx, tr, trunkCol, a, b, lift = 4) => {
      strip(ctx, tr.trunk, trunkCol, tr.w, lift * 0.7);
      sheet(ctx, tr.canopy[0], a, lift);
      sheet(ctx, tr.canopy[1], a, lift);
      sheet(ctx, tr.canopy[2], b, lift);
    };

    return [
      { d: -1, draw(ctx, t) {
        ctx.fillStyle = '#EFA892';
        ctx.fillRect(-1500, -1100, 3000, 2200);
        for (const [p, c] of sky) sheet(ctx, p, c, 7);
        ctx.save();
        ctx.translate(C.x, C.y);
        ctx.rotate(-t * 0.03);
        sheet(ctx, rayB, '#F6B45A', 0);
        sheet(ctx, dots, '#FFF1DD', 0);
        ctx.rotate(t * 0.08);
        sheet(ctx, rayA, '#FDEBB2', 4);
        ctx.restore();
        sheet(ctx, halo, '#FFF6D8', 4);
      } },
      { d: -0.9, fine: true, draw(ctx, t) {
        clouds.forEach((p, i) => {
          ctx.save();
          ctx.translate(Math.sin(t * 0.07 + i * 1.7) * 26, 0);
          sheet(ctx, p, '#FFF1DD', 5);
          ctx.restore();
        });
      } },
      { d: -0.7, draw(ctx, t) {
        // Khói núi lửa: các cụm giấy tròn bay lên rồi tan.
        for (let i = 0; i < 6; i++) {
          const life = (t * 0.06 + i / 6) % 1;
          ctx.globalAlpha = Math.min(1, (1 - life) * 2.2);
          ctx.beginPath();
          ctx.arc(-574 - life * 150 + Math.sin(i * 3 + t * 0.3) * 10, -166 - life * 210, 16 + life * 44, 0, TAU);
          ctx.fillStyle = i % 2 ? '#F6DCCB' : '#EBC6B8';
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        sheet(ctx, volcano, '#C79BB9', 6);
        sheet(ctx, lava, '#F2946B', 0);
      } },
      { d: -0.55, draw(ctx) { patterned(ctx, far, '#B58DB6', farPat, '#C39FC2', 6); } },
      { d: -0.4, draw(ctx) { sheet(ctx, far2, '#8F6BA3', 6); } },
      { d: -0.2, draw(ctx) { patterned(ctx, hill, '#C46A55', hillPat, '#D17E62', 6); } },
      { d: 0, draw(ctx, t) {
        sheet(ctx, plain, '#E3A848', 6);
        for (const tr of farTrees) drawTree(ctx, tr, '#6B3F2A', '#7C8F3C', '#93A548', 2);
        sheet(ctx, lake, '#7FC4CB', 0);
        sheet(ctx, lakeIn, '#9BD6D6', 0);
        ctx.globalAlpha = 0.75 + 0.25 * Math.sin(t * 1.3);
        strip(ctx, sunPath, '#FBDB8B', 6, 0);
        ctx.globalAlpha = 1;
        strip(ctx, glints, '#D6F0EC', 4, 0);
      } },
      { d: 0, fine: true, draw(ctx, t) {
        drawBeast(ctx, 'giraffe', -560, 186, 0.52, 1, ['#D9923A', '#8A4B22', '#B87428'], 2);
        drawBeast(ctx, 'giraffe', -486, 180, 0.42, -1, ['#D9923A', '#8A4B22', '#B87428'], 2);
        drawBeast(ctx, 'elephant', 500 + Math.sin(t * 0.15) * 8, 188, 0.5, -1, ['#8C7B86', '#F4E6CF', '#74646F'], 2);
        drawBeast(ctx, 'elephant', 600 + Math.sin(t * 0.15) * 8, 192, 0.56, -1, ['#7F6F7B', '#F4E6CF', '#685A66'], 2);
        drawBeast(ctx, 'elephant', 548 + Math.sin(t * 0.15) * 8, 194, 0.28, -1, ['#96858F', '#F4E6CF', '#7B6B76'], 1);
        for (const [x, y, s, fl2] of flamingos) drawBeast(ctx, 'flamingo', x, y, s, fl2, ['#F58FA0', '#C95B74'], 0);
        reeds.forEach((p) => sheet(ctx, p, '#6E8A3A', 2));
      } },
      { d: 0, draw(ctx) {
        patterned(ctx, plain2, '#D08F35', plain2Pat, '#DCA247', 6);
        sheet(ctx, plain3, '#B5712B', 7);
      } },
      { d: 0, fine: true, draw(ctx) {
        for (const [x, y, s, fl2] of herd) drawBeast(ctx, 'antelope', x, y, s, fl2, ['#A65A2A', '#F1DDBE', '#7E431F'], 1.5);
        drawBeast(ctx, 'antelope', 420, 240, 0.4, -1, ['#A65A2A', '#F1DDBE', '#7E431F'], 1.5);
        drawBeast(ctx, 'antelope', 470, 246, 0.44, 1, ['#A65A2A', '#F1DDBE', '#7E431F'], 1.5);
        sheet(ctx, mound, '#9A5A30', 4);
        rocks.forEach((p, i) => sheet(ctx, p, i % 2 ? '#9C8E84' : '#857468', 3));
        sheet(ctx, footprints, '#92571F', 0);
      } },
      { d: 0.15, fine: true, draw(ctx, t) {
        for (let i = 0; i < 6; i++) {
          const x = ((t * 22 + i * 340) % 2000) - 1000;
          const y = -334 + i * 20 + Math.sin(t * 0.6 + i) * 10;
          strip(ctx, P(bird(x, y, 0.9, Math.sin(t * 5 + i * 2))), '#4A2F3A', 4, 0);
        }
        // Kền kền lượn vòng phía trên xác thú.
        for (let i = 0; i < 3; i++) {
          const a = t * 0.35 + (i * TAU) / 3;
          strip(ctx, P(bird(-420 + Math.cos(a) * 90, -210 + Math.sin(a) * 26, 1.4, 0.4 + 0.2 * Math.sin(a * 2))), '#3A2430', 5, 0);
        }
      } },
      { d: 0.3, draw(ctx, t) {
        sheet(ctx, carcass, '#F1DDBE', 3);
        strip(ctx, ribs, '#F1DDBE', 4, 2);
        drawDoll(ctx, 'walk', 300, 268, 0.62, 1, '#6E3A2E', 3);
        drawDoll(ctx, 'walk', 338, 272, 0.5, 1, '#7C4534', 3);
        drawDoll(ctx, 'hold', -286, 322, 1.3, 1, '#5A2E28', 5);
        strip(ctx, stick, '#3A241C', 5, 2);
        sheet(ctx, anvil, '#857468', 3);
        sheet(ctx, core, '#B9AEA2', 3);
        sheet(ctx, flakes, '#D5CBC0', 2);
        drawDoll(ctx, 'knap', -150, 326, 1.5, 1, '#3F2220', 5);
        // Hòn đá ghè nhấp nhô trong tay.
        const hit = Math.max(0, Math.sin(t * 4));
        ctx.save();
        ctx.translate(-114, 300 - 14 * hit);
        sheet(ctx, P(blob(0, -8, 9, 9, 6, 0.2)), '#6F6259', 2);
        ctx.restore();
        drawDoll(ctx, 'sit', -40, 332, 0.95, -1, '#6E3A2E', 4);
      } },
      { d: 0.55, draw(ctx) {
        drawTree(ctx, treeR, '#4E2C1F', '#5F7A34', '#7D9440');
        drawTree(ctx, treeL, '#40231A', '#4F6B2E', '#6C873A');
        ctx.save();
        ctx.clip(treeL.canopy[2]);
        ctx.fillStyle = '#86A148';
        ctx.fill(leafL);
        ctx.restore();
        strip(ctx, nestStr, '#40231A', 2, 0);
        sheet(ctx, nests, '#C9A25A', 2);
      } },
      { d: 1.3, draw(ctx) {
        sheet(ctx, front, '#6B3B22', 9);
        sheet(ctx, boulder, '#5B4A44', 7);
        sheet(ctx, boulderHi, '#75625A', 3);
        tufts.forEach((p, i) => sheet(ctx, p, i % 2 ? '#8A6A22' : '#5E4A1C', 5));
        sheet(ctx, aloe, '#4F7355', 5);
        strip(ctx, aloeFl, '#4F7355', 5, 2);
        sheet(ctx, aloeBud, '#E8623A', 3);
        sheet(ctx, flowers, '#FFF1DD', 0);
      } },
    ];
  },
};
