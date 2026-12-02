// Chế độ quay clip: mở trang với ?record=1 khi đang chạy tools/reel-server.mjs.
// Trang vẽ từng khung hình 1080x1920 theo thời gian cố định rồi gửi về server để ghép thành video.
import { render } from './engine.js';

const W = 1080, H = 1920;

function wrap(ctx, text, max) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const wd of words) {
    const probe = line ? line + ' ' + wd : wd;
    if (ctx.measureText(probe).width > max && line) { lines.push(line); line = wd; } else line = probe;
  }
  if (line) lines.push(line);
  return lines;
}

function caption(ctx, sc, alpha) {
  if (alpha <= 0) return;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = alpha;
  const font = '"Segoe UI", system-ui, sans-serif';
  ctx.font = `400 40px ${font}`;
  const lines = wrap(ctx, sc.title, 820);
  const boxW = 920, boxH = 118 + lines.length * 52, x = (W - boxW) / 2, y = 1420 - boxH;
  ctx.fillStyle = 'rgba(30,16,40,0.3)';
  ctx.beginPath(); ctx.roundRect(x + 8, y + 11, boxW, boxH, 14); ctx.fill();
  ctx.fillStyle = '#fbf3e4';
  ctx.beginPath(); ctx.roundRect(x, y, boxW, boxH, 14); ctx.fill();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#2a1d18';
  ctx.font = `700 56px ${font}`;
  ctx.fillText(sc.when, W / 2, y + 76);
  ctx.fillStyle = '#6b5245';
  ctx.font = `400 40px ${font}`;
  lines.forEach((l, i) => ctx.fillText(l, W / 2, y + 136 + i * 52));
  ctx.globalAlpha = 1;
}

export async function record(canvas, scenes, opts) {
  const fps = opts.fps || 30, per = opts.per || 4;
  const n = scenes.length;
  const total = Math.round(n * per * fps);
  const from = opts.from || 0, to = Math.min(total, opts.to || total);
  canvas.width = W;
  canvas.height = H;
  canvas.style.cssText = 'position:fixed;left:50%;top:0;height:100vh;width:auto;transform:translateX(-50%)';
  const ctx = canvas.getContext('2d');
  const status = document.getElementById('when');

  for (let k = from; k < to; k++) {
    const x = k / (per * fps);
    // Chậm lại khi cảnh vừa mở ra, lướt nhanh lúc chui qua cổng.
    const pos = x - (0.62 * Math.sin(2 * Math.PI * (x - 0.16))) / (2 * Math.PI) - 0.0832;
    render(ctx, W, H, scenes, pos, k / fps);
    const idx = ((Math.floor(pos + 0.28) % n) + n) % n;
    const f = (((pos + 0.28) % 1) + 1) % 1;
    caption(ctx, scenes[idx], Math.min(1, f / 0.06, (1 - f) / 0.06));
    const blob = await new Promise((r) => canvas.toBlob(r, 'image/jpeg', 0.93));
    const res = await fetch(`/frame/${k}`, { method: 'POST', body: blob });
    if (!res.ok) throw new Error('server từ chối khung ' + k);
    if (k % 15 === 0) status.textContent = `Đang quay ${k}/${total}`;
  }
  await fetch(`/done/${to}`, { method: 'POST' });
  status.textContent = `Quay xong ${to - from} khung hình`;
  document.title = 'REEL-DONE';
}
