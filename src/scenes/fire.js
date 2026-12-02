// 300.000 năm trước — lửa được dùng hằng ngày: nấu chín thức ăn, sưởi ấm, xua thú dữ (Sapiens, chương 1).
import { P, sheet, strip, patterned, slits, scallop, circle, ellipse, ridge, peaks, blob, flame, tuft, star4, acacia, rng, TAU } from '../paper.js';
import { drawBeast, drawDoll } from '../critters.js';

const C = { x: 0, y: 150, r: 80 };

export default {
  id: 'fire',
  when: '300.000 năm trước',
  title: 'Lửa cháy mỗi đêm: nấu chín thức ăn, xua thú dữ, quây quần kể chuyện',
  portal: C,
  build() {
    const rnd = rng(5);
    const glow = [[740, '#1A2048', 44], [560, '#212957', 36], [400, '#2A2E65', 30]].map(([r, c, n]) => [P(scallop(C.x, C.y - 60, r, n, 0.03)), c]);

    // Dải Ngân Hà: hàng trăm chấm nhỏ gộp trong một đường dẫn tĩnh.
    let mw = '';
    for (let i = 0; i < 260; i++) {
      const k = rnd(), off = (rnd() + rnd() - 1) * 90;
      mw += circle(-950 + k * 1800 + off * 0.4, -90 - k * 440 + off, 0.8 + rnd() * 1.8);
    }
    for (let i = 0; i < 90; i++) mw += circle(rnd() * 2000 - 1000, rnd() * 600 - 540, 0.8 + rnd() * 1.6);
    const milky = P(mw);
    const bright = [];
    for (let i = 0; i < 26; i++) bright.push([rnd() * 1800 - 900, rnd() * 470 - 500, 5 + rnd() * 6, rnd() * TAU]);
    const starP = P(star4(0, 0, 1));
    const moon = P(circle(-470, -300, 58));
    const moonHalo = P(scallop(-470, -300, 84, 18, 0.04));
    const craters = P(circle(-492, -318, 9) + circle(-474, -280, 6) + circle(-506, -290, 5));
    const moonCut = P(circle(-440, -316, 52));
    const nightClouds = P('M300 -330h220M380 -306h170M-760 -210h190M-700 -188h120M560 -160h200');

    const far = P(peaks({ seed: 12, y: 10, amp: 110, steps: 7 }));
    const farPat = P(slits({ y0: -90, y1: 60, dx: 72, dy: 32, len: 24, h: 5, seed: 3 }));
    const mid = P(ridge({ seed: 18, y: 50, amp: 40, steps: 9 }));
    const midTrees = [[-700, 40, 0.5], [-380, 60, 0.36], [330, 46, 0.42], [640, 66, 0.55], [820, 50, 0.4]].map(([x, y, s]) => acacia(x, y, s));

    // Mái đá trú ẩn, giá phơi da, giáo dựng.
    const shelter = P('M-1100 -480L-420 -480Q-300 -300 -470 -150Q-560 -40 -520 120L-1100 160Z');
    const shelterLit = P('M-1100 -380L-560 -380Q-470 -260 -590 -130Q-650 -40 -620 110L-1100 150Z');
    const strata = P('M-1100 -300Q-800 -270 -600 -300M-1100 -200Q-820 -180 -640 -196M-1100 -90Q-860 -70 -690 -84');
    const rack = P('M-790 150L-770 -40M-610 150L-630 -40M-800 -34L-600 -34');
    const hides = [[-760, -30, 46, 110, '#B98A5E'], [-705, -30, 40, 96, '#A6764C'], [-656, -30, 42, 120, '#C49A6C']]
      .map(([x, y, w, h, c]) => [P(`M${x} ${y}h${w}l8 ${h * 0.5}l-10 ${h * 0.5}l-${w * 0.5} -14l-${w * 0.5} 14l-8 -${h * 0.5}Z`), c]);
    const spears = P('M-560 150L-528 -110M-542 150L-500 -96');
    const spearTips = P('M-528 -110l-8 -28l14 22zM-500 -96l-6 -28l14 22z');
    const blanket = P(ellipse(-682, 132, 74, 18));

    const ground = P(ridge({ seed: 23, y: 118, amp: 10, steps: 7 }));
    const light = [[450, 134, '#6B3A52', 30], [305, 90, '#A84B45', 24], [188, 56, '#DD7438', 18]].map(([rx, ry, c]) => [P(ellipse(0, 196, rx, ry)), c]);
    const lightPat = P(slits({ x0: -460, x1: 460, y0: 90, y1: 320, dx: 60, dy: 30, len: 26, h: 5, seed: 6 }));
    const halo = P(scallop(C.x, C.y, 96, 20, 0.035));
    const ground2 = P(ridge({ seed: 29, y: 322, amp: 14, steps: 7 }));
    const bones = P('M120 300l38 -8M-70 306l30 6M210 296l22 10');
    const tools = P('M-250 300l14 -10l8 12zM250 300l12 -8l6 12zM-120 312l10 -9l8 9z');

    // Bóng người đổ dài ra xa đống lửa.
    const castOf = (px, py, len, w) => {
      const a = Math.atan2(py - C.y, px - C.x), nx = -Math.sin(a), ny = Math.cos(a);
      const ex = px + Math.cos(a) * len, ey = py + Math.sin(a) * len * 0.45;
      return P(`M${px + nx * w} ${py + ny * w * 0.4}L${ex + nx * w * 2.4} ${ey + ny * w}L${ex - nx * w * 2.4} ${ey - ny * w}L${px - nx * w} ${py - ny * w * 0.4}Z`);
    };
    const casts = [castOf(-340, 328, 330, 26), castOf(326, 334, 330, 26), castOf(484, 268, 260, 18), castOf(-214, 250, 240, 16)];

    const tongues = [
      [-62, 190, 70, 200, -22, '#D9432A', 0], [58, 188, 76, 230, 16, '#D9432A', 1.3], [-4, 150, 84, 262, -6, '#D9432A', 2.1],
      [-78, 196, 50, 130, -30, '#F28A30', 3.0], [80, 196, 52, 150, 26, '#F28A30', 4.2], [-30, 120, 56, 156, 10, '#F28A30', 5.1], [30, 126, 50, 124, -12, '#F28A30', 0.7],
      [-92, 206, 30, 72, -18, '#FFD36B', 1.9], [94, 206, 30, 82, 16, '#FFD36B', 2.8], [-6, 96, 26, 70, 4, '#FFD36B', 3.6],
    ].map(([x, y, w, h, lean, c, ph]) => ({ x, y, p: P(flame(0, 0, w, h, lean)), c, ph }));
    const logs = P('M-128 256L112 226M-116 224L130 258');
    const logEnds = P(circle(-128, 256, 13) + circle(130, 258, 13));
    const logRings = P(circle(-128, 256, 6) + circle(130, 258, 6));
    const stones = [[-170, 262, 26], [168, 258, 24], [-196, 226, 18], [196, 222, 17], [0, 284, 22], [-84, 286, 18], [88, 286, 19], [-140, 198, 14], [142, 196, 14]]
      .map(([x, y, r], i) => P(blob(x, y, r, 40 + i, 7, 0.16)));
    const spit = P('M274 282L118 212');
    const meat = P(ellipse(126, 214, 20, 11));

    const rocks = [[-760, 470, 190, 3], [-520, 520, 130, 6], [780, 480, 200, 9], [520, 530, 120, 12]].map(([x, y, r, sd]) => P(blob(x, y, r, sd, 8, 0.18)));
    const rockHi = [[-780, 440, 110, 4], [800, 448, 120, 10]].map(([x, y, r, sd]) => P(blob(x, y, r, sd, 8, 0.18)));
    const grass = [[-640, 420, 130, 2], [640, 410, 140, 4], [-380, 470, 86, 6], [400, 470, 96, 8], [-150, 492, 60, 10], [170, 494, 64, 12]].map(([x, y, hh, sd]) => P(tuft(x, y, hh, 9, sd)));
    const skull = P(blob(-250, 452, 26, 14, 7, 0.1) + ellipse(-232, 466, 16, 10));
    const horns = P('M-268 440Q-300 420 -296 392M-236 434Q-212 412 -222 386');
    const eyes = [[620, 300], [706, 268], [-720, 338], [566, 352]];
    const flies = [];
    for (let i = 0; i < 16; i++) flies.push([rnd() * 1500 - 750, 250 + rnd() * 170, rnd() * TAU, 0.4 + rnd() * 0.5]);

    const person = (ctx, pose, x, y, s, flip, lit) => {
      const toFire = Math.sign(C.x - x) || 1;
      drawDoll(ctx, pose, x + toFire * 4 * s, y - 2 * s, s, flip, lit, 0);
      drawDoll(ctx, pose, x, y, s, flip, '#1F1730', 5);
    };

    return [
      { d: -1, draw(ctx, t) {
        ctx.fillStyle = '#141939';
        ctx.fillRect(-1500, -1100, 3000, 2200);
        for (const [p, c] of glow) sheet(ctx, p, c, 7);
        sheet(ctx, milky, '#DADFF5', 0);
        sheet(ctx, moonHalo, '#2E3670', 0);
        sheet(ctx, moon, '#FBEFC9', 5);
        sheet(ctx, craters, '#E6D7A8', 0);
        sheet(ctx, moonCut, '#1A2048', 0);
      } },
      { d: -1, fine: true, draw(ctx, t) {
        strip(ctx, nightClouds, '#2A3168', 16, 3);
        for (const [x, y, r, ph] of bright) {
          const k = 0.55 + 0.45 * Math.sin(t * 1.4 + ph);
          ctx.save();
          ctx.translate(x, y);
          ctx.scale(r * k, r * k);
          sheet(ctx, starP, '#FFF3C4', 0);
          ctx.restore();
        }
        // Sao băng, khoảng chín giây một lần.
        const life = (t % 9) / 0.7;
        if (life < 1) {
          const x = 420 - life * 420, y = -470 + life * 190;
          ctx.globalAlpha = 1 - life;
          strip(ctx, P(`M${x} ${y}l70 -32`), '#FFF3C4', 4, 0);
          ctx.globalAlpha = 1;
        }
      } },
      { d: -0.55, draw(ctx) { patterned(ctx, far, '#2E3470', farPat, '#394081', 6); } },
      { d: -0.35, draw(ctx, t) {
        sheet(ctx, mid, '#252A59', 6);
      } },
      { d: -0.35, fine: true, draw(ctx, t) {
        for (const tr of midTrees) {
          strip(ctx, tr.trunk, '#171B40', tr.w, 0);
          tr.canopy.forEach((p) => sheet(ctx, p, '#171B40', 0));
        }
        const drift = Math.sin(t * 0.1) * 30;
        drawBeast(ctx, 'elephant', 120 + drift, 62, 0.55, -1, ['#171B40', '#3C447F', '#171B40'], 0);
        drawBeast(ctx, 'elephant', 214 + drift, 66, 0.62, -1, ['#171B40', '#3C447F', '#171B40'], 0);
        drawBeast(ctx, 'elephant', 168 + drift, 70, 0.3, -1, ['#171B40', '#3C447F', '#171B40'], 0);
      } },
      { d: -0.15, draw(ctx) {
        sheet(ctx, shelter, '#3D325E', 8);
        sheet(ctx, shelterLit, '#5A3B5E', 5);
        strip(ctx, strata, '#6A4868', 5, 0);
      } },
      { d: -0.1, fine: true, draw(ctx, t) {
        strip(ctx, rack, '#2B1F3A', 9, 3);
        hides.forEach(([p, c], i) => {
          ctx.save();
          ctx.translate(-700, -30);
          ctx.rotate(Math.sin(t * 0.9 + i) * 0.025);
          ctx.translate(700, 30);
          sheet(ctx, p, c, 4);
          ctx.restore();
        });
        strip(ctx, spears, '#8C6A4A', 6, 3);
        sheet(ctx, spearTips, '#C9C2D6', 2);
        drawDoll(ctx, 'lie', -690, 138, 1.5, 1, '#7A4A52', 3);
        sheet(ctx, blanket, '#A6764C', 4);
      } },
      { d: 0, draw(ctx) {
        sheet(ctx, ground, '#463255', 6);
        light.forEach(([p, c], i) => (i === 0 ? patterned(ctx, p, c, lightPat, '#7A4458', 4) : sheet(ctx, p, c, 4)));
        ctx.globalAlpha = 0.3;
        casts.forEach((p) => sheet(ctx, p, '#1A1230', 0));
        ctx.globalAlpha = 1;
        sheet(ctx, ground2, '#2C1F3A', 7);
        strip(ctx, bones, '#D8CDB8', 5, 2);
        sheet(ctx, tools, '#8E88A8', 2);
      } },
      // Lửa nằm sau cổng (d = 0 vẽ trước lỗ cắt) để không che cảnh kế tiếp.
      { d: 0, draw(ctx, t) {
        for (let i = 0; i < 7; i++) {
          const life = (t * 0.09 + i / 7) % 1;
          ctx.globalAlpha = Math.min(1, (1 - life) * 1.6) * 0.9;
          ctx.fillStyle = i % 2 ? '#4A4776' : '#3B3966';
          ctx.beginPath();
          ctx.arc(10 + life * 130 + Math.sin(t * 0.5 + i * 2) * 14, -100 - life * 340, 18 + life * 50, 0, TAU);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        for (const f of tongues) {
          ctx.save();
          ctx.translate(f.x, f.y);
          ctx.scale(1 + 0.05 * Math.sin(t * 5.3 + f.ph * 2), 1 + 0.13 * Math.sin(t * 7.1 + f.ph));
          ctx.rotate(0.06 * Math.sin(t * 3.7 + f.ph * 3));
          sheet(ctx, f.p, f.c, 4);
          ctx.restore();
        }
        for (let i = 0; i < 14; i++) {
          const life = (t * 0.35 + i / 14) % 1;
          ctx.globalAlpha = 1 - life;
          ctx.fillStyle = i % 2 ? '#FFD36B' : '#F28A30';
          ctx.beginPath();
          ctx.arc(Math.sin(i * 12.9) * 120 + Math.sin(t * 2 + i) * 14, -40 - life * 330, 4 - life * 2.5, 0, TAU);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        sheet(ctx, halo, '#FFD98A', 4);
      } },
      { d: 0.25, draw(ctx) {
        strip(ctx, logs, '#5B3420', 26, 4);
        sheet(ctx, logEnds, '#C99562', 0);
        sheet(ctx, logRings, '#8A5A34', 0);
        stones.forEach((p, i) => sheet(ctx, p, i % 2 ? '#6C6480' : '#57506C', 4));
      } },
      { d: 0.45, draw(ctx, t) {
        person(ctx, 'tell', -214, 252, 1.75 + 0.02 * Math.sin(t * 2), 1, '#E0703A');
        person(ctx, 'sit', 484, 270, 1.4, -1, '#C7553A');
        person(ctx, 'sit', 210, 256, 0.95, -1, '#E0703A');
        person(ctx, 'sit', -340, 330, 2.0, 1, '#E0703A');
        person(ctx, 'sit', -452, 300, 1.2, 1, '#C7553A');
        strip(ctx, spit, '#8C6A4A', 6, 3);
        sheet(ctx, meat, '#B5503A', 3);
        person(ctx, 'sit', 326, 336, 2.0, -1, '#E0703A');
      } },
      { d: 0.7, fine: true, draw(ctx, t) {
        // Mắt thú rình trong bóng tối, thỉnh thoảng chớp.
        eyes.forEach(([x, y], i) => {
          if (Math.sin(t * 0.8 + i * 2.3) > 0.9) return;
          ctx.fillStyle = '#F6E27A';
          ctx.beginPath();
          ctx.ellipse(x - 9, y, 4.5, 3, 0, 0, TAU);
          ctx.ellipse(x + 9, y, 4.5, 3, 0, 0, TAU);
          ctx.fill();
        });
        for (const [x, y, ph, sp] of flies) {
          ctx.globalAlpha = 0.5 + 0.5 * Math.sin(t * 2.2 * sp + ph);
          ctx.fillStyle = '#D9F27A';
          ctx.beginPath();
          ctx.arc(x + Math.sin(t * sp + ph) * 40, y + Math.cos(t * sp * 0.7 + ph) * 22, 3.2, 0, TAU);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      } },
      { d: 1.3, draw(ctx) {
        grass.forEach((p) => sheet(ctx, p, '#1C1A38', 5));
        rocks.forEach((p) => sheet(ctx, p, '#110E24', 9));
        rockHi.forEach((p) => sheet(ctx, p, '#1D1938', 0));
        sheet(ctx, skull, '#4A4470', 4);
        strip(ctx, horns, '#4A4470', 8, 3);
      } },
    ];
  },
};
