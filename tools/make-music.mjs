// Tổng hợp nhạc nền bằng code thuần (không dùng mẫu âm thanh nào).
// 17 cảnh x 4 giây = 68 giây, Rê thứ, 120 bpm. Phối khí dày dần theo lịch sử: trống da + sáo
// -> đàn gảy -> dàn dây, chuông -> bass, synth. Mọi âm vang được cuộn vòng nên bản nhạc lặp liền mạch.
// Dùng: node tools/make-music.mjs  ->  reel/music.wav (68 s) và reel/music-loop.wav (70 s, 2 s cuối lặp lại 2 s đầu)
import { writeFileSync, mkdirSync } from 'node:fs';

const SR = 44100, SCENE = 4, NS = 17, LEN = SCENE * NS, N = LEN * SR, E8 = 0.25;
const L = new Float32Array(N), R = new Float32Array(N), SEND = new Float32Array(N);
const TAU = Math.PI * 2;
const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
let seed = 12345;
const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

// Ghi một nốt vào bản phối (cuộn vòng qua cuối bài).
function voice(t0, dur, fn, gain = 1, pan = 0, send = 0.25) {
  const start = Math.round(t0 * SR), n = Math.round(dur * SR);
  const gl = gain * Math.cos((pan + 1) * Math.PI / 4), gr = gain * Math.sin((pan + 1) * Math.PI / 4);
  for (let i = 0; i < n; i++) {
    const v = fn(i / SR, i);
    const k = ((start + i) % N + N) % N;
    L[k] += v * gl; R[k] += v * gr; SEND[k] += v * gain * send;
  }
}
const ar = (t, dur, a, r) => Math.min(1, t / a) * Math.min(1, Math.max(0, (dur - t) / r));

const flute = (t0, dur, m, g, pan = 0) => {
  const f = hz(m); let ph = 0;
  voice(t0, dur + 0.2, (t) => {
    const vib = 1 + (t > 0.18 ? 0.0045 * Math.sin(TAU * 5.2 * t) : 0);
    ph += TAU * f * vib / SR;
    const e = ar(t, dur + 0.2, 0.07, 0.22);
    return e * (Math.sin(ph) + 0.22 * Math.sin(2 * ph) + 0.07 * Math.sin(3 * ph) + 0.05 * (rnd() - 0.5));
  }, g, pan, 0.45);
};
const pluck = (t0, m, g, pan = 0) => {
  const p = Math.round(SR / hz(m)), buf = new Float32Array(p);
  for (let i = 0; i < p; i++) buf[i] = rnd() * 2 - 1;
  let k = 0;
  voice(t0, 1.6, (t) => {
    const out = buf[k], nx = (k + 1) % p;
    buf[k] = 0.4975 * (buf[k] + buf[nx]); k = nx;
    return out * Math.min(1, (1.6 - t) / 0.2);
  }, g, pan, 0.3);
};
const drum = (t0, f0, decay, g, pan = 0) => voice(t0, 0.7, (t) => {
  const ph = TAU * f0 * (t + (1.6 / 28) * (1 - Math.exp(-t * 28)));
  return Math.sin(ph) * Math.exp(-t * decay) + (t < 0.006 ? (rnd() - 0.5) * 0.6 : 0);
}, g, pan, 0.2);
const noiseHit = (t0, decay, g, pan = 0) => { let prev = 0; voice(t0, 0.2, (t) => { const x = rnd() - 0.5, y = x - prev; prev = x; return y * Math.exp(-t * decay); }, g, pan, 0.1); };
const pad = (t0, dur, notes, g) => {
  for (const m of notes) for (const det of [-0.06, 0.07]) {
    const f = hz(m + det); let ph = rnd(), lp = 0;
    voice(t0, dur + 1.2, (t) => {
      ph += f / SR; ph -= Math.floor(ph);
      lp += 0.09 * ((2 * ph - 1) - lp);
      return lp * ar(t, dur + 1.2, 0.9, 1.2);
    }, g, det < 0 ? -0.5 : 0.5, 0.5);
  }
};
const bass = (t0, dur, m, g) => { const f = hz(m); let ph = 0, lp = 0; voice(t0, dur, (t) => {
  ph += f / SR; ph -= Math.floor(ph); lp += 0.06 * ((2 * ph - 1) - lp);
  return (Math.sin(TAU * ph) + 0.5 * lp) * ar(t, dur, 0.01, 0.08) * Math.exp(-t * 1.5);
}, g, 0, 0.05); };
const bell = (t0, m, g, pan = 0) => { const f = hz(m); voice(t0, 2.6, (t) =>
  Math.sin(TAU * f * t + 1.8 * Math.exp(-t * 3) * Math.sin(TAU * f * 3.5 * t)) * Math.exp(-t * 2.1) * Math.min(1, t / 0.004) * Math.min(1, (2.6 - t) / 0.3), g, pan, 0.5); };
