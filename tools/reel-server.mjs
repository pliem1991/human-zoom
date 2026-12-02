// Server nhỏ để quay clip: phục vụ trang web và nhận từng khung hình trang gửi về.
// Dùng: node tools/reel-server.mjs   rồi mở http://localhost:8941/?record=1
// Sau khi trang báo xong: ffmpeg -framerate 30 -i reel/frames/f%05d.jpg -c:v libx264 -pix_fmt yuv420p -crf 18 -movflags +faststart reel/dong-nguoi-reel.mp4
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';

const ROOT = resolve('.');
const OUT = join(ROOT, 'reel', 'frames');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.png': 'image/png' };
await mkdir(OUT, { recursive: true });

createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://x');
    if (req.method === 'POST' && url.pathname.startsWith('/frame/')) {
      const k = parseInt(url.pathname.slice(7), 10);
      if (!(k >= 0 && k < 100000)) { res.writeHead(400).end(); return; }
      const chunks = [];
      for await (const c of req) chunks.push(c);
      await writeFile(join(OUT, `f${String(k).padStart(5, '0')}.jpg`), Buffer.concat(chunks));
      res.writeHead(204).end();
      return;
    }
    if (req.method === 'POST' && url.pathname.startsWith('/done/')) {
      await writeFile(join(ROOT, 'reel', 'done.txt'), url.pathname.slice(6));
      res.writeHead(204).end();
      return;
    }
    const rel = normalize(decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname));
    const file = join(ROOT, rel);
    if (!file.startsWith(ROOT)) { res.writeHead(403).end(); return; }
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' }).end(body);
  } catch {
    res.writeHead(404).end();
  }
}).listen(8941, '127.0.0.1', () => console.log('reel server: http://localhost:8941/?record=1'));
