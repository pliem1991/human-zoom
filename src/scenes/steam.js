// 200 năm trước — Cách mạng Công nghiệp: hơi nước, nhà máy, và chiếc đồng hồ nhà ga bắt đầu cai quản đời sống (Sapiens, chương 17-18).
import { P, sheet, strip, patterned, slits, scallop, circle, peaks, cloud, rng, TAU, f } from '../paper.js';
import { drawDoll, drawBeast } from '../critters.js';

const C = { x: 0, y: -130, r: 80 };
const SHADE = 'rgba(30,16,40,0.17)';

// Mảnh giấy quay quanh tâm (bóng đổ không quay theo).
const spin = (ctx, p, x, y, a, col, lift, rule = 'nonzero') => {
  for (let k = lift > 0 ? 2 : 0; k >= 0; k--) {
    ctx.save();
    ctx.translate(x + lift * 0.35 * k, y + lift * 0.5 * k);
    ctx.rotate(a);
    ctx.fillStyle = k ? SHADE : col;
    ctx.fill(p, rule);
    ctx.restore();
  }
};
const gear = (r, n) => {
  const w = TAU / n, ri = r * 0.86;
  let d = '';
  for (let i = 0; i < n; i++) {
    const pt = (k, rr) => `${f(Math.cos((i + k) * w) * rr)} ${f(Math.sin((i + k) * w) * rr)}`;
    d += `${i ? 'L' : 'M'}${pt(-0.3, ri)}L${pt(-0.17, r)}L${pt(0.17, r)}L${pt(0.3, ri)}`;
  }
  d += 'Z' + circle(0, 0, r * 0.15);
  for (let i = 0; i < 5; i++) d += circle(Math.cos((i / 5) * TAU) * r * 0.5, Math.sin((i / 5) * TAU) * r * 0.5, r * 0.17);
  return P(d);
};
// Góc của bánh răng B để ăn khớp với bánh A (phi = hướng từ tâm A sang tâm B).
const mesh = (thA, phi, nA, nB) => phi + Math.PI - Math.PI / nB + ((phi - thA) * nA) / nB;
const wheel = (r) => {
  let sp = '';
  for (let i = 0; i < 8; i++) sp += `M0 0L${f(Math.cos((i / 8) * TAU) * r * 0.85)} ${f(Math.sin((i / 8) * TAU) * r * 0.85)}`;
  return { r, rim: P(circle(0, 0, r) + circle(0, 0, r * 0.76)), spokes: P(sp), hub: P(circle(0, 0, r * 0.26)) };
};
const wins = (x0, y0, cols, rows, dx, dy) => {
  let d = '';
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) d += `M${x0 + c * dx} ${y0 + r * dy}h14v20h-14z`;
  return d;
};

