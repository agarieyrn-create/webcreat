import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = 3000;
const HOST = '0.0.0.0';

const SITES = [
  { id: '01', dir: '01-corporate',  name: 'TechNova Corp',    label: '企業コーポレート', emoji: '🏢' },
  { id: '02', dir: '02-saas-lp',    name: 'AIFlow',           label: 'SaaS LP',         emoji: '🚀' },
  { id: '03', dir: '03-ecommerce',  name: 'LUXE',             label: 'ECサイト',         emoji: '🛍️' },
  { id: '04', dir: '04-restaurant', name: 'Sakura Kitchen',   label: 'レストラン',       emoji: '🍱' },
  { id: '05', dir: '05-portfolio',  name: 'Yuki Creative',    label: 'ポートフォリオ',   emoji: '🎨' },
  { id: '06', dir: '06-blog',       name: 'TechInsight',      label: 'テックブログ',     emoji: '📝' },
  { id: '07', dir: '07-event',      name: 'DevConf 2026',     label: 'カンファレンス',   emoji: '🎤' },
  { id: '08', dir: '08-nonprofit',  name: 'GreenHope',        label: 'NPO寄付サイト',    emoji: '🌿' },
  { id: '09', dir: '09-real-estate',name: 'HouseFind',        label: '不動産検索',       emoji: '🏠' },
  { id: '10', dir: '10-fitness',    name: 'FitLife',          label: 'フィットネスLP',   emoji: '💪' },
];

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css':  'text/css',
  '.js':   'application/javascript',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.svg':  'image/svg+xml',
  '.ico':  'image/x-icon',
  '.woff2':'font/woff2',
};

function indexHtml() {
  const cards = SITES.map(s => `
    <a href="/sites/${s.dir}/" class="card">
      <div class="emoji">${s.emoji}</div>
      <div class="num">${s.id}</div>
      <div class="name">${s.name}</div>
      <div class="label">${s.label}</div>
    </a>`).join('');

  return `<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>webcreat — サイト一覧</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
         background: #0f172a; color: #e2e8f0; min-height: 100vh; padding: 24px 16px; }
  h1 { text-align: center; font-size: clamp(1.4rem, 5vw, 2rem);
       margin-bottom: 8px; color: #f8fafc; }
  p  { text-align: center; color: #94a3b8; margin-bottom: 28px; font-size: .9rem; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
          gap: 14px; max-width: 800px; margin: 0 auto; }
  .card { display: flex; flex-direction: column; align-items: center; gap: 6px;
          background: #1e293b; border: 1px solid #334155; border-radius: 14px;
          padding: 20px 12px; text-decoration: none; color: inherit;
          transition: transform .15s, border-color .15s; }
  .card:hover { transform: translateY(-3px); border-color: #6366f1; }
  .emoji { font-size: 2rem; }
  .num   { font-size: .72rem; color: #6366f1; font-weight: 700; letter-spacing: .05em; }
  .name  { font-size: .95rem; font-weight: 600; text-align: center; }
  .label { font-size: .75rem; color: #94a3b8; }
</style>
</head>
<body>
<h1>🌐 webcreat</h1>
<p>制作サイト一覧 — タップして確認</p>
<div class="grid">${cards}</div>
</body>
</html>`;
}

const server = http.createServer((req, res) => {
  let urlPath = decodeURIComponent(req.url.split('?')[0]);

  // index
  if (urlPath === '/' || urlPath === '/index.html') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    return res.end(indexHtml());
  }

  // static files under /sites/
  if (urlPath.startsWith('/sites/')) {
    let filePath = path.join(__dirname, urlPath);

    // directory → try index.html
    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, 'index.html');
    }

    if (fs.existsSync(filePath)) {
      const ext  = path.extname(filePath).toLowerCase();
      const mime = MIME[ext] || 'application/octet-stream';
      res.writeHead(200, { 'Content-Type': mime });
      return fs.createReadStream(filePath).pipe(res);
    }
  }

  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('404 Not Found');
});

server.listen(PORT, HOST, async () => {
  console.log('\n🌐 webcreat dev server 起動中\n');
  console.log(`  PC:     http://localhost:${PORT}`);
  try {
    const os = await import('os');
    const nets = os.networkInterfaces();
    for (const list of Object.values(nets)) {
      for (const n of list) {
        if (n.family === 'IPv4' && !n.internal) {
          console.log(`  スマホ: http://${n.address}:${PORT}  ← 同じWi-Fiに接続してアクセス`);
        }
      }
    }
  } catch {}
  console.log('\n  Ctrl+C で停止\n');
});
