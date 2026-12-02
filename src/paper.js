// Bộ vẽ "cắt giấy": mỗi hình là một tờ giấy màu phẳng, đổ bóng cứng xuống lớp bên dưới.

export const TAU = Math.PI * 2;
const SHADOW = 'rgba(30,16,40,0.17)';
const SHADOW_ONE = 'rgba(30,16,40,0.26)';

export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6D2B79F5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const P = (d) => new Path2D(d);

// Tờ giấy tô kín. lift = độ "nổi" của tờ giấy (0 = vẽ thẳng lên nền, không bóng).
export function sheet(ctx, path, color, lift = 5, rule = 'nonzero') {
  if (lift > 3) {
    ctx.fillStyle = SHADOW;
    ctx.translate(lift * 0.35, lift * 0.5);
    ctx.fill(path, rule);
    ctx.translate(lift * 0.35, lift * 0.5);
    ctx.fill(path, rule);
    ctx.translate(-lift * 0.7, -lift);
  } else if (lift > 0) {
    // Tờ giấy nhỏ, nổi thấp: một lớp bóng là đủ.
    ctx.fillStyle = SHADOW_ONE;
    ctx.translate(lift * 0.7, lift);
    ctx.fill(path, rule);
    ctx.translate(-lift * 0.7, -lift);
  }
  ctx.fillStyle = color;
  ctx.fill(path, rule);
}

// Dải giấy (nét dày bo tròn).
export function strip(ctx, path, color, width, lift = 4) {
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = width;
  if (lift > 0) {
    ctx.strokeStyle = SHADOW_ONE;
    ctx.translate(lift * 0.7, lift);
    ctx.stroke(path);
    ctx.translate(-lift * 0.7, -lift);
  }
  ctx.strokeStyle = color;
  ctx.stroke(path);
}

export const f = (n) => Math.round(n * 10) / 10;

// Tờ giấy có hoa văn khoét bên trong (hoa văn bị cắt theo mép tờ giấy).
export function patterned(ctx, path, color, pat, patColor, lift = 5) {
  sheet(ctx, path, color, lift);
  ctx.save();
  ctx.clip(path);
  ctx.fillStyle = patColor;
  ctx.fill(pat);
  ctx.restore();
}

// Lưới các khe hình lá so le, dùng làm hoa văn.
export function slits({ x0 = -1100, x1 = 1100, y0 = 0, y1 = 200, dx = 64, dy = 38, len = 26, h = 7, seed = 1 }) {
  const rnd = rng(seed);
  let d = '', row = 0;
  for (let y = y0; y <= y1; y += dy, row++) {
    for (let x = x0 + (row % 2) * dx * 0.5; x <= x1; x += dx) {
      const xx = f(x + (rnd() - 0.5) * dx * 0.3), yy = f(y + (rnd() - 0.5) * dy * 0.3);
      d += `M${xx} ${yy}q${f(len / 2)} ${-h} ${len} 0q${f(-len / 2)} ${h} ${-len} 0Z`;
    }
  }
  return d;
}

// Vòng tròn viền vỏ sò, kiểu giấy cắt hoa.
export function scallop(x, y, r, n = 24, depth = 0.08) {
  const pt = (a, rr) => `${f(x + Math.cos(a) * rr)} ${f(y + Math.sin(a) * rr)}`;
  let d = `M${pt(0, r)}`;
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * TAU, a1 = ((i + 1) / n) * TAU;
    d += `Q${pt((a0 + a1) / 2, r * (1 + depth * 2))} ${pt(a1, r)}`;
  }
  return d + 'Z';
}

// Sao bốn cánh.
export function star4(x, y, r) {
  const k = r * 0.16;
  return `M${f(x)} ${f(y - r)}Q${f(x + k)} ${f(y - k)} ${f(x + r)} ${f(y)}Q${f(x + k)} ${f(y + k)} ${f(x)} ${f(y + r)}` +
    `Q${f(x - k)} ${f(y + k)} ${f(x - r)} ${f(y)}Q${f(x - k)} ${f(y - k)} ${f(x)} ${f(y - r)}Z`;
}

