// Extracts field tables ("Field | Description", "Field | Value", "Option | Description" ...) from the 26D text in sources/txt,
// keyed by book code and section title. Used by drawn.cjs to draw setup pages from Oracle's own field names.
const fs = require('fs'), path = require('path');
const src = path.join(__dirname, '../sources');
const idx = JSON.parse(fs.readFileSync(path.join(src, 'index.json'))).books;
const slug = t => t.toLowerCase().replace(/\(.*\)/, '').trim().replace(/[^a-z0-9]+/g, '-');
const HEAD = /^(\s*)(Field|Field Name|Field or Check Box|Option|Attribute)(\s{3,})(Description|Value|Meaning|Action)\s*$/;

function tables() {
  const out = {};                                   // book -> title -> [{head, fields:[name]}]
  for (const [B, b] of Object.entries(idx)) {
    const book = B.toLowerCase(), file = path.join(src, 'txt', slug(b.title) + '.txt'), lf = path.join(src, book + '.links.tsv');
    if (!fs.existsSync(file) || !fs.existsSync(lf)) continue;
    const titles = new Set(fs.readFileSync(lf, 'utf8').split('\n').map(l => l.split('\t')[0]).filter(Boolean));
    const L = fs.readFileSync(file, 'utf8').split('\n'); let sec = null, at = 0, sub = null;
    for (let i = 0; i < L.length; i++) {
      const t = L[i].trim(); if (titles.has(t) && i > 150) { sec = t; at = i; sub = null; }
      else if (sec && /^[A-Z][A-Za-z0-9,'()\-\/]*( [A-Za-z0-9,'()\-\/&]+){0,7}$/.test(L[i]) && !/[.:]$/.test(t)) { sub = t; at = i; }
      const h = L[i].match(HEAD); if (!h || !sec) continue;
      const c0 = h[1].length, c1 = c0 + h[2].length + h[3].length, rows = []; let gap = 0;
      for (let k = i + 1; k < L.length; k++) {
        const l = L[k];
        if (!l.trim()) { if (++gap > 6) break; continue; }
        const first = l.search(/\S/);
        if (/Oracle Fusion Cloud|^\s*\d+\s*$/.test(l) || first > c1 + 40 || l.startsWith(b.title.replace(/\s*\(.*/, ''))) continue;
        if (first < c0 || HEAD.test(l)) break;
        gap = 0;
        const cell = l.slice(c0, c1).replace(/\s{2,}.*$/, '').trim(), rest = l.slice(c0 + cell.length).trim();
        if (first >= c1 - 1) continue;                // description continuation
        if (!cell) continue;
        if (!rest && rows.length && rows[rows.length - 1].open) rows[rows.length - 1].name += ' ' + cell;
        else rows.push({ name: cell, desc: rest, open: !rest });
        if (rest) rows[rows.length - 1].open = false;
      }
      const fields = rows.map(r => ({ name: r.name.replace(/\s+/g, ' '), desc: r.desc })).filter(r => !/^Note\b/.test(r.name) && r.name.length <= 45 && !/[.:;]$/.test(r.name) && /^[A-Z0-9]/.test(r.name));
      if (fields.length >= 3) ((out[book] = out[book] || {})[sec] = out[book][sec] || []).push({ head: h[2] + '|' + h[4], fields, sub, dist: i - at, line: i });
    }
  }
  return out;
}
module.exports = { tables };
if (require.main === module) {
  const T = tables(); let n = 0;
  for (const b in T) for (const s in T[b]) n += T[b][s].length;
  console.log(n, 'tables');
  const [b, s] = process.argv.slice(2); if (b) console.log(JSON.stringify(T[b][s], null, 1));
}
