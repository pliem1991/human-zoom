// 5.000 năm trước — Uruk ở Lưỡng Hà: ziggurat, kênh đào, và chữ viết ra đời từ sổ sách ghi lúa mạch (Sapiens, chương 7).
import { P, sheet, strip, patterned, slits, scallop, circle, ellipse, ridge, rays, cloud, tuft, flame, bird, rng, f, TAU } from '../paper.js';
import { drawDoll } from '../critters.js';

const C = { x: 0, y: -130, r: 76 };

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
const jar = (x, y, s) => `M${f(x - 9 * s)} ${f(y - 40 * s)}Q${f(x - 26 * s)} ${f(y - 30 * s)} ${f(x - 21 * s)} ${f(y - 8 * s)}Q${f(x - 17 * s)} ${f(y)} ${f(x)} ${f(y)}` +
  `Q${f(x + 17 * s)} ${f(y)} ${f(x + 21 * s)} ${f(y - 8 * s)}Q${f(x + 26 * s)} ${f(y - 30 * s)} ${f(x + 9 * s)} ${f(y - 40 * s)}L${f(x + 12 * s)} ${f(y - 48 * s)}L${f(x - 12 * s)} ${f(y - 48 * s)}Z`;
const granary = (x, y, s) => `M${f(x - 30 * s)} ${y}Q${f(x - 35 * s)} ${f(y - 64 * s)} ${x} ${f(y - 78 * s)}Q${f(x + 35 * s)} ${f(y - 64 * s)} ${f(x + 30 * s)} ${y}Z`;
// Tường gạch bùn có răng cưa trên đỉnh.
const wall = (x0, x1, y, h, step = 24) => {
  let d = `M${x0} ${y + h}V${y}`;
  for (let x = x0; x < x1; x += step) d += `h${step / 2}v-10h${step / 2}v10`;
  return d + `V${y + h}Z`;
};
// Các vết nêm ấn trên đất sét (trừu tượng, không phải chữ đọc được).
const wedges = (x0, y0, nx, ny, dx, dy, seed) => {
  const r = rng(seed);
  let d = '';
  for (let j = 0; j < ny; j++) {
    for (let i = 0; i < nx; i++) {
      const x = f(x0 + i * dx + r() * 2), y = f(y0 + j * dy);
      d += r() > 0.45 ? `M${x} ${y}l5 2l-5 3Z` : `M${x} ${y}l4 0l-2 6Z`;
    }
  }
  return d;
};
const flag = (x, y, w, h, t, ph) => {
  const a = Math.sin(t * 2.4 + ph) * h * 0.3, b = Math.sin(t * 2.4 + ph + 1.6) * h * 0.3;
  return P(`M${x} ${y}Q${f(x + w * 0.5)} ${f(y + a)} ${f(x + w)} ${f(y + b)}L${f(x + w)} ${f(y + h + b)}Q${f(x + w * 0.5)} ${f(y + h + a)} ${x} ${y + h}Z`);
};

const PALM = mk([
  ['s', 'M0 0Q10 -60 2 -122', 9, 0],
  ['s', 'M2 -122Q-34 -156 -70 -118M2 -122Q38 -158 74 -120M2 -122Q-22 -172 -52 -166M2 -122Q26 -174 58 -164M2 -122Q-44 -134 -72 -92M2 -122Q48 -136 76 -94M2 -122Q2 -170 6 -182', 7, 1],
  ['f', circle(-5, -112, 5) + circle(8, -110, 5) + circle(1, -104, 5), 2],
]);
const OX = mk([
  ['s', 'M-12 -26L-12 0M12 -26L12 0', 5, 2],
  ['s', 'M-24 -28L-26 0M22 -28L24 0', 6, 0],
  ['s', 'M-34 -42Q-46 -30 -42 -12', 3, 0],
  ['f', ellipse(0, -36, 36, 17), 0],
  ['f', ellipse(40, -44, 14, 10), 0],
  ['s', 'M38 -54Q40 -68 50 -70M46 -54Q56 -62 62 -58', 3, 1],
]);
const BOAT = mk([
  ['f', 'M-64 -4Q0 20 64 -4L80 -30Q60 -10 0 -8Q-60 -10 -80 -30Z', 0],
  ['s', 'M-40 -6v10M-14 -7v13M14 -7v13M40 -6v10', 3, 1],
  ['f', ellipse(24, -16, 14, 9) + ellipse(0, -15, 11, 8), 2],
]);
const JAR = mk([['f', jar(0, 0, 1), 0], ['s', 'M-17 -26H17', 3, 1]]);

