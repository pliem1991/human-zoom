// Hôm nay — một thế giới nối mạng, một đế chế toàn cầu (Sapiens, chương 11 & 18).
import { P, sheet, strip, patterned, slits, scallop, star4, circle, ellipse, blob, cloud, rng, TAU, f } from '../paper.js';
import { drawDoll } from '../critters.js';

const C = { x: 0, y: -50, r: 85 };
const rect = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}Z`;
const rr = (x, y, w, h, r) => `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}Z`;

// Dãy nhà cao tầng: cao ở giữa, thấp dần ra ngoại ô.
function skyline(seed, x0, base, hmin, hmax, wmin, wmax) {
  const rnd = rng(seed);
  let d = '', x = x0;
  const flats = [];
  while (x < 1100) {
    const w = Math.round(wmin + rnd() * (wmax - wmin));
    const h = Math.round((hmin + rnd() * (hmax - hmin)) * (1.12 - (Math.abs(x + w / 2) / 1100) * 0.95));
    const T = base - h, k = rnd();
    d += `M${x} ${base + 300}V${T}h${w}V${base + 300}Z`;
    if (k < 0.28) d += `M${f(x + w * 0.2)} ${T}v${-f(h * 0.12)}h${f(w * 0.6)}v${f(h * 0.12)}Z`;
    else if (k < 0.46) d += `M${f(x + w / 2 - 3)} ${T}v${-f(h * 0.3)}h6v${f(h * 0.3)}Z`;
    else if (k < 0.58) d += `M${x} ${T}a${f(w / 2)} ${f(w / 2)} 0 0 1 ${w} 0Z`;
    else flats.push([x, T, w]);
    x += w + Math.round(rnd() * 6);
  }
  return { d, flats };
}

// Lưới ô cửa sổ sáng đèn.
function grid(seed, x0, x1, y0, y1, dx, dy, w, h, p) {
  const rnd = rng(seed);
  let d = '';
  for (let y = y0; y < y1; y += dy) for (let x = x0; x < x1; x += dx) if (rnd() < p) d += rect(x, y, w, h);
  return d;
}

export default {
  id: 'now',
  when: 'Hôm nay',
  title: 'Một thế giới nối mạng: 8 tỉ người, một đế chế toàn cầu',
  portal: C,
  build() {
    const rnd = rng(2024);
    const NEON = ['#FF4FA3', '#3DE0E6', '#FFD23F', '#F2F3FA', '#9C8CFF', '#FF8A5B'];

    // Trời giờ xanh, vệ tinh, máy bay.
    const sky = [[700, '#3336A8', 44], [590, '#3F3CB4', 40], [490, '#5140BC', 36], [400, '#6C46BE', 32], [320, '#8E4FBC', 28], [250, '#B85AB4', 24]]
      .map(([r, c, n]) => [P(scallop(C.x, C.y, r, n, 0.035)), c]);
    let st = '';
    for (let i = 0; i < 30; i++) st += circle(rnd() * 1900 - 950, -445 + rnd() * 200, 1.2 + rnd() * 1.8);
    const stars = P(st + star4(-610, -372, 9) + star4(520, -400, 7));
    const sat = P(rect(-5, -4, 10, 8) + rect(-26, -3, 18, 6) + rect(8, -3, 18, 6));
    const clouds = [[-520, -250, 230], [560, -300, 200], [200, -372, 130]].map(([x, y, w]) => P(cloud(x, y, w)));
    const jet = P('M-34 0Q-30 -5 20 -5Q34 -4 38 0Q34 4 20 4Q-30 4 -34 0ZM0 -3L-14 -24H-6L12 -3ZM0 3L-14 24H-6L12 3ZM-30 -2L-38 -14H-32L-22 -2Z');
    const trail = P('M-42 0H-420');
    const trail2 = P('M-200 0H-640');

    // Đồi ngoại ô với tua-bin gió.
    const hill = P('M-1100 800V70Q-900 0 -640 44Q-480 70 -380 110H380Q500 60 680 30Q900 0 1100 60V800Z');
    const turbines = [[-760, 34, 1], [-650, 50, 0.8], [-545, 72, 0.65], [640, 48, 0.8], [752, 32, 1]];
    let bl = '';
    for (let k = 0; k < 3; k++) {
      const a = (k / 3) * TAU, c = Math.cos(a), s = Math.sin(a);
      bl += `M${f(-s * 3)} ${f(c * 3)}L${f(c * 46)} ${f(s * 46)}L${f(s * 3)} ${f(-c * 3)}Z`;
    }
    const blades = P(bl);
    const masts = P(turbines.map(([x, y, s]) => `M${x} ${y}V${y - 96 * s}`).join(''));

    // Ba lớp nhà cao tầng với cửa sổ sáng đèn.
    const farS = skyline(11, -1100, 176, 170, 400, 50, 96);
    const far = P(farS.d), farWin = P(grid(3, -1100, 1100, -280, 180, 22, 22, 7, 9, 0.3));
    const midS = skyline(29, -1100, 190, 120, 300, 60, 120);
    const mid = P(midS.d), midWin = P(grid(5, -1100, 1100, -200, 190, 26, 24, 9, 11, 0.4));
    const nearS = skyline(47, -384, 200, 60, 200, 70, 130);
    const near = P(nearS.d), nearWin = P(grid(7, -390, 1100, -60, 170, 30, 26, 12, 13, 0.45));
    const nearWin2 = P(grid(9, -375, 1100, -47, 170, 60, 52, 12, 13, 0.3));
    const solar = P(nearS.flats.map(([x, T, w]) => `M${f(x + w * 0.15)} ${T}l8 -12h${f(w * 0.6)}l-8 12Z`).join('') || 'M0 0h1v1Z');
    const cranes = P('M-470 -40V-262M-540 -246H-360M-470 -262L-520 -246M-470 -262L-380 -246M-380 -246V-200M610 10V-190M560 -176H700M610 -190L570 -176M610 -190L680 -176M680 -176V-130');
    const craneLoad = P(rect(-390, -200, 20, 14) + rect(670, -130, 20, 14));

    // Cảng: nước, tàu container, cẩu giàn.
    const water = P(rect(-1100, 150, 730, 70));
    const glints = P('M-760 170h60M-620 186h80M-480 172h50M-700 200h40M-540 204h70');
    const hull = P('M-792 198L-776 166H-470L-450 198Z');
    const hullLine = P('M-774 180H-462');
    const bridge = P(rect(-512, 116, 30, 50) + rect(-520, 108, 46, 10));
    const boxes = [0, 1, 2].map((k) => {
      let d = '';
      for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) if ((r + c * 2) % 3 === k && !(r === 2 && c % 3 === 0)) d += rect(-766 + c * 35, 150 - r * 16, 32, 14);
      return P(d);
    });
    const gantry = P('M-430 200V92M-396 200V92M-476 96H-340M-430 128H-396M-476 96V112');

    // Tàu trên cao.
    const viaduct = P(rect(-1100, 148, 2200, 12));
    let pil = '';
    for (let x = -1010; x < 1100; x += 220) pil += rect(x, 158, 14, 60);
    const pillars = P(pil);
    const car = P(rr(0, 0, 118, 34, 9)), carWin = P(rect(10, 7, 98, 11)), carStripe = P(rect(0, 24, 118, 4));

    // Phố: dãy cửa hàng, đèn nê-ông, đường, quảng trường.
    const shops = P(rect(-384, 172, 1500, 36));
    const ne = ['', '', ''];
    for (let i = 0; i < 26; i++) {
      const x = -360 + i * 56;
      ne[i % 3] += i % 4 === 0 ? circle(x + 10, 188, 8) : i % 4 === 1 ? rect(x, 180, 30, 5) + rect(x, 190, 20, 5) : i % 4 === 2 ? `M${x} 196l11 -18l11 18Z` : rect(x, 180, 8, 16) + rect(x + 12, 180, 8, 16);
    }
    const neon = ne.map((d) => P(d));
    const road = P(rect(-1100, 206, 2200, 50));
    const dashes = P(grid(1, -1100, 1100, 229, 230, 70, 10, 34, 4, 1));
    const plaza = P(rect(-1100, 256, 2200, 700));
    const paving = P(slits({ y0: 270, y1: 470, dx: 70, dy: 30, len: 40, h: 5, seed: 6 }));
    const auto = P('M-28 0V-10Q-24 -14 -16 -15L-9 -25H12L21 -15Q28 -14 30 -10V0Z');
    const autoWin = P('M-10 -15L-5 -22H10L16 -15Z');
    const autoWheels = P(circle(-15, 0, 6) + circle(17, 0, 6));
    const lightPole = P('M0 258V96');
    const lightBox = P(rr(-11, 92, 22, 52, 7));

    // Chiếc điện thoại giơ lên: ống kính tròn là cổng.
    const sleeve = P('M96 660L60 452');
    const wrist = P('M58 452L40 380');
    const watch = P('M-8 430L112 412');
    const palm = P(blob(120, 330, 78, 4, 8, 0.1));
    const phone = P(rr(-152, -226, 304, 610, 46));
    const back = P(rr(-142, -216, 284, 590, 38));
    const backPat = P(slits({ x0: -150, x1: 150, y0: 100, y1: 380, dx: 44, dy: 26, len: 24, h: 6, seed: 3 }));
    const lensA = P(scallop(C.x, C.y, 113, 26, 0.03));
    const lensB = P(circle(C.x, C.y, 104));
    const lensC = P(circle(C.x, C.y, 96));
    const lensTicks = P(Array.from({ length: 24 }, (_, i) => {
      const a = (i / 24) * TAU, c = Math.cos(a), s = Math.sin(a);
      return `M${f(c * 99)} ${f(s * 99)}L${f(c * 102)} ${f(s * 102)}`;
    }).join(''));
    const flash = P(circle(98, -182, 14)), flashIn = P(circle(98, -182, 8));
    const sensor = P(circle(-98, -182, 11) + circle(-98, -150, 5));
    const sticker = P(star4(-70, 150, 34)), sticker2 = P(scallop(64, 200, 26, 10, 0.1));
    const fingers = P('M-196 110H-118M-200 164H-114M-198 218H-116M-190 270H-122');
    const nails = P('M-128 110H-120M-124 164H-116M-126 218H-118M-132 270H-124');
    const thumb = P('M176 300Q176 222 136 176');

    // Đám đông trên quảng trường, ai cũng nhìn điện thoại.
    const crowd = [[-640, 352, 1.05, -1, 'hold', 0], [-568, 322, 0.9, 1, 'walk', 2], [-490, 346, 1, 1, 'hold', 1], [-420, 322, 0.92, -1, 'hold', 3], [-350, 356, 1.08, 1, 'hold', 4], [-282, 328, 0.9, -1, 'hold', 5],
      [252, 332, 0.95, 1, 'hold', 2], [322, 358, 1.05, -1, 'hold', 0], [398, 326, 0.9, 1, 'hold', 3], [476, 348, 1, -1, 'walk', 1], [600, 346, 1, -1, 'hold', 4], [690, 330, 0.9, 1, 'hold', 5]];
    const phones = P(crowd.filter((c) => c[4] === 'hold').map(([x, y, s, fl]) => rect(f(x + 22 * s * fl - 3), f(y - 84 * s), 6, 10)).join(''));
    const dog = { body: P(ellipse(0, -20, 20, 9) + circle(22, -30, 8) + 'M26 -37l-2 -11l9 7Z' + 'M28 -29h10v6h-10Z'), legs: P('M-14 -16V0M-8 -16V0M10 -16V0M16 -16V0'), tail: P('M0 0L-12 -12') };
    const leash = P('M560 322L578 270');
    const drone = { body: P(rr(-14, -6, 28, 12, 5)), arms: P('M-30 -10H30M-30 -10V-4M30 -10V-4'), box: P(rect(-10, 8, 20, 16)), cord: P('M0 6V10') };
    const bike = { wheels: P(circle(-34, -24, 23) + circle(36, -24, 23)), frame: P('M-34 -24L-8 -56H22L36 -24M-8 -56L4 -24H-34M22 -56L18 -70H28M-14 -60H-2'), legs: P('M-8 -62L10 -44L4 -24M-8 -62L-2 -40L-8 -26'), torso: P('M-8 -64L12 -96'), arm: P('M10 -94L24 -72'), head: P(circle(19, -110, 10)), helmet: P('M8 -112a11 11 0 0 1 22 0Z') };

    // Tiền cảnh: xe đồ ăn, cây trong bồn.
    const cart = P(rr(-800, 318, 250, 124, 10));
    const cartIn = P(rect(-786, 372, 222, 8) + rect(-786, 392, 222, 8));
    const cartWheels = P(circle(-740, 446, 26) + circle(-600, 446, 26));
    const cartHubs = P(circle(-740, 446, 9) + circle(-600, 446, 9));
    const awnPosts = P('M-786 320V196M-564 320V196');
    const awning = P('M-812 160H-538L-518 206H-832Z');
    let val = '', sp = '';
    for (let i = 0; i < 10; i++) val += `M${-832 + i * 31.4} 206a15.7 15.7 0 0 0 31.4 0Z`;
    for (let i = 0; i < 6; i++) sp += `M${-800 + i * 52} 160h26l4 46h-30Z`;
    const valance = P(val), stripes = P(sp);
    const pots = P(rr(-760, 296, 44, 24, 5) + rr(-650, 300, 56, 20, 5));
    const lanterns = P(circle(-770, 226, 8) + circle(-722, 232, 8) + circle(-628, 232, 8) + circle(-580, 226, 8));
    const planter = P(rr(590, 404, 230, 90, 10));
    const planterIn = P(rect(590, 418, 230, 8));
    const trunk = P('M704 408L700 300M700 340L660 296M702 330L744 286');
    const canopy = [[700, 236, 92, 5], [632, 286, 62, 7], [768, 278, 66, 9]].map(([x, y, r, sd]) => P(blob(x, y, r, sd, 9, 0.12)));
    const leaves = P(slits({ x0: 560, x1: 840, y0: 150, y1: 340, dx: 34, dy: 20, len: 18, h: 6, seed: 12 }));

    const SKIN = '#E8A87C';
    return [
      { d: -1, draw(ctx, t) {
        ctx.fillStyle = '#2B2F9E';
        ctx.fillRect(-1500, -1100, 3000, 2200);
        for (const [p, c] of sky) sheet(ctx, p, c, 7);
        sheet(ctx, stars, '#DCD8FF', 0);
        for (let i = 0; i < 2; i++) {
          ctx.save();
          ctx.translate(((t * 9 + i * 1150) % 2300) - 1150, -410 + i * 46);
          ctx.rotate(0.3);
          sheet(ctx, sat, i ? '#3DE0E6' : '#F2F3FA', 0);
          ctx.restore();
        }
      } },
      { d: -0.9, fine: true, draw(ctx, t) {
        clouds.forEach((p, i) => {
          ctx.save();
          ctx.translate(Math.sin(t * 0.06 + i * 2) * 24, 0);
          sheet(ctx, p, '#5A55C6', 4);
          ctx.restore();
        });
        // Máy bay kéo vệt khói ngang trời.
        ctx.save();
        ctx.translate(((t * 34) % 3200) - 1300, -300);
        ctx.rotate(-0.1);
        ctx.globalAlpha = 0.45;
        strip(ctx, trail2, '#F2F3FA', 5, 0);
        ctx.globalAlpha = 1;
        strip(ctx, trail, '#F2F3FA', 4, 0);
        sheet(ctx, jet, '#F2F3FA', 3);
        ctx.restore();
      } },
      { d: -0.8, draw(ctx, t) {
        sheet(ctx, hill, '#3A3AA8', 5);
        strip(ctx, masts, '#DCD8FF', 4, 2);
        turbines.forEach(([x, y, s], i) => {
          ctx.save();
          ctx.translate(x, y - 96 * s);
          ctx.scale(s, s);
          ctx.rotate(t * (0.7 + i * 0.06) + i);
          sheet(ctx, blades, '#F2F3FA', 2);
          ctx.restore();
        });
      } },
      { d: -0.7, draw(ctx) { patterned(ctx, far, '#4B44B4', farWin, '#F2B866', 5); } },
      { d: -0.5, draw(ctx, t) {
        strip(ctx, cranes, '#FF8A5B', 5, 3);
        sheet(ctx, craneLoad, '#FFD23F', 2);
        ctx.globalAlpha = Math.sin(t * 2.6) > 0 ? 1 : 0.2;
        ctx.fillStyle = '#FF4FA3';
        ctx.beginPath();
        ctx.arc(-470, -268, 6, 0, TAU);
        ctx.arc(610, -196, 6, 0, TAU);
        ctx.fill();
        ctx.globalAlpha = 1;
        patterned(ctx, mid, '#342F8E', midWin, '#FFC766', 6);
      } },
      { d: -0.3, draw(ctx) {
        sheet(ctx, water, '#2F55C8', 0);
        strip(ctx, glints, '#3DE0E6', 3, 0);
        strip(ctx, gantry, '#FF8A5B', 6, 3);
        sheet(ctx, bridge, '#F2F3FA', 3);
        boxes.forEach((p, i) => sheet(ctx, p, ['#FF4FA3', '#FFD23F', '#3DE0E6'][i], 2));
        sheet(ctx, hull, '#16183F', 4);
        strip(ctx, hullLine, '#FF4FA3', 4, 0);
        patterned(ctx, near, '#1E1F5C', nearWin, '#FFD27A', 7);
        ctx.save();
        ctx.clip(near);
        sheet(ctx, nearWin2, '#3DE0E6', 0);
        ctx.restore();
        sheet(ctx, solar, '#3DE0E6', 2);
        sheet(ctx, shops, '#12143A', 4);
        neon.forEach((p, i) => sheet(ctx, p, NEON[i], 0));
      } },
      { d: -0.15, draw(ctx, t) {
        sheet(ctx, pillars, '#15173F', 4);
        const x0 = ((t * 95) % 3400) - 1800;
        for (let i = 0; i < 5; i++) {
          ctx.save();
          ctx.translate(x0 + i * 124, 114);
          sheet(ctx, car, '#E9ECF5', 3);
          sheet(ctx, carWin, '#FFD27A', 0);
          sheet(ctx, carStripe, '#FF4FA3', 0);
          ctx.restore();
        }
        sheet(ctx, viaduct, '#15173F', 4);
      } },
      { d: 0, draw(ctx, t) {
        sheet(ctx, road, '#10132E', 5);
        sheet(ctx, dashes, '#FFD23F', 0);
        // Xe chạy hai chiều.
        for (let i = 0; i < 6; i++) {
          const dir = i % 2 ? 1 : -1, x = dir * (((t * (60 + i * 9) + i * 420) % 2300) - 1150);
          ctx.save();
          ctx.translate(x, i % 2 ? 248 : 228);
          ctx.scale(dir, 1);
          sheet(ctx, auto, NEON[i], 2);
          sheet(ctx, autoWin, '#10132E', 0);
          sheet(ctx, autoWheels, '#05061A', 0);
          ctx.restore();
        }
        patterned(ctx, plaza, '#1A1E48', paving, '#232858', 6);
        // Đèn giao thông đổi màu.
        const ph = Math.floor(t / 3) % 3;
        for (const [x, off] of [[-258, 0], [252, 1]]) {
          ctx.save();
          ctx.translate(x, 0);
          strip(ctx, lightPole, '#05061A', 6, 3);
          sheet(ctx, lightBox, '#05061A', 3);
          ['#FF3B5C', '#FFD23F', '#3DF08A'].forEach((c, k) => {
            ctx.globalAlpha = (ph + off) % 3 === k ? 1 : 0.18;
            ctx.beginPath();
            ctx.arc(0, 103 + k * 15, 5.5, 0, TAU);
            ctx.fillStyle = c;
            ctx.fill();
          });
          ctx.globalAlpha = 1;
          ctx.restore();
        }
      } },
      { d: 0, draw(ctx) {
        strip(ctx, sleeve, '#FF4FA3', 150, 9);
        strip(ctx, wrist, SKIN, 112, 5);
        strip(ctx, watch, '#3DE0E6', 16, 3);
        sheet(ctx, palm, SKIN, 6);
        sheet(ctx, phone, '#8E8FD2', 11);
        patterned(ctx, back, '#E6E4F7', backPat, '#D3D0F0', 0);
        sheet(ctx, sticker, '#FFD23F', 2);
        sheet(ctx, sticker2, '#FF4FA3', 2);
        sheet(ctx, flash, '#C9C8EC', 2);
        sheet(ctx, flashIn, '#FFD27A', 0);
        sheet(ctx, sensor, '#16183F', 0);
        sheet(ctx, lensA, '#16183F', 6);
        sheet(ctx, lensB, '#3DE0E6', 0);
        ctx.save();
        ctx.translate(C.x, C.y);
        strip(ctx, lensTicks, '#16183F', 2, 0);
        ctx.restore();
        sheet(ctx, lensC, '#070818', 0);
        strip(ctx, fingers, SKIN, 38, 5);
        strip(ctx, nails, '#FBD3BC', 14, 0);
        strip(ctx, thumb, SKIN, 42, 5);
      } },
      { d: 0.2, fine: true, draw(ctx, t) {
        // Drone giao hàng lơ lửng.
        [[-430, -236, 1.5], [474, -168, 1.25], [-664, -96, 0.9]].forEach(([x, y, s], i) => {
          ctx.save();
          ctx.translate(x + Math.sin(t * 0.5 + i * 2) * 26, y + Math.sin(t * 1.3 + i) * 9);
          ctx.scale(s, s);
          strip(ctx, drone.arms, '#F2F3FA', 3, 0);
          strip(ctx, drone.cord, '#F2F3FA', 2, 0);
          sheet(ctx, drone.box, '#FF8A5B', 2);
          sheet(ctx, drone.body, '#F2F3FA', 2);
          ctx.fillStyle = '#3DE0E6';
          const w = 9 + 6 * Math.abs(Math.sin(t * 23 + i));
          ctx.beginPath();
          ctx.ellipse(-30, -12, w, 2.5, 0, 0, TAU);
          ctx.ellipse(30, -12, 15 - w + 9, 2.5, 0, 0, TAU);
          ctx.fill();
          ctx.restore();
        });
      } },
      { d: 0.35, draw(ctx, t) {
        for (const [x, y, s, fl, pose, c] of crowd) drawDoll(ctx, pose, x, y, s, fl, NEON[c], 3);
        sheet(ctx, phones, '#CFF8FF', 0);
        strip(ctx, leash, '#F2F3FA', 2, 0);
        // Chú chó vẫy đuôi.
        ctx.save();
        ctx.translate(540, 352);
        ctx.scale(-0.9, 0.9);
        strip(ctx, dog.legs, '#C98B4E', 4.5, 2);
        ctx.save();
        ctx.translate(-18, -24);
        ctx.rotate(Math.sin(t * 9) * 0.5);
        strip(ctx, dog.tail, '#C98B4E', 4.5, 0);
        ctx.restore();
        sheet(ctx, dog.body, '#E0A866', 2);
        ctx.restore();
      } },
      { d: 0.6, draw(ctx) {
        ctx.save();
        ctx.translate(410, 432);
        ctx.scale(1.35, 1.35);
        strip(ctx, bike.wheels, '#F2F3FA', 3.5, 3);
        strip(ctx, bike.frame, '#3DE0E6', 4, 2);
        strip(ctx, bike.legs, '#FFD23F', 7.5, 2);
        strip(ctx, bike.torso, '#FFD23F', 17, 3);
        strip(ctx, bike.arm, '#FFD23F', 7.5, 2);
        sheet(ctx, bike.head, '#FFD23F', 2);
        sheet(ctx, bike.helmet, '#FF4FA3', 0);
        ctx.restore();
      } },
      { d: 1.2, draw(ctx, t) {
        // Hơi nóng bốc lên từ nồi.
        for (let i = 0; i < 5; i++) {
          const life = (t * 0.22 + i / 5) % 1;
          ctx.globalAlpha = 1 - life;
          ctx.beginPath();
          ctx.arc((i % 2 ? -738 : -622) + Math.sin(t + i * 2) * 8, 290 - life * 60, 7 + life * 12, 0, TAU);
          ctx.fillStyle = '#DCD8FF';
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        drawDoll(ctx, 'hold', -690, 404, 1.5, 1, '#FFD23F', 4);
        strip(ctx, awnPosts, '#F2F3FA', 6, 3);
        sheet(ctx, pots, '#9C8CFF', 3);
        sheet(ctx, cart, '#FF8A5B', 8);
        sheet(ctx, cartIn, '#FFD23F', 0);
        sheet(ctx, cartWheels, '#05061A', 5);
        sheet(ctx, cartHubs, '#3DE0E6', 0);
        sheet(ctx, valance, '#FF4FA3', 4);
        patterned(ctx, awning, '#FF4FA3', stripes, '#FFD23F', 8);
        sheet(ctx, lanterns, '#FFD27A', 3);
        sheet(ctx, planter, '#0E1030', 8);
        sheet(ctx, planterIn, '#3DE0E6', 0);
        strip(ctx, trunk, '#3A2B5E', 12, 4);
        sheet(ctx, canopy[1], '#14806E', 6);
        sheet(ctx, canopy[2], '#14806E', 6);
        patterned(ctx, canopy[0], '#1FA58A', leaves, '#3BCBA6', 7);
      } },
    ];
  },
};
