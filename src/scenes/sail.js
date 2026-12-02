// 500 năm trước — thừa nhận "chúng ta không biết": bản đồ để trống và những chuyến vượt Đại Tây Dương (Sapiens, chương 14-15).
import { P, sheet, strip, patterned, slits, scallop, circle, ellipse, ridge, peaks, rays, cloud, bird, rng, TAU, f } from '../paper.js';
import { drawDoll } from '../critters.js';

const C = { x: 0, y: -215, r: 82 };

// Hàng sóng giấy: các đỉnh nhọn nối bằng đường võng.
const waves = (y, len, amp, seed) => {
  const rnd = rng(seed);
  let d = `M-1200 900L-1200 ${y}`;
  for (let x = -1200; x < 1200;) {
    const l = len * (0.8 + rnd() * 0.4);
    d += `q${f(l / 2)} ${f(amp * (0.7 + rnd() * 0.6))} ${f(l)} 0`;
    x += l;
  }
  return d + 'L1400 900Z';
};
// Buồm vuông căng gió quanh cột m, từ y = a xuống b, nửa rộng w, độ phồng g.
const sq = (m, a, b, w, g) => `M${m - w} ${a}Q${m - w + g} ${(a + b) / 2} ${f(m - w * 1.1)} ${b}Q${m + g} ${f(b - g * 0.5)} ${f(m + w * 1.1)} ${b}Q${f(m + w * 1.1 + g)} ${(a + b) / 2} ${m + w} ${a}Z`;
const cross = (x, y, s) => `M${f(x - 5 * s)} ${f(y - 22 * s)}h${f(10 * s)}v${f(17 * s)}h${f(17 * s)}v${f(10 * s)}h${f(-17 * s)}v${f(17 * s)}h${f(-10 * s)}v${f(-17 * s)}h${f(-17 * s)}v${f(-10 * s)}h${f(17 * s)}Z`;
const pennant = (x, y, len, w) => `M${x} ${y}Q${f(x + len * 0.3)} ${f(y - 5 + w)} ${f(x + len * 0.6)} ${f(y + 3)}T${f(x + len)} ${f(y + 4 - w)}L${f(x + len * 0.6)} ${f(y + 9)}Q${f(x + len * 0.3)} ${f(y + 2 + w)} ${x} ${y + 8}Z`;

