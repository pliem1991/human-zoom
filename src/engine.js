// Engine zoom vô tận.
// Mỗi cảnh vẽ trong hệ toạ độ 1600x900, gốc ở giữa. Mỗi cảnh có một "cổng" tròn;
// cảnh kế tiếp nằm gọn trong cổng với tỉ lệ 1/K (K = 450 / bán kính cổng).

const VW = 1600, VH_MAX = 1300, FIT = 450;
const PARALLAX = 0.3;
const FINE_PX = 0.1;
const TINY_PX = 0.055;
const DEPTH = 4; // số cảnh lồng nhau vẽ mỗi khung hình: trước, hiện tại, sau, sau nữa

export function prepare(scenes) {
  for (const s of scenes) {
    s.layers = s.build().slice().sort((a, b) => a.d - b.d);
    s.K = FIT / s.portal.r;
  }
  // Màu đại diện của mỗi cảnh: dùng tô kín cổng khi cảnh bên trong còn quá nhỏ để đáng vẽ.
  const c = document.createElement('canvas');
  c.width = c.height = 24;
  const x = c.getContext('2d', { willReadFrequently: true });
  for (const s of scenes) {
    x.setTransform(24 / 900, 0, 0, 24 / 900, 12, 12);
    for (const l of s.layers) { x.save(); l.draw(x, 0); x.restore(); }
    const d = x.getImageData(4, 4, 16, 16).data;
    let r = 0, g = 0, b = 0;
    for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; }
    const n = d.length / 4;
    s.tone = `rgb(${Math.round(r / n)},${Math.round(g / n)},${Math.round(b / n)})`;
  }
}

export function render(ctx, w, h, scenes, pos, t) {
  const n = scenes.length;
  const i = Math.floor(pos), frac = pos - i;
  const at = (k) => scenes[((k % n) + n) % n];
  const prev = at(i - 1), cur = at(i);

  const s = Math.pow(cur.K, frac);
  const g = (1 - 1 / s) / (1 - 1 / cur.K);
  const cx = cur.portal.x * g, cy = cur.portal.y * g;
  // Màn ngang: vừa khít chiều rộng 1600. Màn dọc: cho thấy tối đa 1300 đơn vị chiều cao (phần nền tràn lề).
  const u = Math.max(w / VW, h / VH_MAX);

  ctx.setTransform(u * s, 0, 0, u * s, w / 2 - cx * u * s, h / 2 - cy * u * s);
  ctx.scale(prev.K, prev.K);
  ctx.translate(-prev.portal.x, -prev.portal.y);

  const local = [prev.K * s, s, 1, 1];
  // Số điểm ảnh trên một đơn vị cảnh, dùng để bỏ chi tiết nhỏ ở các cảnh còn tí hon.
  const px = [u * s * prev.K, u * s, (u * s) / cur.K, (u * s) / (cur.K * at(i + 1).K)];
  const draw = (k) => {
    if (k >= DEPTH || px[k] < TINY_PX) return null;
    return () => drawScene(ctx, at(i - 1 + k), local[k], t, draw(k + 1), px[k] >= FINE_PX, at(i + k).tone);
  };
  draw(0)();
}

function drawScene(ctx, sc, sl, t, inner, fine, tone) {
  const p = sc.portal, L = sc.layers;
  const layer = (l) => {
    if (l.fine && !fine) return;
    ctx.save();
    if (l.d !== 0 && sl !== 1) {
      const e = Math.pow(sl, PARALLAX * l.d);
      ctx.translate(p.x, p.y);
      ctx.scale(e, e);
      ctx.translate(-p.x, -p.y);
    }
    l.draw(ctx, t);
    ctx.restore();
  };

  let k = 0;
  for (; k < L.length && L[k].d <= 0; k++) layer(L[k]);

  ctx.save();
  ctx.beginPath();
  ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
  ctx.clip();
  if (inner) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.scale(1 / sc.K, 1 / sc.K);
    inner();
    ctx.restore();
  } else {
    ctx.fillStyle = tone || '#fbf3e4';
    ctx.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
  }
  // Bóng của mép giấy đổ vào trong lỗ cắt.
  const o = p.r * 0.045;
  ctx.fillStyle = 'rgba(30,16,40,0.2)';
  for (let j = 1; j <= 2; j++) {
    ctx.beginPath();
    ctx.rect(p.x - p.r * 2, p.y - p.r * 2, p.r * 4, p.r * 4);
    ctx.arc(p.x + o * j * 0.7, p.y + o * j, p.r, 0, Math.PI * 2);
    ctx.fill('evenodd');
  }
  ctx.restore();

  for (; k < L.length; k++) layer(L[k]);
}