const lead = (t0, dur, m, g, pan = 0) => { const f = hz(m); let ph = 0; voice(t0, dur + 0.15, (t) => {
  ph += TAU * f * (1 + 0.004 * Math.sin(TAU * 5.5 * t)) / SR;
  return (Math.sin(ph) + Math.sin(3 * ph) / 3 + Math.sin(5 * ph) / 6) * ar(t, dur + 0.15, 0.02, 0.15);
}, g, pan, 0.35); };

// Hợp âm mỗi cảnh: Rêm - Si giáng - Fa - Đô. [hợp âm (đàn gảy/pad), nốt bass, giai điệu [ô 1/8, độ dài, nốt]].
const PROG = [
  { ch: [50, 53, 57], bs: 38, mel: [[0, 3, 69], [3, 1, 72], [4, 4, 74], [10, 2, 72], [12, 4, 69]] },
  { ch: [46, 50, 53], bs: 34, mel: [[0, 3, 65], [3, 1, 69], [4, 4, 74], [10, 2, 72], [12, 4, 70]] },
  { ch: [53, 57, 60], bs: 41, mel: [[0, 3, 69], [3, 1, 72], [4, 4, 77], [10, 2, 74], [12, 4, 72]] },
  { ch: [48, 52, 55], bs: 36, mel: [[0, 3, 67], [3, 1, 69], [4, 4, 72], [10, 2, 67], [12, 4, 64]] },
];

for (let s = 0; s < NS; s++) {
  const T = s * SCENE, c = PROG[s % 4];
  const last = s === NS - 1;

  // Giai điệu: sáo -> sáo + đàn gảy -> chuông -> synth, rồi trở về sáo ở cảnh cuối.
  const mel = s === 0 ? c.mel.slice(0, 3) : c.mel;
  for (const [st, ln, m] of mel) {
    const t = T + st * E8, d = ln * E8;
    if (s < 6 || last) flute(t, d, m, 0.34, -0.15);
    else if (s < 10) { flute(t, d, m, 0.2, -0.2); pluck(t, m - 12, 0.2, 0.3); }
    else if (s < 13) { bell(t, m, 0.2, 0.25); flute(t, d, m, 0.13, -0.25); }
    else { lead(t, d, m, 0.11, -0.2); bell(t, m + 12, 0.1, 0.35); }
  }
  // Câu sáo đáp ở quãng thấp, các cảnh lẻ thời tiền sử.
  if (s < 6 && s % 2 === 1) for (const [st, ln, m] of [[8, 2, c.mel[2][2] - 12], [14, 2, c.mel[0][2] - 12]]) flute(T + st * E8, ln * E8, m, 0.14, 0.4);

  for (let bar = 0; bar < 2; bar++) {
    const B = T + bar * 2;
    const thin = last && bar === 1;
    // Trống da: dum . tek dum . tek dum tek
    if (s >= 1 && !thin) {
      const soft = s >= 13 ? 0.6 : 1;
      for (const [k, g] of [[0, 0.38], [3, 0.28], [6, 0.22]]) drum(B + k * E8, 78, 9, g * soft, -0.1);
      for (const [k, g] of [[2, 0.2], [5, 0.2], [7, 0.13]]) drum(B + k * E8, 170, 16, g * soft, 0.3);
    }
    if (s >= 2 && !thin) for (let k = 0; k < 8; k++) noiseHit(B + k * E8, 42, k % 2 ? 0.1 : 0.05, 0.5);
    // Đàn gảy rải hợp âm.
    if (s >= 6 && !thin) {
      const seq = [c.ch[0], c.ch[1], c.ch[2], c.ch[0] + 12, c.ch[2], c.ch[1], c.ch[2], c.ch[1] + 12];
      for (let k = 0; k < 8; k++) pluck(B + k * E8, seq[k] + 12, s >= 13 ? 0.1 : 0.14, k % 2 ? 0.45 : -0.45);
    }
    if (s >= 10 && s < 13) for (const k of [0, 4]) bass(B + k * E8, 0.9, c.bs, 0.3);
    if (s >= 13 && !thin) {
      for (let k = 0; k < 8; k++) bass(B + k * E8, 0.24, c.bs + (k % 4 === 3 ? 12 : 0), 0.26);
      for (const k of [0, 2, 4, 6]) drum(B + k * E8, 52, 7, 0.42, 0);
      for (const k of [1, 3, 5, 7]) noiseHit(B + k * E8, 80, 0.16, -0.4);
    }
  }
  if (s >= 8) pad(T, SCENE, c.ch.map((m) => m + 12), s >= 10 ? 0.05 : 0.035);
  if (s >= 13) pad(T, SCENE, [c.ch[0] + 24, c.ch[2] + 24], 0.02);
}

