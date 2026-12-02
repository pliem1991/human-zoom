// 400 năm trước — kính viễn vọng: quan sát và toán học trở thành thước đo của tri thức (Sapiens, chương 14).
import { P, sheet, strip, patterned, slits, scallop, star4, circle, ellipse, blob, ridge, cloud, flame, bird, rng, TAU, f } from '../paper.js';
import { drawDoll } from '../critters.js';

const C = { x: 0, y: -60, r: 86 };
const E = { x: -300, y: 112 }; // đầu thị kính

export default {
  id: 'scope',
  when: '400 năm trước',
  title: 'Kính viễn vọng: quan sát và toán học thay cho giáo điều',
  portal: C,
  build() {
    const rnd = rng(1610);

    // Trời đêm: vòng vỏ sò quanh vật kính, dải Ngân Hà, sao.
    const sky = [[640, '#151B45'], [520, '#1B1F4F'], [410, '#242357'], [310, '#2E275E'], [220, '#3A2B63'], [150, '#49306A']]
      .map(([r, c], i) => [P(scallop(C.x, C.y, r, 40 - i * 3, 0.035)), c]);
    const milky = P('M-1300 -340Q-600 -420 0 -350T1300 -360L1300 -235Q600 -195 0 -245T-1300 -225Z');
    const milkyPat = P(slits({ x0: -1300, x1: 1300, y0: -400, y1: -210, dx: 34, dy: 17, len: 5, h: 4, seed: 6 }));
    let st = '';
    const tw = ['', ''];
    for (let i = 0; i < 90; i++) {
      const s = star4(f(rnd() * 2000 - 1000), f(rnd() * 600 - 480), 2.5 + rnd() * 4.5);
      if (i % 4 === 0) tw[(i / 4) % 2] += s; else st += s;
    }
    const stars = P(st), twinkle = tw.map((d) => P(d));
    const earthshine = P(circle(0, 0, 60)), crescent = P('M0 -62A62 62 0 0 0 0 62A36 62 0 0 1 0 -62Z');
    const craters = P(circle(-42, -12, 7) + circle(-45, 24, 5) + circle(-50, 6, 3.5) + circle(-41, -34, 4));
    const jupiter = P(circle(0, 0, 25)), bands = P('M-30 -9h60M-30 4h60M-30 14h60'), spot = P(ellipse(8, 9, 6, 3));
    const saturn = P(circle(0, 0, 13)), ring = P(ellipse(0, 0, 30, 7));
    const hazes = [[-640, 40, 260], [560, 10, 300], [60, 96, 220]].map(([x, y, w]) => P(cloud(x, y, w)));

    // Đồi, bách tán và thành phố.
    const hills = P(ridge({ seed: 3, y: 44, amp: 34, steps: 9 }));
    let cy = '';
    for (let i = 0; i < 16; i++) { const x = -1000 + i * 130 + rnd() * 60; cy += ellipse(f(x), f(36 - rnd() * 20), 9, 34 + rnd() * 16); }
    const cypress = P(cy);
    const town = (seed, y0, hMin, hMax, wide) => {
      const r = rng(seed);
      let wall = '', roof = '', win = '';
      for (let x = -1100; x < 1100;) {
        const w = wide + r() * wide, top = y0 - hMin - r() * (hMax - hMin);
        wall += `M${f(x)} 300V${f(top)}h${f(w)}V300Z`;
        roof += `M${f(x - 8)} ${f(top + 2)}L${f(x + 14)} ${f(top - 20)}L${f(x + w - 14)} ${f(top - 20)}L${f(x + w + 8)} ${f(top + 2)}Z`;
        for (let k = 0; k < 3; k++) if (r() > 0.5) win += `M${f(x + 12 + k * (w - 34) / 2)} ${f(top + 16)}h9v14h-9z`;
        x += w + r() * 10;
      }
      return { wall: P(wall), roof: P(roof), win: P(win || 'M0 0h1v1z') };
    };
    const farTown = town(11, 120, 20, 80, 56), nearTown = town(17, 170, 20, 70, 96);
    const roofPat = P(slits({ y0: 70, y1: 160, dx: 20, dy: 9, len: 12, h: 5, seed: 9 }));
    const drum = P('M368 300V66h124V300Z'), dome = P('M360 70Q364 -14 430 -38Q496 -14 500 70Z');
    const ribs = P('M430 -38V70M398 -16Q386 28 384 70M462 -16Q474 28 476 70');
    const lantern = P('M422 -36v-24h16v24z'), ball = P(circle(430, -66, 6)), drumWin = P(circle(400, 100, 9) + circle(430, 100, 9) + circle(460, 100, 9));
    const tower = P('M268 300V-30h40V300Z'), towerRoof = P('M260 -30L288 -66L316 -30Z'), belfry = P('M280 -18h16v24h-16zM280 30h16v10h-16z');
    const keep = P('M-612 300V8h36V300ZM-620 8h52v-12h-10v8h-11v-8h-10v8h-11v-8h-10z'), keepWin = P('M-600 40h12v18h-12z');
    const chimney = P('M560 120v-50h18v50z');

    // Sân thượng: lan can đá, nền gạch, con mèo.
    const railBack = P('M-1100 180h2200v72h-2200z'), rail = P('M-1100 166h2200v16h-2200z');
    let bal = '';
    for (let x = -1080; x <= 1080; x += 40) bal += ellipse(x, 218, 9, 28);
    const balusters = P(bal);
    const floor = P('M-1100 248h2200v600h-2200z');
    const floorPat = P(slits({ y0: 266, y1: 420, dx: 76, dy: 26, len: 44, h: 5, seed: 2 }));
    const catBody = P(ellipse(0, -18, 14, 19) + circle(-6, -44, 10) + 'M-15 -50l1 -13l8 8zM-4 -53l6 -11l4 12z');
    const catEyes = P(circle(-10, -46, 1.8) + circle(-3, -47, 1.8)), catStripes = P('M4 -30h9M5 -22h10M4 -14h10');

    // Kính viễn vọng: ba đoạn ống lồng, thu nhỏ dần về thị kính.
    const ul = Math.hypot(E.x - C.x, E.y - C.y), ax = (E.x - C.x) / ul, ay = (E.y - C.y) / ul;
    const pt = (s, w) => `${f(C.x + ax * ul * s - ay * w)} ${f(C.y + ay * ul * s + ax * w)}`;
    const seg = (s0, w0, s1, w1) => P(`M${pt(s0, w0)}L${pt(s1, w1)}L${pt(s1, -w1)}L${pt(s0, -w0)}Z`);
    const tube1 = seg(0, 92, 0.5, 60), tube2 = seg(0.46, 50, 0.82, 38), tube3 = seg(0.78, 30, 1, 22), eyecap = seg(0.99, 27, 1.05, 27);
    const bandsT = [seg(0.19, 83, 0.23, 80), seg(0.44, 65, 0.5, 62), seg(0.78, 42, 0.83, 40)];
    const tripod = P('M-125 82L-215 256M-125 82L-125 262M-125 82L-40 256'), yoke = P('M-125 86L-150 26'), tripodHead = P(circle(-125, 82, 11));
    const rimOut = P(scallop(C.x, C.y, 111, 28, 0.03)), rimA = P(circle(C.x, C.y, 106)), rimB = P(circle(C.x, C.y, 97)), rimC = P(circle(C.x, C.y, 90));
    let sd = '';
    for (let i = 0; i < 20; i++) sd += circle(C.x + Math.cos((i / 20) * TAU) * 101.5, C.y + Math.sin((i / 20) * TAU) * 101.5, 2.6);
    const studs = P(sd);
    const robe = P('M-10 -82L10 -82L17 -2L-17 -2Z'), cap = P('M-12 -97Q-2 -116 13 -98Q0 -103 -12 -97Z'), beard = P('M3 -89L11 -87L8 -72Z');
    const robed = (ctx, pose, x, y, s, flip, skin, col, lift, old) => {
      drawDoll(ctx, pose, x, y, s, flip, skin, lift);
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(s * flip, s);
      sheet(ctx, robe, col, 0);
      sheet(ctx, cap, col, 0);
      if (old) sheet(ctx, beard, '#E9EEF2', 0);
      ctx.restore();
    };

    // Bàn làm việc và dụng cụ.
    const glow = P(scallop(0, 0, 36, 14, 0.07)), lampBody = P('M131 170h20v28h-20zM127 170h28l-14 -12z'), lampPane = P('M135 174h12v20h-12z'), lampRing = P('M141 157v8');
    const desk = P('M236 176h272v13h-272z'), deskLegs = P('M252 190V256M492 190V256M252 232H492');
    const armBase = P('M264 176h24l-6 -12h-12z'), armStem = P('M276 164V150'), armRings = P(circle(276, 116, 32) + ellipse(276, 116, 32, 10)), armTilt = P(ellipse(0, 0, 32, 12)), armCore = P(circle(276, 116, 7));
    const inkpot = P('M322 176h16v-13h-16z'), quill = P('M330 164Q352 150 352 122Q336 134 330 164Z');
    const notebook = P('M350 176l7 -9h52l7 9z'), notes = P(circle(372, 171, 2.6) + circle(380, 171, 1) + circle(385, 171, 1) + circle(364, 171, 1) + circle(394, 171, 1) + 'M400 170h8');
    const bookA = P('M434 176h56v-11h-56z'), bookB = P('M439 165h46v-9h-46z'), bookC = P('M444 156h38v-8h-38z');
    const prism = P('M450 148L464 124L478 148Z'), beam = P('M404 118L458 138'), spec = ['M470 138L520 126', 'M470 139L522 137', 'M470 140L520 148'].map(P);
    const penStand = P('M590 256V96h-36M566 256h48'), penString = P('M0 0V108'), penBob = P(circle(0, 114, 11));

    // Tiền cảnh: mái ngói, chậu chanh, ống khói, giàn lá.
    const eave = P(scallop(0, 12385, 12000, 900, 0.001));
    const eavePat = P(slits({ y0: 392, y1: 470, dx: 28, dy: 14, len: 18, h: 8, seed: 5 }));
    const pot = P('M-742 404h104l-14 70h-76z'), potRim = P('M-750 396h120v12h-120z'), trunk = P('M-690 396V330');
    const leaves = [[-690, 300, 50, 4], [-730, 322, 34, 6], [-648, 318, 36, 8]].map(([x, y, r, sd2]) => P(blob(x, y, r, sd2, 9, 0.16)));
    const lemons = P(circle(-708, 300, 6) + circle(-668, 290, 6) + circle(-686, 326, 6) + circle(-736, 326, 5) + circle(-644, 322, 5));
    const stack = P('M640 480V318h92V480Z'), stackCap = P('M630 306h112v16h-112zM652 306v-18h20v18zM700 306v-18h20v18z');
    let vn = '';
    for (const sgn of [-1, 1]) for (let i = 0; i < 17; i++) {
      const dx = rnd() * 290;
      vn += blob(f(sgn * (820 - dx)), f(-462 + rnd() * (210 - dx * 0.6)), 20 + rnd() * 16, 40 + i, 6, 0.3);
    }
    const vines = P(vn), beams = P('M-1100 -330L-520 -500M1100 -330L520 -500');

    return [
      { d: -1, draw(ctx) {
        ctx.fillStyle = '#10153A';
        ctx.fillRect(-1500, -1100, 3000, 2200);
        for (const [p, c] of sky) sheet(ctx, p, c, 6);
        ctx.save();
        ctx.rotate(-0.45);
        patterned(ctx, milky, '#2A2C68', milkyPat, '#8C93CE', 0);
        ctx.restore();
        sheet(ctx, stars, '#E9EEF2', 0);
      } },
      { d: -0.9, fine: true, draw(ctx, t) {
        twinkle.forEach((p, i) => {
          ctx.globalAlpha = 0.55 + 0.45 * Math.sin(t * 1.7 + i * 2.4);
          sheet(ctx, p, '#FFF1B8', 0);
        });
        // Sao băng thỉnh thoảng vụt qua.
        const life = (t * 0.09) % 1;
        if (life < 0.1) {
          ctx.globalAlpha = 1 - life * 10;
          const x = 640 - life * 1800, y = -420 + life * 700;
          strip(ctx, P(`M${f(x)} ${f(y)}l46 -18`), '#FFF1B8', 3, 0);
        }
        ctx.globalAlpha = 1;
        ctx.save();
        ctx.translate(-330, -250);
        ctx.rotate(-0.35);
        sheet(ctx, earthshine, '#2B3270', 0);
        sheet(ctx, crescent, '#E9EEF2', 5);
        sheet(ctx, craters, '#BFC9D6', 0);
        ctx.restore();
        // Sao Mộc và bốn vệ tinh dao động quanh nó.
        ctx.save();
        ctx.translate(340, -262);
        ctx.rotate(-0.2);
        const moons = [[46, 1.1, 0], [64, 0.7, 2], [88, 0.45, 4], [116, 0.28, 1]].map(([r, w, ph]) => [Math.sin(t * w + ph) * r, Math.cos(t * w + ph)]);
        const dot = (m) => { ctx.beginPath(); ctx.arc(m[0], 0, 4, 0, TAU); ctx.fillStyle = '#E9EEF2'; ctx.fill(); };
        moons.filter((m) => m[1] < 0).forEach(dot);
        sheet(ctx, jupiter, '#EBC98A', 4);
        ctx.save();
        ctx.clip(jupiter);
        strip(ctx, bands, '#C98B55', 5, 0);
        sheet(ctx, spot, '#B5543A', 0);
        ctx.restore();
        moons.filter((m) => m[1] >= 0).forEach(dot);
        ctx.restore();
        ctx.save();
        ctx.translate(560, -96);
        ctx.rotate(-0.4);
        sheet(ctx, saturn, '#E3C58C', 3);
        strip(ctx, ring, '#F1DDB0', 3, 0);
        ctx.restore();
      } },
      { d: -0.6, draw(ctx, t) {
        hazes.forEach((p, i) => {
          ctx.save();
          ctx.translate(Math.sin(t * 0.05 + i * 2) * 40, 0);
          sheet(ctx, p, '#2C2A5C', 4);
          ctx.restore();
        });
        sheet(ctx, cypress, '#161A40', 3);
        sheet(ctx, hills, '#1C2049', 5);
      } },
      { d: -0.4, draw(ctx, t) {
        sheet(ctx, keep, '#4A3A5E', 4);
        sheet(ctx, tower, '#5A456A', 5);
        sheet(ctx, towerRoof, '#A84F38', 3);
        sheet(ctx, drum, '#6A5578', 5);
        sheet(ctx, dome, '#B5543A', 5);
        strip(ctx, ribs, '#E8D9C4', 3, 0);
        sheet(ctx, lantern, '#E8D9C4', 2);
        sheet(ctx, ball, '#E0A93A', 2);
        sheet(ctx, farTown.wall, '#40305A', 4);
        sheet(ctx, farTown.roof, '#8C4338', 2);
        sheet(ctx, belfry, '#231A38', 0);
        sheet(ctx, drumWin, '#231A38', 0);
        ctx.globalAlpha = 0.8 + 0.2 * Math.sin(t * 0.9);
        sheet(ctx, farTown.win, '#F2B646', 0);
        sheet(ctx, keepWin, '#F2B646', 0);
        ctx.globalAlpha = 1;
      } },
      { d: -0.3, fine: true, draw(ctx, t) {
        // Dơi lượn quanh tháp chuông.
        for (let i = 0; i < 4; i++) {
          const a = t * 0.8 + (i * TAU) / 4;
          strip(ctx, P(bird(288 + Math.cos(a) * (50 + i * 9), -70 + Math.sin(a * 1.3) * 22, 0.5, Math.sin(t * 11 + i))), '#0C0F2A', 3.5, 0);
        }
      } },
      { d: -0.2, draw(ctx, t) {
        for (let i = 0; i < 4; i++) {
          const life = (t * 0.07 + i / 4) % 1;
          ctx.globalAlpha = Math.min(1, (1 - life) * 2);
          ctx.beginPath();
          ctx.arc(569 + life * 70 + Math.sin(t * 0.4 + i * 2) * 6, 64 - life * 120, 8 + life * 22, 0, TAU);
          ctx.fillStyle = '#4A4470';
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        sheet(ctx, chimney, '#5A3F5C', 3);
        sheet(ctx, nearTown.wall, '#5A3F5C', 5);
        patterned(ctx, nearTown.roof, '#B5543A', roofPat, '#C96B45', 4);
        sheet(ctx, nearTown.win, '#F2B646', 0);
      } },
      { d: 0, draw(ctx, t) {
        sheet(ctx, railBack, '#261D40', 0);
        sheet(ctx, balusters, '#67577E', 3);
        sheet(ctx, rail, '#7E6E94', 5);
        patterned(ctx, floor, '#4A3B5E', floorPat, '#57476C', 6);
        ctx.save();
        ctx.translate(26, 266);
        strip(ctx, P(`M12 -4Q36 -4 ${f(30 + Math.sin(t * 1.6) * 9)} -30`), '#D98A3A', 6, 2);
        sheet(ctx, catBody, '#D98A3A', 3);
        strip(ctx, catStripes, '#A85F22', 2.5, 0);
        sheet(ctx, catEyes, '#1A1426', 0);
        ctx.restore();
      } },
      { d: 0, draw(ctx) {
        strip(ctx, tripod, '#8A5A1C', 9, 4);
        strip(ctx, yoke, '#C9922E', 12, 3);
        sheet(ctx, tripodHead, '#E8B94A', 3);
        sheet(ctx, eyecap, '#3A2416', 3);
        sheet(ctx, tube3, '#E8B94A', 4);
        sheet(ctx, tube2, '#C9922E', 5);
        sheet(ctx, bandsT[2], '#8A5A1C', 0);
        sheet(ctx, tube1, '#7A2E3A', 7);
        sheet(ctx, bandsT[0], '#E0A93A', 0);
        sheet(ctx, bandsT[1], '#E0A93A', 2);
        robed(ctx, 'hold', -344, 254, 1.6, 1, '#D9A56A', '#3E2B6B', 5, true);
        sheet(ctx, rimOut, '#7A4F18', 9);
        sheet(ctx, rimA, '#D9A23A', 0);
        sheet(ctx, rimB, '#F1C766', 0);
        sheet(ctx, studs, '#8A5A1C', 0);
        sheet(ctx, rimC, '#4A2E14', 0);
      } },
      { d: 0.3, draw(ctx, t) {
        const fl = Math.sin(t * 7) * Math.sin(t * 2.3);
        ctx.save();
        ctx.translate(141, 184);
        ctx.scale(1 + fl * 0.05, 1 + fl * 0.05);
        sheet(ctx, glow, '#C9822E', 0);
        ctx.restore();
        robed(ctx, 'hold', 170, 256, 1.3, -1, '#C9925E', '#8C3B3B', 4, false);
        strip(ctx, lampRing, '#3A2416', 3, 0);
        sheet(ctx, lampBody, '#3A2416', 3);
        sheet(ctx, lampPane, '#F2B646', 0);
        sheet(ctx, P(flame(141, 192, 7, 13 + fl * 3, fl * 2)), '#FFF1B8', 0);
        for (let i = 0; i < 3; i++) {
          const a = t * (1.6 + i * 0.5) + i * 2;
          ctx.beginPath();
          ctx.arc(141 + Math.cos(a) * (38 + i * 5), 182 + Math.sin(a * 1.4) * 22, 2.5, 0, TAU);
          ctx.fillStyle = '#F1DDB0';
          ctx.fill();
        }
        strip(ctx, deskLegs, '#4A2A1E', 9, 3);
        sheet(ctx, desk, '#7A4A2E', 5);
        sheet(ctx, armBase, '#8A5A1C', 2);
        strip(ctx, armStem, '#8A5A1C', 5, 2);
        strip(ctx, armRings, '#E0A93A', 3, 2);
        ctx.save();
        ctx.translate(276, 116);
        ctx.rotate(0.4);
        strip(ctx, armTilt, '#C9922E', 3, 0);
        strip(ctx, P(ellipse(0, 0, 32, f(4 + Math.abs(Math.sin(t * 0.5)) * 26))), '#F1C766', 2.5, 0);
        ctx.restore();
        sheet(ctx, armCore, '#F2B646', 0);
        sheet(ctx, inkpot, '#231A38', 2);
        sheet(ctx, quill, '#E9EEF2', 2);
        sheet(ctx, notebook, '#EFE6D0', 2);
        sheet(ctx, notes, '#4A2A1E', 0);
        sheet(ctx, bookA, '#8C3B3B', 2);
        sheet(ctx, bookB, '#3E6E7A', 2);
        sheet(ctx, bookC, '#C9922E', 2);
        strip(ctx, beam, '#FFF1B8', 2.5, 0);
        sheet(ctx, prism, '#BFE3E8', 3);
        spec.forEach((p, i) => strip(ctx, p, ['#D9523E', '#F2B646', '#4FA6A0'][i], 3, 0));
        strip(ctx, penStand, '#8A5A1C', 6, 3);
        ctx.save();
        ctx.translate(556, 98);
        ctx.rotate(Math.sin(t * 2.2) * 0.32);
        strip(ctx, penString, '#E8D9C4', 1.5, 0);
        sheet(ctx, penBob, '#E0A93A', 3);
        ctx.restore();
      } },
      { d: 1.3, draw(ctx) {
        patterned(ctx, eave, '#8C3F2E', eavePat, '#A85038', 9);
        sheet(ctx, stack, '#6E3440', 8);
        sheet(ctx, stackCap, '#8C4550', 5);
        strip(ctx, trunk, '#3A2416', 9, 4);
        leaves.forEach((p, i) => sheet(ctx, p, i ? '#1F4A44' : '#17393A', 6));
        sheet(ctx, lemons, '#F2C94A', 2);
        sheet(ctx, pot, '#B5543A', 7);
        sheet(ctx, potRim, '#C96B45', 4);
      } },
      { d: 1.55, draw(ctx) {
        strip(ctx, beams, '#2A1A22', 16, 8);
        sheet(ctx, vines, '#14302F', 8);
      } },
    ];
  },
};