// Đám mây bồng: đáy phẳng, ba ụ tròn.
export function cloud(x, y, w) {
  const h = w * 0.11, l = w - 2 * h;
  return `M${f(x - w / 2 + h)} ${f(y)}h${f(l)}a${f(h)} ${f(h)} 0 0 0 0 ${f(-2 * h)}h${f(-l)}a${f(h)} ${f(h)} 0 0 0 0 ${f(2 * h)}Z` +
    circle(x - w * 0.2, y - h * 1.5, w * 0.17) + circle(x + w * 0.08, y - h * 2.1, w * 0.22) + circle(x + w * 0.29, y - h * 1.3, w * 0.14);
}

export function circle(x, y, r) {
  return `M${f(x - r)} ${f(y)}a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0Z`;
}

export function ellipse(x, y, rx, ry) {
  return `M${f(x - rx)} ${f(y)}a${f(rx)} ${f(ry)} 0 1 0 ${f(2 * rx)} 0a${f(rx)} ${f(ry)} 0 1 0 ${f(-2 * rx)} 0Z`;
}

// Hình tròn méo, như xé tay.
export function blob(x, y, r, seed = 1, n = 9, wobble = 0.14) {
  const rnd = rng(seed);
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU;
    const rr = r * (1 + (rnd() * 2 - 1) * wobble);
    pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]);
  }
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const m0 = mid(pts[n - 1], pts[0]);
  let d = `M${f(m0[0])} ${f(m0[1])}`;
  for (let i = 0; i < n; i++) {
    const m = mid(pts[i], pts[(i + 1) % n]);
    d += `Q${f(pts[i][0])} ${f(pts[i][1])} ${f(m[0])} ${f(m[1])}`;
  }
  return d + 'Z';
}

