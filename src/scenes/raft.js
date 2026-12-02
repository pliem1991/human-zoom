// 45.000 năm trước — Sapiens đóng bè vượt biển tới châu Úc, nơi các loài thú khổng lồ sắp biến mất (Sapiens, chương 4).
import { P, sheet, strip, patterned, slits, scallop, circle, ellipse, blob, ridge, flame, cloud, star4, tuft, rng, TAU } from '../paper.js';
import { drawDoll } from '../critters.js';

const C = { x: 0, y: -120, r: 86 };

// Thú ghép mảnh, cùng định dạng với critters.js: ['f', path, slot] hoặc ['s', path, độ dày, slot].
const mk = (defs) => defs.map((d) => (d[0] === 'f' ? { p: P(d[1]), c: d[2] } : { p: P(d[1]), w: d[2], c: d[3] }));
function put(ctx, parts, x, y, s, flip, cols, lift = 0, rot = 0) {
  ctx.save();
  ctx.translate(x, y);
  if (rot) ctx.rotate(rot);
  ctx.scale(s * flip, s);
  for (const q of parts) {
    const col = cols[q.c] || cols[0];
    if (q.w) strip(ctx, q.p, col, q.w, lift / s);
    else sheet(ctx, q.p, col, lift / s);
  }
  ctx.restore();
}

// Dải sóng: mép trên là một hàng vỏ sò.
const wave = (y, w, h, off = 0) => {
  let d = `M-1300 900L${-1300 + off} ${y}`;
  for (let x = -1300 + off; x < 1300; x += w) d += `q${w / 2} ${-h} ${w} 0`;
  return d + 'L1500 900Z';
};

