// Content checks: run `node academy/tests/check-content.cjs`. Exits non-zero on any problem.
const fs = require('fs'), path = require('path'), vm = require('vm');
const site = path.join(__dirname, '../site');
const ctx = { window: {}, console }; ctx.window.FFA = ctx.FFA = { modules: [], topics: {}, quizzes: {}, qa: {}, errors: {}, glossary: [], insights: [], flows: [] };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(site, 'content/manifest.js'), 'utf8'), ctx);
for (const f of ctx.window.FFA_MANIFEST) vm.runInContext(fs.readFileSync(path.join(site, f), 'utf8'), ctx, { filename: f });
const F = ctx.FFA, problems = [];
const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const terms = new Set(F.glossary.map(g => slug(g.term)));
const topicIds = new Set(F.modules.flatMap(m => m.sections.flatMap(s => s.topics.map(t => t[0]))));
const dupTerms = F.glossary.map(g => slug(g.term)).filter((t, i, a) => a.indexOf(t) !== i);
if (dupTerms.length) problems.push('duplicate glossary terms: ' + dupTerms.join(', '));
const scan = (where, text) => { for (const m of String(text).matchAll(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g)) if (!terms.has(slug(m[1]))) problems.push(`${where}: glossary term missing: ${m[1]}`); };
for (const [id, t] of Object.entries(F.topics)) {
  if (!topicIds.has(id)) problems.push(`topic ${id} not listed in any module.json`);
  for (const k of ['learn', 'takeaways']) if (!t[k]) problems.push(`topic ${id}: missing ${k}`);
  for (const [k, v] of Object.entries(t)) scan(`topic ${id}.${k}`, Array.isArray(v) ? JSON.stringify(v) : v);
  const html = Object.values(t).filter(v => typeof v === 'string').join(' ');
  const n = Math.max(0, ...[...html.matchAll(/class="cite"[^>]*>\[(\d+)\]/g)].map(m => +m[1]));
  if (n > (t.sources || []).length) problems.push(`topic ${id}: cites [${n}] but has ${(t.sources || []).length} sources`);
}
for (const g of F.glossary) scan(`glossary ${g.term}`, g.def);
const qids = new Set();
for (const [key, qs] of [...Object.entries(F.quizzes), ...Object.entries(F.qa)]) for (const q of qs) {
  if (qids.has(q.id)) problems.push(`duplicate question id ${q.id}`); qids.add(q.id);
  if (!(q.answer >= 0 && q.answer < q.options.length)) problems.push(`${q.id}: answer index out of range`);
  if (q.topic && !topicIds.has(q.topic)) problems.push(`${q.id}: unknown topic ${q.topic}`);
  if (!q.source || !q.source.url) problems.push(`${q.id}: no source`);
  scan(q.id, q.q + q.explain + (q.scenario || '') + q.options.join(' '));
}
for (const [mod, list] of Object.entries(F.errors)) for (const e of list) {
  for (const t of e.topics) if (!topicIds.has(t)) problems.push(`error ${e.id}: unknown topic ${t}`);
  if (!e.sources.length) problems.push(`error ${e.id}: no source`);
}
{ // Daily insights: unique ids, known modules and topics, cited, required parts present.
  const modIds = new Set(F.modules.map(m => m.id)), seen = new Set();
  F.insights.forEach((x, i) => {
    const w = `insight ${x.id || '#' + i}`;
    if (!x.id || seen.has(x.id)) problems.push(`${w}: missing or duplicate id`); seen.add(x.id);
    ['title', 'problem', 'flow', 'resolution'].forEach(k => { if (!x[k] || !String(x[k]).trim()) problems.push(`${w}: missing ${k}`); });
    (x.modules || []).forEach(m => { if (!modIds.has(m)) problems.push(`${w}: unknown module ${m}`); }); if (!(x.modules || []).length) problems.push(`${w}: no modules`);
    (x.topics || []).forEach(t => { if (!F.topics[t]) problems.push(`${w}: topic not written: ${t}`); });
    if (!(x.sources || []).length) problems.push(`${w}: no sources`);
    scan(w, JSON.stringify(x));
  });
}
{ // Flow lab: every step reachable target exists, every entry balances, every flow cited.
  const fids = new Set();
  (F.flows || []).forEach(f => {
    const w = `flow ${f.id}`; if (fids.has(f.id)) problems.push(`${w}: duplicate id`); fids.add(f.id);
    if (!F.modules.some(m => m.id === f.module)) problems.push(`${w}: unknown module`);
    if (!f.steps[f.start]) problems.push(`${w}: start step missing`);
    if (!(f.sources || []).length) problems.push(`${w}: no sources`);
    (f.topics || []).forEach(t => { if (!F.topics[t]) problems.push(`${w}: topic not written: ${t}`); });
    const seen = new Set(), todo = [f.start];
    while (todo.length) { const k = todo.pop(); if (seen.has(k)) continue; seen.add(k); const st = f.steps[k]; if (!st) { problems.push(`${w}: step ${k} missing`); continue; }
      const d = st.entries.reduce((x, e) => x + e[1], 0), c = st.entries.reduce((x, e) => x + e[2], 0);
      if (Math.abs(d - c) > 0.001) problems.push(`${w}: step ${k} doesn't balance (${d} vs ${c})`);
      if (!st.end && !(st.choices || []).length) problems.push(`${w}: step ${k} has no choices and isn't an end`);
      (st.choices || []).forEach(([, n]) => todo.push(n)); }
    Object.keys(f.steps).forEach(k => { if (!seen.has(k)) problems.push(`${w}: step ${k} unreachable`); });
    scan(w, f.intro); Object.values(f.steps).forEach(st => { scan(w, st.did); scan(w, st.note); });
  });
}
const written = Object.keys(F.topics).length, total = topicIds.size;
console.log(`${written}/${total} topics written · ${F.glossary.length} glossary terms · ${qids.size} questions · ${Object.values(F.errors).flat().length} errors · ${F.insights.length} insights · ${(F.flows || []).length} flows`);
{ // The site loads the bundles, not the files in the manifest: they must match.
  const B = require('../tools/bundle.cjs'), b = B.build();
  for (const k of Object.keys(B.out)) if (!fs.existsSync(B.out[k]) || fs.readFileSync(B.out[k], 'utf8') !== b[k]) problems.push(`${path.basename(B.out[k])} is stale: run node academy/tools/bundle.cjs`);
}
if (problems.length) { console.error(problems.map(p => ' ✗ ' + p).join('\n')); process.exit(1); }
console.log('content check passed');