export default {
  id: 'steam',
  when: '200 năm trước',
  title: 'Cách mạng Công nghiệp: hơi nước, nhà máy và giờ tàu chạy',
  portal: C,
  build() {
    const rnd = rng(1830);

    // Trời khói cam quanh mặt đồng hồ.
    const sky = [[640, '#E6A35C'], [520, '#EAAE68'], [410, '#EEB974'], [300, '#F2C583'], [200, '#F6D397'], [138, '#F9E0AE']]
      .map(([r, c], i) => [P(scallop(C.x, C.y, r, 40 - i * 3, 0.035)), c]);
    const sun = P(circle(450, -262, 44)), sunHalo = P(scallop(450, -262, 58, 18, 0.05));
    const smog = [[-520, -300, 280], [400, -340, 300], [650, -196, 210], [-710, -176, 190], [-180, -384, 190]].map(([x, y, w]) => P(cloud(x, y, w)));

    // Đường chân trời nhà xưởng, cầu cạn.
    const skyline = P(peaks({ seed: 6, y: 132, amp: 48, steps: 26, bottom: 320 }));
    let fc = '';
    for (let i = 0; i < 11; i++) { const x = Math.round(-1000 + i * 190 + rnd() * 90), h = Math.round(60 + rnd() * 90); fc += `M${x - 6} 140L${x - 4} ${130 - h}h8L${x + 6} 140Z`; }
    const farStacks = P(fc);
    let vd = 'M-1100 60h2200v260h-2200z';
    for (let x = -1081; x < 1100; x += 150) vd += `M${x} 320V140a56 56 0 0 1 112 0V320Z`;
    const viaduct = P(vd), viaRail = P('M-1100 58H1100');
    const miniTrain = P('M0 -14h26v14h-26zM18 -24h5v10h-5zM-4 -20h10v20h-10zM-34 -12h24v12h-24zM-64 -12h24v12h-24zM-94 -12h24v12h-24z');

    // Nhà máy gạch, ống khói.
    const millL = P('M-790 300V24h390V300Z'), sawL = P('M-790 26' + 'v-32l65 32'.repeat(6) + 'Z');
    const millR = P('M330 300V64h430V300Z'), roofR = P('M322 52h446v14h-446zM480 52L545 14L610 52Z');
    const millWin = P(wins(-770, 50, 10, 3, 37, 44) + wins(350, 86, 11, 2, 37, 44));
    const millPat = P(slits({ y0: 30, y1: 180, dx: 30, dy: 11, len: 18, h: 3, seed: 4 }));
    const stacks = [[-640, 24, -250], [-430, 24, -150], [560, 52, -200], [690, 52, -108]];
    const stackP = P(stacks.map(([x, b, tp]) => `M${x - 14} ${b}L${x - 8} ${tp}h16L${x + 14} ${b}Z`).join(''));
    const stackCap = P(stacks.map(([x, , tp]) => `M${x - 11} ${tp}h22v10h-22zM${x - 9} ${tp + 34}h18v6h-18z`).join(''));

    // Kênh đào và sà lan than.
    const bank = P('M-1100 170h2200v10h-2200z'), water = P('M-1100 178h2200v38h-2200z'), towpath = P('M-1100 212h2200v40h-2200z');
    const ripples = P('M-700 190h60M-420 202h80M-90 192h50M180 200h70M420 190h56M640 204h80M900 194h60');
    const barge = P('M-92 -14L-80 6h160l14 -20z'), bargeStripe = P('M-90 -10h180'), bargeCabin = P('M-80 -14v-18h32v18zM-58 -32v-10h7v10z');
    const coalHeap = P('M-40 -14Q-26 -34 -6 -26Q12 -40 34 -26Q56 -32 70 -14Z'), pole = P('M84 -52L108 4'), towRope = P('M94 -12Q150 -8 196 -36');

    // Mái ga sắt-kính: dầm, quạt kính quanh đồng hồ, cột gang.
    const girder = P('M-1100 -150h2200v40h-2200z'), flanges = P('M-1100 -150H1100M-1100 -110H1100');
    const girderPat = P(slits({ y0: -138, y1: -118, dx: 44, dy: 16, len: 30, h: 9, seed: 2 }));
    let pd = '', rad = '', col = '', cap = '', br = '';
    for (let x = -1092; x <= 1092; x += 28) pd += circle(x, -106, 9);
    for (let i = 1; i < 12; i++) {
      const a = Math.PI + (i / 12) * Math.PI;
      rad += `M${f(C.x + Math.cos(a) * 104)} ${f(C.y + Math.sin(a) * 104)}L${f(C.x + Math.cos(a) * 262)} ${f(C.y + Math.sin(a) * 262)}`;
    }
    for (const x of [-640, -300, 300, 640]) {
      col += `M${x} -106V246`;
      cap += `M${x - 17} -112h34v12h-34zM${x - 13} -28h26v8h-26zM${x - 19} 234h38v14h-38z`;
      br += `M${x} -40Q${x + 4} -106 ${x + 68} -108M${x} -40Q${x - 4} -106 ${x - 68} -108` + circle(x + 26, -84, 8) + circle(x - 26, -84, 8);
    }
    const pendants = P(pd), radials = P(rad), columns = P(col), capitals = P(cap), brackets = P(br);
    const arcs = P('M-150 -130A150 150 0 0 1 150 -130M-205 -130A205 205 0 0 1 205 -130M-262 -130A262 262 0 0 1 262 -130');
    const farSlab = P('M-1100 238h2200v40h-2200z');
    const board = P('M312 34h82v112h-82zM330 34L353 16L376 34Z'), boardRim = P('M318 42h70v98h-70z');
    const boardRows = P([0, 1, 2, 3, 4, 5].map((i) => `M326 ${56 + i * 15}h16M350 ${56 + i * 15}h${i % 2 ? 22 : 30}`).join(''));
    const chains = P('M-470 -110V-78M470 -110V-78'), globes = P(circle(-470, -62, 16) + circle(470, -62, 16));

    // Đồng hồ nhà ga.
    const rimOut = P(scallop(C.x, C.y, 108, 24, 0.035)), rimA = P(circle(C.x, C.y, 102)), rimB = P(circle(C.x, C.y, 97)), dial = P(circle(C.x, C.y, 93));
    let tkA = '', tkB = '';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * TAU, s = `M${f(C.x + Math.cos(a) * 83)} ${f(C.y + Math.sin(a) * 83)}L${f(C.x + Math.cos(a) * 90)} ${f(C.y + Math.sin(a) * 90)}`;
      if (i % 3) tkA += s; else tkB += s;
    }
    const ticksA = P(tkA), ticksB = P(tkB);
    const scrolls = P('M-40 -232Q-22 -268 0 -244Q22 -268 40 -232M-100 -166Q-150 -182 -176 -152M100 -166Q150 -182 176 -152M-72 -50Q-40 -14 0 -30Q40 -14 72 -50M0 -244V-262');
    const finials = P(circle(0, -270, 8) + circle(0, -20, 9) + circle(-180, -150, 6) + circle(180, -150, 6));

    // Đoàn tàu (toạ độ riêng: mặt ray y = 0, đầu máy quay sang phải).
    const big = wheel(34), small = wheel(19);
    const tr = {
      boiler: P('M-62 -106h198q12 0 12 12v34q0 12 -12 12h-198z'), bandsB: P('M-10 -105v56M48 -105v56M104 -105v56'),
      smokebox: P('M120 -110h30v64h-30z'), stack: P('M124 -110l-5 -56h32l-5 56z'), stackTop: P('M113 -178h44v13h-44z'),
      dome: P('M20 -106a22 24 0 0 1 44 0z'), valve: P('M84 -106v-18'), lamp: P(circle(140, -122, 7)),
      cab: P('M-140 -162h80v114h-80zM-126 -148h42v46h-42z'), cabRoof: P('M-150 -172h100v11h-100z'),
      frame: P('M-144 -52h336v14h-336z'), buffer: P('M192 -56h8v22h-8z'), cyl: P('M150 -48h38v26h-38z'),
      tender: P('M-256 -90h104v52h-104z'), tenderBand: P('M-256 -76h104'), coal: P('M-250 -90Q-236 -112 -210 -104Q-190 -120 -164 -102L-156 -90Z'),
      coach: P('M-480 -116h208v80h-208z'), coachLow: P('M-480 -68h208v32h-208z'), coachRoof: P('M-488 -126h224v11h-224z'),
      coachWin: P('M-466 -106h32v30h-32zM-422 -106h32v30h-32zM-362 -106h32v30h-32zM-318 -106h32v30h-32z'),
      links: P('M-152 -44h14M-274 -44h20M-498 -44h20'),
    };
    const rails = P('M-1100 259H1100'), ballast = P('M-1100 252h2200v60h-2200z');
    let sl = '';
    for (let x = -1090; x < 1100; x += 36) sl += `M${x} 262h20v9h-20z`;
    const sleepers = P(sl);
    const drawWheel = (ctx, w, x, y, a) => {
      spin(ctx, w.rim, x, y, a, '#B5402C', 3, 'evenodd');
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(a);
      strip(ctx, w.spokes, '#B5402C', w.r * 0.11, 0);
      sheet(ctx, w.hub, '#E0B03A', 0);
      ctx.restore();
    };
    const drawCoach = (ctx, roll) => {
      sheet(ctx, tr.coach, '#D9A53A', 4);
      sheet(ctx, tr.coachLow, '#8C2F26', 0);
      sheet(ctx, tr.coachWin, '#3A2B2B', 0);
      sheet(ctx, tr.coachRoof, '#2B2A30', 3);
      drawWheel(ctx, small, -440, -19, roll * 34 / 19);
      drawWheel(ctx, small, -312, -19, roll * 34 / 19);
    };

    // Sân ga và hành khách.
    const platform = P('M-1100 300h2200v600h-2200z'), platEdge = P('M-1100 300h2200v11h-2200z');
    const platPat = P(slits({ y0: 330, y1: 440, dx: 90, dy: 30, len: 60, h: 4, seed: 8 }));
    const hat = P('M-9 -123h18v21h-18zM-15 -103h30v4h-30z'), dress = P('M-9 -72L9 -72L23 -3L-23 -3Z'), bonnet = P('M-12 -95Q-12 -110 2 -108Q13 -104 10 -90Q0 -100 -12 -95Z'), flatcap = P('M-11 -99Q0 -111 11 -100L17 -98L-11 -97Z');
    const coat = P('M-10 -82L10 -82L13 -34L-13 -34Z');
    const person = (ctx, pose, x, y, s, flip, c, parts) => {
      drawDoll(ctx, pose, x, y, s, flip, c, 4);
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(s * flip, s);
      for (const [p, pc] of parts) sheet(ctx, p, pc, 0);
      ctx.restore();
    };
    const watch = P(circle(116, 252, 9)), watchFace = P(circle(116, 252, 6)), watchChain = P('M118 260Q134 286 146 268');
    const suitcase = P('M352 330h36v26h-36zM364 330v-7h12v7'), trolley = P('M-420 318L-384 368h74'), trolleyWheel = P(circle(-372, 370, 10));
    const trunksT = P('M-378 366v-34h58v34zM-370 332v-22h40v22z'), trunkBands = P('M-360 366v-34M-338 366v-34');
    const lampPosts = P('M-270 334V72M545 334V72'), lampArms = P('M-284 72h28M531 72h28M-282 326h24M533 326h24');
    const lampHeads = P('M-284 70l6 -36h16l6 36zM531 70l6 -36h16l6 36z'), lampCaps = P('M-282 30l12 -14l12 14zM533 30l12 -14l12 14z'), lampGlow = P(circle(-270, 54, 7) + circle(545, 54, 7));

    // Tiền cảnh: bánh răng, rương hòm, diềm mái.
    const gA = gear(130, 20), gB = gear(78, 12), gC = gear(104, 16), gD = gear(65, 10);
    const phiL = Math.atan2(336 - 430, -590 + 760), phiR = Math.atan2(355 - 440, 640 - 770);
    const crates = P('M-330 480V398h124V480Z'), crateTop = P('M-312 398v-34h76v34z'), crateBands = P('M-300 480V398M-236 480V398M-312 381h76'), hatbox = P(circle(-170, 430, 30)), churn = P('M214 480V404q0 -14 12 -18v-12h22v12q12 4 12 18V480Z');
    let va = 'M-1144 -530H1144V-410';
    for (let i = 0; i < 44; i++) va += 'a26 26 0 0 1 -52 0';
    va += 'Z';
    for (let i = 0; i < 44; i++) va += circle(1118 - i * 52, -402, 8);
    const valance = P(va), valBand = P('M-1100 -428H1100');

    return [
      { d: -1, draw(ctx) {
        ctx.fillStyle = '#E0974E';
        ctx.fillRect(-1500, -1100, 3000, 2200);
        for (const [p, c] of sky) sheet(ctx, p, c, 6);
        sheet(ctx, sunHalo, '#F7D58E', 0);
        sheet(ctx, sun, '#FBE9B8', 3);
      } },
      { d: -0.9, fine: true, draw(ctx, t) {
        smog.forEach((p, i) => {
          ctx.save();
          ctx.translate(Math.sin(t * 0.06 + i * 1.9) * 34, 0);
          sheet(ctx, p, i % 2 ? '#C98258' : '#D7905C', 5);
          ctx.restore();
        });
      } },
      { d: -0.75, draw(ctx) {
        sheet(ctx, farStacks, '#BC6E46', 2);
        sheet(ctx, skyline, '#C47A4C', 5);
      } },
      { d: -0.55, draw(ctx, t) {
        // Đoàn tàu tí hon chạy qua cầu cạn.
        const x = ((t * 40) % 2600) - 1300;
        for (let i = 0; i < 4; i++) {
          ctx.beginPath();
          ctx.arc(x + 16 - i * 20, 26 - i * 7 + Math.sin(t * 3 + i) * 2, 6 + i * 3, 0, TAU);
          ctx.fillStyle = '#F1EBDD';
          ctx.fill();
        }
        ctx.save();
        ctx.translate(x, 58);
        sheet(ctx, miniTrain, '#3A3036', 2);
        ctx.restore();
        sheet(ctx, viaduct, '#A9644A', 6, 'evenodd');
        strip(ctx, viaRail, '#8C4E3A', 5, 0);
      } },
      { d: -0.35, draw(ctx, t) {
        stacks.forEach(([x, , tp], j) => {
          for (let i = 0; i < 5; i++) {
            const life = (t * 0.05 + i / 5 + j * 0.13) % 1;
            ctx.globalAlpha = Math.min(1, (1 - life) * 2);
            ctx.beginPath();
            ctx.arc(x + life * 190 + Math.sin(t * 0.3 + i * 3 + j) * 9, tp - 12 - life * 150, 14 + life * 42, 0, TAU);
            ctx.fillStyle = i % 2 ? '#5E5560' : '#7A6E72';
            ctx.fill();
          }
        });
        ctx.globalAlpha = 1;
        sheet(ctx, stackP, '#7E3324', 5);
        sheet(ctx, stackCap, '#5C241A', 0);
        patterned(ctx, millL, '#A8452F', millPat, '#B4513A', 6);
        sheet(ctx, sawL, '#4A3B40', 4);
        patterned(ctx, millR, '#963C2A', millPat, '#A44834', 6);
        sheet(ctx, roofR, '#4A3B40', 4);
        sheet(ctx, millWin, '#F4C95A', 0);
      } },
      { d: -0.2, draw(ctx, t) {
        sheet(ctx, bank, '#8A746C', 3);
        sheet(ctx, water, '#5F7F8E', 0);
        ctx.save();
        ctx.translate(Math.sin(t * 0.6) * 10, 0);
        strip(ctx, ripples, '#8FB0B8', 3, 0);
        ctx.restore();
        const bx = 1000 - ((t * 14) % 1900);
        drawBeast(ctx, 'horse', bx - 220, 176 + Math.abs(Math.sin(t * 3)) * -2, 0.36, -1, ['#4A3328', '#2B2A30', '#3A2820'], 1.5);
        drawDoll(ctx, 'walk', bx - 180, 176, 0.3, -1, '#2B2A30', 1);
        ctx.save();
        ctx.translate(bx, 206 + Math.sin(t * 1.1) * 1.5);
        ctx.scale(-1, 1);
        strip(ctx, towRope, '#3A2B2B', 1.5, 0);
        sheet(ctx, barge, '#3A2B2B', 3);
        strip(ctx, bargeStripe, '#B5402C', 4, 0);
        sheet(ctx, bargeCabin, '#7E3324', 2);
        sheet(ctx, coalHeap, '#1F1D24', 2);
        strip(ctx, pole, '#6B4A32', 2.5, 0);
        drawDoll(ctx, 'hold', 78, -14, 0.34, 1, '#2B2A30', 1);
        ctx.restore();
        sheet(ctx, towpath, '#6B5148', 3);
      } },
      { d: 0, draw(ctx, t) {
        sheet(ctx, farSlab, '#9A8F88', 4);
        strip(ctx, arcs, '#3D4E5E', 5, 3);
        strip(ctx, radials, '#3D4E5E', 3.5, 2);
        sheet(ctx, pendants, '#26303B', 3);
        patterned(ctx, girder, '#34424F', girderPat, '#55697C', 7);
        strip(ctx, flanges, '#26303B', 6, 0);
        strip(ctx, brackets, '#3D4E5E', 5, 3);
        strip(ctx, columns, '#34424F', 16, 5);
        sheet(ctx, capitals, '#4A5D70', 3);
        strip(ctx, chains, '#26303B', 3, 0);
        sheet(ctx, globes, '#F4C95A', 4);
        ctx.globalAlpha = 0.5 + 0.5 * Math.abs(Math.sin(t * 2.6) * Math.sin(t * 0.9));
        sheet(ctx, globes, '#FDF0C0', 0);
        ctx.globalAlpha = 1;
        strip(ctx, scrolls, '#26303B', 6, 4);
        sheet(ctx, finials, '#E0B03A', 3);
        sheet(ctx, rimOut, '#26303B', 9);
        sheet(ctx, rimA, '#4A5D70', 0);
        sheet(ctx, rimB, '#E0B03A', 0);
        sheet(ctx, dial, '#F1EBDD', 0);
        strip(ctx, ticksA, '#2B2A30', 3, 0);
        strip(ctx, ticksB, '#2B2A30', 6, 0);
      } },
      { d: 0, fine: true, draw(ctx) {
        sheet(ctx, board, '#2B2A30', 4);
        strip(ctx, boardRim, '#E0B03A', 2, 0);
        strip(ctx, boardRows, '#F1EBDD', 4, 0);
        person(ctx, 'stand', 110, 250, 0.56, 1, '#3A3036', [[hat, '#2B2A30']]);
        person(ctx, 'stand', 150, 250, 0.5, -1, '#6B3A34', [[dress, '#7E3324'], [bonnet, '#F1EBDD']]);
        person(ctx, 'reach', 350, 250, 0.56, -1, '#2B2A30', [[flatcap, '#4A5D70']]);
        person(ctx, 'walk', 440, 250, 0.52, -1, '#4A3B40', [[hat, '#2B2A30']]);
        person(ctx, 'stand', 560, 250, 0.5, 1, '#3A3036', [[dress, '#4A5D70']]);
        person(ctx, 'sit', 700, 250, 0.55, -1, '#2B2A30', []);
      } },
      { d: 0.3, draw(ctx, t) {
        const dx = Math.sin(t * 0.3) * 36, tx = -190 + dx, roll = dx / (1.2 * 34);
        sheet(ctx, ballast, '#5A4D4A', 5);
        sheet(ctx, sleepers, '#3A2B2B', 0);
        strip(ctx, rails, '#C9CED3', 4, 0);
        // Khói ống khói trôi về bên trái, tránh mặt đồng hồ.
        for (let i = 0; i < 6; i++) {
          const life = (t * 0.11 + i / 6) % 1;
          ctx.globalAlpha = Math.min(1, (1 - life) * 2.4);
          ctx.beginPath();
          ctx.arc(tx + 162 - life * 300 + Math.sin(i * 3 + t * 0.4) * 8, 40 - life * 170, 13 + life * 34, 0, TAU);
          ctx.fillStyle = i % 2 ? '#F1EBDD' : '#DDD3C4';
          ctx.fill();
        }
        for (let i = 0; i < 3; i++) {
          const life = (t * 0.5 + i / 3) % 1;
          ctx.globalAlpha = 1 - life;
          ctx.beginPath();
          ctx.arc(tx + 232 + life * 60, 228 - life * 26, 6 + life * 14, 0, TAU);
          ctx.fillStyle = '#F1EBDD';
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        ctx.save();
        ctx.translate(tx, 258);
        ctx.scale(1.2, 1.2);
        strip(ctx, tr.links, '#2B2A30', 6, 0);
        ctx.save();
        ctx.translate(-224, 0);
        drawCoach(ctx, roll);
        ctx.restore();
        drawCoach(ctx, roll);
        sheet(ctx, tr.coal, '#1F1D24', 2);
        sheet(ctx, tr.tender, '#3D4E5E', 4);
        strip(ctx, tr.tenderBand, '#E0B03A', 3, 0);
        drawWheel(ctx, small, -230, -19, roll * 34 / 19);
        drawWheel(ctx, small, -178, -19, roll * 34 / 19);
        drawDoll(ctx, 'stand', -104, -50, 0.62, 1, '#2B2A30', 0);
        sheet(ctx, tr.stack, '#2B2A30', 3);
        sheet(ctx, tr.stackTop, '#E0B03A', 2);
        strip(ctx, tr.valve, '#E0B03A', 5, 2);
        sheet(ctx, tr.dome, '#E0B03A', 3);
        sheet(ctx, tr.boiler, '#4A5D70', 5);
        strip(ctx, tr.bandsB, '#E0B03A', 4, 0);
        sheet(ctx, tr.smokebox, '#2B2A30', 0);
        sheet(ctx, tr.lamp, '#F4C95A', 2);
        sheet(ctx, tr.cab, '#34424F', 5, 'evenodd');
        sheet(ctx, tr.cabRoof, '#2B2A30', 3);
        sheet(ctx, tr.frame, '#8C2F26', 3);
        sheet(ctx, tr.buffer, '#2B2A30', 2);
        drawWheel(ctx, small, 140, -19, roll * 34 / 19);
        drawWheel(ctx, big, -20, -34, roll);
        drawWheel(ctx, big, 62, -34, roll);
        sheet(ctx, tr.cyl, '#34424F', 3);
        // Thanh truyền: nối hai chốt tay quay, đẩy con trượt trong xi lanh.
        const px = Math.cos(roll) * 18, py = Math.sin(roll) * 18, xh = 62 + px + Math.sqrt(4900 - py * py);
        strip(ctx, P(`M${f(xh)} -34H170M${f(62 + px)} ${f(-34 + py)}L${f(xh)} -34`), '#C9CED3', 5, 2);
        strip(ctx, P(`M${f(-20 + px)} ${f(-34 + py)}L${f(62 + px)} ${f(-34 + py)}`), '#E8ECEF', 7, 2);
        ctx.restore();
      } },
      { d: 0.6, draw(ctx, t) {
        patterned(ctx, platform, '#8E857F', platPat, '#9A918A', 8);
        sheet(ctx, platEdge, '#E3DACB', 0);
        strip(ctx, lampPosts, '#26303B', 8, 5);
        strip(ctx, lampArms, '#26303B', 6, 3);
        sheet(ctx, lampHeads, '#F4C95A', 4);
        sheet(ctx, lampCaps, '#26303B', 3);
        ctx.globalAlpha = 0.55 + 0.45 * Math.abs(Math.sin(t * 3.1) * Math.sin(t * 1.3));
        sheet(ctx, lampGlow, '#FFF6D8', 0);
        ctx.globalAlpha = 1;
        strip(ctx, trolley, '#2B2A30', 5, 3);
        sheet(ctx, trunksT, '#7A4A2E', 4);
        strip(ctx, trunkBands, '#E0B03A', 3, 0);
        sheet(ctx, trolleyWheel, '#2B2A30', 3);
        person(ctx, 'walk', -444, 372, 1.35, 1, '#34424F', [[flatcap, '#2B2A30']]);
        // Trưởng ga phất cờ.
        person(ctx, 'reach', -40, 368, 1.3, -1, '#26303B', [[coat, '#34424F'], [flatcap, '#B5402C']]);
        const wv = Math.sin(t * 4) * 6;
        sheet(ctx, P(`M-82 230L-82 196Q-100 ${f(190 + wv)} -122 ${f(200 - wv)}Q-104 ${f(212 + wv)} -82 216Z`), '#D9482B', 3);
        person(ctx, 'hold', 150, 372, 1.55, -1, '#2B2A30', [[coat, '#3A3036'], [hat, '#1F1D24']]);
        strip(ctx, watchChain, '#E0B03A', 2, 0);
        sheet(ctx, watch, '#E0B03A', 3);
        sheet(ctx, watchFace, '#F1EBDD', 0);
        person(ctx, 'stand', 248, 366, 1.3, -1, '#6B3A34', [[dress, '#8C2F26'], [bonnet, '#F1EBDD']]);
        person(ctx, 'reach', 302, 362, 0.8, -1, '#4A3B40', [[flatcap, '#E0B03A']]);
        sheet(ctx, suitcase, '#7A4A2E', 3);
        person(ctx, 'walk', 400, 374, 1.4, -1, '#3A3036', [[flatcap, '#4A5D70']]);
        person(ctx, 'tell', 478, 364, 1.2, -1, '#5C3A44', [[dress, '#4A5D70'], [bonnet, '#E3DACB']]);
        person(ctx, 'stand', 528, 370, 1.35, -1, '#2B2A30', [[hat, '#1F1D24']]);
      } },
      { d: 1.3, draw(ctx, t) {
        sheet(ctx, crates, '#5C3A26', 8);
        sheet(ctx, crateTop, '#7E3324', 6);
        strip(ctx, crateBands, '#E0B03A', 4, 0);
        sheet(ctx, hatbox, '#D9A53A', 6);
        sheet(ctx, churn, '#9AA6B0', 7);
        const a = t * 0.22, c = -t * 0.26;
        spin(ctx, gA, -760, 430, a, '#26303B', 10, 'evenodd');
        spin(ctx, gB, -590, 336, mesh(a, phiL, 20, 12), '#C9962F', 9, 'evenodd');
        spin(ctx, gC, 770, 440, c, '#3D4E5E', 10, 'evenodd');
        spin(ctx, gD, 640, 355, mesh(c, phiR, 16, 10), '#B5402C', 9, 'evenodd');
      } },
      { d: 1.5, draw(ctx) {
        sheet(ctx, valance, '#26303B', 10, 'evenodd');
        strip(ctx, valBand, '#E0B03A', 4, 0);
      } },
    ];
  },
};
