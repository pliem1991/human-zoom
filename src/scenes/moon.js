// Năm 1969 — con người đặt chân lên Mặt Trăng (Sapiens, chương 14 & 20).
import { P, sheet, strip, patterned, slits, scallop, star4, circle, ellipse, blob, ridge, rng, TAU } from '../paper.js';
import { drawDoll } from '../critters.js';

const C = { x: 0, y: -70, r: 92 };
const E = { x: 310, y: -278, r: 50 };
const rect = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}Z`;
const rr = (x, y, w, h, r) => `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}Z`;

// Gom nhiều hố thiên thạch thành ba tờ giấy: vành sáng, lòng tối, đáy.
function craters(list) {
  let rim = '', pit = '', floor = '';
  for (const [x, y, rx, ry] of list) {
    rim += ellipse(x, y, rx, ry);
    pit += ellipse(x, y + ry * 0.14, rx * 0.86, ry * 0.74);
    floor += ellipse(x + rx * 0.12, y + ry * 0.36, rx * 0.56, ry * 0.36);
  }
  return [P(rim), P(pit), P(floor)];
}

export default {
  id: 'moon',
  when: 'Năm 1969',
  title: 'Rời khỏi hành tinh: bước chân trên Mặt Trăng',
  portal: C,
  build() {
    const rnd = rng(1969);

    // Trời đen, sao và Trái Đất.
    let sa = '', sb = '', sc = '';
    for (let i = 0; i < 110; i++) {
      const x = rnd() * 2100 - 1050, y = -450 + rnd() * 470;
      if (Math.hypot(x - E.x, y - E.y) < 90) continue;
      const c = circle(x, y, 1.2 + rnd() * 2.2);
      if (i % 2) sa += c; else sb += c;
    }
    for (const [x, y, r] of [[-640, -360, 11], [-250, -402, 8], [150, -380, 9], [700, -120, 10], [-730, -150, 7], [580, -330, 6]]) sc += star4(x, y, r);
    const starsA = P(sa), starsB = P(sb), starsC = P(sc);
    const haloA = P(scallop(E.x, E.y, 124, 26, 0.04)), haloB = P(scallop(E.x, E.y, 86, 20, 0.04));
    const earth = P(circle(E.x, E.y, E.r));
    let band = '';
    for (let k = -2; k <= 2; k++) {
      const x = E.x + k * 100;
      band += `M${x - 40} ${E.y - 24}q24 -12 50 0M${x - 10} ${E.y + 2}q26 10 54 -2M${x - 46} ${E.y + 24}q20 -8 44 2`;
    }
    const bands = P(band);
    const land = P(blob(E.x - 14, E.y - 6, 20, 5, 7, 0.3) + blob(E.x + 16, E.y + 20, 12, 8, 6, 0.3));
    const night = P(circle(E.x + 36, E.y + 24, E.r + 2));

    // Địa hình.
    const far = P(ridge({ seed: 3, y: 34, amp: 16, steps: 9 }));
    const farHills = P(blob(-640, 40, 90, 4, 8, 0.2) + blob(600, 46, 120, 6, 8, 0.2) + blob(160, 52, 60, 9, 7, 0.2));
    const mid = P(ridge({ seed: 11, y: 84, amp: 8, steps: 8 }));
    const midCr = craters([[-640, 122, 70, 12], [150, 108, 46, 8], [300, 150, 86, 15], [690, 132, 60, 11], [-150, 150, 40, 7], [560, 100, 30, 5]]);
    const near = P(ridge({ seed: 23, y: 228, amp: 8, steps: 7 }));
    const nearPat = P(slits({ y0: 240, y1: 440, dx: 58, dy: 28, len: 22, h: 6, seed: 4 }));
    const nearCr = craters([[-560, 300, 120, 24], [520, 290, 90, 18], [330, 372, 60, 13], [-330, 262, 44, 9]]);
    let bp = '';
    for (let i = 0; i < 9; i++) bp += ellipse(-352 + i * 10, 160 + i * 9 + (i % 2 ? 4 : -4), 4.5, 2.4);
    const printsFar = P(bp);
    bp = '';
    for (let i = 0; i < 9; i++) {
      const x = -330 + i * 13 - (i % 2 ? 16 : 0), y = 250 + i * 22;
      bp += rr(x, y, 20, 11, 5) + rr(x + 23, y + 1, 9, 10, 4);
    }
    for (let i = 0; i < 5; i++) {
      const x = 300 + i * 42, y = 330 - i * 16 + (i % 2 ? 12 : 0);
      bp += rr(x, y, 20, 11, 5) + rr(x + 23, y - 1, 9, 10, 4);
    }
    const prints = P(bp);
    const rocksFar = [[-200, 120, 12], [90, 150, 9], [420, 118, 14], [640, 170, 11], [-520, 150, 10], [230, 206, 13]].map(([x, y, r], i) => P(blob(x, y, r, 40 + i, 7, 0.2)));

    // Tàu đổ bộ (toạ độ riêng, chân chạm đất tại y = 0).
    const L = {
      legs: P('M-52 -92L-118 -10M52 -92L118 -10M-52 -62L-100 -34M52 -62L100 -34M0 -66V-6'),
      ladder: P('M-9 -64V-12M9 -64V-12M-9 -56h18M-9 -45h18M-9 -34h18M-9 -23h18'),
      pads: P(ellipse(-120, -5, 20, 6) + ellipse(120, -5, 20, 6) + ellipse(0, -3, 18, 6)),
      bell: P('M-16 -70L-30 -36H30L16 -70Z'),
      desc: P('M-64 -66L-76 -98L-56 -124H56L76 -98L64 -66Z'),
      foil: P(slits({ x0: -80, x1: 80, y0: -120, y1: -66, dx: 22, dy: 13, len: 13, h: 4, seed: 7 })),
      asc: P('M-46 -124L-58 -168L-34 -214H30L60 -182L50 -124Z'),
      face: P('M-58 -168L-34 -214H-8L-20 -168L-14 -124H-46Z'),
      win: P('M6 -202H32L44 -174H12ZM-44 -170L-30 -196H-18L-26 -170Z'),
      hatch: P(rr(-10, -160, 26, 30, 5)),
      bits: P('M-58 -168h-16M-74 -176v16M60 -182h14M74 -190v16M30 -214L52 -244M-20 -214V-250'),
      dish: P(circle(58, -254, 18)),
      dishIn: P(circle(60, -256, 9)),
      shadow: P(ellipse(150, 4, 150, 9)),
    };
    const pole = P('M-226 156V26M-226 30H-170');
    const pennant = P('M-224 32H-170L-188 46L-170 60H-224Z');

    // Phi hành gia thứ hai và máy đo.
    const pk = P('M-11 -82V-50'), helm = P(circle(0, 0, 13.5)), vis = P(ellipse(4.5, 0.5, 7.5, 8.5));
    const astro = (ctx, pose, x, y, s, flip, hx = 0) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(s * flip, s);
      strip(ctx, pk, '#A9A59D', 19, 3 / s);
      ctx.restore();
      drawDoll(ctx, pose, x, y, s, flip, '#F1EDE4', 3);
      ctx.save();
      ctx.translate(x + hx * s * flip, y - 93 * s);
      ctx.scale(s * flip, s);
      sheet(ctx, helm, '#FBF8F1', 2 / s);
      sheet(ctx, vis, '#E0A93A', 0);
      ctx.restore();
    };
    const instBox = P(rr(520, 176, 50, 22, 4));
    const instPanels = P('M470 170L514 162V186L470 194ZM576 162L620 170V194L576 186Z');
    const instGrid = P('M481 168V192M492 166V190M503 164V188M587 164V188M598 166V190M609 168V192');
    const instMast = P('M545 176V132M545 136L566 124M532 198L524 210M558 198L566 210');
    const instShadow = P(ellipse(600, 212, 80, 6) + ellipse(470, 196, 46, 5));

    // Phi hành gia chính: kính che mặt vàng là cổng.
    const pack = P(rr(-168, -160, 336, 340, 32));
    const aerial = P('M150 -158L176 -262');
    const hoses = [P('M-58 156Q-136 120 -132 40'), P('M58 156Q136 120 132 40')];
    const torso = P('M-205 560L-212 200Q-212 96 -120 78H120Q212 96 212 200L205 560Z');
    const quilt = P(slits({ x0: -220, x1: 220, y0: 100, y1: 460, dx: 46, dy: 30, len: 26, h: 5, seed: 2 }));
    const arms = P('M-196 152Q-266 240 -252 372M196 152Q266 240 252 372');
    const stripes = P('M-264 236L-200 268M264 236L200 268');
    const cuffs = P('M-286 338L-220 348M286 338L220 348');
    const gloves = P(blob(-250, 396, 44, 3, 8, 0.1) + blob(250, 396, 44, 5, 8, 0.1));
    const fingers = P('M-272 420V440M-254 426V448M-236 422V442M272 420V440M254 426V448M236 422V442');
    const chest = P(rr(-80, 150, 160, 114, 14));
    const chestIn = P(rr(-66, 214, 132, 38, 8));
    const slots = P('M-50 226H50M-50 240H50');
    const knobs = [[P(circle(-46, 184, 14)), '#E2532F'], [P(circle(0, 184, 14)), '#3F7FC8'], [P(circle(46, 184, 14)), '#E0A93A']];
    const patch = P(scallop(-150, 150, 22, 12, 0.08));
    const patchIn = P(star4(-150, 150, 14));
    const collar = P(ellipse(0, 60, 124, 32));
    const collarIn = P(ellipse(0, 56, 108, 22));
    const ears = P(circle(-126, -62, 22) + circle(126, -62, 22));
    const helmet = P(circle(C.x, C.y, 130));
    const ring = P(scallop(C.x, C.y, 111, 30, 0.03));
    const rim = P(circle(C.x, C.y, 99));

    // Máy quay truyền hình và tiền cảnh.
    const tripod = P('M610 300L570 420M610 300L640 424M610 300L676 404');
    const camBody = P(rr(-40, -26, 80, 44, 8));
    const camLens = P(rect(-66, -18, 28, 26) + rect(-78, -22, 14, 34));
    const camTop = P(rect(-10, -40, 34, 14) + circle(24, 0, 6));
    const camCable = P('M640 318Q700 420 560 452Q420 480 380 520');
    const front = P(ridge({ seed: 41, y: 428, amp: 16, steps: 6 }));
    const boulders = [[-720, 404, 86, 2], [-600, 446, 46, 4], [748, 440, 70, 6], [-420, 462, 30, 8], [470, 468, 34, 10]].map(([x, y, r, sd]) => [P(blob(x, y, r, sd, 8, 0.16)), P(blob(x - r * 0.16, y - r * 0.24, r * 0.56, sd + 1, 7, 0.16))]);
    const frontCr = craters([[130, 452, 150, 20]]);
    let pb = '';
    for (let i = 0; i < 26; i++) pb += circle(rnd() * 1560 - 780, 430 + rnd() * 26, 2 + rnd() * 3.5);
    const pebbles = P(pb);

    const drawCr = (ctx, cr, a, b, c) => {
      sheet(ctx, cr[0], a, 0);
      sheet(ctx, cr[1], b, 0);
      sheet(ctx, cr[2], c, 0);
    };

    return [
      { d: -1, draw(ctx, t) {
        ctx.fillStyle = '#040406';
        ctx.fillRect(-1500, -1100, 3000, 2200);
        sheet(ctx, haloA, '#0B0C15', 0);
        sheet(ctx, haloB, '#121423', 0);
        ctx.globalAlpha = 0.65 + 0.35 * Math.sin(t * 1.1);
        sheet(ctx, starsA, '#F3EFE6', 0);
        ctx.globalAlpha = 0.65 + 0.35 * Math.sin(t * 0.8 + 2);
        sheet(ctx, starsB, '#CFCBC1', 0);
        ctx.globalAlpha = 1;
        sheet(ctx, starsC, '#FFFFFF', 0);
        // Trái Đất: mây trôi chậm, một phần chìm trong bóng đêm.
        sheet(ctx, earth, '#3F7FC8', 0);
        ctx.save();
        ctx.clip(earth);
        sheet(ctx, land, '#5FA88A', 0);
        ctx.translate((t * 2.5) % 100, 0);
        strip(ctx, bands, '#F6F4EE', 7, 0);
        ctx.restore();
        ctx.save();
        ctx.clip(earth);
        sheet(ctx, night, '#0A1026', 0);
        ctx.restore();
      } },
      { d: -0.6, draw(ctx) {
        sheet(ctx, farHills, '#7B7874', 4);
        sheet(ctx, far, '#8F8B86', 5);
      } },
      { d: -0.45, draw(ctx, t) {
        sheet(ctx, mid, '#A8A49D', 6);
        drawCr(ctx, midCr, '#BDB9B0', '#85817C', '#969289');
        rocksFar.forEach((p, i) => sheet(ctx, p, i % 2 ? '#7B7874' : '#C9C5BD', 2));
        sheet(ctx, printsFar, '#85817C', 0);
        strip(ctx, pole, '#DAD6CC', 4, 2);
        sheet(ctx, pennant, '#E2532F', 3);
        ctx.save();
        ctx.translate(-420, 148);
        ctx.scale(1.35, 1.35);
        sheet(ctx, L.shadow, '#85817C', 0);
        strip(ctx, L.legs, '#C8922E', 7, 3);
        strip(ctx, L.ladder, '#DAD6CC', 2.5, 0);
        sheet(ctx, L.pads, '#E0A93A', 2);
        sheet(ctx, L.bell, '#55524F', 2);
        patterned(ctx, L.desc, '#E0A93A', L.foil, '#F4CE68', 4);
        sheet(ctx, L.asc, '#D2CEC4', 4);
        sheet(ctx, L.face, '#F1EDE4', 0);
        sheet(ctx, L.win, '#1B1B22', 0);
        sheet(ctx, L.hatch, '#8E8A86', 0);
        strip(ctx, L.bits, '#8E8A86', 3.5, 1.5);
        sheet(ctx, L.dish, '#F1EDE4', 3);
        sheet(ctx, L.dishIn, '#B0ACA5', 0);
        // Đèn hiệu nhấp nháy trên ăng-ten.
        ctx.globalAlpha = Math.sin(t * 2.4) > 0.3 ? 1 : 0.25;
        ctx.beginPath();
        ctx.arc(-20, -253, 4.5, 0, TAU);
        ctx.fillStyle = '#E2532F';
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.restore();
      } },
      { d: -0.3, draw(ctx, t) {
        sheet(ctx, instShadow, '#85817C', 0);
        sheet(ctx, instPanels, '#2E4E86', 3);
        strip(ctx, instGrid, '#6F9BD6', 1.5, 0);
        strip(ctx, instMast, '#DAD6CC', 3, 1.5);
        sheet(ctx, instBox, '#E0A93A', 3);
        // Phi hành gia thứ hai nhún nhảy trong trọng lực thấp, bụi bắn lên rồi rơi thẳng.
        const hop = Math.abs(Math.sin(t * 1.1));
        for (let i = 0; i < 4; i++) {
          const life = ((t * 1.1) / Math.PI + i * 0.11) % 1;
          ctx.globalAlpha = 1 - life;
          ctx.beginPath();
          ctx.arc(416 + (i - 1.5) * 16 * (0.4 + life), 204 - Math.sin(life * Math.PI) * 16, 3 + i, 0, TAU);
          ctx.fillStyle = '#C9C5BD';
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.ellipse(440, 208, 34 - hop * 8, 5, 0, 0, TAU);
        ctx.fillStyle = '#85817C';
        ctx.fill();
        astro(ctx, 'hold', 420, 204 - hop * 16, 1.05, 1);
      } },
      { d: 0, draw(ctx) {
        patterned(ctx, near, '#BDB9B0', nearPat, '#B0ACA5', 7);
        drawCr(ctx, nearCr, '#CFCBC1', '#8E8A86', '#A29E97');
      } },
      { d: 0, fine: true, draw(ctx) { sheet(ctx, prints, '#8E8A86', 0); } },
      { d: 0, draw(ctx, t) {
        sheet(ctx, pack, '#D2CEC4', 9);
        strip(ctx, aerial, '#8E8A86', 5, 2);
        ctx.globalAlpha = Math.sin(t * 3) > 0 ? 1 : 0.3;
        ctx.beginPath();
        ctx.arc(177, -266, 7, 0, TAU);
        ctx.fillStyle = '#E2532F';
        ctx.fill();
        ctx.globalAlpha = 1;
        strip(ctx, arms, '#E9E4D9', 84, 7);
        strip(ctx, stripes, '#E2532F', 13, 0);
        strip(ctx, cuffs, '#E2532F', 15, 0);
        strip(ctx, fingers, '#75726F', 15, 3);
        sheet(ctx, gloves, '#8E8A86', 5);
        patterned(ctx, torso, '#F3EFE6', quilt, '#E4DED2', 9);
        strip(ctx, hoses[0], '#E2532F', 13, 3);
        strip(ctx, hoses[1], '#3F7FC8', 13, 3);
        sheet(ctx, chest, '#D2CEC4', 6);
        sheet(ctx, chestIn, '#B0ACA5', 0);
        strip(ctx, slots, '#75726F', 5, 0);
        for (const [p, c] of knobs) sheet(ctx, p, c, 3);
        sheet(ctx, patch, '#3F7FC8', 2);
        sheet(ctx, patchIn, '#F6F4EE', 0);
        sheet(ctx, collar, '#A9A59D', 6);
        sheet(ctx, collarIn, '#E2532F', 0);
        sheet(ctx, ears, '#A9A59D', 5);
        sheet(ctx, helmet, '#FBF8F1', 9);
        sheet(ctx, ring, '#E0A93A', 3);
        sheet(ctx, rim, '#8A6420', 0);
        // Vệt sáng lướt trên vành mũ.
        const a = -2.3 + 0.35 * Math.sin(t * 0.5);
        ctx.lineCap = 'round';
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(C.x, C.y, 121, a, a + 0.5);
        ctx.stroke();
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#F8DC8A';
        ctx.beginPath();
        ctx.arc(C.x, C.y, 105, a + 0.1, a + 0.34);
        ctx.stroke();
      } },
      { d: 0.6, draw(ctx, t) {
        strip(ctx, camCable, '#55524F', 4, 2);
        strip(ctx, tripod, '#DAD6CC', 6, 4);
        ctx.save();
        ctx.translate(610, 292);
        ctx.rotate(0.05 + Math.sin(t * 0.4) * 0.07);
        sheet(ctx, camLens, '#2A2A30', 3);
        sheet(ctx, camBody, '#F1EDE4', 5);
        sheet(ctx, camTop, '#E0A93A', 2);
        ctx.restore();
      } },
      { d: 1.0, draw(ctx) {
        sheet(ctx, boulders[0][0], '#6E6B6A', 8);
        sheet(ctx, boulders[0][1], '#8E8A86', 3);
        sheet(ctx, boulders[2][0], '#6E6B6A', 8);
        sheet(ctx, boulders[2][1], '#8E8A86', 3);
      } },
      { d: 1.35, draw(ctx) {
        sheet(ctx, front, '#5C5958', 9);
        drawCr(ctx, frontCr, '#75726F', '#3F3D3E', '#4D4B4B');
        for (const k of [1, 3, 4]) {
          sheet(ctx, boulders[k][0], '#4D4B4B', 6);
          sheet(ctx, boulders[k][1], '#6E6B6A', 2);
        }
        sheet(ctx, pebbles, '#8E8A86', 0);
      } },
    ];
  },
};
