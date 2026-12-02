// 30.000 năm trước — Cách mạng Nhận thức: nghệ thuật, huyền thoại và tượng người sư tử (Sapiens, chương 2).
import { P, sheet, strip, circle, ellipse, ridge, blob, rays, flame, bird, rng, TAU } from '../paper.js';
import { drawBeast, drawDoll } from '../critters.js';

const C = { x: 150, y: -60, r: 75 };
const WALL = '#96644A';

// Thợ săn que: đầu tròn + các nét.
function hunter(x, y, s, lean) {
  return {
    head: P(circle(x + lean * 6, y - 62 * s, 8 * s)),
    body: P(`M${x + lean * 4} ${y - 52 * s}L${x} ${y - 22 * s}L${x - 12 * s} ${y}M${x} ${y - 22 * s}L${x + 14 * s} ${y}M${x + lean * 3} ${y - 44 * s}L${x + lean * 24 * s} ${y - 54 * s}`),
    spear: P(`M${x - lean * 30 * s} ${y - 40 * s}L${x + lean * 52 * s} ${y - 66 * s}`),
    s,
  };
}

function hand(x, y, s, rot) {
  const c = Math.cos(rot), n = Math.sin(rot);
  const pt = (px, py) => `${Math.round(x + (px * c - py * n) * s)} ${Math.round(y + (px * n + py * c) * s)}`;
  return {
    palm: P(blob(x, y, 20 * s, Math.abs(Math.round(x + y)) + 1, 7, 0.08)),
    fingers: P(`M${pt(-14, -10)}L${pt(-26, -44)}M${pt(-5, -16)}L${pt(-9, -56)}M${pt(5, -16)}L${pt(7, -58)}M${pt(14, -10)}L${pt(22, -48)}M${pt(18, 4)}L${pt(42, -10)}`),
    splat: P(blob(x, y - 14 * s, 58 * s, Math.abs(Math.round(x - y)) + 3, 10, 0.2)),
    s,
  };
}

function spiral(x, y, r, turns) {
  let d = `M${x} ${y}`;
  for (let i = 1; i <= turns * 14; i++) {
    const a = (i / 14) * TAU, rr = (r * i) / (turns * 14);
    d += `L${Math.round(x + Math.cos(a) * rr)} ${Math.round(y + Math.sin(a) * rr)}`;
  }
  return d;
}