// Nền ngân Rê - La: các dao động chậm đều chia hết 68 giây để khép vòng.
for (let i = 0; i < N; i++) {
  const t = i / SR, sc = t / SCENE;
  const lvl = 0.04 * (sc < 6 ? 1 : 0.55) * (0.75 + 0.25 * Math.sin(TAU * t * 3 / LEN));
  const a = Math.sin(TAU * 73.42 * t) * (0.7 + 0.3 * Math.sin(TAU * t * 5 / LEN));
  const b = Math.sin(TAU * 110.0 * t) * (0.5 + 0.5 * Math.sin(TAU * t * 7 / LEN + 1));
  const d = Math.sin(TAU * 146.83 * t) * 0.35;
  L[i] += lvl * (a + 0.6 * b + d); R[i] += lvl * (a + 0.6 * d + b * 0.9); SEND[i] += lvl * 0.3 * (a + b);
}

// Vang (Schroeder): chạy hai vòng, chỉ lấy vòng hai để đuôi vang cuối bài tràn sang đầu bài.
function reverb(delays, out, g) {
  const combs = delays.map((d) => ({ buf: new Float32Array(d), k: 0, lp: 0 }));
  const aps = [556, 441].map((d) => ({ buf: new Float32Array(d), k: 0 }));
  for (let pass = 0; pass < 2; pass++) for (let i = 0; i < N; i++) {
    let acc = 0;
    for (const c of combs) {
      const y = c.buf[c.k]; c.lp += 0.35 * (y - c.lp);
      c.buf[c.k] = SEND[i] + c.lp * 0.83; c.k = (c.k + 1) % c.buf.length; acc += y;
    }
    acc *= 0.25;
    for (const a of aps) { const y = a.buf[a.k]; const x = acc + y * 0.5; a.buf[a.k] = x; a.k = (a.k + 1) % a.buf.length; acc = y - x * 0.5; }
    if (pass === 1) out[i] += acc * g;
  }
}
reverb([1557, 1617, 1491, 1422], L, 0.9);
reverb([1600, 1667, 1539, 1470], R, 0.9);

// Chuẩn hoá và nén mềm.
let peak = 0;
for (let i = 0; i < N; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
const drive = 1.15 / peak;
const sat = (x) => Math.tanh(x * drive) / Math.tanh(1.15) * 0.92;

function wav(frames) {
  const data = Buffer.alloc(44 + frames * 4);
  data.write('RIFF', 0); data.writeUInt32LE(36 + frames * 4, 4); data.write('WAVEfmt ', 8);
  data.writeUInt32LE(16, 16); data.writeUInt16LE(1, 20); data.writeUInt16LE(2, 22);
  data.writeUInt32LE(SR, 24); data.writeUInt32LE(SR * 4, 28); data.writeUInt16LE(4, 32); data.writeUInt16LE(16, 34);
  data.write('data', 36); data.writeUInt32LE(frames * 4, 40);
  for (let i = 0; i < frames; i++) {
    data.writeInt16LE(Math.round(sat(L[i % N]) * 32767), 44 + i * 4);
    data.writeInt16LE(Math.round(sat(R[i % N]) * 32767), 46 + i * 4);
  }
  return data;
}
mkdirSync('reel', { recursive: true });
writeFileSync('reel/music.wav', wav(N));
writeFileSync('reel/music-loop.wav', wav(N + 2 * SR));
console.log(`ok: ${LEN}s, peak ${peak.toFixed(3)}`);