export default {
  id: 'raft',
  when: '45.000 năm trước',
  title: 'Vượt biển tới châu Úc, lần đầu rời khỏi lục địa Á-Phi',
  portal: C,
  build() {
    const rnd = rng(45);

    // Trời đêm chuyển rạng đông: các vòng giấy quanh trăng rằm.
    const sky = [[650, '#222B5E', 40], [530, '#26386C', 36], [420, '#2A4A7B', 32], [318, '#2F6088', 28], [232, '#3C7C95', 24], [166, '#5C9DA4', 20]]
      .map(([r, c, n]) => [P(scallop(C.x, C.y, r, n, 0.035)), c]);
    const haloA = P(scallop(C.x, C.y, 132, 26, 0.04));
    const haloB = P(scallop(C.x, C.y, 108, 22, 0.03));
    let dr = '';
    for (let i = 0; i < 28; i++) dr += circle(Math.cos((i / 28) * TAU) * 150, Math.sin((i / 28) * TAU) * 150, 3.5);
    const dots = P(dr);
    let sa = '', sb = '';
    for (let i = 0; i < 96; i++) {
      const x = rnd() * 2000 - 1000, y = rnd() * 520 - 530;
      if (Math.hypot(x - C.x, y - C.y) < 175) continue;
      const s = i % 8 === 0 ? star4(x, y, 9 + rnd() * 8) : circle(x, y, 1.5 + rnd() * 2);
      if (i % 2) sa += s; else sb += s;
    }
    const starsA = P(sa), starsB = P(sb);
    const clouds = [[-560, -236, 230], [440, -290, 200], [670, -150, 150], [-290, -330, 130]].map(([x, y, w]) => P(cloud(x, y, w)));
    const dawnA = P('M260 -46h250M470 -66h210M-770 -38h240M-570 -60h140');
    const dawnB = P('M330 -26h300M-710 -18h200');

    // Bờ châu Úc phía xa và một hòn đảo nhỏ.
    const range = P(ridge({ seed: 6, x0: 240, x1: 1100, y: -34, amp: 26, steps: 6, bottom: 44 }));
    const shore = P('M120 44Q190 8 300 4Q430 -14 560 -8Q700 -34 860 -26L1100 -36L1100 44Z');
    const beach = P('M176 22Q300 13 520 17Q760 8 1100 12');
    const islet = P('M-770 44Q-700 0 -612 -6Q-520 -2 -468 44Z');
    const palms = P('M-640 -2Q-652 -50 -630 -84M-580 0Q-570 -40 -592 -66');
    const fronds = P(tuft(-630, -84, 36, 6, 3, 1.45) + tuft(-592, -66, 28, 6, 5, 1.45));
    const euc = (x, y, s) => ({
      trunk: P(`M${x} ${y}Q${x - 6 * s} ${y - 50 * s} ${x + 4 * s} ${y - 92 * s}M${x} ${y - 46 * s}L${x - 28 * s} ${y - 82 * s}M${x + 2 * s} ${y - 60 * s}L${x + 30 * s} ${y - 94 * s}`),
      crown: P(blob(x - 30 * s, y - 90 * s, 22 * s, 3, 7, 0.2) + blob(x + 34 * s, y - 102 * s, 24 * s, 5, 7, 0.2) + blob(x + 4 * s, y - 110 * s, 26 * s, 7, 7, 0.2)),
      w: 5 * s,
    });
    const gums = [[352, 2, 0.9], [474, -8, 0.7], [612, -12, 1.1], [764, -26, 1.35], [960, -30, 1.1]].map(([x, y, s]) => euc(x, y, s));

    // Thú khổng lồ: diprotodon, kangaroo khổng lồ, chim Genyornis, thằn lằn Megalania.
    const dipro = mk([
      ['s', 'M-22 -30L-22 0M26 -30L26 0', 15, 2],
      ['s', 'M-40 -32L-40 0M42 -32L42 0', 16, 0],
      ['s', 'M-54 -58L-66 -44', 6, 0],
      ['f', ellipse(0, -52, 58, 32), 0],
      ['f', ellipse(60, -50, 26, 20) + ellipse(80, -42, 14, 12) + circle(50, -72, 8), 0],
      ['f', circle(89, -44, 4) + circle(66, -56, 3), 1],
    ]);
    const roo = mk([
      ['s', 'M-14 -30Q-50 -22 -72 -2', 12, 0],
      ['s', 'M20 -86L38 -72', 5, 2],
      ['s', 'M0 -40L16 -18L-4 0L24 0', 10, 0],
      ['s', 'M-4 -42L18 -96', 34, 0],
      ['s', 'M20 -100L28 -122', 12, 0],
      ['f', ellipse(36, -128, 14, 9), 0],
      ['s', 'M28 -134L23 -154M33 -136L34 -156', 4, 0],
      ['f', ellipse(8, -62, 8, 20), 1],
    ]);
    const moa = mk([
      ['s', 'M-6 -50L-8 0M8 -50L12 0', 5, 1],
      ['f', 'M-30 -74L-54 -86L-46 -62Z', 0],
      ['f', ellipse(0, -66, 34, 24), 0],
      ['s', 'M22 -78Q34 -110 30 -128', 10, 0],
      ['f', circle(32, -132, 10), 0],
      ['f', 'M38 -139L62 -130L38 -124Z', 1],
    ]);
    const liz = mk([
      ['s', 'M-104 -5Q-64 -8 -30 -18', 8, 0],
      ['s', 'M-22 -14L-32 0M24 -14L36 0', 7, 2],
      ['f', ellipse(0, -20, 40, 13) + ellipse(50, -24, 18, 9), 0],
      ['s', 'M66 -24L82 -21', 2, 1],
      ['f', circle(-18, -24, 3.5) + circle(-2, -26, 3.5) + circle(14, -25, 3.5), 1],
    ]);
    const turtle = mk([
      ['s', 'M10 -10L24 -26M10 10L24 26M-12 -9L-24 -18M-12 9L-24 18', 7, 0],
      ['f', circle(27, 0, 7), 0],
      ['f', ellipse(0, 0, 22, 16), 2],
      ['f', circle(0, 0, 6) + circle(-11, -6, 4) + circle(-11, 6, 4) + circle(10, -7, 4) + circle(10, 7, 4), 1],
    ]);
    const dolphin = P('M-40 0Q-10 -22 34 -6L46 -4L34 2Q0 14 -40 0ZM-38 0L-56 -12L-50 0L-56 12ZM-6 -13L-14 -30L8 -12Z');
    const BEAST = ['#D46A5C', '#FBF1D0', '#A2485A'];

    // Biển: nền phẳng rồi các dải sóng vỏ sò.
    const sea = P('M-1300 28H1300V900H-1300Z');
    const horizon = P('M-900 34h300M-420 36h200M330 36h260M700 34h260');
    const waveA = P(wave(74, 120, 12, 0));
    const waveB = P(wave(152, 140, 14, 50));
    const waveBPat = P(slits({ y0: 176, y1: 262, dx: 92, dy: 30, len: 42, h: 6, seed: 3 }));
    const waveC = P(wave(270, 160, 16, 20));
    const waveD = P(wave(352, 180, 18, 90));
    const waveDPat = P(slits({ y0: 380, y1: 450, dx: 104, dy: 32, len: 50, h: 7, seed: 7 }));
    const moonPath = P('M-36 42h72M-58 58h116M-28 74h56M-74 92h64M14 92h58M-48 112h96M-22 132h44');
    const glints = P('M-420 60h60M-250 96h44M210 70h70M400 124h50M-560 110h70M560 84h40M-130 56h34');

    // Bè tre: thân bè, dây buộc, nồi lửa, mái chèo.
    const logsA = P('M-128 8H124M-130 -12H120');
    const logsB = P('M-122 -2H130');
    const lash = P('M-84 -17V13M0 -17V13M84 -17V13');
    const pot = P('M-44 -32H-16L-21 -17H-39Z');
    const bundle = P(blob(-122, -26, 10, 4, 6, 0.2) + blob(120, -25, 8, 6, 6, 0.2));
    const oar = P('M-66 -100L-136 24');
    const oarBlade = P(ellipse(-138, 28, 6, 13));
    const paddle = P('M-8 -30L10 44');
    const blade = P(ellipse(11, 48, 6, 12));
    const drawRaft = (ctx, x, y, s, t, ph, lift) => {
      const l = lift / s;
      ctx.save();
      ctx.translate(x, y + Math.sin(t * 1.1 + ph) * 5 * s);
      ctx.rotate(Math.sin(t * 0.9 + ph) * 0.03);
      ctx.scale(s, s);
      strip(ctx, logsA, '#C98B4A', 11, l);
      strip(ctx, logsB, '#E3AC63', 11, 0);
      strip(ctx, lash, '#F0764F', 4, 0);
      sheet(ctx, bundle, '#F6A34B', l * 0.5);
      drawDoll(ctx, 'hold', -98, -16, 0.85, 1, '#3B1F33', l);
      strip(ctx, oar, '#E3AC63', 4, l * 0.5);
      sheet(ctx, oarBlade, '#E3AC63', 0);
      sheet(ctx, pot, '#7A3B2E', l * 0.5);
      sheet(ctx, P(flame(-30, -32, 13, 24 + 6 * Math.sin(t * 7 + ph), 3 * Math.sin(t * 5 + ph))), '#F6A34B', 0);
      sheet(ctx, P(flame(-30, -32, 7, 13 + 3 * Math.sin(t * 9 + ph))), '#FBF1D0', 0);
      drawDoll(ctx, 'sit', -64, -16, 0.5, 1, '#5A2E3E', l);
      drawDoll(ctx, 'sit', 4, -16, 0.8, 1, '#4A2638', l);
      drawDoll(ctx, 'knap', 50, -16, 0.8, 1, '#3B1F33', l);
      drawDoll(ctx, 'reach', 102, -16, 0.8, 1, '#5A2E3E', l);
      for (const [px, py, k] of [[27, -38, 0], [69, -30, 1.6]]) {
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(Math.sin(t * 2.2 + ph + k) * 0.3);
        strip(ctx, paddle, '#E3AC63', 4, l * 0.5);
        sheet(ctx, blade, '#F6A34B', 0);
        ctx.restore();
      }
      ctx.restore();
    };
    // Cá heo / cá chuồn nhảy theo đường vòng cung rồi lặn mất sau dải sóng.
    const leap = (ctx, t, list, baseY, W, H, s, col, lift) => {
      list.forEach(([bx, dir, ph], i) => {
        const u = (t * 0.2 + ph) % 1;
        if (u > 0.46) return;
        const v = u / 0.46;
        ctx.save();
        ctx.translate(bx + dir * (v - 0.5) * W, baseY + 12 - Math.sin(v * Math.PI) * H);
        ctx.scale(dir * s, s);
        ctx.rotate(Math.atan2(-Math.cos(v * Math.PI) * H * Math.PI, W));
        sheet(ctx, dolphin, col[i % col.length], lift / s);
        ctx.restore();
      });
    };

    // Tiền cảnh: rạn san hô, rễ đước, tán lá.
    const front = P(ridge({ seed: 51, y: 426, amp: 18, steps: 7 }));
    const reef = [[-640, 436, 84], [630, 446, 92], [420, 466, 52], [-380, 470, 44]].map(([x, y, r], i) => P(blob(x, y, r, 60 + i, 8, 0.16)));
    const fans = [[-560, 404, 72, 5], [556, 388, 86, 8], [694, 410, 60, 11], [-706, 396, 58, 13], [318, 444, 42, 17], [-250, 452, 36, 19]].map(([x, y, h, sd]) => P(tuft(x, y, h, 7, sd, 1.1)));
    const starfish = P(star4(-462, 430, 20) + star4(476, 428, 16) + star4(120, 446, 12));
    let sh = '';
    for (let i = 0; i < 18; i++) sh += circle(rnd() * 1500 - 750, 428 + rnd() * 30, 2.5 + rnd() * 2.5);
    const shells = P(sh);
    const rootsL = P('M-840 120Q-720 250 -748 470M-840 200Q-680 300 -690 470M-840 50Q-620 220 -628 470');
    const rootsR = P('M840 180Q736 300 762 470M840 80Q650 260 676 470');
    const canopy = P(blob(-770, -420, 190, 3, 9, 0.2) + blob(-560, -480, 120, 5, 8, 0.2) + blob(800, -440, 170, 7, 9, 0.2));
    const leaves = P(slits({ y0: -600, y1: -230, dx: 44, dy: 22, len: 26, h: 9, seed: 9 }));
    const branch = P('M-1000 -300Q-780 -350 -600 -286M-760 -322L-700 -250M1000 -330Q860 -340 720 -290');

    return [
      { d: -1, draw(ctx, t) {
        ctx.fillStyle = '#1D2452';
        ctx.fillRect(-1500, -1100, 3000, 2200);
        for (const [p, c] of sky) sheet(ctx, p, c, 7);
        sheet(ctx, haloA, '#9CCDBE', 5);
        ctx.save();
        ctx.translate(C.x, C.y);
        ctx.rotate(t * 0.04);
        sheet(ctx, dots, '#FBF1D0', 0);
        ctx.restore();
        sheet(ctx, haloB, '#FBF1D0', 4);
      } },
      { d: -0.9, fine: true, draw(ctx, t) {
        ctx.globalAlpha = 0.6 + 0.4 * Math.sin(t * 1.1);
        sheet(ctx, starsA, '#FBF1D0', 0);
        ctx.globalAlpha = 0.6 + 0.4 * Math.sin(t * 0.8 + 2);
        sheet(ctx, starsB, '#D6EEE6', 0);
        ctx.globalAlpha = 1;
        strip(ctx, dawnA, '#E8825A', 7, 0);
        strip(ctx, dawnB, '#F6B27A', 5, 0);
        clouds.forEach((p, i) => {
          ctx.save();
          ctx.translate(Math.sin(t * 0.06 + i * 1.9) * 30, 0);
          sheet(ctx, p, i % 2 ? '#3A4C86' : '#34437C', 5);
          ctx.restore();
        });
      } },
      { d: -0.6, draw(ctx) {
        sheet(ctx, range, '#3D3A72', 5);
        sheet(ctx, islet, '#2B2452', 4);
        strip(ctx, palms, '#2B2452', 4, 0);
        sheet(ctx, fronds, '#2F7A6C', 2);
      } },
      { d: -0.5, draw(ctx) {
        sheet(ctx, shore, '#2B2452', 5);
        strip(ctx, beach, '#E8825A', 6, 0);
        for (const g of gums) {
          strip(ctx, g.trunk, '#E4DAC2', g.w, 1.5);
          sheet(ctx, g.crown, '#3E8C78', 3);
        }
      } },
      { d: -0.5, fine: true, draw(ctx, t) {
        put(ctx, moa, 226, 22, 0.5, -1, BEAST);
        put(ctx, dipro, 296, 8, 0.64, -1, BEAST, 1.5);
        put(ctx, roo, 414, -4 - Math.abs(Math.sin(t * 2.2)) * 7, 0.6, -1, BEAST, 1.5);
        put(ctx, liz, 530, -6, 0.56, -1, BEAST);
        put(ctx, moa, 596, -10, 0.56, 1, BEAST);
        put(ctx, dipro, 690, -22, 0.8, -1, BEAST, 1.5);
        put(ctx, roo, 830, -24, 0.7, 1, BEAST);
      } },
      { d: -0.3, draw(ctx) {
        sheet(ctx, sea, '#2A7C86', 0);
        strip(ctx, horizon, '#5FAEAA', 3, 0);
      } },
      { d: 0, draw(ctx, t) {
        ctx.save();
        ctx.translate(Math.sin(t * 0.7) * 12, Math.cos(t * 0.9) * 3);
        sheet(ctx, waveA, '#226E7C', 4);
        ctx.restore();
        ctx.globalAlpha = 0.72 + 0.28 * Math.sin(t * 1.4);
        strip(ctx, moonPath, '#FBF1D0', 6, 0);
        ctx.globalAlpha = 1;
        strip(ctx, glints, '#7CC3BD', 3, 0);
      } },
      { d: 0, fine: true, draw(ctx, t) {
        drawRaft(ctx, 318, 104, 0.5, t, 2, 0);
        drawRaft(ctx, -346, 70, 0.36, t, 4, 0);
        leap(ctx, t, [[190, 1, 0.1], [236, 1, 0.16], [-520, -1, 0.62]], 126, 90, 34, 0.3, ['#D6EEE6'], 0);
      } },
      { d: 0.15, draw(ctx, t) {
        leap(ctx, t, [[-450, 1, 0], [-520, 1, 0.07], [500, -1, 0.5], [-660, 1, 0.74]], 152, 180, 64, 1, ['#8FC7C4', '#6FAFB4'], 3);
        ctx.save();
        ctx.translate(Math.sin(t * 0.6 + 1) * 14, Math.cos(t * 0.8 + 1) * 4);
        patterned(ctx, waveB, '#1B5C70', waveBPat, '#24707F', 5);
        ctx.restore();
      } },
      { d: 0.3, draw(ctx, t) { drawRaft(ctx, -26, 224, 1.45, t, 0, 5); } },
      { d: 0.45, draw(ctx, t) {
        ctx.save();
        ctx.translate(Math.sin(t * 0.55 + 2) * 16, Math.cos(t * 0.75 + 2) * 5);
        sheet(ctx, waveC, '#154A62', 6);
        ctx.restore();
        [[-540, 306, 1.1, 0.3], [596, 322, 1.3, 2.8], [352, 300, 0.7, 3.4]].forEach(([x, y, s, r], i) =>
          put(ctx, turtle, x + Math.sin(t * 0.3 + i * 2) * 22, y + Math.cos(t * 0.5 + i) * 4, s, 1, ['#3F9A84', '#9CCDBE', '#2C7A6C'], 3, r + Math.sin(t * 0.4 + i) * 0.15));
      } },
      { d: 0.8, draw(ctx, t) {
        ctx.save();
        ctx.translate(Math.sin(t * 0.5 + 3) * 18, Math.cos(t * 0.7 + 3) * 6);
        patterned(ctx, waveD, '#103A54', waveDPat, '#184C66', 7);
        ctx.restore();
      } },
      { d: 1.3, draw(ctx) {
        sheet(ctx, front, '#081A30', 9);
        reef.forEach((p, i) => sheet(ctx, p, i % 2 ? '#143854' : '#0E2A45', 6));
        fans.forEach((p, i) => sheet(ctx, p, i % 2 ? '#F6A34B' : '#F0764F', 4));
        sheet(ctx, starfish, '#F6A34B', 2);
        sheet(ctx, shells, '#FBF1D0', 0);
        strip(ctx, rootsL, '#06142A', 15, 6);
        strip(ctx, rootsR, '#06142A', 15, 6);
      } },
      { d: 1.5, fine: true, draw(ctx) {
        strip(ctx, branch, '#06142A', 12, 5);
        patterned(ctx, canopy, '#0A2638', leaves, '#1C5560', 9);
      } },
    ];
  },
};
