// 12.000 năm trước — Cách mạng Nông nghiệp ở Lưỡi liềm Màu mỡ: con người cặm cụi từ sáng tới tối vì lúa mì (Sapiens, chương 5).
import { P, sheet, strip, patterned, slits, scallop, circle, ellipse, blob, ridge, rays, cloud, tuft, bird, rng, TAU, f } from '../paper.js';
import { drawBeast, drawDoll } from '../critters.js';

const C = { x: 0, y: -60, r: 88 };

const mk = (defs) => defs.map((d) => (d[0] === 'f' ? { p: P(d[1]), c: d[2] } : { p: P(d[1]), w: d[2], c: d[3] }));
function put(ctx, parts, x, y, s, flip, cols, lift = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s * flip, s);
  for (const q of parts) {
    const col = cols[q.c] || cols[0];
    if (q.w) strip(ctx, q.p, col, q.w, lift / s);
    else sheet(ctx, q.p, col, lift / s);
  }
  ctx.restore();
}

export default {
  id: 'wheat',
  when: '12.000 năm trước',
  title: 'Cách mạng Nông nghiệp: lúa mì thuần hoá con người',
  portal: C,
  build() {
    const rnd = rng(12);

    // Trời xanh nhạt, mặt trời sớm.
    const sky = [[650, '#B4D6E8', 40], [530, '#C1DEEC', 36], [420, '#CEE6F0', 32], [318, '#DAEDF3', 28], [232, '#E6F3F5', 24]]
      .map(([r, c, n]) => [P(scallop(C.x, C.y, r, n, 0.035)), c]);
    const sunHalo = P(scallop(-540, -300, 62, 16, 0.05));
    const sun = P(circle(-540, -300, 44));
    const sunRays = P(rays(0, 0, 76, 112, 14, 0.4));
    const clouds = [[-250, -330, 190], [420, -300, 230], [660, -200, 140], [-700, -150, 150], [200, -390, 120]].map(([x, y, w]) => P(cloud(x, y, w)));

    // Đồi xa, linh dương hoang, bậc thềm của làng.
    const hillA = P(ridge({ seed: 5, y: -74, amp: 58, steps: 7, bottom: 200 }));
    const hillAPat = P(slits({ y0: -120, y1: 0, dx: 72, dy: 30, len: 24, h: 5, seed: 2 }));
    const hillB = P(ridge({ seed: 12, y: -12, amp: 12, steps: 9, bottom: 200 }));
    let gr = '';
    for (let i = 0; i < 16; i++) gr += circle(-760 + i * 100 + rnd() * 50, 14 + rnd() * 16, 9 + rnd() * 7);
    const groves = P(gr);
    const terrace = P(ridge({ seed: 17, y: 44, amp: 7, steps: 8 }));

    // Nhà tròn gạch bùn, kho thóc, hố chứa.
    const house = P('M-52 0V-44Q-50 -82 0 -88Q50 -82 52 -44V0Z');
    const bricks = P(slits({ x0: -60, x1: 60, y0: -78, y1: -4, dx: 26, dy: 13, len: 17, h: 4, seed: 3 }));
    const door = P('M-12 0V-30Q0 -42 12 -30V0Z' + circle(30, -50, 5));
    const drawHouse = (ctx, x, y, s, a, b) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(s, s);
      patterned(ctx, house, a, bricks, b, 4 / s);
      sheet(ctx, door, '#5B2E22', 0);
      ctx.restore();
    };
    const houses = [[-566, 80, 1.0], [-452, 62, 0.8], [-352, 86, 1.05], [300, 64, 0.75], [396, 86, 1.05], [504, 66, 0.85], [604, 62, 0.7]];
    const granLegs = P('M-262 92V70M-240 94V70M-218 92V70');
    const granBody = P('M-272 72V34Q-240 22 -208 34V72Z');
    const granRoof = P('M-284 36L-240 -14L-196 36Z');
    const ladder = P('M-204 94L-214 50M-192 94L-202 50M-203 82h11M-206 68h11');
    const pit = P(ellipse(226, 98, 34, 9));
    const pitGrain = P(ellipse(226, 100, 24, 5));

    // Ruộng sọc, mương nước, sân đập lúa.
    const field = P(ridge({ seed: 19, y: 112, amp: 8, steps: 8 }));
    const fieldPat = P(slits({ y0: 124, y1: 216, dx: 44, dy: 13, len: 36, h: 3, seed: 4 }));
    const green = P('M250 122Q600 104 1100 112L1100 220L300 220Z');
    const greenPat = P(slits({ x0: 240, y0: 126, y1: 216, dx: 30, dy: 15, len: 20, h: 4, seed: 6 }));
    const stream = P('M1100 20Q760 60 646 120Q566 170 604 250Q660 360 560 520');
    const ditch = P('M620 142H316M588 186H340');
    const glints = P('M700 92h30M612 150h24M596 222h26M860 56h34');
    const yard = P(ridge({ seed: 26, y: 208, amp: 8, steps: 7 }));
    const floor = P(ellipse(0, 256, 300, 40));
    const straw = P(slits({ x0: -240, x1: 240, y0: 240, y1: 274, dx: 46, dy: 17, len: 16, h: 3, seed: 8 }));

    // Giàn treo và chiếc nia đan (cổng).
    const posts = P('M-204 228L-160 -246M-118 228L-170 -246M204 228L160 -246M118 228L170 -246');
    const beam = P('M-200 -232H200');
    const cords = P('M-58 -232L-38 -168M58 -232L38 -168M-142 -232V-198M142 -232V-204');
    const gourd = P(ellipse(-142, -180, 14, 19) + ellipse(142, -190, 18, 14));
    const rimA = P(scallop(C.x, C.y, 117, 28, 0.05));
    const rimB = P(circle(C.x, C.y, 109));
    const weave = P(rays(C.x, C.y, 96, 109, 44, 0.55) + rays(C.x, C.y, 109, 100, 44, 0.4, TAU / 88));
    const rimC = P(circle(C.x, C.y, 96));

    // Người cúi gặt (tư thế riêng), liềm đá, chó, dê, cừu.
    const bend = { head: P(circle(35, -55, 10)), torso: P('M22 -60L-4 -46'), limbs: P('M22 -60L30 -42L38 -26M20 -58L20 -40L26 -28M-4 -46L-8 -22L-10 0M-4 -46L4 -22L6 0') };
    const sickle = P('M38 -26Q58 -28 56 -48');
    const cut = P(tuft(26, -28, 36, 4, 2, 0.4));
    const reaper = (ctx, x, y, s, flip, col, lift, t) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(s * flip, s);
      ctx.rotate(Math.sin(t * 2 + x) * 0.05);
      sheet(ctx, cut, '#F0CB6A', 0);
      strip(ctx, bend.limbs, col, 7.5, lift / s);
      strip(ctx, bend.torso, col, 17, lift / s);
      sheet(ctx, bend.head, col, lift / s);
      strip(ctx, sickle, '#4A4038', 3.5, 0);
      ctx.restore();
    };
    const dog = mk([
      ['s', 'M-10 -18L-8 0M20 -18L22 0', 3.5, 2],
      ['s', 'M-16 -18L-18 0M14 -18L16 0', 4, 0],
      ['s', 'M-20 -26Q-32 -36 -30 -48', 4, 0],
      ['f', ellipse(0, -24, 22, 9), 0],
      ['s', 'M16 -28L26 -38', 9, 0],
      ['f', ellipse(30, -40, 9, 6) + 'M34 -43L46 -38L34 -36ZM24 -44L26 -55L31 -45Z', 0],
    ]);
    const goat = mk([
      ['s', 'M-10 -22L-10 0M12 -22L12 0', 4, 2],
      ['s', 'M-18 -24L-20 0M18 -24L20 0', 4.5, 0],
      ['f', ellipse(0, -30, 24, 12), 0],
      ['s', 'M18 -34L28 -48', 9, 0],
      ['f', ellipse(32, -52, 9, 6), 0],
      ['s', 'M28 -56Q22 -70 12 -68M34 -48L34 -39', 2.5, 1],
    ]);
    const sheep = mk([
      ['s', 'M-12 -18L-12 0M12 -18L12 0', 4.5, 1],
      ['f', scallop(0, -30, 20, 9, 0.12), 0],
      ['f', ellipse(22, -36, 8, 6), 1],
    ]);
    const fence = P('M300 300V262M346 304V264M392 306V266M438 306V266M484 304V264M530 300V260');
    const rails = P('M292 276Q410 288 538 274M292 290Q410 302 538 288');
    const quern = P(ellipse(-204, 300, 46, 11));
    const hand = P(ellipse(0, 0, 15, 6));
    const flour = P(ellipse(-160, 304, 14, 5) + ellipse(-236, 306, 10, 4));
    const basket = P('M-330 304Q-334 276 -322 272H-286Q-274 276 -278 304Z');
    const basketTop = P(ellipse(-304, 272, 19, 6));
    const headBasket = P('M134 176Q150 200 166 176Z');
    const headGrain = P(ellipse(150, 176, 16, 5));
    const pecker = P(ellipse(0, -6, 9, 6) + circle(8, -12, 4) + 'M11 -12L18 -9L11 -8Z');

    // Ruộng lúa chín phía trước, bó lúa, cây.
    const ripe = P(ridge({ seed: 33, y: 336, amp: 9, steps: 7 }));
    const ripePat = P(slits({ y0: 350, y1: 430, dx: 40, dy: 14, len: 32, h: 3, seed: 10 }));
    const stooks = [[-430, 378, 74, 3], [-520, 388, 64, 5], [612, 380, 72, 7], [-640, 372, 60, 9]].map(([x, y, h, sd]) => P(tuft(x, y, h, 7, sd, 0.36)));
    const ties = P('M-442 356h24M-530 368h20M600 358h24M-650 354h20');
    const jar = P('M-352 384Q-372 356 -352 338H-328Q-308 356 -328 384Z');
    const jarBand = P('M-364 358h48');
    const olive = { trunk: P('M-716 420Q-700 330 -724 270M-712 340Q-680 300 -650 280'), crown: P(blob(-740, 230, 96, 3, 9, 0.16) + blob(-640, 250, 70, 5, 8, 0.16)) };
    const oliveLeaf = P(slits({ x0: -860, x1: -560, y0: 140, y1: 320, dx: 30, dy: 16, len: 16, h: 6, seed: 14 }));
    const palm = P('M730 420Q716 300 742 196');
    const palmFr = P('M742 196Q690 160 640 196M742 196Q700 130 656 128M742 196Q742 120 716 92M742 196Q780 124 822 118M742 196Q800 160 850 190M742 196Q790 190 830 232');
    const dates = P(circle(732, 206, 7) + circle(748, 210, 7) + circle(740, 220, 7));

    // Bông lúa đung đưa ở tiền cảnh.
    const ear = (h, sd) => {
      const r = rng(sd);
      let st = '', g = '';
      for (let k = 0; k < 3; k++) {
        const bx = (k - 1) * 14, tx = f(bx + (k - 1) * 18 + (r() - 0.5) * 14), ty = f(-h * (0.78 + r() * 0.22));
        st += `M${bx} 0Q${f(bx * 0.6 + tx * 0.4)} ${f(ty * 0.5)} ${tx} ${ty}M${tx} ${f(ty - 44)}L${f(tx - 10)} ${f(ty - 74)}M${tx} ${f(ty - 46)}L${tx} ${f(ty - 80)}M${tx} ${f(ty - 44)}L${f(tx + 10)} ${f(ty - 74)}`;
        for (let j = 0; j < 6; j++) g += ellipse(tx + (j === 5 ? 0 : j % 2 ? 5 : -5), ty - 2 - j * 8, 5, 8);
      }
      return { st: P(st), g: P(g) };
    };
    const ears = [1, 2, 3, 4, 5].map((i) => ear(150, i * 7));
    const crop = [];
    for (let x = -790; x <= 790; x += 68) {
      const xx = x + (rnd() - 0.5) * 30;
      crop.push([xx, 476, 0.55 + Math.pow(Math.abs(xx) / 800, 2) * 1.1 + rnd() * 0.12, crop.length % 5, rnd() * TAU]);
    }
    const front = P(ridge({ seed: 40, y: 436, amp: 12, steps: 6 }));
    let pp = '';
    for (let i = 0; i < 16; i++) pp += circle(rnd() * 1500 - 750, 428 + rnd() * 26, 4 + rnd() * 3);
    const poppies = P(pp);

    const smoke = (ctx, t, x, y) => {
      for (let i = 0; i < 3; i++) {
        const life = (t * 0.08 + i / 3) % 1;
        ctx.globalAlpha = Math.min(1, (1 - life) * 2);
        ctx.beginPath();
        ctx.arc(x + life * 50 + Math.sin(i * 3 + t * 0.4) * 5, y - life * 100, 6 + life * 18, 0, TAU);
        ctx.fillStyle = '#F6EEDC';
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    return [
      { d: -1, draw(ctx, t) {
        ctx.fillStyle = '#A9CFE4';
        ctx.fillRect(-1500, -1100, 3000, 2200);
        for (const [p, c] of sky) sheet(ctx, p, c, 6);
        ctx.save();
        ctx.translate(-540, -300);
        ctx.rotate(t * 0.05);
        sheet(ctx, sunRays, '#FBE9A6', 0);
        ctx.restore();
        sheet(ctx, sunHalo, '#FFF3C4', 4);
        sheet(ctx, sun, '#FBD86A', 3);
      } },
      { d: -0.9, fine: true, draw(ctx, t) {
        clouds.forEach((p, i) => {
          ctx.save();
          ctx.translate(Math.sin(t * 0.07 + i * 1.7) * 28, 0);
          sheet(ctx, p, '#FFFBEF', 5);
          ctx.restore();
        });
      } },
      { d: -0.6, draw(ctx) { patterned(ctx, hillA, '#A9B98F', hillAPat, '#B8C79F', 6); } },
      { d: -0.4, draw(ctx) {
        sheet(ctx, hillB, '#8FA368', 6);
        for (const [x, y, s, fl] of [[-640, -4, 0.3, 1], [-596, 2, 0.26, 1], [-540, -2, 0.3, -1], [560, 0, 0.3, -1], [610, 4, 0.27, 1]]) drawBeast(ctx, 'antelope', x, y, s, fl, ['#C9955A', '#FFF3D6', '#A87840']);
        sheet(ctx, groves, '#6F7F3A', 2);
      } },
      { d: -0.15, draw(ctx, t) {
        sheet(ctx, terrace, '#D9BA6A', 6);
        smoke(ctx, t, -566, -10);
        smoke(ctx, t + 5, 396, -8);
        houses.forEach(([x, y, s], i) => drawHouse(ctx, x, y, s, i % 2 ? '#B85C3A' : '#C66B43', i % 2 ? '#CB7350' : '#D98458'));
        strip(ctx, granLegs, '#7A4A26', 5, 0);
        sheet(ctx, granBody, '#E8D29A', 3);
        sheet(ctx, granRoof, '#B5822E', 4);
        strip(ctx, ladder, '#7A4A26', 3, 0);
        sheet(ctx, pit, '#6B4423', 0);
        sheet(ctx, pitGrain, '#F0CB6A', 0);
      } },
      { d: 0, draw(ctx, t) {
        patterned(ctx, field, '#E6B93F', fieldPat, '#CF9C2C', 6);
        patterned(ctx, green, '#96A64A', greenPat, '#7E8E3A', 0);
        strip(ctx, stream, '#7DB8D3', 30, 0);
        strip(ctx, ditch, '#7DB8D3', 6, 0);
        ctx.globalAlpha = 0.6 + 0.4 * Math.sin(t * 1.5);
        strip(ctx, glints, '#E3F3F7', 3, 0);
        ctx.globalAlpha = 1;
        sheet(ctx, yard, '#DDBE7C', 6);
        sheet(ctx, floor, '#EFDCA6', 0);
        sheet(ctx, straw, '#D9B45F', 0);
      } },
      { d: 0, fine: true, draw(ctx, t) {
        reaper(ctx, -430, 176, 0.6, 1, '#7A3B2A', 2, t);
        reaper(ctx, -330, 192, 0.66, -1, '#8A4630', 2, t);
        reaper(ctx, -540, 198, 0.7, 1, '#6E3526', 2, t);
        drawDoll(ctx, 'walk', 440, 190, 0.6, -1, '#7A3B2A', 2);
        drawDoll(ctx, 'hold', 520, 176, 0.5, 1, '#8A4630', 2);
        [[-150, 262, 1], [-96, 276, -1], [110, 270, 1], [176, 258, -1]].forEach(([x, y, fl], i) => {
          ctx.save();
          ctx.translate(x, y);
          ctx.scale(fl, 1);
          ctx.rotate(Math.max(0, Math.sin(t * 5 + i * 1.7)) * 0.5);
          sheet(ctx, pecker, '#4A3F4A', 1.5);
          ctx.restore();
        });
      } },
      { d: 0, draw(ctx, t) {
        strip(ctx, posts, '#7A4A26', 10, 4);
        strip(ctx, beam, '#8F5A30', 12, 4);
        strip(ctx, cords, '#F6EBC8', 3, 0);
        sheet(ctx, gourd, '#C66B43', 3);
        drawDoll(ctx, 'tell', 0, 240, 1.62, 1, '#A8452F', 5);
        // Trấu bay lên khi sảy thóc.
        ctx.beginPath();
        for (let i = 0; i < 14; i++) {
          const life = (t * 0.3 + i / 14) % 1, a = -Math.PI / 2 + (i - 6.5) * 0.2;
          const rr = 120 + Math.sin(life * Math.PI) * 60;
          const x = C.x + Math.cos(a) * rr + Math.sin(t + i) * 5, y = C.y + Math.sin(a) * rr;
          ctx.moveTo(x + 3, y);
          ctx.arc(x, y, 2 + (i % 3), 0, TAU);
        }
        ctx.fillStyle = '#F6DE8D';
        ctx.fill();
        sheet(ctx, rimA, '#8A5A2B', 6);
        sheet(ctx, rimB, '#E0AE4A', 0);
        sheet(ctx, weave, '#B07A2E', 0);
        sheet(ctx, rimC, '#F6DE8D', 0);
        for (let i = 0; i < 5; i++) {
          const a = t * 0.5 + (i * TAU) / 5;
          strip(ctx, P(bird(Math.cos(a) * (250 + i * 16), C.y - 40 + Math.sin(a) * (150 + i * 8), 0.8, Math.sin(t * 7 + i * 2))), '#4A3F4A', 4, 0);
        }
      } },
      { d: 0.3, draw(ctx, t) {
        sheet(ctx, basket, '#B07A2E', 3);
        sheet(ctx, basketTop, '#F0CB6A', 0);
        sheet(ctx, quern, '#9A8F84', 3);
        sheet(ctx, flour, '#FFF6DC', 0);
        drawDoll(ctx, 'knap', -262, 306, 1.4, 1, '#6E3526', 5);
        ctx.save();
        ctx.translate(-212 + Math.sin(t * 3) * 14, 288);
        sheet(ctx, hand, '#6F665E', 2);
        ctx.restore();
        drawDoll(ctx, 'reach', -96, 304, 0.46, 1, '#8A4630', 3);
        put(ctx, dog, -40, 306, 0.85, -1, ['#C9A25A', '#C9A25A', '#A9843F'], 2);
        drawDoll(ctx, 'hold', 150, 306, 1.25, 1, '#7A3B2A', 5);
        sheet(ctx, headBasket, '#B07A2E', 3);
        sheet(ctx, headGrain, '#F0CB6A', 0);
        put(ctx, goat, 340, 292, 0.8, 1, ['#8E7358', '#F6EBC8', '#735C45'], 1.5);
        put(ctx, sheep, 406, 296, 0.85, -1, ['#FFF6DC', '#4A3F4A']);
        put(ctx, goat, 452, 290, 0.66, -1, ['#6F5A4A', '#F6EBC8', '#57463A'], 1.5);
        put(ctx, sheep, 500, 294, 0.8, 1, ['#F3E6C4', '#4A3F4A']);
        strip(ctx, fence, '#7A4A26', 6, 2);
        strip(ctx, rails, '#8F5A30', 4, 2);
      } },
      { d: 0.55, draw(ctx, t) {
        patterned(ctx, ripe, '#D9A22F', ripePat, '#BF8722', 7);
        stooks.forEach((p) => sheet(ctx, p, '#F0CB6A', 4));
        strip(ctx, ties, '#8A5A2B', 4, 0);
        sheet(ctx, jar, '#C66B43', 4);
        strip(ctx, jarBand, '#F6EBC8', 3, 0);
        reaper(ctx, 286, 396, 1.5, 1, '#6E3526', 5, t);
        reaper(ctx, 452, 384, 1.3, -1, '#8A4630', 5, t);
      } },
      { d: 0.8, draw(ctx) {
        strip(ctx, olive.trunk, '#5B3A22', 16, 4);
        patterned(ctx, olive.crown, '#6F7F3A', oliveLeaf, '#8C9B4C', 6);
        strip(ctx, palm, '#7A4A26', 14, 4);
        strip(ctx, palmFr, '#5E7A34', 9, 3);
        sheet(ctx, dates, '#C66B43', 2);
      } },
      { d: 1.3, draw(ctx, t) {
        sheet(ctx, front, '#7A5222', 9);
        sheet(ctx, poppies, '#D8452F', 0);
        crop.forEach(([x, y, s, k, ph], i) => {
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(Math.sin(t * 1.1 + ph) * 0.05 + Math.sin(t * 0.4 + x * 0.004) * 0.04);
          ctx.scale(s, s);
          strip(ctx, ears[k].st, i % 2 ? '#B8892A' : '#9C7420', 3.5, 0);
          sheet(ctx, ears[k].g, i % 2 ? '#F0C24E' : '#E3AE38', 3 / s);
          ctx.restore();
        });
      } },
    ];
  },
};