// Dải đồi lượn, khép xuống đáy.
export function ridge({ seed = 1, x0 = -1100, x1 = 1100, y = 0, amp = 60, steps = 8, bottom = 800 }) {
  const rnd = rng(seed);
  const pts = [];
  for (let i = 0; i <= steps; i++) pts.push([x0 + ((x1 - x0) * i) / steps, y - (rnd() * 2 - 1) * amp]);
  let d = `M${x0} ${bottom}L${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 1; i < pts.length; i++) {
    const p = pts[i - 1], c = pts[i];
    d += `Q${f(p[0])} ${f(p[1])} ${f((p[0] + c[0]) / 2)} ${f((p[1] + c[1]) / 2)}`;
  }
  const l = pts[pts.length - 1];
  return d + `L${f(l[0])} ${f(l[1])}L${x1} ${bottom}Z`;
}

// Dãy núi nhọn.
export function peaks({ seed = 1, x0 = -1100, x1 = 1100, y = 0, amp = 80, steps = 9, bottom = 800 }) {
  const rnd = rng(seed);
  let d = `M${x0} ${bottom}L${x0} ${y}`;
  for (let i = 0; i < steps; i++) {
    const xa = x0 + ((x1 - x0) * (i + 0.3 + rnd() * 0.4)) / steps;
    const xb = x0 + ((x1 - x0) * (i + 1)) / steps;
    d += `L${f(xa)} ${f(y - amp * (0.45 + rnd() * 0.55))}L${f(xb)} ${f(y - amp * rnd() * 0.25)}`;
  }
  return d + `L${x1} ${bottom}Z`;
}

// Tia quanh một tâm (tam giác).
export function rays(x, y, r1, r2, n, fat = 0.5, phase = 0) {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = phase + (i / n) * TAU;
    const w = (TAU / n) * fat * 0.5;
    d += `M${f(x + Math.cos(a - w) * r1)} ${f(y + Math.sin(a - w) * r1)}` +
      `L${f(x + Math.cos(a) * r2)} ${f(y + Math.sin(a) * r2)}` +
      `L${f(x + Math.cos(a + w) * r1)} ${f(y + Math.sin(a + w) * r1)}Z`;
  }
  return d;
}

// Ngọn lửa hình giọt, gốc tại (x, y), cao h.
export function flame(x, y, w, h, lean = 0) {
  const tx = x + lean;
  return `M${f(x - w / 2)} ${f(y)}C${f(x - w / 2)} ${f(y - h * 0.5)} ${f(tx - w * 0.12)} ${f(y - h * 0.62)} ${f(tx)} ${f(y - h)}` +
    `C${f(tx + w * 0.12)} ${f(y - h * 0.62)} ${f(x + w / 2)} ${f(y - h * 0.5)} ${f(x + w / 2)} ${f(y)}` +
    `Q${f(x)} ${f(y + w * 0.45)} ${f(x - w / 2)} ${f(y)}Z`;
}

// Bụi cỏ: các lá nhọn xòe quạt.
export function tuft(x, y, h, n = 7, seed = 1, spread = 0.9) {
  const rnd = rng(seed);
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + (i / (n - 1) - 0.5) * spread * 2 + (rnd() - 0.5) * 0.15;
    const len = h * (0.6 + rnd() * 0.4);
    const w = h * 0.07;
    const bx = x + (i - (n - 1) / 2) * w * 0.8;
    d += `M${f(bx - w)} ${f(y)}Q${f(bx + Math.cos(a) * len * 0.5 - w)} ${f(y + Math.sin(a) * len * 0.6)} ${f(bx + Math.cos(a) * len)} ${f(y + Math.sin(a) * len)}` +
      `Q${f(bx + Math.cos(a) * len * 0.5 + w)} ${f(y + Math.sin(a) * len * 0.6)} ${f(bx + w)} ${f(y)}Z`;
  }
  return d;
}

// Cây keo tán dẹt.
export function acacia(x, y, s = 1) {
  return {
    trunk: P(`M${x} ${y}L${x + 6 * s} ${y - 150 * s}M${x + 4 * s} ${y - 90 * s}L${x - 80 * s} ${y - 178 * s}M${x + 5 * s} ${y - 115 * s}L${x + 92 * s} ${y - 186 * s}`),
    canopy: [
      P(ellipse(x - 78 * s, y - 190 * s, 128 * s, 27 * s)),
      P(ellipse(x + 86 * s, y - 200 * s, 136 * s, 29 * s)),
      P(ellipse(x + 4 * s, y - 226 * s, 118 * s, 26 * s)),
    ],
    w: 15 * s,
  };
}

// Người đứng (bóng giấy), chân tại (x, y).
export function standing(x, y, s = 1) {
  return circle(x, y - 150 * s, 16 * s) +
    `M${f(x - 21 * s)} ${f(y - 126 * s)}Q${x} ${f(y - 140 * s)} ${f(x + 21 * s)} ${f(y - 126 * s)}` +
    `L${f(x + 16 * s)} ${f(y - 62 * s)}L${f(x + 23 * s)} ${y}L${f(x + 7 * s)} ${y}L${x} ${f(y - 52 * s)}` +
    `L${f(x - 7 * s)} ${y}L${f(x - 23 * s)} ${y}L${f(x - 16 * s)} ${f(y - 62 * s)}Z`;
}

// Người ngồi co gối, quay mặt theo dir (1 = nhìn sang phải).
export function sitting(x, y, s = 1, dir = 1) {
  const k = (n) => f(x + n * s * dir);
  const v = (n) => f(y + n * s);
  return circle(x + 6 * s * dir, y - 82 * s, 15 * s) +
    `M${k(-34)} ${v(0)}Q${k(-42)} ${v(-60)} ${k(-4)} ${v(-66)}Q${k(22)} ${v(-62)} ${k(26)} ${v(-40)}` +
    `L${k(54)} ${v(-46)}Q${k(66)} ${v(-40)} ${k(62)} ${v(0)}Z`;
}

// Chim bay: hai cánh hình chữ V, flap trong [-1, 1].
export function bird(x, y, s, flap) {
  const up = 10 * s * flap;
  return `M${f(x - 22 * s)} ${f(y - up)}Q${f(x - 10 * s)} ${f(y - 6 * s)} ${f(x)} ${f(y)}Q${f(x + 10 * s)} ${f(y - 6 * s)} ${f(x + 22 * s)} ${f(y - up)}`;
}
