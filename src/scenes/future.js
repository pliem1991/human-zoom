// Ngày mai — thiết kế thông minh thay cho chọn lọc tự nhiên (Sapiens, chương 20).
import { P, sheet, strip, patterned, slits, scallop, circle, ellipse, blob, ridge, rays, cloud, tuft, rng, TAU, f } from '../paper.js';
import { drawDoll } from '../critters.js';

const C = { x: 0, y: -90, r: 80 };
const S = { x: -640, y: -230 };
const rect = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}Z`;
const rr = (x, y, w, h, r) => `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}Z`;
const ARCH = 'M-780 60V-200a180 180 0 0 1 360 0V60Z';

// Đặt một cụm hình tại (x, y) với tỉ lệ s; fn nhận hệ số để giữ độ nổi của bóng.
const at = (ctx, x, y, s, flip, fn) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s * flip, s);
  fn(1 / s);
  ctx.restore();
};

export default {
  id: 'future',
  when: 'Ngày mai',
  title: 'Thiết kế thông minh: Homo sapiens tự viết lại chính mình',
  portal: C,
  build() {
    const rnd = rng(2100);

    // Ngoài cửa sổ: trời, thành phố nông trại thẳng đứng, tên lửa trên bệ phóng.
    const sun = [[300, '#DDF5EF', 30], [210, '#E8F9F2', 24], [130, '#F4FCF4', 18]].map(([r, c, n]) => [P(scallop(S.x, S.y, r, n, 0.04)), c]);
    const sunDisc = P(circle(S.x, S.y, 58));
    const clouds = P(cloud(-500, -250, 150) + cloud(-720, -90, 110));
    const hills = P(ridge({ seed: 4, x0: -1000, x1: -300, y: 12, amp: 22, steps: 5, bottom: 300 }));
    const ground = P(rect(-900, 34, 600, 100));
    const farms = P(rr(-766, -150, 70, 260, 12) + rr(-676, -236, 58, 340, 12) + rr(-500, -196, 62, 300, 12) + rr(-452, -96, 54, 200, 10));
    let fs = '';
    for (let y = -226; y < 40; y += 22) fs += rect(-800, y, 420, 9);
    const farmRows = P(fs);
    const farmTrees = P(circle(-744, -154, 12) + circle(-718, -156, 10) + circle(-647, -240, 13) + circle(-470, -200, 12) + circle(-426, -100, 11));
    const padBase = P(rect(-596, 26, 72, 10));
    const gantry = P('M-538 30V-58M-538 -48H-552M-538 -22H-552M-530 30L-538 -12');
    const rocket = P('M-568 28V-40Q-560 -68 -552 -40V28Z');
    const rocketTip = P('M-568 -40Q-560 -68 -552 -40ZM-568 -12h16v6h-16Z');
    const fins = P('M-568 8l-9 20h9ZM-552 8l9 20h-9Z');

    // Tường phòng thí nghiệm có khoét cửa sổ vòm.
    const wall = P(rect(-1500, -1100, 3000, 1270) + ARCH);
    const seams = P('M-380 -450V120M388 -450V120');
    const skirting = P(rect(-1500, 120, 3000, 52));
    const frame = P(ARCH);
    const mullions = P('M-600 -380V60M-780 -200H-420M-780 -70H-420');
    const sill = P(rect(-804, 54, 408, 14));

    // Giàn cây giống dưới đèn hồng, màn hình quét não.
    const shelfYs = [-80, 20, 120];
    const uprights = P('M424 -190V170M816 -190V170');
    const trays = P(shelfYs.map((y) => rr(430, y - 12, 400, 14, 4)).join(''));
    const lamps = P(shelfYs.map((y) => rect(440, y - 98, 380, 7)).join(''));
    let lg = '', sa = '', sb = '';
    shelfYs.forEach((y, r) => {
      for (let x = 452, i = 0; x < 820; x += 34, i++) {
        const tf = tuft(x, y - 12, 18 + rnd() * 20 + r * 4, 5, r * 40 + i, 0.75);
        if (i % 2) sa += tf; else sb += tf;
        if (i % 3 === 0) lg += circle(x + 8, y - 86, 3);
      }
    });
    const seedA = P(sa), seedB = P(sb), lampDots = P(lg);
    const scanFrame = P(rr(436, -404, 262, 196, 18));
    const scan = P(rr(446, -394, 242, 176, 12));
    const brain = P(blob(536, -312, 52, 3, 9, 0.12) + blob(594, -306, 46, 5, 9, 0.12));
    const brainStem = P('M572 -268L580 -240');
    const folds = P('M506 -322q20 -16 40 0M516 -296q24 -12 44 2M572 -330q18 -10 34 2M578 -300q20 -8 40 4M530 -344q14 -8 28 0');
    const hot = P(circle(528, -324, 9) + circle(604, -312, 7) + circle(562, -290, 6));
    const scanBars = P(rect(652, -350, 8, 40) + rect(666, -334, 8, 24) + rect(652, -290, 22, 6) + rect(652, -276, 14, 6) + rect(470, -244, 60, 6) + rect(540, -244, 30, 6));

    // Sàn và bức tranh con mắt: tròng đen là cổng.
    const floor = P(rect(-1500, 170, 3000, 900));
    const tiles = P(slits({ y0: 196, y1: 470, dx: 96, dy: 36, len: 60, h: 6, seed: 3 }));
    const rug = P(ellipse(-390, 322, 200, 36)), rugIn = P(ellipse(-390, 322, 164, 26));
    const mural = P(rr(-342, -336, 684, 444, 44));
    const muralIn = P(rr(-324, -318, 648, 408, 32));
    const muralPat = P(slits({ x0: -330, x1: 330, y0: -310, y1: 90, dx: 60, dy: 30, len: 26, h: 7, seed: 8 }));
    const sclera = P('M-270 -90Q-130 -230 0 -230Q130 -230 270 -90Q130 40 0 40Q-130 40 -270 -90Z');
    const lid = P('M-292 -84Q-130 -262 0 -262Q130 -262 292 -84Q130 -206 0 -206Q-130 -206 -292 -84Z');
    const lower = P('M-270 -90Q-130 46 0 46Q130 46 270 -90');
    let ls = '';
    for (let i = -5; i <= 5; i++) {
      const x = i * 50, y = -256 + i * i * 6.6;
      ls += `M${x} ${f(y)}L${f(x * 1.14)} ${f(y - 42 + Math.abs(i) * 3)}`;
    }
    const lashes = P(ls);
    const duct = P(circle(-262, -86, 10));
    const irisA = P(scallop(0, 0, 118, 24, 0.04));
    const fibres = P(rays(0, 0, 90, 114, 40, 0.3));
    const irisB = P(scallop(0, 0, 104, 20, 0.04));
    const irisC = P(scallop(0, 0, 91, 32, 0.03));
    const irisD = P(circle(C.x, C.y, 85));
    const glint = P(circle(-76, -160, 13) + circle(-52, -178, 6));
    let dt = '';
    for (let i = -4; i <= 4; i++) dt += circle(i * 46, 70, i % 2 ? 5 : 8);
    const dots = P(dt);

    // Màn hình lơ lửng.
    const pane = P(rr(-58, -44, 116, 88, 12)), paneIn = P(rr(-50, -36, 100, 72, 8));
    const paneDots = [];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) paneDots.push([-33 + c * 22, -20 + r * 20]);

    // Tượng xoắn kép, người, cánh tay máy.
    const pedestal = P(rr(-432, 296, 84, 44, 8));
    const pedBand = P(rect(-432, 308, 84, 6));
    const pedTop = P(ellipse(-390, 296, 48, 9) + circle(-390, 52, 8));
    const coat = P('M-10 -86Q0 -90 10 -86L15 -32H-15Z');
    const tablet = P(rr(17, -88, 15, 19, 3));
    const dress = P('M-9 -84Q0 -88 9 -84L18 -36H-18Z');
    const prosthetic = P('M0 -78L14 -66L22 -76');
    const joints = P(circle(0, -78, 5) + circle(14, -66, 4.5) + circle(22, -76, 4));
    const pot = P('M-8 0h16l-3 12h-10Z');
    const sprout = P(tuft(0, 0, 18, 4, 5, 0.9));
    const armBase = P(rr(210, 318, 84, 30, 8) + rr(238, 286, 28, 36, 6));

    // Chó máy.
    const dog = {
      legs: P('M-22 -26L-27 -12L-22 0M-10 -26L-15 -12L-10 0M14 -26L9 -12L14 0M26 -26L21 -12L26 0'),
      neck: P('M26 -40L36 -50M34 -64L30 -80'),
      body: P(rr(-32, -46, 64, 22, 10)),
      head: P(rr(26, -66, 30, 22, 7)),
      visor: P(rect(38, -60, 16, 8)),
      eyes: P(circle(43, -56, 2.2) + circle(50, -56, 2.2)),
      tail: P('M0 0L-14 -14'),
    };

    // Tiền cảnh: bàn với bình thuỷ tinh, cây lá xẻ, chậu treo.
    const bench = P(rect(-1100, 404, 640, 28)), benchFront = P(rect(-1100, 432, 640, 200));
    const benchDots = P(circle(-760, 470, 7) + circle(-730, 470, 7) + rect(-690, 464, 90, 12));
    const flask = P(circle(-700, 350, 48) + rect(-712, 268, 24, 46));
    const flaskRim = P(rect(-718, 262, 36, 8) + rect(-596, 284, 32, 8) + rect(-516, 294, 44, 8));
    const flaskLiq = P('M-746 356a46 46 0 0 0 92 0Z');
    const erl = P('M-592 290h24v44l36 64q4 6 -4 6h-88q-8 0 -4 -6l36 -64Z');
    const erlLiq = P('M-606 360h52l22 38q4 6 -4 6h-88q-8 0 -4 -6Z');
    const cyl = P(rr(-512, 300, 36, 104, 10)), cylLiq = P(rr(-512, 344, 36, 60, 10));
    const potBig = P(rr(650, 392, 150, 120, 14)), potBand = P(rect(650, 410, 150, 10));
    const stems = P('M724 396Q710 320 652 276M726 396Q740 300 798 250M724 396Q730 330 728 232');
    const monstera = [[650, 262, 60, 5], [800, 236, 64, 7], [726, 206, 58, 9]].map(([x, y, r, sd]) => P(blob(x, y, r, sd, 8, 0.2)));
    const leafCuts = P(slits({ x0: 580, x1: 880, y0: 150, y1: 330, dx: 38, dy: 22, len: 26, h: 7, seed: 14 }));
    const hangPot = P('M-792 -470h104l-14 70h-76Z');
    const vines = P('M-772 -404Q-792 -330 -768 -262M-740 -404Q-730 -320 -750 -232M-708 -404Q-690 -340 -706 -286');
    let hl = '';
    for (const [x, y] of [[-784, -350], [-770, -300], [-766, -262], [-734, -360], [-744, -290], [-752, -232], [-698, -362], [-700, -320], [-708, -286]]) hl += ellipse(x, y, 13, 8);
    const hangLeaves = P(hl);

    const helixX = -390;
    return [
      { d: -1, draw(ctx) {
        ctx.fillStyle = '#D4F1EC';
        ctx.fillRect(-1500, -1100, 3000, 2200);
        for (const [p, c] of sun) sheet(ctx, p, c, 5);
        sheet(ctx, sunDisc, '#FFF3CF', 3);
        sheet(ctx, clouds, '#FFFFFF', 4);
      } },
      { d: -0.85, draw(ctx, t) {
        sheet(ctx, hills, '#9AD4BC', 4);
        sheet(ctx, farmTrees, '#2F7A55', 2);
        patterned(ctx, farms, '#F7FAF6', farmRows, '#2F7A55', 4);
        sheet(ctx, ground, '#7CC2A6', 3);
        // Hơi nước cuộn quanh chân tên lửa.
        for (let i = 0; i < 5; i++) {
          const life = (t * 0.15 + i / 5) % 1;
          ctx.globalAlpha = 1 - life;
          ctx.beginPath();
          ctx.arc(-560 + (i % 2 ? 1 : -1) * (6 + life * 34), 26 - life * 10, 5 + life * 9, 0, TAU);
          ctx.fillStyle = '#FFFFFF';
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        strip(ctx, gantry, '#5DB8BF', 3, 1);
        sheet(ctx, fins, '#D9A93E', 1);
        sheet(ctx, rocket, '#FFFFFF', 2);
        sheet(ctx, rocketTip, '#EFAFC0', 0);
        sheet(ctx, padBase, '#5DB8BF', 2);
      } },
      { d: -0.5, draw(ctx) {
        sheet(ctx, wall, '#F6FAF5', 10, 'evenodd');
        strip(ctx, seams, '#E4F0E9', 4, 0);
        sheet(ctx, skirting, '#CDEBDD', 0);
        strip(ctx, mullions, '#A9DCC8', 6, 3);
        strip(ctx, frame, '#A9DCC8', 14, 4);
        sheet(ctx, sill, '#FFFFFF', 5);
      } },
      { d: -0.3, draw(ctx) {
        sheet(ctx, scanFrame, '#5DB8BF', 6);
        sheet(ctx, scan, '#E9F8F5', 0);
        strip(ctx, brainStem, '#EFAFC0', 12, 0);
        sheet(ctx, brain, '#EFAFC0', 3);
        strip(ctx, folds, '#D98BA3', 4, 0);
        sheet(ctx, hot, '#D9A93E', 0);
        sheet(ctx, scanBars, '#8FD3D6', 0);
        strip(ctx, uprights, '#C9DDD4', 8, 4);
        sheet(ctx, lamps, '#EFAFC0', 3);
        sheet(ctx, lampDots, '#F9DCE1', 0);
        sheet(ctx, seedB, '#1F5B43', 2);
        sheet(ctx, seedA, '#2F7A55', 2);
        sheet(ctx, trays, '#8FD3D6', 4);
      } },
      { d: 0, draw(ctx) {
        patterned(ctx, floor, '#BFE5D6', tiles, '#CDEDDF', 5);
        sheet(ctx, rug, '#F6CFD6', 0);
        sheet(ctx, rugIn, '#FBE4E7', 0);
      } },
      { d: 0, draw(ctx, t) {
        sheet(ctx, mural, '#FFFFFF', 9);
        patterned(ctx, muralIn, '#F6CFD6', muralPat, '#F9DCE1', 0);
        sheet(ctx, dots, '#8FD3D6', 0);
        strip(ctx, lashes, '#23464A', 6, 2);
        sheet(ctx, sclera, '#FFFFFF', 6);
        sheet(ctx, duct, '#EFAFC0', 0);
        // Các vòng mống mắt xoay thật chậm, ngược chiều nhau.
        ctx.save();
        ctx.translate(C.x, C.y);
        ctx.save();
        ctx.rotate(t * 0.04);
        sheet(ctx, irisA, '#5DB8BF', 4);
        sheet(ctx, fibres, '#A9E3E0', 0);
        ctx.restore();
        ctx.save();
        ctx.rotate(-t * 0.06);
        sheet(ctx, irisB, '#2F7A55', 3);
        ctx.restore();
        ctx.rotate(t * 0.1);
        sheet(ctx, irisC, '#D9A93E', 2);
        ctx.restore();
        sheet(ctx, irisD, '#16332E', 0);
        sheet(ctx, glint, '#FFFFFF', 0);
        strip(ctx, lower, '#EFAFC0', 8, 0);
        sheet(ctx, lid, '#EFAFC0', 6);
      } },
      { d: 0.2, fine: true, draw(ctx, t) {
        // Màn hình lơ lửng: cột và chấm, không có chữ.
        ctx.save();
        ctx.translate(-176, 208 + Math.sin(t * 0.9) * 5);
        ctx.rotate(-0.06);
        sheet(ctx, pane, '#8FD3D6', 6);
        sheet(ctx, paneIn, '#EAF8F6', 0);
        for (let k = 0; k < 5; k++) {
          const h = 14 + 40 * (0.5 + 0.5 * Math.sin(t * 1.2 + k * 1.3));
          ctx.fillStyle = ['#2F7A55', '#D9A93E', '#EFAFC0'][k % 3];
          ctx.fillRect(-42 + k * 17, 28 - h, 11, h);
        }
        ctx.restore();
        ctx.save();
        ctx.translate(378, 130 + Math.sin(t * 0.8 + 2) * 5);
        ctx.rotate(0.07);
        sheet(ctx, pane, '#EFAFC0', 6);
        sheet(ctx, paneIn, '#FFF6F7', 0);
        const on = Math.floor(t * 1.5) % paneDots.length;
        paneDots.forEach(([x, y], i) => {
          ctx.beginPath();
          ctx.arc(x, y, i === on ? 8 : 5, 0, TAU);
          ctx.fillStyle = i === on ? '#D9A93E' : '#8FD3D6';
          ctx.fill();
        });
        ctx.restore();
      } },
      { d: 0.3, draw(ctx, t) {
        sheet(ctx, pedestal, '#FFFFFF', 5);
        sheet(ctx, pedBand, '#D9A93E', 0);
        sheet(ctx, pedTop, '#D9A93E', 2);
        // Chuỗi xoắn kép bằng các thanh giấy, xoay chậm.
        ctx.lineCap = 'round';
        for (let i = 0; i < 15; i++) {
          const ph = t * 0.7 + i * 0.5, y = 68 + i * 15.5, dx = Math.sin(ph) * 36, z = Math.cos(ph);
          ctx.strokeStyle = ['#EFAFC0', '#8FD3D6', '#D9A93E'][i % 3];
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.moveTo(helixX - dx, y);
          ctx.lineTo(helixX + dx, y);
          ctx.stroke();
          for (const sg of z > 0 ? [-1, 1] : [1, -1]) {
            ctx.beginPath();
            ctx.arc(helixX + dx * sg, y, 7.5 + sg * z * 2.5, 0, TAU);
            ctx.fillStyle = sg > 0 ? '#2F7A55' : '#5DB8BF';
            ctx.fill();
          }
        }
        drawDoll(ctx, 'hold', -532, 342, 1.5, 1, '#23464A', 5);
        at(ctx, -532, 342, 1.5, 1, (k) => {
          sheet(ctx, coat, '#FFFFFF', 2 * k);
          sheet(ctx, tablet, '#D9A93E', 2 * k);
        });
        drawDoll(ctx, 'reach', -262, 346, 0.88, -1, '#B5654A', 4);
        at(ctx, -262, 346, 0.88, -1, (k) => sheet(ctx, dress, '#EFAFC0', 2 * k));
        // Người có cánh tay giả cầm chậu cây giống.
        drawDoll(ctx, 'hold', 500, 340, 1.45, 1, '#1F5B43', 5);
        at(ctx, 500, 340, 1.45, 1, (k) => {
          strip(ctx, prosthetic, '#D9A93E', 7.5, 2 * k);
          sheet(ctx, joints, '#5DB8BF', 0);
          ctx.translate(25, -92);
          sheet(ctx, sprout, '#2F7A55', 0);
          sheet(ctx, pot, '#FFFFFF', 2 * k);
        });
        // Cánh tay máy đung đưa, kẹp một chậu mầm.
        sheet(ctx, armBase, '#DDE9E3', 5);
        const a1 = -1.95 + 0.12 * Math.sin(t * 0.5), a2 = a1 + 1.25 + 0.3 * Math.sin(t * 0.7 + 1);
        const x1 = 252 + Math.cos(a1) * 112, y1 = 292 + Math.sin(a1) * 112;
        const x2 = x1 + Math.cos(a2) * 92, y2 = y1 + Math.sin(a2) * 92;
        strip(ctx, P(`M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}`), '#8FD3D6', 15, 3);
        strip(ctx, P(`M252 292L${f(x1)} ${f(y1)}`), '#FFFFFF', 22, 4);
        ctx.fillStyle = '#D9A93E';
        ctx.beginPath();
        ctx.arc(252, 292, 9, 0, TAU);
        ctx.arc(x1, y1, 9, 0, TAU);
        ctx.fill();
        ctx.save();
        ctx.translate(x2 + Math.cos(a2) * 8, y2 + Math.sin(a2) * 8 + 6);
        sheet(ctx, sprout, '#2F7A55', 0);
        sheet(ctx, pot, '#EFAFC0', 2);
        ctx.restore();
        ctx.beginPath();
        ctx.arc(x2, y2, 7, 0, TAU);
        ctx.fillStyle = '#23464A';
        ctx.fill();
      } },
      { d: 0.6, draw(ctx, t) {
        ctx.save();
        ctx.translate(70, 408);
        ctx.scale(-1.6, 1.6);
        strip(ctx, dog.legs, '#5DB8BF', 5, 2);
        strip(ctx, dog.neck, '#5DB8BF', 4, 1);
        ctx.save();
        ctx.translate(-30, -38);
        ctx.rotate(Math.sin(t * 7) * 0.45);
        strip(ctx, dog.tail, '#D9A93E', 5, 1);
        ctx.restore();
        sheet(ctx, dog.body, '#FFFFFF', 3);
        sheet(ctx, dog.head, '#FFFFFF', 3);
        sheet(ctx, dog.visor, '#23464A', 0);
        sheet(ctx, dog.eyes, '#D9A93E', 0);
        ctx.globalAlpha = Math.sin(t * 2.2) > 0 ? 1 : 0.25;
        ctx.beginPath();
        ctx.arc(30, -82, 3.5, 0, TAU);
        ctx.fillStyle = '#EFAFC0';
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.restore();
      } },
      { d: 1.25, draw(ctx, t) {
        sheet(ctx, potBig, '#FFFFFF', 8);
        sheet(ctx, potBand, '#D9A93E', 0);
        strip(ctx, stems, '#1F5B43', 7, 4);
        sheet(ctx, monstera[0], '#1F5B43', 6);
        sheet(ctx, monstera[1], '#1F5B43', 6);
        patterned(ctx, monstera[2], '#2F7A55', leafCuts, '#49A377', 7);
        sheet(ctx, flask, '#E3F6F3', 5);
        sheet(ctx, flaskLiq, '#5DB8BF', 0);
        sheet(ctx, erl, '#E3F6F3', 5);
        sheet(ctx, erlLiq, '#EFAFC0', 0);
        sheet(ctx, cyl, '#E3F6F3', 5);
        sheet(ctx, cylLiq, '#E9C46A', 0);
        sheet(ctx, flaskRim, '#8FD3D6', 2);
        // Bọt khí nổi lên trong các bình.
        ctx.fillStyle = '#FFFFFF';
        [[-700, 396, 36, 20], [-580, 398, 32, 12], [-494, 398, 50, 6]].forEach(([x, y, h, w], v) => {
          for (let k = 0; k < 4; k++) {
            const life = (t * 0.3 + k / 4 + v * 0.13) % 1;
            ctx.globalAlpha = 1 - life * 0.6;
            ctx.beginPath();
            ctx.arc(x + Math.sin(k * 2.1 + v + t) * w, y - life * h, 2.5 + (k % 2) * 2, 0, TAU);
            ctx.fill();
          }
        });
        ctx.globalAlpha = 1;
        sheet(ctx, bench, '#FFFFFF', 8);
        sheet(ctx, benchFront, '#A9DCC8', 0);
        sheet(ctx, benchDots, '#D9A93E', 0);
      } },
      { d: 1.5, draw(ctx) {
        for (const sx of [1, -1]) {
          ctx.save();
          ctx.scale(sx, 1);
          strip(ctx, vines, '#1F5B43', 5, 3);
          sheet(ctx, hangLeaves, '#2F7A55', 3);
          sheet(ctx, hangPot, '#FFFFFF', 7);
          ctx.restore();
        }
      } },
    ];
  },
};
