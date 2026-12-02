// 16.000 năm trước — thợ săn kỷ băng hà mặc áo lông khâu bằng kim, băng qua cầu đất Bering sang châu Mỹ (Sapiens, chương 4).
import { P, sheet, strip, patterned, slits, scallop, circle, ellipse, blob, ridge, peaks, rays, flame, star4, tuft, rng, TAU, f } from '../paper.js';
import { drawBeast, drawDoll } from '../critters.js';

const C = { x: 0, y: -130, r: 80 };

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
  id: 'ice',
  when: '16.000 năm trước',
  title: 'Băng qua vùng băng giá, con người đặt chân tới châu Mỹ',
  portal: C,
  build() {
    const rnd = rng(16);

    // Trời mùa đông: vòng giấy nhạt, cực quang, quầng mặt trời với hai "mặt trời giả".
    const sky = [[650, '#B9C1E8', 40], [530, '#C3CBEE', 36], [420, '#CED7F2', 32], [318, '#D9E2F6', 28], [232, '#E5EDFA', 24], [166, '#F0F5FC', 20]]
      .map(([r, c, n]) => [P(scallop(C.x, C.y, r, n, 0.035)), c]);
    const aurora = [
      [P('M-1100 -342Q-800 -430 -520 -350T-40 -384T480 -340T1100 -410'), '#A8E6CF', 26],
      [P('M-1100 -300Q-780 -372 -500 -312T0 -346T520 -300T1100 -360'), '#C8B6F0', 16],
      [P('M-1100 -396Q-820 -470 -540 -400T-60 -428T460 -390T1100 -452'), '#F3B8D8', 10],
    ];
    const ring = P(circle(C.x, C.y, 206) + circle(C.x, C.y, 196));
    const dogs = P(circle(C.x - 201, C.y, 15) + circle(C.x + 201, C.y, 15));
    const dogStars = P(star4(C.x - 201, C.y, 42) + star4(C.x + 201, C.y, 42));
    const rim = P(scallop(C.x, C.y, 98, 20, 0.03));
    const sunRays = P(rays(0, 0, 108, 132, 24, 0.4));

    // Núi xa và vách sông băng có khe nứt.
    const farMid = P(peaks({ seed: 3, y: 18, amp: 48, steps: 11, bottom: 200 }));
    const massif = P('M-1100 60L-900 -230L-800 -150L-690 -260L-560 -120L-470 -150L-380 -40L-300 60ZM330 60L420 -70L500 -30L600 -210L700 -130L820 -250L980 -120L1100 -160L1100 60Z');
    const caps = P('M-900 -230L-868 -204L-896 -206L-922 -196ZM-690 -260L-652 -212L-684 -220L-716 -224ZM600 -210L634 -182L604 -186L578 -168ZM820 -250L862 -216L826 -222L790 -210Z');
    const massifPat = P(slits({ y0: -180, y1: 40, dx: 80, dy: 34, len: 26, h: 5, seed: 2 }));
    const glacier = P('M-1100 -150L-700 -170L-520 -120L-420 -60L-300 -20L-120 10L60 0L200 -10L330 -60L470 -110L640 -150L1100 -190L1100 140L-1100 140Z');
    let cv = '';
    for (let i = 0; i < 27; i++) {
      const x = -1060 + i * 80 + rnd() * 40, b = -30 + rnd() * 120;
      cv += `M${f(x)} -280L${f(x + 6 + rnd() * 5)} ${f(b)}L${f(x - 6)} ${f(b - 30 - rnd() * 40)}Z`;
    }
    const crev = P(cv);

    // Các tầng tuyết.
    const plain1 = P(ridge({ seed: 8, y: 92, amp: 10, steps: 8 }));
    const plain2 = P(ridge({ seed: 15, y: 168, amp: 12, steps: 7 }));
    const plain2Pat = P(slits({ y0: 192, y1: 270, dx: 58, dy: 26, len: 26, h: 4, seed: 6 }));
    const plain3 = P(ridge({ seed: 22, y: 286, amp: 9, steps: 7 }));
    const front = P(ridge({ seed: 31, y: 406, amp: 22, steps: 6 }));
    const frontPat = P(slits({ y0: 424, y1: 480, dx: 70, dy: 24, len: 34, h: 6, seed: 9 }));
    const drifts = P(blob(-760, 440, 150, 4, 9, 0.12) + blob(780, 450, 170, 6, 9, 0.12));

    // Tê giác lông mượt và chó.
    const rhino = mk([
      ['s', 'M-20 -30L-20 0M24 -30L24 0', 14, 2],
      ['s', 'M-38 -32L-38 0M40 -32L40 0', 15, 0],
      ['s', 'M-54 -60L-62 -40', 4, 0],
      ['f', ellipse(0, -52, 56, 30) + circle(22, -70, 24) + ellipse(62, -46, 24, 16), 0],
      ['f', 'M74 -52Q92 -80 96 -102Q78 -84 66 -58ZM64 -60L70 -78L58 -62Z', 1],
    ]);
    const dog = mk([
      ['s', 'M-10 -18L-8 0M20 -18L22 0', 3.5, 2],
      ['s', 'M-16 -18L-18 0M14 -18L16 0', 4, 0],
      ['s', 'M-20 -26Q-32 -36 -30 -48', 4, 1],
      ['f', ellipse(0, -24, 22, 9), 0],
      ['s', 'M16 -28L26 -38', 9, 0],
      ['f', ellipse(30, -40, 9, 6) + 'M34 -43L46 -38L34 -36ZM24 -44L26 -55L31 -45Z', 0],
    ]);
    const hare = mk([
      ['f', ellipse(0, -10, 16, 10) + circle(15, -20, 7) + circle(-15, -10, 5), 0],
      ['s', 'M14 -26L11 -42M18 -26L20 -42', 3.5, 0],
    ]);
    const MAM = ['#7A5560', '#FBF3DF', '#5F4350'];

    // Lều da thú chống bằng ngà voi ma mút.
    const tentBody = P('M-62 0Q-48 -58 -8 -86L8 -86Q48 -58 62 0Z');
    const tentPat = P('M-26 -90L-44 0h7L-20 -90ZM26 -90L44 0h-7L20 -90Z' + slits({ x0: -60, x1: 60, y0: -60, y1: -6, dx: 30, dy: 18, len: 12, h: 3, seed: 5 }));
    const tentPoles = P('M-10 -84L8 -106M10 -84L-8 -106M0 -86V-108');
    const tentDoor = P('M-14 0Q-12 -40 0 -46Q12 -40 14 0Z');
    const tusks = P('M-22 0Q-32 -40 -6 -56M22 0Q32 -40 6 -56');
    const bones = P(ellipse(-52, -3, 10, 4) + ellipse(50, -3, 10, 4) + ellipse(-36, -2, 7, 3.5) + ellipse(36, -2, 7, 3.5));
    const tentCap = P('M-8 -86L8 -86Q26 -76 34 -62Q14 -72 0 -70Q-14 -72 -34 -62Q-26 -76 -8 -86Z');
    const drawTent = (ctx, x, y, s) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(s, s);
      strip(ctx, tentPoles, '#5B4660', 3, 0);
      patterned(ctx, tentBody, '#B5A29D', tentPat, '#998583', 5 / s);
      sheet(ctx, tentDoor, '#4A3550', 0);
      strip(ctx, tusks, '#FBF3DF', 5, 0);
      sheet(ctx, bones, '#FBF3DF', 0);
      sheet(ctx, tentCap, '#FFFFFF', 0);
      ctx.restore();
    };
    const rack = P('M150 198V238M212 198V238M142 202H220');
    const meat = P('M160 206V222M172 206V226M184 206V220M196 206V224');
    const stones = P(circle(238, 266, 6) + circle(250, 270, 6) + circle(264, 270, 6) + circle(275, 265, 6));
    const hide = P('M318 262Q336 250 352 262Q340 272 318 262Z');
    const needle = P('M322 240L338 256');
    const trail = P(slits({ x0: -700, x1: 180, y0: 322, y1: 322, dx: 34, dy: 30, len: 12, h: 4, seed: 12 }));

    // Người mặc áo lông: mũ viền lông, thắt lưng đỏ, giáo đá.
    const hood = P(circle(0, 0, 14.5));
    const belt = P('M-7 -54H8');
    const boots = P(circle(-18, -3, 5.5) + circle(14, -3, 5.5));
    const spear = P('M10 -8L32 -142');
    const spearTip = P('M32 -142L27 -146L36 -164Z');
    const HEAD = { walk: [3, -93], stand: [0, -93], sit: [-3, -58], knap: [8, -52] };
    const fur = (ctx, pose, x, y, s, flip, col, armed) => {
      const h = HEAD[pose];
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(s * flip, s);
      if (armed) {
        strip(ctx, spear, '#5B4038', 3, 0);
        sheet(ctx, spearTip, '#F4FAFF', 0);
      }
      ctx.translate(h[0], h[1]);
      sheet(ctx, hood, '#F3E6CF', 0);
      ctx.restore();
      drawDoll(ctx, pose, x, y, s, flip, col, 4);
      if (pose !== 'walk') return;
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(s * flip, s);
      strip(ctx, belt, '#D8433A', 4, 0);
      sheet(ctx, boots, '#F3E6CF', 0);
      ctx.restore();
    };
    const walkers = [[-352, 308, 1.15, '#5B4660', 1], [-268, 312, 1.0, '#6B5470', 0], [-186, 306, 1.2, '#4E3E5C', 1], [-112, 312, 0.66, '#7A5F78', 0], [-36, 308, 1.12, '#5B4660', 1], [52, 312, 1.22, '#4E3E5C', 1]];
    const sled = P('M-506 296Q-514 310 -498 310H-408');
    const sledLoad = P(blob(-458, 290, 24, 3, 7, 0.15) + ellipse(-440, 276, 20, 9));
    const sledStrap = P('M-466 270V306M-436 268V306');
    const rope = P('M-408 308L-368 256');

    // Thông phủ tuyết.
    const fir = (x, y, s) => {
      const tiers = [];
      for (let i = 0; i < 3; i++) {
        const yy = y - 26 * s - i * 50 * s, w = (64 - i * 15) * s, h = 84 * s;
        tiers.push([
          P(`M${f(x - w)} ${f(yy)}L${f(x)} ${f(yy - h)}L${f(x + w)} ${f(yy)}Z`),
          P(`M${f(x - w * 0.52)} ${f(yy - h * 0.48)}L${f(x)} ${f(yy - h)}L${f(x + w * 0.52)} ${f(yy - h * 0.48)}Q${f(x + w * 0.2)} ${f(yy - h * 0.34)} ${f(x)} ${f(yy - h * 0.44)}Q${f(x - w * 0.2)} ${f(yy - h * 0.34)} ${f(x - w * 0.52)} ${f(yy - h * 0.48)}Z`),
        ]);
      }
      return { trunk: P(`M${x} ${y}V${f(y - 40 * s)}`), tiers, w: 12 * s };
    };
    const firs = [[-776, 334, 1.0], [-690, 352, 1.5], [-584, 332, 1.05], [748, 332, 1.1], [640, 348, 1.4]].map(([x, y, s]) => fir(x, y, s));

    // Tiền cảnh: hố băng câu cá, đá, cỏ khô.
    const holeRim = P(ellipse(-250, 432, 82, 15));
    const hole = P(ellipse(-250, 434, 62, 10));
    const fish = P('M-152 426q15 -10 32 0q-17 10 -32 0zM-122 426l11 -7v14zM-196 444q13 -8 28 0q-15 8 -28 0zM-170 444l10 -6v12z');
    const gaff = P('M-330 440L-290 372');
    const rocks = [[420, 430, 34], [470, 442, 20], [-560, 436, 26]].map(([x, y, r], i) => P(blob(x, y, r, 40 + i, 7, 0.18)));
    const tufts = [[540, 428, 54, 3], [-640, 424, 60, 5], [130, 440, 40, 7], [690, 420, 70, 9]].map(([x, y, h, sd]) => P(tuft(x, y, h, 6, sd, 0.7)));

    const flakes = (n, r0, r1) => {
      const list = [];
      for (let i = 0; i < n; i++) list.push([rnd() * 1900 - 950, rnd() * 1000, r0 + rnd() * (r1 - r0), 22 + rnd() * 30, rnd() * TAU]);
      return list;
    };
    const snowFar = flakes(80, 1.5, 3), snowNear = flakes(34, 3.5, 6.5);
    const snow = (ctx, list, t, k, guard) => {
      ctx.beginPath();
      for (const [x0, y0, r, v, ph] of list) {
        const y = ((y0 + t * v * k) % 1000) - 500, x = x0 + Math.sin(t * 0.6 + ph) * 24;
        if (guard && Math.hypot(x - C.x, y - C.y) < C.r + 40) continue;
        ctx.moveTo(x + r, y);
        ctx.arc(x, y, r, 0, TAU);
      }
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
    };
    const puffs = (ctx, t, x, y, n) => {
      for (let i = 0; i < n; i++) {
        const life = (t * 0.09 + i / n) % 1;
        ctx.globalAlpha = Math.min(1, (1 - life) * 2);
        ctx.beginPath();
        ctx.arc(x + life * 70 + Math.sin(i * 3 + t * 0.4) * 6, y - life * 120, 7 + life * 22, 0, TAU);
        ctx.fillStyle = i % 2 ? '#FFFFFF' : '#DCE2F2';
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    return [
      { d: -1, draw(ctx) {
        ctx.fillStyle = '#AFB7E2';
        ctx.fillRect(-1500, -1100, 3000, 2200);
        for (const [p, c] of sky) sheet(ctx, p, c, 6);
      } },
      { d: -0.9, fine: true, draw(ctx, t) {
        aurora.forEach(([p, c, w], i) => {
          ctx.save();
          ctx.translate(Math.sin(t * 0.2 + i * 2) * 34, Math.sin(t * 0.33 + i * 1.3) * 12);
          strip(ctx, p, c, w, 0);
          ctx.restore();
        });
      } },
      { d: -0.85, draw(ctx, t) {
        sheet(ctx, ring, '#FFFFFF', 0, 'evenodd');
        ctx.globalAlpha = 0.65 + 0.35 * Math.sin(t * 0.9);
        sheet(ctx, dogStars, '#FFFFFF', 0);
        ctx.globalAlpha = 1;
        sheet(ctx, dogs, '#FFE9B0', 0);
        ctx.save();
        ctx.translate(C.x, C.y);
        ctx.rotate(t * 0.05);
        sheet(ctx, sunRays, '#FFFFFF', 0);
        ctx.restore();
        sheet(ctx, rim, '#FFF6DA', 4);
      } },
      { d: -0.7, draw(ctx) {
        sheet(ctx, farMid, '#BAC4EA', 4);
        patterned(ctx, massif, '#A9B3E0', massifPat, '#B8C1E8', 6);
        sheet(ctx, caps, '#FFFFFF', 0);
      } },
      { d: -0.5, draw(ctx) {
        sheet(ctx, glacier, '#F6FBFF', 7);
        ctx.save();
        ctx.translate(0, 18);
        patterned(ctx, glacier, '#CDE1F3', crev, '#8FB9DE', 0);
        ctx.restore();
      } },
      { d: -0.2, draw(ctx) { sheet(ctx, plain1, '#E9F0FA', 6); } },
      { d: -0.2, fine: true, draw(ctx, t) {
        const dx = Math.sin(t * 0.12) * 10;
        drawBeast(ctx, 'deer', -640, 122, 0.62, 1, ['#8E7A7A', '#F3E6CF', '#6E5C60']);
        drawBeast(ctx, 'deer', 610, 120, 0.7, -1, ['#8E7A7A', '#F3E6CF', '#6E5C60']);
        drawBeast(ctx, 'mammoth', -424 + dx, 130, 0.7, 1, MAM, 1.5);
        drawBeast(ctx, 'mammoth', -304 + dx, 120, 0.58, 1, ['#8A6570', '#FBF3DF', '#6C4E5A']);
        drawBeast(ctx, 'mammoth', -232 + dx, 134, 0.34, 1, ['#8A6570', '#FBF3DF', '#6C4E5A']);
        drawBeast(ctx, 'mammoth', -150 + dx, 126, 0.66, 1, MAM, 1.5);
        put(ctx, rhino, 236, 124, 0.62, -1, ['#9A8A94', '#F3E6CF', '#7C6D78'], 1.5);
        snow(ctx, snowFar, t, 0.7, false);
      } },
      { d: 0, draw(ctx, t) {
        patterned(ctx, plain2, '#F7FAFD', plain2Pat, '#DCE7F4', 6);
        puffs(ctx, t, 384, 132, 4);
        puffs(ctx, t + 4, 500, 146, 3);
        drawTent(ctx, 276, 226, 0.75);
        drawTent(ctx, 500, 234, 0.85);
        drawTent(ctx, 384, 252, 1.15);
        drawTent(ctx, -566, 226, 0.8);
      } },
      { d: 0, fine: true, draw(ctx) {
        strip(ctx, rack, '#5B4038', 4, 2);
        strip(ctx, meat, '#C8473A', 5, 0);
        fur(ctx, 'stand', -500, 236, 0.7, 1, '#6B5470', false);
      } },
      { d: 0.15, draw(ctx, t) {
        sheet(ctx, stones, '#8793B8', 2);
        sheet(ctx, P(flame(256, 266, 22, 40 + 8 * Math.sin(t * 7), 4 * Math.sin(t * 5))), '#F08A3C', 0);
        sheet(ctx, P(flame(256, 266, 11, 20 + 5 * Math.sin(t * 9))), '#FFD98A', 0);
        fur(ctx, 'sit', 204, 272, 0.85, 1, '#5B4660', false);
        sheet(ctx, hide, '#C4B2A8', 2);
        fur(ctx, 'knap', 318, 274, 0.9, -1, '#6B5470', false);
        strip(ctx, needle, '#FBF3DF', 2, 0);
      } },
      { d: 0.3, draw(ctx, t) {
        sheet(ctx, plain3, '#E2EBF7', 7);
        sheet(ctx, trail, '#C5D4EA', 0);
        strip(ctx, rope, '#5B4038', 2, 0);
        strip(ctx, sled, '#5B4038', 5, 2);
        sheet(ctx, sledLoad, '#B5A29D', 3);
        strip(ctx, sledStrap, '#D8433A', 3, 0);
        walkers.forEach(([x, y, s, col, armed], i) => fur(ctx, 'walk', x, y - Math.abs(Math.sin(t * 3 + i * 1.3)) * 3, s, 1, col, armed));
        put(ctx, dog, 132, 316 - Math.abs(Math.sin(t * 4)) * 2, 1.1, 1, ['#8E7A7A', '#F3E6CF', '#6E5C60']);
      } },
      { d: 0.55, draw(ctx) {
        for (const tr of firs) {
          strip(ctx, tr.trunk, '#4A3550', tr.w, 0);
          for (const [g, w] of tr.tiers) {
            sheet(ctx, g, '#3F6B7A', 5);
            sheet(ctx, w, '#FFFFFF', 0);
          }
        }
      } },
      { d: 1.3, draw(ctx) {
        sheet(ctx, drifts, '#EAF1FA', 6);
        patterned(ctx, front, '#FFFFFF', frontPat, '#DCE7F4', 9);
        sheet(ctx, holeRim, '#A9CBE8', 0);
        sheet(ctx, hole, '#3F6E9E', 0);
        strip(ctx, gaff, '#5B4038', 4, 3);
        sheet(ctx, fish, '#E86A4A', 2);
        rocks.forEach((p) => sheet(ctx, p, '#8793B8', 4));
        tufts.forEach((p) => sheet(ctx, p, '#B8A98C', 3));
        put(ctx, hare, 300, 420, 1.2, -1, ['#D9CBBE'], 3);
      } },
      { d: 1.5, fine: true, draw(ctx, t) { snow(ctx, snowNear, t, 1.4, true); } },
    ];
  },
};
