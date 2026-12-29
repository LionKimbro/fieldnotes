// Build a static publication from explicitly listed report assets.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const out = path.join(root, 'site');
const reports = JSON.parse(fs.readFileSync(path.join(root, 'reports', 'manifest.json'), 'utf8'));
const escape = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slugs = new Set();
fs.rmSync(out, {recursive: true, force: true});
fs.mkdirSync(out, {recursive: true});
for (const report of reports) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(report.slug) || slugs.has(report.slug)) throw Error('Invalid or duplicate report slug');
  slugs.add(report.slug);
  if (!report.title || !report.description || !report.date || !Array.isArray(report.files) || !report.files.includes('index.html')) throw Error('Incomplete report: ' + report.slug);
  const from = path.join(root, 'reports', report.slug);
  const to = path.join(out, 'reports', report.slug);
  fs.mkdirSync(to, {recursive: true});
  for (const file of report.files) {
    if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]*$/.test(file)) throw Error('Invalid runtime path: ' + file);
    fs.cpSync(path.join(from, file), path.join(to, file), {recursive: true, dereference: false, errorOnExist: true});
  }
}
const cards = reports.map(r => `<article><p class="date">${escape(r.date)}</p><h2><a href="reports/${r.slug}/index.html">${escape(r.title)}</a></h2><p>${escape(r.description)}</p></article>`).join('\n');
fs.writeFileSync(path.join(out, 'index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Fieldnotes · Reports</title><style>body{margin:0;background:#f6f4ee;color:#202e30;font-family:Georgia,serif}main{max-width:760px;margin:5rem auto;padding:0 1.5rem}header{border-bottom:2px solid #233b3d;padding-bottom:2rem}h1{font-size:3rem;margin:.3em 0}h2{font-size:1.65rem}p{line-height:1.6}article{padding:1.4rem 0;border-bottom:1px solid #c7cbc3}.date{font:small sans-serif;text-transform:uppercase;letter-spacing:.1em;color:#586866}a{color:inherit}a:hover{color:#a43f29}</style></head><body><main><header><p class="date">Independent reporting</p><h1>Fieldnotes</h1><p>Interactive reports, timelines, and sources.</p></header>${cards}</main></body></html>`);
console.log(`Built ${reports.length} report(s) in site/`);
