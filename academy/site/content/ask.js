// Ask: answer a free-text question from the course itself, offline.
// FFA.askIndex(F) splits topics, insights, errors, Q&A, glossary and flows into passages ({text, cites, title, kind, href}).
// FFA.askRank(q, idx, n) scores passages with BM25 over stemmed words; the page shows the top ones, and in the Claude copy
// sends them to Claude as the only material it may answer from.
(function () {
const STOP = new Set('a an and are as at be by can do does for from has have how i if in into is it its me my of on or our so than that the their them then there these this to us was we what when where which who why will with without you your should would could not no any all also after before'.split(' '));
const stem = w => w.replace(/'s$/, '').replace(/(ies)$/, 'y').replace(/(ing|ed|es|s)$/, '').replace(/(.)\1$/, '$1');
const words = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').split(' ').filter(w => w.length > 1 && !STOP.has(w)).map(stem);
const strip = h => String(h ?? '').replace(/<[^>]+>/g, ' ').replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, a, b) => b || a).replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&[a-z#0-9]+;/g, ' ').replace(/\s+/g, ' ').trim();
const CITE = /<a class="cite" href="([^"]+)"[^>]*title="([^"]*)"[^>]*>\[\d+\]<\/a>/g;
// One HTML block → passages at paragraph, list-item and table-row boundaries; each keeps the sources it cites.
const chunks = html => String(html ?? '').split(/<\/p>|<\/li>|<\/tr>|<br\s*\/?>/i).map(h => {
  const cites = []; h.replace(CITE, (m, url, label) => { if (!cites.some(c => c.url === url)) cites.push({ url, label }); return ''; });
  return { text: strip(h.replace(CITE, '')), cites };
}).filter(c => c.text.length > 25);

FFA.askIndex = F => {
  const out = [], add = (title, kind, href, html, extraCites) => chunks(html).forEach(c => out.push({ title, kind, href, text: c.text, cites: c.cites.length ? c.cites : (extraCites || []) }));
  const BLOCKS = ['concept', 'process', 'accounting', 'config', 'flow', 'example', 'usecases', 'gotchas', 'errors', 'reports', 'security', 'takeaways'];
  F.modules.forEach(m => m.sections.forEach(s => s.topics.forEach(([id, title]) => {
    const t = F.topics[id]; if (!t) return;
    BLOCKS.forEach(k => { const v = t[k]; if (v) add(title, m.title + ' topic', `#t--${m.id}--${id}`, Array.isArray(v) ? v.flat().join('</p>') : v); });
  })));
  (F.insights || []).forEach(i => ['problem', 'config', 'resolution', 'why'].concat(['flow']).forEach(k => {
    const v = i[k]; if (!v) return;
    add(i.title, 'Insight', `#insight--${i.id}`, k === 'flow' && Array.isArray(v) ? v.map(([a, b]) => a + ': ' + b).join('</p>') : v);
  }));
  F.modules.forEach(m => {
    (F.errors[m.id] || []).forEach(e => add(e.title, m.title + ' error', `#errors--${m.id}--${e.id}`, [e.title, e.cause, [].concat(e.fix || []).join('</p>'), e.prevention].filter(Boolean).join('</p>'), (e.sources || []).map(s => ({ url: s.url, label: s.label }))));
    (F.qa[m.id] || []).forEach(x => add(strip(x.q), m.title + ' Q&A', `#qa--${m.id}`, strip(x.q) + ' ' + x.explain, x.source ? [{ url: x.source.url, label: x.source.label }] : []));
  });
  (F.glossary || []).forEach(g => add(g.term, 'Glossary', `#glossary--${g.term.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`, g.term + ': ' + g.def));
  (F.flows || []).forEach(f => Object.entries(f.steps).forEach(([sid, st]) => add(f.title + ' › ' + st.title, 'Flow lab', `#flow--${f.id}--${sid}`, [st.did, st.note].filter(Boolean).join('</p>'), (f.sources || []).map(s => ({ url: s.url, label: s.label })))));
  // Term statistics for BM25.
  const df = {}; let len = 0;
  out.forEach(p => { p.w = words(p.title + ' ' + p.text); p.tw = new Set(words(p.title)); len += p.w.length; new Set(p.w).forEach(w => { df[w] = (df[w] || 0) + 1; }); });
  return { passages: out, df, avg: len / (out.length || 1) };
};

FFA.askRank = (q, idx, n = 8) => {
  const qw = [...new Set(words(q))]; if (!qw.length) return [];
  const N = idx.passages.length, k1 = 1.2, b = 0.75;
  const idf = Object.fromEntries(qw.map(w => [w, Math.log(1 + (N - (idx.df[w] || 0) + 0.5) / ((idx.df[w] || 0) + 0.5))]));
  const scored = [];
  idx.passages.forEach(p => {
    let s = 0, hit = 0;
    qw.forEach(w => { let tf = 0; for (const x of p.w) if (x === w) tf++; if (!tf) return; hit++; s += idf[w] * tf * (k1 + 1) / (tf + k1 * (1 - b + b * p.w.length / idx.avg)) + (p.tw.has(w) ? idf[w] * 0.5 : 0); });
    if (hit) scored.push({ p, s: s * (0.5 + hit / qw.length) }); // reward passages that cover more of the question
  });
  scored.sort((a, b) => b.s - a.s);
  const res = []; // at most two passages per page, so the answer spans pages
  for (const x of scored) { if (res.filter(r => r.p.href === x.p.href).length >= 2) continue; res.push(x); if (res.length >= n) break; }
  return res.map(x => Object.assign({ score: x.s }, x.p));
};
// The passage with its neighbours on the same page, so Claude sees the sentence before and after a match.
FFA.askContext = (h, idx) => {
  const P = idx.passages, i = P.indexOf(idx.passages.find(p => p.href === h.href && p.text === h.text));
  return [P[i - 1], P[i], P[i + 1]].filter(p => p && p.href === h.href).map(p => p.text).join(' ');
};
FFA.askWords = words;
})();