export default {
  id: 'sumer',
  when: '5.000 năm trước',
  title: 'Những vương quốc đầu tiên, chữ viết và sổ sách',
  portal: C,
  build() {
    const rnd = rng(5000);

    // Trời nóng: các dải giấy màu cát, tia nắng quanh đĩa mặt trời.
    const bands = [[-290, '#EFD197', 3], [-160, '#F3DCA8', 5], [-30, '#F8E9C2', 8]].map(([y, c, sd]) => [P(ridge({ seed: sd, y, amp: 16, steps: 6 })), c]);
    const rayA = P(rays(0, 0, 112, 330, 16, 0.4));
    const rayB = P(rays(0, 0, 112, 222, 16, 0.34, TAU / 32));
    let dr = '';
    for (let i = 0; i < 32; i++) dr += circle(Math.cos((i / 32) * TAU) * 356, Math.sin((i / 32) * TAU) * 356, 5);
    const dots = P(dr);
    const clouds = [[-560, -330, 200], [-330, -250, 120], [470, -310, 220], [660, -210, 140], [-700, -190, 130]].map(([x, y, w]) => P(cloud(x, y, w)));

    // Cồn cát xa và thành Uruk.
    const dune = P(ridge({ seed: 12, y: 30, amp: 42, steps: 7 }));
    const dunePat = P(slits({ y0: -20, y1: 110, dx: 80, dy: 26, len: 34, h: 5, seed: 3 }));
    const dune2 = P(ridge({ seed: 19, y: 92, amp: 20, steps: 9 }));
    let hA = '', hB = '', win = '';
    for (let i = 0; i < 16; i++) {
      const side = i % 2 ? 1 : -1;
      const x = side * (372 + Math.floor(i / 2) * 92 + rnd() * 30), w = 62 + rnd() * 50, top = 44 + rnd() * 56;
      if (i % 3) hA += rect(x - w / 2, top, w, 130); else hB += rect(x - w / 2, top, w, 130);
      win += rect(x - 6, top + 14, 10, 15) + (w > 84 ? rect(x + 14, top + 14, 10, 15) : '');
    }
    const housesA = P(hA), housesB = P(hB), windows = P(win);
    const walls = P(wall(-1100, -330, 128, 90) + wall(330, 1100, 128, 90));
    const wallPat = P(slits({ y0: 150, y1: 210, dx: 44, dy: 15, len: 24, h: 4, seed: 6 }));
    const towers = P(wall(-690, -620, 96, 120, 14) + wall(-420, -350, 100, 120, 14) + wall(350, 420, 100, 120, 14) + wall(640, 710, 94, 120, 14));
    const towerWin = P(rect(-660, 124, 10, 20) + rect(-390, 128, 10, 20) + rect(380, 128, 10, 20) + rect(670, 122, 10, 20));
    const farPalms = [[-560, 132, 0.42], [-500, 134, 0.34], [-760, 130, 0.4], [520, 132, 0.4], [580, 134, 0.32], [780, 130, 0.42]];

    // Ziggurat: ba tầng, đền thờ trên đỉnh và đĩa mặt trời (cổng).
    const tier1 = P('M-352 196L-334 140H334L352 196Z');
    const tier2 = P('M-262 140L-246 90H246L262 140Z');
    const tier3 = P('M-176 90L-162 40H162L176 90Z');
    const tierPat = P(slits({ x0: -360, x1: 360, y0: 52, y1: 192, dx: 40, dy: 15, len: 20, h: 5, seed: 9 }));
    const lapis = P('M-334 144H-52M52 144H334M-246 94H-46M46 94H246M-162 44H-36M36 44H162');
    let gd = '';
    for (let x = 70; x < 330; x += 26) gd += circle(x, 144, 2.6) + circle(-x, 144, 2.6) + (x < 240 ? circle(x - 6, 94, 2.4) + circle(6 - x, 94, 2.4) : '');
    const goldDots = P(gd);
    const shrine = P('M-130 40L-124 -62H124L130 40Z');
    const niches = P('M-98 -36V24M-76 -36V24M-54 -36V24M54 -36V24M76 -36V24M98 -36V24');
    const pylons = P(rect(-130, -112, 28, 152) + rect(102, -112, 28, 152));
    const caps = P('M-134 -112h36l-5 -12h-26ZM98 -112h36l-5 -12h-26Z');
    const poles = P('M-116 -124V-178M116 -124V-178');
    const gateFrame = P('M-31 40V4A31 31 0 0 1 31 4V40Z');
    const gate = P('M-21 40V6A21 21 0 0 1 21 6V40Z');
    const stair = P('M-44 196L-27 40H27L44 196Z');
    let st = '';
    for (let y = 53; y < 194; y += 13) st += `M${f(-25 - (y - 40) * 0.11)} ${y}H${f(25 + (y - 40) * 0.11)}`;
    const steps = P(st);
    const disc = P(scallop(C.x, C.y, 106, 16, 0.045));
    const petals = P(rays(C.x, C.y, 84, 107, 16, 0.8));
    let pd = '';
    for (let i = 0; i < 16; i++) pd += circle(C.x + Math.cos(((i + 0.5) / 16) * TAU) * 102, C.y + Math.sin(((i + 0.5) / 16) * TAU) * 102, 4);
    const petalDots = P(pd);
    const rim = P(circle(C.x, C.y, 87));
    const rimIn = P(circle(C.x, C.y, 80));
    const braziers = P(rect(-318, 128, 20, 12) + rect(298, 128, 20, 12) + rect(-232, 78, 18, 12) + rect(214, 78, 18, 12));

    // Đồng lúa mạch, vựa lúa, trâu bò cày.
    const plain = P(ridge({ seed: 23, y: 192, amp: 6, steps: 7 }));
    const field = P('M-1100 216Q-400 204 0 214Q500 224 1100 208V290H-1100Z');
    const fieldPat = P(slits({ y0: 218, y1: 262, dx: 30, dy: 12, len: 18, h: 3, seed: 14 }));
    const grans = P(granary(-590, 232, 0.9) + granary(-528, 236, 1.1) + granary(-462, 232, 0.85));
    const granDoor = P(rect(-535, 214, 14, 22) + rect(-594, 212, 10, 18) + rect(-466, 214, 9, 16));
    const ladder = P('M-506 236L-520 172M-494 236L-508 172M-504 222h-12M-506 206h-12M-509 190h-12');
    const sacks = P(ellipse(-414, 228, 13, 9) + ellipse(-396, 230, 12, 8) + ellipse(-405, 218, 11, 8));
    const plough = P('M266 216L226 230L212 248M226 230L206 212');
    const furrows = P('M-60 236H190M-100 247H170M240 252H420');

    // Kênh đào và thuyền sậy.
    const canal = P(ridge({ seed: 31, y: 264, amp: 5, steps: 6 }));
    const canalIn = P('M-1100 286Q-300 274 200 284Q700 294 1100 280V340H-1100Z');
    const glints = P('M-420 276h70M-180 300h90M120 278h60M330 302h100M560 282h70M-660 296h60');
    const pole = P('M0 0L-22 -78');

    // Bờ gần: thư lại ấn nêm lên bảng đất sét, phu khuân vò.
    const bank = P(ridge({ seed: 37, y: 320, amp: 8, steps: 8 }));
    const bankPat = P(slits({ y0: 336, y1: 420, dx: 50, dy: 24, len: 22, h: 5, seed: 17 }));
    const reeds = [[-470, 326, 46, 3], [-420, 330, 34, 5], [470, 328, 44, 7], [520, 332, 30, 9], [130, 326, 26, 11]].map(([x, y, h, sd]) => P(tuft(x, y, h, 6, sd, 0.45)));
    const tablet = P('M-112 368L-106 292Q-80 284 -54 292L-48 368Z');
    const marks = P(wedges(-100, 300, 5, 6, 9.5, 10.5, 4));
    const tabletsFlat = P('M70 372l6 -22h44l6 22ZM150 372l5 -16h36l5 16ZM156 356l4 -14h28l4 14Z');
    const marks2 = P(wedges(84, 355, 4, 2, 9, 7, 6) + wedges(162, 360, 3, 1, 9, 6, 8));
    const heap = P('M-398 372Q-360 318 -322 372Z');
    const heapDots = P(slits({ x0: -390, x1: -330, y0: 346, y1: 368, dx: 14, dy: 9, len: 8, h: 3, seed: 21 }));
    const bankJars = P(jar(-312, 372, 0.8) + jar(214, 372, 0.9) + jar(-290, 374, 0.55));
    const staff = P('M-232 276V370');

    // Tiền cảnh.
    const front = P(ridge({ seed: 44, y: 424, amp: 16, steps: 6 }));
    const bigJars = P(jar(-640, 470, 2.6) + jar(-540, 478, 1.9) + jar(650, 474, 2.4));
    const jarBands = P('M-684 400H-596M-686 420H-594M-572 426H-508M610 410H690M608 428H692');
    const frontReeds = [[-770, 470, 150, 3], [-440, 486, 90, 5], [760, 470, 160, 8], [520, 488, 100, 11], [-200, 496, 60, 13], [250, 498, 66, 17]].map(([x, y, h, sd]) => P(tuft(x, y, h, 8, sd, 0.6)));
    const sheaf = P(tuft(420, 470, 110, 9, 29, 0.5) + tuft(-340, 480, 90, 9, 31, 0.5));
    const stack = P('M-120 470l8 -30h70l8 30ZM-106 440l6 -24h52l6 24Z');
    const stackMarks = P(wedges(-98, 448, 6, 2, 10, 8, 12) + wedges(-90, 422, 4, 2, 10, 7, 13));

    const palmCols = [['#7A5230', '#4E8B3A', '#D9822B'], ['#6A4528', '#3F7A34', '#D9822B']];

    return [
      { d: -1, draw(ctx, t) {
        ctx.fillStyle = '#E7C282';
        ctx.fillRect(-1500, -1100, 3000, 2200);
        for (const [p, c] of bands) sheet(ctx, p, c, 6);
        ctx.save();
        ctx.translate(C.x, C.y);
        ctx.rotate(t * 0.025);
        sheet(ctx, rayA, '#FBF0CC', 0);
        sheet(ctx, dots, '#E8B33A', 0);
        ctx.rotate(-t * 0.07);
        sheet(ctx, rayB, '#F3C95C', 3);
        ctx.restore();
      } },
      { d: -0.85, fine: true, draw(ctx, t) {
        clouds.forEach((p, i) => {
          ctx.save();
          ctx.translate(Math.sin(t * 0.06 + i * 1.9) * 28, 0);
          sheet(ctx, p, '#FFF6DF', 5);
          ctx.restore();
        });
      } },
      { d: -0.65, draw(ctx) {
        patterned(ctx, dune, '#E3B76F', dunePat, '#EBC683', 6);
        sheet(ctx, dune2, '#D6A35C', 6);
      } },
      { d: -0.4, draw(ctx) {
        sheet(ctx, housesB, '#E9CF9C', 3);
        sheet(ctx, housesA, '#D7A56A', 3);
        sheet(ctx, windows, '#7A4A2A', 0);
        for (const [x, y, s] of farPalms) put(ctx, PALM, x, y, s, 1, palmCols[1], 1.5);
        patterned(ctx, walls, '#C98F56', wallPat, '#B87A45', 6);
        sheet(ctx, towers, '#D49C62', 5);
        sheet(ctx, towerWin, '#7A4A2A', 0);
      } },
      { d: 0, draw(ctx) {
        patterned(ctx, tier1, '#C4834C', tierPat, '#AE6E3C', 8);
        patterned(ctx, tier2, '#CE9058', tierPat, '#B87A45', 7);
        patterned(ctx, tier3, '#D69C62', tierPat, '#C28550', 6);
        strip(ctx, lapis, '#2B4C9B', 6, 0);
        sheet(ctx, goldDots, '#F3C95C', 0);
        sheet(ctx, pylons, '#C98A55', 5);
        sheet(ctx, caps, '#E8B33A', 2);
        sheet(ctx, shrine, '#E0AC70', 5);
        strip(ctx, niches, '#C98A55', 7, 0);
        sheet(ctx, gateFrame, '#E8B33A', 3);
        sheet(ctx, gate, '#1F3470', 0);
        sheet(ctx, stair, '#EFD09A', 4);
        strip(ctx, steps, '#CFA468', 2.5, 0);
        // Đĩa mặt trời: nền xanh lapis, cánh hoa vàng.
        sheet(ctx, disc, '#2B4C9B', 7);
        sheet(ctx, petals, '#F3C95C', 0);
        sheet(ctx, petalDots, '#FBF0CC', 0);
        sheet(ctx, rim, '#E8B33A', 4);
        sheet(ctx, rimIn, '#FBF0CC', 0);
      } },
      { d: 0, fine: true, draw(ctx, t) {
        strip(ctx, poles, '#6A4528', 3, 0);
        sheet(ctx, flag(-116, -178, -36, 16, t, 0), '#2B4C9B', 2);
        sheet(ctx, flag(116, -178, 36, 16, t, 1.3), '#2B4C9B', 2);
        sheet(ctx, braziers, '#7A4A2A', 2);
        [[-308, 128], [308, 128], [-223, 78], [223, 78]].forEach(([x, y], i) => {
          sheet(ctx, P(flame(x, y, 14, 26 + Math.sin(t * 7 + i * 2) * 5, Math.sin(t * 3 + i) * 3)), '#F08A2E', 0);
        });
        drawDoll(ctx, 'walk', -6, 168, 0.36, 1, '#FFF6DF', 1.5);
        drawDoll(ctx, 'walk', 8, 124, 0.3, -1, '#FFF6DF', 1.5);
        drawDoll(ctx, 'tell', 0, 78, 0.26, 1, '#2B4C9B', 1.5);
        drawDoll(ctx, 'stand', -200, 140, 0.3, 1, '#7A4A2A', 1);
        drawDoll(ctx, 'stand', 206, 140, 0.3, -1, '#7A4A2A', 1);
      } },
      { d: 0, draw(ctx) {
        sheet(ctx, plain, '#DDB565', 6);
        patterned(ctx, field, '#A9B04A', fieldPat, '#D8CF68', 4);
        strip(ctx, furrows, '#8E7A3A', 3, 0);
        sheet(ctx, grans, '#EBCB92', 4);
        sheet(ctx, granDoor, '#7A4A2A', 0);
        strip(ctx, ladder, '#6A4528', 2.5, 0);
        sheet(ctx, sacks, '#C9A25A', 2);
        drawDoll(ctx, 'hold', -430, 236, 0.5, -1, '#7C4530', 2);
        put(ctx, OX, 322, 240, 0.9, 1, ['#8A5A38', '#F3E6C8', '#6E452A'], 2);
        put(ctx, OX, 300, 248, 0.95, 1, ['#B98A5E', '#F3E6C8', '#93693F'], 2);
        strip(ctx, plough, '#5A3A22', 4, 1);
        drawDoll(ctx, 'walk', 196, 250, 0.56, 1, '#6B3A26', 2);
      } },
      { d: 0.15, fine: true, draw(ctx, t) {
        for (let i = 0; i < 6; i++) {
          const x = ((t * 20 + i * 350) % 2100) - 1050;
          const y = -372 + (i % 3) * 22 + Math.sin(t * 0.5 + i) * 8;
          strip(ctx, P(bird(x, y, 0.9, Math.sin(t * 5 + i * 2))), '#5A3A2A', 4, 0);
        }
      } },
      { d: 0.2, draw(ctx, t) {
        sheet(ctx, canal, '#34A9A6', 5);
        sheet(ctx, canalIn, '#5CC7BD', 0);
        ctx.globalAlpha = 0.6 + 0.4 * Math.sin(t * 1.2);
        strip(ctx, glints, '#D2F2E8', 4, 0);
        ctx.globalAlpha = 1;
        for (let i = 0; i < 2; i++) {
          const x = (((t * 13 + i * 1050) % 2100) - 1050) * (i ? -1 : 1);
          const y = 296 + i * 12 + Math.sin(t * 1.4 + i * 2) * 2.5;
          put(ctx, BOAT, x, y, 1, i ? -1 : 1, ['#D9B45A', '#9A7430', '#B86B3C'], 3);
          drawDoll(ctx, 'hold', x - 30, y - 6, 0.52, i ? -1 : 1, '#6B3A26', 2);
          ctx.save();
          ctx.translate(x - 30 + (i ? -12 : 12), y + 8);
          ctx.scale(i ? -1 : 1, 1);
          strip(ctx, pole, '#5A3A22', 3, 0);
          ctx.restore();
        }
      } },
      { d: 0.4, draw(ctx, t) {
        patterned(ctx, bank, '#C99552', bankPat, '#D8A964', 7);
        reeds.forEach((p) => sheet(ctx, p, '#5E8A3C', 2));
        sheet(ctx, heap, '#E8C24A', 3);
        ctx.save();
        ctx.clip(heap);
        ctx.fillStyle = '#C99A2E';
        ctx.fill(heapDots);
        ctx.restore();
        sheet(ctx, bankJars, '#B86B3C', 3);
        drawDoll(ctx, 'hold', -260, 372, 1.25, 1, '#6B3A26', 4);
        strip(ctx, staff, '#3F2A1A', 4, 2);
        sheet(ctx, tablet, '#D9A066', 4);
        sheet(ctx, marks, '#7A4A2A', 0);
        drawDoll(ctx, 'sit', -164, 374, 1.3, 1, '#7C4530', 4);
        // Bút sậy ấn từng vết nêm.
        const tap = Math.max(0, Math.sin(t * 3.2));
        strip(ctx, P(`M-136 336L${f(-112 + tap * 5)} ${f(326 + ((t * 0.5) % 1) * 22)}`), '#3F2A1A', 3, 1);
        sheet(ctx, tabletsFlat, '#D9A066', 3);
        sheet(ctx, marks2, '#7A4A2A', 0);
        drawDoll(ctx, 'knap', 44, 376, 1.15, 1, '#5A2E20', 4);
        for (let i = 0; i < 3; i++) {
          const x = 272 + i * 66, y = 372 + (i % 2) * 6 + Math.abs(Math.sin(t * 2.4 + i * 1.1)) * 3;
          drawDoll(ctx, 'walk', x, y, 0.98, -1, i % 2 ? '#7C4530' : '#6B3A26', 3);
          put(ctx, JAR, x - 3, y - 100, 0.62, 1, [i % 2 ? '#D9A066' : '#B86B3C', '#2B4C9B'], 2);
        }
      } },
      { d: 0.65, draw(ctx, t) {
        put(ctx, PALM, -700, 392, 1.7, -1, palmCols[1], 4, Math.sin(t * 0.5 + 1) * 0.012);
        put(ctx, PALM, -570, 404, 2.35, 1, palmCols[0], 5, Math.sin(t * 0.45) * 0.014);
        put(ctx, PALM, 610, 396, 2.1, -1, palmCols[0], 5, Math.sin(t * 0.5 + 2) * 0.014);
        put(ctx, PALM, 730, 384, 1.5, 1, palmCols[1], 4, Math.sin(t * 0.55 + 3) * 0.012);
      } },
      { d: 1.3, draw(ctx) {
        sheet(ctx, front, '#8A5A30', 9);
        frontReeds.forEach((p, i) => sheet(ctx, p, i % 2 ? '#6E8A3A' : '#4E6E2E', 5));
        sheet(ctx, sheaf, '#E0B43C', 4);
        sheet(ctx, bigJars, '#B5673A', 7);
        strip(ctx, jarBands, '#2B4C9B', 6, 0);
        sheet(ctx, stack, '#D9A066', 5);
        sheet(ctx, stackMarks, '#7A4A2A', 0);
      } },
    ];
  },
};
