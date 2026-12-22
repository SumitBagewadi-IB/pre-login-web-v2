// Serves out/ at https://nx.test/ and the original preview HTML (source-html/) at https://orig.test/ using request interception.
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const OUT = ROOT + '/out', SRC = ROOT + '/source-html';
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.txt': 'text/plain', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png' };
const HEAD = process.env.NOCSP ? {} : (JSON.parse(fs.readFileSync(ROOT + '/security/headers.json', 'utf8')).all);   // security headers are applied to the Next pages
const routes = JSON.parse(fs.readFileSync(ROOT + '/lib/routes.json', 'utf8'));   // route -> source file
const exists = (f) => { try { return fs.statSync(f).isFile(); } catch (e) { return false; } };
function resolveNext(p) {
  p = decodeURIComponent(p);
  for (const f of p === '/' ? [OUT + '/index.html'] : [OUT + p, OUT + p + '.html', OUT + p + '/index.html']) if (exists(f)) return f;
  return null;
}
function resolveOrig(p) {
  p = decodeURIComponent(p);
  for (const f of [SRC + p, SRC + p + 'index.html', SRC + p + '/index.html', SRC + p + '.html']) if (exists(f) && !f.endsWith('/')) return f;
  return null;
}
async function serve(ctx) {
  await ctx.route('**/*', (route) => {
    const u = new URL(route.request().url());
    const host = { 'nx.test': resolveNext, 'orig.test': resolveOrig }[u.host];
    if (host) {
      const f = host(u.pathname);
      if (!f) return route.fulfill({ status: 404, body: 'not found ' + u.pathname });
      return route.fulfill({ status: 200, headers: u.host === 'nx.test' ? HEAD : {}, contentType: MIME[path.extname(f)] || 'application/octet-stream', body: fs.readFileSync(f) });
    }
    const img = route.request().resourceType() === 'image';
    if (u.host === 'image.indiabullssecurities.com' || u.host === 'image.ibullssecurities.com') { /* allowed by the CSP */ }
    return route.fulfill({ status: 200, contentType: img ? 'image/svg+xml' : 'text/plain', body: img ? '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"/>' : '' });
  });
}
// preview address of a source file (what the original site serves it at)
const origUrl = (rel) => rel === 'index.html' ? '/' : (rel.endsWith('/index.html') && !rel.startsWith('docs/') ? '/' + rel.slice(0, -10) : '/' + rel);
module.exports = { serve, routes, origUrl, ROOT, OUT, SRC, resolveNext };