export default {
  id: 'sail',
  when: '500 năm trước',
  title: 'Cách mạng Khoa học: tấm bản đồ để trống và những chuyến hải trình',
  portal: C,
  build() {
    const rnd = rng(1492);

    // Bầu trời giấy da: vòng vỏ sò, các đường phương vị toả từ hoa la bàn.
    const sky = [[660, '#EDD9AC'], [530, '#F2E3BE'], [410, '#EDD9AC'], [300, '#F4E8C8'], [205, '#F9F1DA']]
      .map(([r, c], i) => [P(scallop(C.x, C.y, r, 40 - i * 4, 0.03)), c]);
    let rh = '', tk = '';
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * TAU;
      rh += `M${C.x} ${C.y}L${f(C.x + Math.cos(a) * 1500)} ${f(C.y + Math.sin(a) * 1500)}`;
    }
    for (let i = 0; i < 48; i++) {
      const a = (i / 48) * TAU, r1 = i % 3 ? 182 : 177;
      tk += `M${f(Math.cos(a) * r1)} ${f(Math.sin(a) * r1)}L${f(Math.cos(a) * 189)} ${f(Math.sin(a) * 189)}`;
    }
    const rhumb = P(rh), ticks = P(tk), tickRing = P(circle(0, 0, 175) + circle(0, 0, 191));
    const rayN = P(rays(C.x, C.y, 96, 156, 4, 0.24, -Math.PI / 2));
    const rayX = P(rays(C.x, C.y, 96, 138, 4, 0.22, Math.PI / 4));
    const rayM = P(rays(C.x, C.y, 96, 122, 8, 0.36, Math.PI / 8));
    const rimEdge = P(scallop(C.x, C.y, 103, 32, 0.03));
    const rim = P(circle(C.x, C.y, 98)), rimIn = P(circle(C.x, C.y, 89));
    const lily = P(circle(C.x, C.y - 163, 6) + circle(C.x - 9, C.y - 152, 4) + circle(C.x + 9, C.y - 152, 4));
    const clouds = [[-560, -290, 230], [-390, -20, 160], [470, -320, 210], [620, -60, 180], [-720, -130, 140], [300, 14, 120]].map(([x, y, w]) => P(cloud(x, y, w)));

    // Bờ biển đã biết (bên trái) — bên phải để trống.
    const cape = P(peaks({ seed: 8, x0: -1100, x1: -500, y: 44, amp: 64, steps: 4, bottom: 90 }));
    const coast = P(ridge({ seed: 5, x0: -1100, x1: -250, y: 46, amp: 18, steps: 6, bottom: 90 }));
    const coastPat = P(slits({ x0: -1100, x1: -250, y0: 24, y1: 80, dx: 44, dy: 16, len: 16, h: 4, seed: 3 }));
    const town = P('M-650 44h16v-22h-16zM-626 46h24v-14h-24zM-594 46v-36l8 -12l8 12v36zM-560 48h18v-12h-18z');
    const townRoof = P('M-654 22l12 -10l12 10zM-630 32l16 -9l16 9zM-564 36l13 -8l13 8z');

    // Biển: năm hàng sóng.
    const seaFar = P(waves(72, 46, 5, 3));
    const seaFarPat = P(slits({ y0: 86, y1: 150, dx: 60, dy: 18, len: 20, h: 4, seed: 4 }));
    const sea2 = P(waves(128, 70, 9, 6));
    const sea3 = P(waves(208, 86, 12, 9));
    const sea4 = P(waves(256, 100, 14, 12));
    const sea5 = P(waves(298, 120, 16, 15));
    const sea5Pat = P(slits({ y0: 316, y1: 380, dx: 72, dy: 22, len: 30, h: 6, seed: 7 }));
    const foam = P('M-420 226h44M-250 236h60M110 232h70M250 222h40M-60 240h50M330 240h36');

    // Con tàu (toạ độ riêng: mớn nước quanh y = 20, mũi quay sang phải).
    const ship = {
      hull: P('M-200 -8Q-212 -40 -222 -80L-138 -80L-138 -44L78 -44L86 -66L160 -66L198 -82Q188 -20 140 34L-160 34Q-188 20 -200 -8Z'),
      wale: P('M-214 -52Q-20 -8 184 -52'),
      planks: P('M-204 -26Q-10 16 172 -28M-192 2Q-10 36 156 -2'),
      ports: P(circle(-190, -64, 5) + circle(-166, -62, 5) + 'M-96 -30h12v10h-12zM-50 -26h12v10h-12zM-4 -25h12v10h-12zM42 -28h12v10h-12z'),
      rails: P('M-224 -80h88M84 -66h78'),
      masts: P('M-150 -80L-150 -200M-10 -44L-10 -266M104 -66L104 -216'),
      sprit: P('M160 -70L264 -116'),
      yards: P('M-94 -182h168M-58 -252h96M48 -152h112M70 -206h68M-206 -86L-104 -212'),
      rig: P('M-10 -192L-76 -46M-10 -192L56 -46M104 -162L70 -66M104 -162L150 -66M-10 -266L104 -216L264 -116M-150 -200L-10 -266M-150 -200L-222 -80'),
      sails: P(sq(-10, -180, -64, 80, 24) + sq(-10, -250, -194, 46, 14) + sq(104, -150, -78, 54, 18) + sq(104, -204, -160, 32, 10) + 'M-204 -90L-106 -210Q-92 -134 -120 -84Z'),
      seams: P('M-36 -178L-42 -70M30 -178L34 -70M100 -148L98 -82M-6 -248L-6 -198'),
      crosses: P(cross(4, -122, 1.35) + cross(114, -114, 0.9)),
      nest: P('M-25 -198h30l-5 15h-20z'),
      lamp: P(circle(-228, -92, 6)),
    };
    const drawShip = (ctx, t, x, y, s, full, ph) => {
      const L = (n) => n / s;
      ctx.save();
      ctx.translate(x, y + Math.sin(t * 0.9 + ph) * 4 * s);
      ctx.rotate(Math.sin(t * 0.7 + ph) * 0.025);
      ctx.scale(s, s);
      strip(ctx, ship.masts, '#5B3D22', 7, L(3));
      strip(ctx, ship.sprit, '#5B3D22', 6, L(3));
      sheet(ctx, ship.hull, '#80502A', L(6));
      if (full) {
        ctx.save();
        ctx.clip(ship.hull);
        strip(ctx, ship.planks, '#5B3D22', 2.5, 0);
        strip(ctx, ship.wale, '#C8342B', 9, 0);
        ctx.restore();
        strip(ctx, ship.rails, '#E2A52E', 5, 2);
        sheet(ctx, ship.ports, '#2A1C12', 0);
        sheet(ctx, ship.lamp, '#F4CC62', 2);
        strip(ctx, ship.rig, '#3A2A1C', 1.6, 0);
        drawDoll(ctx, 'stand', -84, -44, 0.24, 1, '#3A2A1C', 1);
        drawDoll(ctx, 'walk', 34, -44, 0.24, 1, '#5B3D22', 1);
      }
      sheet(ctx, ship.sails, '#FBF6E9', L(5));
      strip(ctx, ship.yards, '#5B3D22', 4.5, L(2));
      if (full) {
        strip(ctx, ship.seams, '#E3D8BE', 2, 0);
        sheet(ctx, ship.crosses, '#C8342B', 0);
        sheet(ctx, ship.nest, '#5B3D22', 2);
        drawDoll(ctx, 'reach', -10, -196, 0.2, 1, '#2A1C12', 1);
        drawDoll(ctx, 'reach', -58, -84, 0.22, 1, '#2A1C12', 1);
        drawDoll(ctx, 'reach', 32, -100, 0.22, -1, '#3A2A1C', 1);
        drawDoll(ctx, 'hold', -182, -80, 0.24, 1, '#2A1C12', 1);
        drawDoll(ctx, 'reach', 132, -66, 0.24, 1, '#3A2A1C', 1);
      }
      [[-10, -272, 50], [104, -222, 38], [-150, -206, 32]].forEach(([px, py, len], i) => {
        sheet(ctx, P(pennant(px, py, len, Math.sin(t * 3.2 + i * 1.3 + ph) * 5)), '#C8342B', L(2));
      });
      ctx.restore();
    };

    // Thuỷ quái và đuôi cá voi.
    const humps = P('M-540 268Q-507 192 -474 268M-454 268Q-428 206 -402 268');
    const neck = P('M-384 268Q-384 214 -352 206');
    const head = P(ellipse(-340, 204, 15, 9));
    const fins = P('M-515 222l8 -18l8 18zM-436 230l8 -15l8 15zM-372 222l-12 -6l8 14z');
    const eye = P(circle(-336, 201, 2.5));
    const fluke = P('M-10 6Q-14 -50 -4 -74Q-40 -84 -64 -112Q-30 -114 0 -92Q30 -114 64 -112Q40 -84 4 -74Q14 -50 10 6Z');

    // Bàn hải đồ ở tiền cảnh.
    const table = P('M-1100 340L1100 326L1100 800L-1100 800Z');
    const tableEdge = P('M-1100 344L1100 330');
    const map = P('M-540 350L430 338L470 800L-600 800Z');
    const rolls = P('M-556 348L-626 500M448 336L506 500');
    const land = P('M-600 352Q-470 350 -430 380Q-380 392 -396 430Q-360 470 -420 520L-640 520Z');
    const hills = P('M-560 402l12 -18l12 18zM-528 424l12 -18l12 18zM-498 394l10 -15l10 15zM-470 436l11 -16l11 16z');
    const mapRose = P(rays(-250, 408, 5, 24, 8, 0.5));
    let ml = '';
    for (let i = 0; i < 8; i++) ml += `M-250 408L${f(-250 + Math.cos((i / 8) * TAU + 0.2) * 150)} ${f(408 + Math.sin((i / 8) * TAU + 0.2) * 150)}`;
    const mapLines = P(ml), mapBorder = P('M-528 362L420 350');
    const route = [];
    for (let i = 0; i < 10; i++) route.push([-398 + i * 36, 410 - Math.sin((i / 9) * Math.PI) * 16 - i * 1.5]);
    const weight = P(circle(-110, 438, 15));
    const astro = P(circle(-690, 396, 50)), astroRing = P(circle(-690, 396, 37) + circle(-690, 396, 20));
    const astroTicks = P(rays(-690, 396, 41, 48, 24, 0.3)), astroLoop = P(circle(-690, 338, 9));
    const alidade = P('M-44 0L44 0'), alidadeEnds = P('M-44 -8v16M44 -8v16');
    const dividers = P('M262 350L224 434M262 350L302 430'), hinge = P(circle(262, 348, 9));
    const inkwell = P('M596 352h48l8 44h-64z'), quill = P('M622 356Q660 286 734 258Q718 328 634 362Z'), quillShaft = P('M620 364L734 258');

    // Dây chão của chính con tàu ta, sát mép khung hình.
    const ropes = P('M-1100 -120L-640 -520M-1100 40L-560 -520M-1100 200L-480 -520M1100 -100L600 -520M1100 70L520 -520');
    const ratlines = P('M-786 -393L-694 -398M-852 -336L-728 -349M-918 -278L-776 -290M-984 -221L-824 -233M776 -367L690 -374M850 -310L748 -316');
    const block = P(ellipse(700, -330, 17, 24)), blockPin = P(circle(700, -330, 5)), blockRope = P('M700 -306V-250');
    const gulls = [];
    for (let i = 0; i < 5; i++) gulls.push([i * 420 + rnd() * 80, -30 + i * 24, 0.8 + rnd() * 0.3]);

    const sway = (ctx, t, i, p, col, lift, pat, patCol) => {
      ctx.save();
      ctx.translate(Math.sin(t * 0.5 + i * 1.9) * 14, Math.cos(t * 0.7 + i * 1.3) * 3);
      if (pat) patterned(ctx, p, col, pat, patCol, lift);
      else sheet(ctx, p, col, lift);
      ctx.restore();
    };

    return [
      { d: -1, draw(ctx, t) {
        ctx.fillStyle = '#E8D2A2';
        ctx.fillRect(-1500, -1100, 3000, 2200);
        for (const [p, c] of sky) sheet(ctx, p, c, 6);
        strip(ctx, rhumb, '#DCC492', 2, 0);
        ctx.save();
        ctx.translate(C.x, C.y);
        ctx.rotate(t * 0.02);
        strip(ctx, tickRing, '#8A6238', 2, 0);
        strip(ctx, ticks, '#8A6238', 2.5, 0);
        ctx.restore();
        sheet(ctx, rayM, '#1F8A93', 2);
        sheet(ctx, rayX, '#C8342B', 3);
        sheet(ctx, rayN, '#E2A52E', 4);
        sheet(ctx, lily, '#C8342B', 2);
        sheet(ctx, rimEdge, '#8A6238', 5);
        sheet(ctx, rim, '#E2A52E', 0);
        sheet(ctx, rimIn, '#F4CC62', 0);
      } },
      { d: -0.9, fine: true, draw(ctx, t) {
        clouds.forEach((p, i) => {
          ctx.save();
          ctx.translate(Math.sin(t * 0.06 + i * 1.7) * 30, 0);
          sheet(ctx, p, '#FBF6E9', 5);
          ctx.restore();
        });
      } },
      { d: -0.6, draw(ctx, t) {
        sheet(ctx, cape, '#CDB888', 4);
        patterned(ctx, coast, '#A9985A', coastPat, '#BDAB6C', 5);
        sheet(ctx, town, '#FBF6E9', 2);
        sheet(ctx, townRoof, '#C8342B', 0);
        ctx.globalAlpha = 0.6 + 0.4 * Math.sin(t * 2.4);
        ctx.beginPath();
        ctx.arc(-586, 2, 5, 0, TAU);
        ctx.fillStyle = '#E2A52E';
        ctx.fill();
        ctx.globalAlpha = 1;
      } },
      { d: -0.5, draw(ctx, t) {
        patterned(ctx, seaFar, '#2B4FA3', seaFarPat, '#3C63B8', 4);
        drawShip(ctx, t, 430, 80, 0.26, false, 2);
      } },
      { d: -0.25, draw(ctx, t) { sway(ctx, t, 1, sea2, '#2F6FB5', 5); } },
      { d: 0, draw(ctx, t) { drawShip(ctx, t, -30, 192, 1, true, 0); } },
      { d: 0, draw(ctx, t) {
        sway(ctx, t, 2, sea3, '#1F8A93', 6);
        ctx.globalAlpha = 0.7 + 0.3 * Math.sin(t * 1.4);
        strip(ctx, foam, '#D9F0EC', 4, 0);
        ctx.globalAlpha = 1;
      } },
      { d: 0.15, fine: true, draw(ctx, t) {
        gulls.forEach(([x0, y0, s], i) => {
          const x = ((t * 26 + x0) % 2100) - 1050;
          strip(ctx, P(bird(x, y0 + Math.sin(t * 0.7 + i) * 12, s, Math.sin(t * 5 + i * 2))), '#4A3A2C', 4, 0);
        });
        for (let i = 0; i < 3; i++) {
          const a = t * 0.4 + (i * TAU) / 3;
          strip(ctx, P(bird(430 + Math.cos(a) * 70, 10 + Math.sin(a) * 18, 0.6, Math.sin(t * 6 + i))), '#4A3A2C', 3, 0);
        }
      } },
      { d: 0.3, draw(ctx, t) {
        ctx.save();
        ctx.translate(0, Math.sin(t * 0.8) * 6);
        strip(ctx, humps, '#2E8C7A', 20, 4);
        strip(ctx, neck, '#2E8C7A', 15, 4);
        sheet(ctx, head, '#2E8C7A', 4);
        sheet(ctx, fins, '#C8342B', 2);
        sheet(ctx, eye, '#FBF6E9', 0);
        ctx.restore();
        ctx.save();
        ctx.translate(440, 268 + Math.sin(t * 0.6) * 8);
        ctx.rotate(Math.sin(t * 0.6 + 1) * 0.12);
        sheet(ctx, fluke, '#1D2F5C', 5);
        ctx.restore();
        for (let i = 0; i < 5; i++) {
          const life = (t * 0.45 + i / 5) % 1;
          ctx.globalAlpha = Math.min(1, (1 - life) * 2);
          ctx.beginPath();
          ctx.arc(440 + (i - 2) * 26 * life, 246 - Math.sin(life * Math.PI) * 54, 5 - life * 2, 0, TAU);
          ctx.fillStyle = '#FBF6E9';
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        sway(ctx, t, 3, sea4, '#235DA6', 7);
      } },
      { d: 0.6, draw(ctx, t) { sway(ctx, t, 4, sea5, '#183C7A', 8, sea5Pat, '#23508F'); } },
      { d: 1.3, draw(ctx, t) {
        sheet(ctx, table, '#6B4426', 10);
        strip(ctx, tableEdge, '#8A5E36', 6, 0);
        strip(ctx, rolls, '#E3CE9C', 36, 6);
        sheet(ctx, map, '#F6E9C8', 6);
        ctx.save();
        ctx.clip(map);
        strip(ctx, mapLines, '#DCC492', 1.6, 0);
        sheet(ctx, land, '#DDBF84', 0);
        strip(ctx, land, '#8A6238', 3, 0);
        sheet(ctx, hills, '#8A6238', 0);
        sheet(ctx, mapRose, '#C8342B', 0);
        strip(ctx, mapBorder, '#8A6238', 2, 0);
        ctx.restore();
        // Hải trình chấm dần ra vùng giấy trắng rồi bắt đầu lại.
        const n = Math.min(route.length, Math.floor((t * 1.5) % 14));
        for (let i = 0; i < n; i++) {
          ctx.beginPath();
          ctx.arc(route[i][0], route[i][1], i === n - 1 ? 6 : 3.5, 0, TAU);
          ctx.fillStyle = i === n - 1 ? '#C8342B' : '#5B3D22';
          ctx.fill();
        }
        sheet(ctx, weight, '#4A3A2C', 4);
        sheet(ctx, astro, '#E2A52E', 6);
        strip(ctx, astroRing, '#A8741C', 3, 0);
        sheet(ctx, astroTicks, '#A8741C', 0);
        strip(ctx, astroLoop, '#E2A52E', 5, 3);
        ctx.save();
        ctx.translate(-690, 396);
        ctx.rotate(-0.5 + Math.sin(t * 0.5) * 0.3);
        strip(ctx, alidade, '#8A5E16', 7, 3);
        strip(ctx, alidadeEnds, '#8A5E16', 4, 2);
        ctx.restore();
        strip(ctx, dividers, '#D9A23A', 5, 5);
        sheet(ctx, hinge, '#E2A52E', 4);
        sheet(ctx, inkwell, '#2A1C12', 5);
        sheet(ctx, quill, '#FBF6E9', 5);
        strip(ctx, quillShaft, '#8A6238', 2, 0);
      } },
      { d: 1.55, draw(ctx) {
        strip(ctx, ropes, '#4A3320', 8, 8);
        strip(ctx, ratlines, '#5B3D22', 4, 4);
        strip(ctx, blockRope, '#4A3320', 6, 6);
        sheet(ctx, block, '#80502A', 8);
        sheet(ctx, blockPin, '#E2A52E', 0);
      } },
    ];
  },
};
