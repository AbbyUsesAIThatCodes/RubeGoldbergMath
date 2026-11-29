// Development server: bundles src/ on the fly with esbuild and serves public/.
// Set SERVE_DIR=dist (or site) to serve a finished build instead.
import { context } from 'esbuild';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const port = Number(process.env.PORT || 5173);
const root = process.env.SERVE_DIR;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.woff2': 'font/woff2', '.txt': 'text/plain' };
let bundle = null;
if (!root) {
  const ctx = await context({ entryPoints: ['src/app.js'], bundle: true, format: 'esm', write: false, outfile: 'app.js', sourcemap: 'inline', logLevel: 'warning' });
  bundle = async () => (await ctx.rebuild()).outputFiles[0].contents;
}
const fontMap = {
  '/fonts/comic-neue-regular.woff2': 'node_modules/@fontsource/comic-neue/files/comic-neue-latin-400-normal.woff2',
  '/fonts/comic-neue-bold.woff2': 'node_modules/@fontsource/comic-neue/files/comic-neue-latin-700-normal.woff2',
};
export const server = createServer(async (req, res) => {
  let url = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (url.endsWith('/')) url += 'index.html';
  try {
    let body;
    if (!root && url === '/app.js') body = await bundle();
    else if (!root && fontMap[url]) body = await readFile(fontMap[url]);
    else {
      const base = path.resolve(root || 'public'), file = path.resolve(base, '.' + url);
      if (!file.startsWith(base)) throw new Error('outside');
      body = await readFile(file);
    }
    res.writeHead(200, { 'content-type': types[path.extname(url)] || 'application/octet-stream', 'cache-control': 'no-store' });
    res.end(body);
  } catch { res.writeHead(404); res.end('Not found'); }
}).listen(port, () => console.log(`The Great Contraption: http://localhost:${port}/${root ? ` (serving ${root})` : ''}`));
