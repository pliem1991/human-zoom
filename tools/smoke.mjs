// Kiểm tra nhanh không cần trình duyệt: nạp từng cảnh, chạy build() và draw() với canvas giả.
// Dùng: node tools/smoke.mjs            (mọi cảnh trong scenes/index.js)
//       node tools/smoke.mjs rift fire  (chỉ các file src/scenes/<tên>.js)
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const CMD = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 };
globalThis.Path2D = class {
  constructor(d) {
    if (typeof d !== 'string' || !d) throw new Error('Path2D cần chuỗi đường dẫn');
    if (/NaN|undefined|Infinity/.test(d)) throw new Error('Đường dẫn chứa NaN/undefined: ' + d.slice(0, 80));
    if (!/^[Mm]/.test(d.trim())) throw new Error('Đường dẫn phải bắt đầu bằng M: ' + d.slice(0, 40));
    const tok = d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g) || [];
    let i = 0;
    while (i < tok.length) {
      const c = tok[i++];
      const n = CMD[c.toUpperCase()];
      if (n === undefined) throw new Error(`Lệnh lạ "${c}" trong: ${d.slice(0, 60)}`);
      let groups = 0;
      while (i < tok.length && !/[a-zA-Z]/.test(tok[i])) {
        for (let k = 0; k < n; k++) if (i >= tok.length || /[a-zA-Z]/.test(tok[i++])) throw new Error(`Thiếu số cho lệnh ${c} trong: ${d.slice(0, 80)}`);
        groups++;
        if (n === 0) throw new Error(`Số thừa sau Z trong: ${d.slice(0, 80)}`);
      }
      if (n > 0 && groups === 0) throw new Error(`Lệnh ${c} không có số trong: ${d.slice(0, 80)}`);
    }
  }
};

let depth = 0;
const noop = () => {};
const ctx = new Proxy({}, {
  get(_, k) {
    if (k === 'save') return () => { depth++; };
    if (k === 'restore') return () => { depth--; if (depth < 0) throw new Error('restore() nhiều hơn save()'); };
    if (k === 'fill' || k === 'stroke' || k === 'clip') return (p) => { if (p !== undefined && typeof p !== 'string' && !(p instanceof Path2D)) throw new Error(`${k}() nhận sai kiểu`); };
    return noop;
  },
  set(_, k, v) {
    if (k === 'globalAlpha' && !(v >= 0 && v <= 1)) throw new Error('globalAlpha ngoài [0,1]: ' + v);
    if ((k === 'fillStyle' || k === 'strokeStyle') && typeof v !== 'string') throw new Error(k + ' không phải chuỗi');
    if (k === 'lineWidth' && !(v > 0)) throw new Error('lineWidth không hợp lệ: ' + v);
    return true;
  },
});

const names = process.argv.slice(2);
let list;
if (names.length) {
  list = [];
  for (const n of names) list.push((await import(pathToFileURL(resolve('src/scenes', n + '.js')))).default);
} else {
  list = (await import(pathToFileURL(resolve('src/scenes/index.js')))).scenes;
}

let bad = 0;
for (const s of list) {
  try {
    for (const key of ['id', 'when', 'title']) if (typeof s[key] !== 'string') throw new Error('thiếu ' + key);
    const p = s.portal;
    if (!(p && p.r >= 60 && p.r <= 95)) throw new Error('portal.r phải trong 60..95');
    if (Math.hypot(p.x, p.y) > 250) throw new Error('tâm cổng phải cách gốc không quá 250');
    const layers = s.build();
    if (!layers.some((l) => l.d === -1)) throw new Error('cần một lớp nền d = -1');
    for (const t of [0, 0.37, 1.9, 13.3, 247.1]) {
      for (const l of layers) {
        depth = 0;
        l.draw(ctx, t);
        if (depth !== 0) throw new Error(`lớp d=${l.d}: save/restore không cân`);
      }
    }
    console.log(`ok   ${s.id}  (${layers.length} lớp)`);
  } catch (e) {
    bad++;
    console.log(`LỖI  ${s && s.id}: ${e.stack.split('\n').slice(0, 3).join(' | ')}`);
  }
}
process.exit(bad ? 1 : 0);
