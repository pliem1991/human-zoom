import { scenes } from './scenes/index.js';
import { prepare, render } from './engine.js';

const canvas = document.getElementById('stage');
const ctx = canvas.getContext('2d');
const whenEl = document.getElementById('when');
const titleEl = document.getElementById('title');
const playBtn = document.getElementById('play');

prepare(scenes);

let w = 0, h = 0;
function resize() {
  if (new URLSearchParams(location.search).has('record')) return; // khi quay clip, canvas cố định 1080x1920
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  w = Math.round(window.innerWidth * dpr);
  h = Math.round(window.innerHeight * dpr);
  canvas.width = w;
  canvas.height = h;
}
window.addEventListener('resize', resize);
resize();

// Hạt giấy phủ lên toàn màn hình.
(function grain() {
  const c = document.createElement('canvas');
  c.width = c.height = 160;
  const g = c.getContext('2d');
  const img = g.createImageData(160, 160);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 215 + Math.random() * 40;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  document.getElementById('grain').style.backgroundImage = `url(${c.toDataURL()})`;
})();

const AUTO_SPEED = 0.085; // cảnh mỗi giây
let pos = 0, target = 0;
let playing = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let touched = false;

function setPlaying(v) {
  playing = v;
  playBtn.textContent = playing ? 'Tạm dừng' : 'Tiếp tục';
}
setPlaying(playing);
playBtn.addEventListener('click', () => setPlaying(!playing));

const soundBtn = document.getElementById('sound');
let musicOn = false;
soundBtn.addEventListener('click', async () => {
  const want = !musicOn;
  soundBtn.disabled = true;
  try {
    const { setMusic } = await import('./music.js');
    musicOn = await setMusic(want);
  } catch {
    musicOn = false;
    soundBtn.textContent = 'Không tải được nhạc';
    soundBtn.disabled = false;
    return;
  }
  soundBtn.disabled = false;
  soundBtn.setAttribute('aria-pressed', String(musicOn));
  soundBtn.textContent = musicOn ? 'Tắt nhạc' : 'Bật nhạc';
});

function nudge(d) {
  target += d;
  touched = true;
}

canvas.addEventListener('wheel', (e) => {
  e.preventDefault();
  const unit = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? 600 : 1;
  nudge(e.deltaY * unit * 0.0011);
}, { passive: false });

let lastY = null;
canvas.addEventListener('pointerdown', (e) => { lastY = e.clientY; canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener('pointermove', (e) => {
  if (lastY === null) return;
  nudge((lastY - e.clientY) * 0.004);
  lastY = e.clientY;
});
const release = () => { lastY = null; };
canvas.addEventListener('pointerup', release);
canvas.addEventListener('pointercancel', release);

window.addEventListener('keydown', (e) => {
  if (e.target === playBtn || e.target === soundBtn) return;
  if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown') nudge(0.25);
  else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') nudge(-0.25);
  else if (e.key === ' ') { e.preventDefault(); setPlaying(!playing); }
});

let shown = -1;
function caption() {
  const n = scenes.length;
  const idx = ((Math.floor(pos + 0.28) % n) + n) % n;
  if (idx === shown) return;
  if (!touched && shown === -1 && pos < 0.12) return; // giữ dòng gợi ý lúc mở trang
  shown = idx;
  whenEl.textContent = scenes[idx].when;
  titleEl.textContent = scenes[idx].title;
}

const params = new URLSearchParams(location.search);
const recording = params.has('record');

let last = performance.now();
function frame(now) {
  if (recording) return;
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (playing) target += dt * AUTO_SPEED;
  pos += (target - pos) * (1 - Math.exp(-dt * 7));
  render(ctx, w, h, scenes, pos, now / 1000);
  caption();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Tiện cho việc kiểm thử: ?p=1.5 nhảy tới vị trí đó và dừng.
if (recording) {
  document.getElementById('grain').style.display = 'none';
  playBtn.style.display = 'none';
  soundBtn.style.display = 'none';
  const num = (k) => (params.has(k) ? parseFloat(params.get(k)) : undefined);
  import('./record.js').then((m) => m.record(canvas, scenes, { fps: num('fps'), per: num('per'), from: num('from'), to: num('to') }))
    .catch((e) => { whenEl.textContent = 'Lỗi quay: ' + e.message; document.title = 'REEL-ERROR'; });
}

const q = params.get('p');
if (q !== null && !Number.isNaN(parseFloat(q))) {
  pos = target = parseFloat(q);
  touched = true;
  setPlaying(false);
}
