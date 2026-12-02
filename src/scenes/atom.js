// Năm 1945 — vụ thử hạt nhân đầu tiên trên sa mạc New Mexico, rạng sáng 16/7 (Sapiens, chương 14).
import { P, sheet, strip, patterned, slits, scallop, circle, ellipse, ridge, rays, cloud, tuft, bird, rng, TAU, f } from '../paper.js';
import { drawDoll } from '../critters.js';

const C = { x: 0, y: -120, r: 80 };
const rect = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}Z`;

// Elip viền vỏ sò: các cuộn khói.
function puff(x, y, rx, ry, n, depth = 0.05) {
  const pt = (a, k) => `${f(x + Math.cos(a) * rx * k)} ${f(y + Math.sin(a) * ry * k)}`;
  let d = `M${pt(0, 1)}`;
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * TAU, a1 = ((i + 1) / n) * TAU;
    d += `Q${pt((a0 + a1) / 2, 1 + depth * 2)} ${pt(a1, 1)}`;
  }
  return d + 'Z';
}

// Đặt một cụm hình tại (x, y) với tỉ lệ s; fn nhận hệ số để giữ độ nổi của bóng.
const at = (ctx, x, y, s, flip, fn) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s * flip, s);
  fn(1 / s);
  ctx.restore();
};

// Kính bảo hộ tối màu và mũ phớt cho búp bê giấy.
const gog = (ctx, x, y, s, flip, hx = 0) => {
  const cx = x + hx * s * flip, cy = y - 94 * s;
  ctx.strokeStyle = '#231B30';
  ctx.lineCap = 'round';
  ctx.lineWidth = 6.5 * s;
  ctx.beginPath();
  ctx.moveTo(cx - 4 * s * flip, cy);
  ctx.lineTo(cx + 9 * s * flip, cy);
  ctx.stroke();
};
const hat = (ctx, x, y, s) => {
  const cy = y - 101 * s;
  ctx.strokeStyle = '#4B4530';
  ctx.lineCap = 'round';
  ctx.lineWidth = 8 * s;
  ctx.beginPath();
  ctx.moveTo(x - 5 * s, cy - 4 * s);
  ctx.lineTo(x + 5 * s, cy - 4 * s);
  ctx.stroke();
  ctx.lineWidth = 3.5 * s;
  ctx.beginPath();
  ctx.moveTo(x - 14 * s, cy);
  ctx.lineTo(x + 14 * s, cy);
  ctx.stroke();
};

export default {
  id: 'atom',
  when: 'Năm 1945',
  title: 'Kỷ nguyên hạt nhân: loài người có thể tự kết liễu chính mình',
  portal: C,
  build() {
    const rnd = rng(1945);
    const K = ['#6B6A3E', '#7C7848', '#5A5932', '#8A8455'];

    // Bầu trời tím trước bình minh, các vòng sáng lan ra từ quả cầu lửa.
    const sky = [[720, '#46316E', 46], [610, '#5A3680', 42], [510, '#743C8C', 38], [420, '#96428E', 34]]
      .map(([r, c, n]) => [P(scallop(C.x, C.y, r, n, 0.035)), c]);
    const beams = P(rays(0, 0, 340, 520, 22, 0.34));
    let st = circle(-720, -410, 2);
    for (let i = 0; i < 46; i++) {
      const x = rnd() * 1900 - 950, y = -445 + rnd() * 300;
      if (Math.hypot(x, y + 120) > 440) st += circle(x, y, 1.5 + rnd() * 2);
    }
    const stars = P(st);
    const strata = [[-600, -300, 280], [560, -336, 230], [-720, -150, 190], [690, -160, 210], [-330, -392, 150], [330, -404, 130]].map(([x, y, w]) => P(cloud(x, y, w)));

    // Núi mặt bàn (mesa) và đụn cát xa.
    const mesa = P('M-1100 800V96H-930L-912 50H-742L-724 82H-640L-622 112L-470 120L-440 134H420L450 82H610L628 38H806L826 96H1100V800Z');
    const mesaPat = P(slits({ y0: 44, y1: 140, dx: 60, dy: 22, len: 26, h: 4, seed: 3 }));
    const dunes = P(ridge({ seed: 8, y: 132, amp: 8, steps: 10 }));

    // Đám mây hình nấm: thân, vành, tán nhiều lớp và các vòng sáng quanh lõi.
    const stem = P('M-44 10Q-30 80 -86 152H86Q30 80 44 10Z');
    const stemHi = P('M0 24V140');
    const collar = P(puff(0, 66, 104, 26, 14, 0.06));
    const curls = P(puff(-296, -64, 66, 50, 10, 0.07) + puff(296, -64, 66, 50, 10, 0.07));
    const caps = [[344, 172, -130, 24], [292, 148, -134, 22], [240, 126, -128, 20]].map(([rx, ry, y, n]) => P(puff(0, y, rx, ry, n)));
    const capPat = P(slits({ x0: -300, x1: 300, y0: -280, y1: 10, dx: 50, dy: 26, len: 24, h: 6, seed: 6 }));
    const glow = [[130, '#EE8A3A', 22], [110, '#F8BC5A', 20], [94, '#FFF0C4', 18]].map(([r, c, n]) => [P(scallop(C.x, C.y, r, n, 0.035)), c]);
    const sparks = P(rays(0, 0, 136, 164, 16, 0.3));

    // Mặt sa mạc.
    const plain = P(ridge({ seed: 5, y: 146, amp: 4, steps: 6 }));
    const dust = P(puff(0, 156, 250, 26, 18, 0.08));
    const dust2 = P(puff(-190, 162, 92, 18, 8, 0.08) + puff(196, 164, 100, 18, 8, 0.08));
    const ringFlat = P(ellipse(0, 174, 370, 30) + ellipse(0, 182, 520, 46));
    const plain2 = P(ridge({ seed: 12, y: 236, amp: 10, steps: 8 }));
    const plain2Pat = P(slits({ y0: 250, y1: 340, dx: 52, dy: 24, len: 24, h: 4, seed: 9 }));
    const plain3 = P(ridge({ seed: 19, y: 330, amp: 14, steps: 7 }));

    // Tháp đo, hàng cột dây, lán trại, xương rồng xa.
    const tower = P('M-268 150L-258 76L-248 150M-266 132H-250M-263 112H-253M-261 94H-255M-266 150L-251 112M-250 150L-265 112');
    const cabin = P(rect(-266, 66, 16, 10));
    let pl = '', wr = 'M-258 78';
    for (const [x, y, h] of [[-330, 160, 26], [-420, 172, 36], [-530, 190, 50], [-680, 212, 70]]) {
      pl += `M${x} ${y}V${y - h}M${f(x - h * 0.2)} ${y - h + 4}H${f(x + h * 0.2)}`;
      wr += `Q${x + 34} ${y - h + 24} ${x} ${y - h + 4}`;
    }
    const poles = P(pl), wire = P(wr + 'Q-760 180 -900 120');
    const huts = P(rect(470, 160, 70, 24) + rect(566, 166, 46, 20));
    const roofs = P('M462 160L505 142L548 160ZM560 166L589 152L618 166Z');
    const tents = P('M660 190L684 160L708 190ZM-140 178L-122 156L-104 178Z');
    const sag = P('M0 0V-110M0 -44H-26V-78M0 -62H24V-96');
    const sagRib = P('M0 -6V-104M-26 -48V-74M24 -66V-92');
    const farCacti = [[-150, 214, 0.3], [170, 222, 0.34], [612, 224, 0.42], [-560, 226, 0.38], [330, 232, 0.26]];
    const farYucca = [[-60, 226, 20, 3], [250, 216, 18, 5], [-440, 232, 24, 7], [520, 232, 22, 9], [720, 226, 26, 11]].map(([x, y, h, sd]) => P(tuft(x, y, h, 6, sd, 0.8)));
    const jeep = {
      body: P('M-52 -12V-32L-20 -34L-12 -50H16V-34L46 -32L52 -12Z'),
      frame: P('M-12 -50L-20 -34M16 -50H34L46 -32'),
      wheels: P(circle(-30, -9, 12) + circle(31, -9, 12)),
      hubs: P(circle(-30, -9, 4.5) + circle(31, -9, 4.5)),
    };
    const drawJeep = (ctx, x, y, s, flip, lift) => at(ctx, x, y, s, flip, (k) => {
      sheet(ctx, jeep.body, '#5E6039', lift * k);
      strip(ctx, jeep.frame, '#3A3A26', 3, 0);
      sheet(ctx, jeep.wheels, '#2A2238', lift * k);
      sheet(ctx, jeep.hubs, '#B5A078', 0);
    });

    // Giá máy đo, máy quay, hầm trú ẩn.
    const rack = P(rect(-566, 198, 136, 92));
    const panel = P(rect(-558, 206, 120, 56));
    const dialXs = [-532, -498, -464];
    const dials = P(dialXs.map((x) => circle(x, 234, 14)).join(''));
    const knobs = P(circle(-540, 276, 4) + circle(-524, 276, 4) + circle(-508, 276, 4) + rect(-490, 271, 44, 10));
    const rackLegs = P('M-556 290V306M-440 290V306M-446 198V140M-456 150H-436M-452 162H-440');
    const cable = P('M-430 280Q-380 318 -300 308Q-240 302 -214 330');
    const tripod = P('M262 318L276 262L290 318M276 262V320');
    const camBox = P(rect(262, 244, 28, 18) + rect(290, 249, 9, 8) + circle(270, 240, 6) + circle(283, 240, 6));
    const berm = P('M236 430Q292 306 388 292L724 272Q812 300 880 440Z');
    const wall = P('M336 306L704 290V392L336 404Z');
    const wallTop = P('M330 306L704 290L716 278L346 294Z');
    const wallSlit = P('M400 332L640 322V334L400 344Z');
    const binoc = P(rect(560, 262, 20, 10));

    // Tiền cảnh.
    const front = P(ridge({ seed: 31, y: 424, amp: 16, steps: 6 }));
    let bagA = '', bagB = '';
    for (let r = 0; r < 3; r++) for (let c = 0; c < 5 - r; c++) {
      const e = ellipse(-800 + c * 62 + r * 31, 432 - r * 26, 34, 15);
      if ((r + c) % 2) bagA += e; else bagB += e;
    }
    const bagsA = P(bagA), bagsB = P(bagB);
    const yucca = P(tuft(-486, 468, 130, 11, 23, 1.1));
    const yuccaStalk = P('M-486 380L-478 272');
    const yuccaBuds = P(ellipse(-478, 262, 9, 20) + ellipse(-490, 292, 7, 12) + ellipse(-468, 300, 7, 12) + ellipse(-486, 322, 6, 10));
    const grass = [[-300, 470, 60, 3], [240, 478, 70, 5], [-90, 484, 46, 7], [470, 470, 64, 9], [640, 480, 54, 13]].map(([x, y, h, sd]) => P(tuft(x, y, h, 8, sd)));
    const cableF = P('M-430 446Q-200 404 60 448Q300 484 540 440');
    let pb = '';
    for (let i = 0; i < 20; i++) pb += circle(rnd() * 1500 - 750, 426 + rnd() * 30, 2.5 + rnd() * 3);
    const pebbles = P(pb);

    return [
      { d: -1, draw(ctx, t) {
        ctx.fillStyle = '#33265A';
        ctx.fillRect(-1500, -1100, 3000, 2200);
        for (const [p, c] of sky) sheet(ctx, p, c, 7);
        sheet(ctx, stars, '#CFC3E8', 0);
        ctx.save();
        ctx.translate(C.x, C.y);
        ctx.rotate(t * 0.02);
        sheet(ctx, beams, '#B24C8C', 0);
        ctx.restore();
      } },
      { d: -0.85, fine: true, draw(ctx, t) {
        strata.forEach((p, i) => {
          ctx.save();
          ctx.translate(Math.sin(t * 0.06 + i * 1.9) * 22, 0);
          sheet(ctx, p, i % 2 ? '#9A5C9C' : '#7B4E96', 4);
          ctx.restore();
        });
      } },
      { d: -0.6, draw(ctx) { patterned(ctx, mesa, '#6E4F86', mesaPat, '#80608F', 6); } },
      { d: -0.45, draw(ctx) { sheet(ctx, dunes, '#9A6C88', 5); } },
      { d: -0.1, draw(ctx, t) {
        sheet(ctx, stem, '#C9562F', 6);
        strip(ctx, stemHi, '#E88A3C', 20, 0);
        sheet(ctx, collar, '#A63A62', 5);
        ctx.save();
        const e = 1 + 0.012 * Math.sin(t * 0.8);
        ctx.translate(C.x, C.y);
        ctx.scale(e, e);
        ctx.translate(-C.x, -C.y);
        sheet(ctx, curls, '#7A2A66', 6);
        sheet(ctx, caps[0], '#8C2C6C', 9);
        patterned(ctx, caps[1], '#B7356F', capPat, '#CB4B7C', 7);
        sheet(ctx, caps[2], '#D8562F', 6);
        ctx.restore();
        ctx.save();
        ctx.translate(C.x, C.y);
        ctx.rotate(-t * 0.05);
        sheet(ctx, sparks, '#F8BC5A', 0);
        ctx.restore();
        for (const [p, c] of glow) sheet(ctx, p, c, 4);
      } },
      { d: 0, draw(ctx, t) {
        sheet(ctx, plain, '#E6D8B6', 6);
        strip(ctx, ringFlat, '#D8C8A2', 4, 0);
        // Vòng sóng xung kích lan trên mặt cát.
        ctx.save();
        ctx.clip(plain);
        ctx.strokeStyle = '#FFF4D2';
        for (let i = 0; i < 3; i++) {
          const life = (t * 0.12 + i / 3) % 1, rx = 250 + life * 640;
          ctx.globalAlpha = 1 - life;
          ctx.lineWidth = 7 - life * 4;
          ctx.beginPath();
          ctx.ellipse(0, 166 + life * 44, rx, rx * 0.13, 0, 0, TAU);
          ctx.stroke();
        }
        ctx.restore();
        // Bụi cuộn sát đất.
        for (let i = 0; i < 6; i++) {
          const life = (t * 0.08 + i / 6) % 1;
          ctx.globalAlpha = 1 - life;
          ctx.beginPath();
          ctx.arc((i % 2 ? 1 : -1) * (130 + life * 430), 160 + life * 18, 14 + life * 26, 0, TAU);
          ctx.fillStyle = i % 3 ? '#F4EBD6' : '#E9D9B8';
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        sheet(ctx, dust2, '#EDE0C4', 3);
        sheet(ctx, dust, '#F7EFDC', 4);
      } },
      { d: 0, fine: true, draw(ctx) {
        strip(ctx, tower, '#4A3A52', 2.5, 1);
        sheet(ctx, cabin, '#4A3A52', 1);
        strip(ctx, wire, '#5A4A5E', 1.5, 0);
        strip(ctx, poles, '#5A4636', 3.5, 1.5);
        sheet(ctx, huts, '#CDBB96', 2);
        sheet(ctx, roofs, '#8A6E58', 2);
        sheet(ctx, tents, '#A39A6C', 2);
        drawJeep(ctx, 340, 190, 0.42, 1, 1.5);
        drawJeep(ctx, 410, 200, 0.5, -1, 1.5);
        drawDoll(ctx, 'stand', 376, 198, 0.24, 1, K[2], 0);
        drawDoll(ctx, 'reach', 446, 204, 0.26, -1, K[0], 0);
      } },
      { d: 0, draw(ctx) {
        patterned(ctx, plain2, '#D9C69C', plain2Pat, '#CDB88A', 6);
        for (const [x, y, s] of farCacti) at(ctx, x, y, s, 1, (k) => strip(ctx, sag, '#5F7A56', 16, 2 * k));
        farYucca.forEach((p) => sheet(ctx, p, '#7A8456', 2));
        sheet(ctx, plain3, '#C4AB80', 7);
      } },
      { d: 0.15, fine: true, draw(ctx, t) {
        // Chim sa mạc giật mình bay tản ra hai phía.
        for (let i = 0; i < 8; i++) {
          const u = (t * 46 + i * 150) % 640, dir = i % 2 ? 1 : -1;
          strip(ctx, P(bird(dir * (270 + u), 30 + i * 12 - u * 0.36, 0.8 + (i % 3) * 0.15, Math.sin(t * 9 + i * 2))), '#2A2238', 3.5, 0);
        }
      } },
      { d: 0.3, draw(ctx, t) {
        sheet(ctx, rack, '#55532F', 5);
        strip(ctx, rackLegs, '#3A3A26', 4, 2);
        sheet(ctx, panel, '#7C7848', 0);
        sheet(ctx, dials, '#F4EBD6', 2);
        sheet(ctx, knobs, '#D9612E', 0);
        // Kim đồng hồ rung lên.
        ctx.strokeStyle = '#231B30';
        ctx.lineWidth = 2.5;
        dialXs.forEach((x, k) => {
          const a = -Math.PI / 2 + Math.sin(t * (3 + k) + k * 2) * (0.5 + 0.4 * Math.sin(t * 0.7 + k));
          ctx.beginPath();
          ctx.moveTo(x, 236);
          ctx.lineTo(x + Math.cos(a) * 11, 236 + Math.sin(a) * 11);
          ctx.stroke();
        });
        strip(ctx, cable, '#2A2238', 3, 1);
        drawDoll(ctx, 'hold', -392, 306, 0.92, -1, K[1], 3);
        gog(ctx, -392, 306, 0.92, -1);
        drawDoll(ctx, 'reach', -326, 314, 0.98, 1, K[0], 3);
        gog(ctx, -326, 314, 0.98, 1, 2);
        drawDoll(ctx, 'sit', -196, 306, 0.78, 1, K[3], 2);
        gog(ctx, -196 - 3 * 0.78, 306 + 35 * 0.78, 0.78, 1);
        drawJeep(ctx, -196, 332, 1.15, 1, 4);
        drawDoll(ctx, 'lie', 452, 268, 0.72, -1, K[2], 2);
        drawDoll(ctx, 'hold', 232, 320, 0.95, 1, K[0], 3);
        gog(ctx, 232, 320, 0.95, 1);
        hat(ctx, 232, 320, 0.95);
        strip(ctx, tripod, '#3A3A26', 3.5, 2);
        sheet(ctx, camBox, '#2A2238', 3);
      } },
      { d: 0.6, draw(ctx) {
        sheet(ctx, berm, '#A98C60', 6);
        drawDoll(ctx, 'reach', 430, 376, 1.3, -1, K[2], 4);
        gog(ctx, 430, 376, 1.3, -1, 2);
        drawDoll(ctx, 'tell', 512, 372, 1.25, -1, K[1], 4);
        gog(ctx, 512, 372, 1.25, -1);
        drawDoll(ctx, 'hold', 600, 368, 1.3, -1, K[0], 4);
        hat(ctx, 600, 368, 1.3);
        sheet(ctx, binoc, '#231B30', 2);
        sheet(ctx, wall, '#D8CEB8', 6);
        sheet(ctx, wallTop, '#F0E8D4', 0);
        sheet(ctx, wallSlit, '#3A2E48', 0);
        drawDoll(ctx, 'reach', -70, 400, 1.5, 1, K[0], 5);
        gog(ctx, -70, 400, 1.5, 1, 2);
        drawDoll(ctx, 'stand', 30, 404, 1.42, 1, K[3], 5);
        gog(ctx, 30, 404, 1.42, 1);
        hat(ctx, 30, 404, 1.42);
        drawDoll(ctx, 'tell', 128, 400, 1.2, -1, K[1], 5);
        gog(ctx, 128, 400, 1.2, -1);
      } },
      { d: 1.3, draw(ctx) {
        sheet(ctx, front, '#7A6248', 9);
        sheet(ctx, bagsB, '#A08A62', 5);
        sheet(ctx, bagsA, '#B5A078', 5);
        strip(ctx, yuccaStalk, '#6B7350', 6, 3);
        sheet(ctx, yuccaBuds, '#F4EBD6', 3);
        sheet(ctx, yucca, '#55683F', 5);
        at(ctx, 742, 478, 1.7, 1, (k) => {
          strip(ctx, sag, '#4E6A4C', 17, 6 * k);
          strip(ctx, sagRib, '#6B8A5E', 2.5, 0);
        });
        strip(ctx, cableF, '#2A2238', 5, 2);
        grass.forEach((p, i) => sheet(ctx, p, i % 2 ? '#A08A5A' : '#5E4E38', 4));
        sheet(ctx, pebbles, '#E6D8B6', 0);
      } },
    ];
  },
};