export default {
  id: 'cave',
  when: '30.000 năm trước',
  title: 'Cách mạng Nhận thức: con người kể chuyện, vẽ tranh và tin vào điều tưởng tượng',
  portal: C,
  build() {
    const rnd = rng(31);
    const wall = [[830, '#6C4433', 3], [660, '#80533B', 5], [500, WALL, 7], [350, '#AB7754', 9]].map(([r, c, sd]) => [P(blob(40, -20, r, sd, 11, 0.1)), c]);
    const bands = P('M-1100 -250Q-600 -300 -100 -262T1100 -280M-1100 40Q-500 0 0 36T1100 10M-1100 260Q-400 230 200 262T1100 240');
    let cr = '';
    for (let i = 0; i < 11; i++) {
      const x = rnd() * 1500 - 750, y = rnd() * 760 - 380;
      cr += `M${Math.round(x)} ${Math.round(y)}l${Math.round(rnd() * 60 - 30)} ${Math.round(30 + rnd() * 40)}l${Math.round(rnd() * 50 - 25)} ${Math.round(20 + rnd() * 40)}`;
    }
    const cracks = P(cr);
    let dr = '';
    for (let i = 0; i < 14; i++) { const x = Math.round(rnd() * 1500 - 750); dr += `M${x} -460v${Math.round(60 + rnd() * 150)}`; }
    const drips = P(dr);

    // Tranh trên vách (lift = 0: vẽ thẳng lên đá).
    const sunRays = P(rays(C.x, C.y, 92, 142, 14, 0.42, 0.2));
    const sunRing = P(circle(C.x, C.y, 86));
    let sd2 = '';
    for (let i = 0; i < 22; i++) sd2 += circle(C.x + Math.cos((i / 22) * TAU) * 164, C.y + Math.sin((i / 22) * TAU) * 164, 5);
    const sunDots = P(sd2);
    const hunters = [hunter(400, 170, 1.5, -1), hunter(500, 205, 1.3, -1), hunter(585, 150, 1.4, -1), hunter(455, 300, 1.2, -1), hunter(-560, 300, 1.2, 1)];
    const stencils = [hand(-540, -250, 1.2, -0.3), hand(-420, -300, 1.0, 0.2), hand(470, -280, 1.1, 0.3), hand(600, -220, 0.9, -0.2)];
    const prints = [hand(-650, -120, 0.9, 0.5), hand(-690, 10, 0.8, -0.2), hand(700, -90, 0.85, 0.1), hand(-325, 250, 0.7, 0.2)];
    let dd = '';
    for (let i = 0; i < 11; i++) dd += circle(-90 + i * 26, 250 + Math.sin(i * 0.7) * 10, 6);
    for (let i = 0; i < 7; i++) dd += circle(250 + i * 24, -236 - Math.sin(i * 0.9) * 12, 5);
    for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) dd += circle(600 + i * 18, 20 + j * 18, 4.5);
    const dots = P(dd);
    const signs = P(spiral(-250, 320, 44, 3) + 'M-700 180l24 -30l24 30l24 -30l24 30M640 300v70M680 300v70M640 312h40M640 334h40M640 356h40');

    // Người và đồ nghề.
    const scaffold = P('M604 430L626 70M694 430L672 70M608 370h84M612 310h76M616 250h68M620 190h60M623 130h52');
    const slab = P(ellipse(-150, 392, 150, 26));
    const bowls = [[-230, 378, '#A3301C'], [-170, 372, '#E0B062'], [-110, 380, '#2B1A14']].map(([x, y, c]) => [P(`M${x - 22} ${y}a22 16 0 0 0 44 0Z`), P(ellipse(x, y, 22, 6)), c]);
    const brushes = P('M-60 384l40 -18M-66 376l34 -22');
    const lamp = P('M36 392a30 14 0 0 0 60 0Z');
    const lampFlame = P(flame(0, 0, 16, 34, 2));
    const pedestal = P(blob(250, 396, 42, 17, 7, 0.14));
    const lionEars = P('M240 300l4 -12l8 8zM262 296l8 -10l4 12z');
    const torch = P('M-486 122L-466 56');
    const torchFlame = P(flame(0, 0, 44, 96, 8));
    const torchCore = P(flame(0, 0, 24, 54, 4));
    const torchGlow = [P(circle(-460, 20, 190)), P(circle(-460, 20, 120))];
    const lampGlow = P(circle(66, 370, 80));

    // Khung hang phía trước.
    const r2 = rng(8);
    const spikes = (y, lenMin, lenVar, step, half) => {
      let st = `M-1100 -700L1100 -700L1100 ${y - 10}`;
      for (let x = 1000; x >= -1000; x -= step) {
        const len = lenMin + r2() * lenVar;
        st += `L${x + half} ${Math.round(y - r2() * 20)}L${x} ${Math.round(y + len)}L${x - half} ${Math.round(y - 5 - r2() * 20)}`;
      }
      return st + `L-1100 ${y - 10}Z`;
    };
    const stalBack = P(spikes(-392, 30, 70, 90, 30));
    const stalactites = P(spikes(-360, 40, 110, 125, 40));
    const floor = P(ridge({ seed: 52, y: 372, amp: 34, steps: 9 }));
    let sg = '';
    for (const [x, hh, w] of [[-760, 150, 44], [-690, 90, 30], [480, 120, 40], [760, 170, 50], [700, 80, 28]]) sg += `M${x - w} 400L${x} ${400 - hh}L${x + w} 400Z`;
    const stalagmites = P(sg);
    const puddle = P(ellipse(380, 384, 46, 9));
    const hangBats = P(flame(-300, -300, 18, -44) + flame(-268, -306, 16, -40) + flame(540, -300, 18, -46));
    const sideL = P(blob(-930, 60, 300, 61, 9, 0.16));
    const sideR = P(blob(940, 80, 280, 67, 9, 0.16));
    const floor2 = P(ridge({ seed: 71, y: 442, amp: 26, steps: 6 }));

    const OCHRE = ['#D9A23F', '#2B1A14', '#B5832E'];
    const DARK = ['#3A2218', '#3A2218', '#2B1A14'];
    const RED = ['#8E2F1C', '#F1DDBE', '#6E2415'];

    return [
      { d: -1, draw(ctx) {
        ctx.fillStyle = '#573526';
        ctx.fillRect(-1500, -1100, 3000, 2200);
        for (const [p, c] of wall) sheet(ctx, p, c, 8);
        strip(ctx, bands, '#8A5A40', 10, 0);
        strip(ctx, cracks, '#7A4E38', 4, 0);
        strip(ctx, drips, '#B98B63', 5, 0);
      } },
      { d: 0, draw(ctx) {
        sheet(ctx, sunRays, '#A3301C', 0);
        sheet(ctx, sunDots, '#F1DDBE', 0);
        sheet(ctx, sunRing, '#E0B062', 0);
        drawBeast(ctx, 'bison', -300, -60, 2.0, 1, DARK, 0);
        drawBeast(ctx, 'mammoth', -560, 150, 1.25, 1, RED, 0);
      } },
      { d: 0, fine: true, draw(ctx) {
        drawBeast(ctx, 'horse', -190, -250, 0.9, -1, OCHRE, 0);
        drawBeast(ctx, 'horse', -66, -276, 0.78, -1, OCHRE, 0);
        drawBeast(ctx, 'horse', 52, -262, 0.84, -1, OCHRE, 0);
        drawBeast(ctx, 'deer', 420, -130, 1.0, 1, DARK, 0);
        drawBeast(ctx, 'deer', 530, -112, 0.78, 1, RED, 0);
        drawBeast(ctx, 'bison', -120, 150, 1.15, 1, RED, 0);
        drawBeast(ctx, 'bison', 300, 200, 0.9, -1, DARK, 0);
        for (const hn of hunters) {
          strip(ctx, hn.spear, '#5E2B18', 3 * hn.s, 0);
          strip(ctx, hn.body, '#2B1A14', 6 * hn.s, 0);
          sheet(ctx, hn.head, '#2B1A14', 0);
        }
        // Bàn tay âm bản: phun màu quanh bàn tay áp lên đá.
        stencils.forEach((hd, i) => {
          sheet(ctx, hd.splat, i % 2 ? '#C0573A' : '#F1DDBE', 0);
          sheet(ctx, hd.palm, WALL, 0);
          strip(ctx, hd.fingers, WALL, 9 * hd.s, 0);
        });
        prints.forEach((hd, i) => {
          const col = i % 2 ? '#A3301C' : '#F1DDBE';
          sheet(ctx, hd.palm, col, 0);
          strip(ctx, hd.fingers, col, 9 * hd.s, 0);
        });
        sheet(ctx, dots, '#A3301C', 0);
        strip(ctx, signs, '#2B1A14', 5, 0);
      } },
      { d: 0.3, fine: true, draw(ctx, t) {
        strip(ctx, scaffold, '#5B3A22', 9, 4);
        drawDoll(ctx, 'reach', 648, 250, 1.7, -1, '#3A2218', 4);
        ctx.globalAlpha = 0.14 + 0.04 * Math.sin(t * 11);
        sheet(ctx, lampGlow, '#FFD36B', 0);
        ctx.globalAlpha = 1;
        sheet(ctx, slab, '#5E4234', 5);
        for (const [bowl, top, c] of bowls) { sheet(ctx, bowl, '#C9A27A', 3); sheet(ctx, top, c, 0); }
        strip(ctx, brushes, '#3A2218', 4, 2);
        sheet(ctx, lamp, '#8E8076', 3);
        ctx.save();
        ctx.translate(66, 388);
        ctx.scale(1, 1 + 0.18 * Math.sin(t * 9));
        sheet(ctx, lampFlame, '#FFD36B', 0);
        ctx.restore();
        // Tượng người sư tử bằng ngà, đặt trên bệ đá.
        sheet(ctx, pedestal, '#5E4234', 5);
        drawDoll(ctx, 'stand', 252, 366, 0.66, 1, '#F1DDBE', 3);
        sheet(ctx, lionEars, '#F1DDBE', 0);
      } },
      { d: 0.5, draw(ctx, t) {
        ctx.globalAlpha = 0.1 + 0.03 * Math.sin(t * 9);
        sheet(ctx, torchGlow[0], '#FFD36B', 0);
        ctx.globalAlpha = 0.14 + 0.04 * Math.sin(t * 7);
        sheet(ctx, torchGlow[1], '#FFD36B', 0);
        ctx.globalAlpha = 1;
        drawDoll(ctx, 'reach', -392, 432, 1.6, 1, '#3A2218', 5);
        drawDoll(ctx, 'reach', -590, 470, 3.3, 1, '#2A1810', 7);
        strip(ctx, torch, '#6B4226', 12, 3);
        ctx.save();
        ctx.translate(-464, 50);
        ctx.scale(1 + 0.06 * Math.sin(t * 6), 1 + 0.14 * Math.sin(t * 8.3));
        sheet(ctx, torchFlame, '#F28A30', 4);
        sheet(ctx, torchCore, '#FFD36B', 0);
        ctx.restore();
      } },
      { d: 1, draw(ctx, t) {
        sheet(ctx, stalBack, '#4A2E22', 6);
        sheet(ctx, stalactites, '#33201A', 10);
        sheet(ctx, hangBats, '#1E120E', 3);
        sheet(ctx, stalagmites, '#3D261D', 6);
        sheet(ctx, floor, '#33201A', 10);
        sheet(ctx, puddle, '#6E8E9A', 0);
        // Giọt nước rơi và gợn sóng trên vũng.
        const life = (t * 0.5) % 1;
        if (life < 0.6) {
          ctx.fillStyle = '#BFE0E6';
          ctx.beginPath();
          ctx.arc(380, -250 + (life / 0.6) ** 2 * 630, 5, 0, TAU);
          ctx.fill();
        } else {
          const k = (life - 0.6) / 0.4;
          ctx.globalAlpha = 1 - k;
          ctx.strokeStyle = '#BFE0E6';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.ellipse(380, 384, 10 + k * 34, 2 + k * 6, 0, 0, TAU);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      } },
      { d: 1.2, fine: true, draw(ctx, t) {
        for (let i = 0; i < 3; i++) {
          const a = t * 0.7 + i * 2.1;
          strip(ctx, P(bird(520 + Math.cos(a) * 170 + i * 30, -210 + Math.sin(a * 1.6) * 46, 1.1, Math.sin(t * 11 + i))), '#1E120E', 7, 0);
        }
      } },
      { d: 1.6, draw(ctx) {
        sheet(ctx, sideL, '#1E120E', 12);
        sheet(ctx, sideR, '#1E120E', 12);
        sheet(ctx, floor2, '#1E120E', 12);
      } },
    ];
  },
};
