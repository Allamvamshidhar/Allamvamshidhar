(function () {
'use strict';
const F = window.FFA;
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const strip = h => String(h ?? '').replace(/<[^>]+>/g, ' ').replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, a, b) => b || a).replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ').trim();
const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const LS = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage unavailable */ } } };
const PATHS = [['process', '1. How to use'], ['config', '2. Configuration'], ['whatsnew', "3. What's New"], ['qa', '4. Q&A']];
const LEVEL = { basic: 'Basic', intermediate: 'Intermediate', advanced: 'Advanced' };
// Topic blocks, in display order. Errors are added automatically from errors.js by topic id.
const BLOCKS = [['learn', "What you'll learn"], ['concept', 'Concept'], ['process', 'Process (How to use)'], ['accounting', 'Accounting impact'],
  ['config', 'Configuration'], ['flow', 'Process flow'], ['example', 'Real-life example'], ['usecases', 'Use cases'], ['gotchas', 'Gotchas and easy-to-miss rules'],
  ['errors', 'Common errors and fixes'], ['reports', 'Reports and spreadsheets'], ['security', 'Security'], ['whatsnew', "What's New"], ['takeaways', 'Key takeaways'], ['sources', 'Sources']];

// ---------- progress: localStorage, synced to the viewer's claude.ai account when available ----------
let P = { done: {}, quiz: {}, wrong: {}, ins: { seen: {} }, at: 0 };
try { const s = JSON.parse(LS.get('ffa-progress') || 'null'); if (s) P = Object.assign(P, s); } catch (e) { /* ignore corrupt progress */ }
if (!P.ins || !P.ins.seen) P.ins = { seen: {} };
let remote = null, syncTimer = null, syncState = 'local';
function save() {
  P.at = Date.now(); LS.set('ffa-progress', JSON.stringify(P));
  if (!remote) return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(() => remote.set(JSON.parse(JSON.stringify(P))).then(() => setSync('synced'), () => setSync('local')), 1200);
}
function setSync(s) { syncState = s; const el = $('#syncNote'); if (el) el.textContent = syncNote(); }
const syncNote = () => syncState === 'synced' ? 'Progress syncs to your claude.ai account.' : 'Progress is saved in this browser.';
// Merge another device's progress: completions and best scores never shrink; the newer state wins for wrong answers.
// shortcut: an "undo complete" on one device is re-added by another device that still has it; add per-topic timestamps if that matters.
function merge(o) {
  if (!o) return false;
  const before = JSON.stringify(P);
  Object.keys(o.done || {}).forEach(id => { if (!P.done[id]) P.done[id] = o.done[id]; });
  Object.keys(o.quiz || {}).forEach(k => { const a = P.quiz[k], b = o.quiz[k]; if (!a || b.best > a.best) P.quiz[k] = b; });
  Object.entries((o.ins || {}).seen || {}).forEach(([id, t]) => { if (!P.ins.seen[id] || t < P.ins.seen[id]) P.ins.seen[id] = t; });
  if ((o.at || 0) > (P.at || 0)) { P.wrong = Object.assign({}, o.wrong || {}); P.at = o.at; }
  return JSON.stringify(P) !== before;
}
async function initSync() {
  try {
    if (!window.claude || !window.claude.use) return;
    const [user, db] = await Promise.all([window.claude.use('user'), window.claude.use('db')]);
    const id = user && db && await user.id();
    if (!id) return;
    remote = db.collection('data/users/' + id).doc('progress');
    const snap = await remote.get();
    const had = snap.exists ? snap.data() : null;
    if (merge(had)) { LS.set('ffa-progress', JSON.stringify(P)); render(); }
    setSync('synced');
    if (!had || JSON.stringify(had) !== JSON.stringify(P)) save();
  } catch (e) { setSync('local'); }
}

// ---------- content helpers ----------
const mods = () => F.modules.slice().sort((a, b) => a.order - b.order);
const mod = id => F.modules.find(m => m.id === id);
const topicRefs = m => m.sections.flatMap(s => s.topics.map(([id, title, level]) => ({ id, title, level, section: s, module: m })));
let tref = null; // topic id -> ref, across modules, for quiz "learn it" links
const topicRef = id => (tref = tref || Object.fromEntries(F.modules.flatMap(topicRefs).map(r => [r.id, r])))[id];
const topicLink = r => `<a href="#t--${r.module.id}--${r.id}">${esc(r.section.id)}.${r.section.topics.findIndex(t => t[0] === r.id) + 1} ${esc(r.title)}</a>`;
const written = m => topicRefs(m).filter(t => F.topics[t.id]);
const quizKey = (m, s) => m.id + '/' + s.id;
function modStats(m) {
  const w = written(m), d = w.filter(t => P.done[t.id]).length;
  return { total: topicRefs(m).length, written: w.length, done: d, pct: w.length ? Math.round(d / w.length * 100) : 0 };
}
const bank = m => F.qa[m.id] || [];
const allQuestions = () => [...Object.values(F.quizzes).flat(), ...Object.values(F.qa).flat()];
const termIndex = () => Object.fromEntries(F.glossary.map(g => [slug(g.term), g]));

// [[Term]] or [[Term|shown text]] -> glossary link with the definition as a tooltip.
function rich(html) {
  const idx = termIndex();
  return String(html ?? '').replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, term, shown) => {
    const g = idx[slug(term)];
    return `<a class="term" href="#glossary--${slug(term)}" title="${esc(g ? strip(g.def) : 'Glossary entry coming soon')}">${esc(shown || term)}</a>`;
  });
}
const srcLinks = list => (list || []).map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join(' · ');
const levelChip = l => l ? `<span class="chip lv-${l}">${LEVEL[l]}</span>` : '';
const tagChip = t => t === 'community' ? '<span class="chip tag">⚠ Community-sourced</span>' : t === 'field' ? '<span class="chip tag">⚠ Unverified — field knowledge</span>' : '';

// ---------- sidebar ----------
function renderSide(route) {
  const cur = route.join('/');
  let h = `<div class="tools"><a href="#" class="${cur === '' ? 'on' : ''}">Dashboard</a><a href="#ask" class="${cur === 'ask' ? 'on' : ''}">Ask a question</a><a href="#revise" class="${cur === 'revise' ? 'on' : ''}">Revise weak areas (${Object.keys(P.wrong).length})</a><a href="#insights" class="${/^insights?$/.test(route[0]) ? 'on' : ''}">Daily insights${insNew() ? ' <span class="dot" aria-label="new"></span>' : ''}</a><a href="#flows" class="${/^flows?$/.test(route[0]) ? 'on' : ''}">Flow lab</a><a href="#tricks" class="${route[0] === 'tricks' ? 'on' : ''}">Consultant tricks</a><a href="#glossary" class="${route[0] === 'glossary' ? 'on' : ''}">Glossary</a><a href="#guides" class="${route[0] === 'guides' ? 'on' : ''}">Oracle guides (offline)</a></div>`;
  mods().forEach(m => {
    const st = modStats(m), open = route[1] === m.id ? ' open' : '';
    h += `<details${open}><summary>${esc(m.title)} <small>${st.pct}%</small></summary><a href="#m--${m.id}" style="display:block;padding:3px 8px;font-size:13px">Overview and learning path</a>`;
    PATHS.forEach(([pid, plabel]) => {
      const secs = m.sections.filter(s => s.path === pid);
      if (pid === 'qa') {
        h += `<h5>${plabel}</h5><ul>`;
        if (F.qaCount[m.id]) h += `<li><a href="#qa--${m.id}" class="${cur === 'qa/' + m.id ? 'on' : ''}">Q&amp;A bank (${F.qaCount[m.id]})</a></li><li><a href="#cards--${m.id}" class="${cur === 'cards/' + m.id ? 'on' : ''}">Flashcards</a></li>`;
        if (F.errors[m.id]) h += `<li><a href="#errors--${m.id}" class="${cur === 'errors/' + m.id ? 'on' : ''}">Errors and solutions (${F.errors[m.id].length})</a></li>`;
        h += '</ul>';
      }
      if (!secs.length) return;
      if (pid !== 'qa') h += `<h5>${plabel}</h5>`;
      secs.forEach(s => {
        h += `<div class="sec">${esc(s.id)}. ${esc(s.title)}</div><ul>`;
        s.topics.forEach(([id, title]) => {
          h += F.topics[id]
            ? `<li><a href="#t--${m.id}--${id}" class="${route[2] === id ? 'on' : ''}"><i class="tick${P.done[id] ? ' y' : ''}"></i>${esc(title)}</a></li>`
            : `<li><span title="Planned"><i class="tick"></i>${esc(title)}</span></li>`;
        });
        const q = F.quizzes[quizKey(m, s)];
        if (q) { const r = P.quiz[quizKey(m, s)]; h += `<li><a class="quizlink${cur === 'quiz/' + quizKey(m, s) ? ' on' : ''}" href="#quiz--${m.id}--${s.id}">✎ Section quiz${r ? ` (best ${r.best}/${r.total})` : ''}</a></li>`; }
        h += '</ul>';
      });
    });
    h += '</details>';
  });
  $('#side').innerHTML = h;
  let t = 0, d = 0; mods().forEach(m => { const s = modStats(m); t += s.written; d += s.done; });
  const pct = t ? Math.round(d / t * 100) : 0;
  $('#overallBar').style.width = pct + '%'; $('#overallLbl').textContent = `${pct}% complete`;
}

// ---------- pages ----------
function dashboard() {
  let h = `<h1>Fusion Financials Academy</h1><p class="lede">Oracle Fusion Cloud Financials from zero, process and configuration, checked against Oracle Help Center. Every module follows the same path: <b>How to use → Configuration → What's New → Q&amp;A</b>.</p><div class="cards">`;
  { const t = todayIns(); if (t) h += `<div class="status ${insNew() ? 'ok' : 'info'}" style="margin-bottom:14px"><b>${insNew() ? 'New today' : 'Today'}: </b><a href="#insight--${t.id}">${esc(t.title)}</a> <small>(${esc(insMods(t))})</small> · <a href="#insights">All insights</a></div>`; }
  mods().forEach(m => {
    const s = modStats(m), quizzes = m.sections.map(x => P.quiz[quizKey(m, x)]).filter(Boolean);
    const avg = quizzes.length ? Math.round(quizzes.reduce((a, q) => a + q.best / q.total, 0) / quizzes.length * 100) : null;
    h += `<div class="card"><h3><a href="#m--${m.id}">${esc(m.title)}</a></h3><p>${esc(m.summary)}</p><div class="big">${s.pct}%</div>
      <span class="meter" style="width:100%"><i style="width:${s.pct}%"></i></span>
      <p style="margin-top:8px">${s.done} of ${s.written} written topics done · ${s.total - s.written} planned${avg !== null ? ` · quiz average ${avg}%` : ''}</p></div>`;
  });
  h += '</div>';
  const wrong = Object.keys(P.wrong).length;
  h += `<div class="status info">${wrong ? `You have <b>${wrong}</b> question${wrong === 1 ? '' : 's'} to revise. <a href="#revise">Revise weak areas →</a>` : 'Wrong quiz answers collect in <a href="#revise">Revise weak areas</a> so you can retry them.'}</div>`;
  h += `<p class="lede" style="margin-top:20px" id="syncNote">${syncNote()}</p>`;
  return h;
}

function modulePage(m) {
  const s = modStats(m);
  let h = `<div class="crumb"><a href="#">Dashboard</a></div><h1>${esc(m.title)}</h1><p class="lede">${esc(m.summary)}${m.release ? ` <span class="chip rel">Docs: ${esc(m.release)}</span>` : ''}</p>
    <p>${s.done} of ${s.written} written topics complete (${s.total} in the full map).</p>`;
  PATHS.forEach(([pid, label]) => {
    const secs = m.sections.filter(x => x.path === pid);
    if (!secs.length && pid !== 'qa') return;
    h += `<h2 style="margin-top:24px">${label}</h2>`;
    if (pid === 'qa') {
      h += '<div class="bar">' + (F.qaCount[m.id] ? `<a class="btn" href="#qa--${m.id}">Q&amp;A bank</a><a class="btn" href="#cards--${m.id}">Flashcards</a>` : '') + (F.errors[m.id] ? `<a class="btn" href="#errors--${m.id}">Errors and solutions</a>` : '') + FLOWS().filter(f => f.module === m.id).map(f => `<a class="btn primary" href="#flow--${f.id}">Flow lab: ${esc(f.title.split(':')[1].split(',')[0].trim())}</a>`).join('') + '</div>';
    }
    secs.forEach(sec => {
      h += `<h3>${esc(sec.id)}. ${esc(sec.title)}</h3><ul>`;
      sec.topics.forEach(([id, title, lv]) => { h += `<li>${F.topics[id] ? `<a href="#t--${m.id}--${id}">${esc(title)}</a>` : `${esc(title)} <small style="color:var(--muted)">(planned)</small>`} ${levelChip(lv)}${P.done[id] ? ' ✓' : ''}</li>`; });
      h += '</ul>';
      if (F.quizzes[quizKey(m, sec)]) h += `<p><a href="#quiz--${m.id}--${sec.id}">✎ Section quiz</a></p>`;
    });
  });
  return h;
}

function flowHtml(v) {
  if (!Array.isArray(v)) return rich(v);
  return '<div class="flow">' + v.map((st, i) => { const [t, d] = Array.isArray(st) ? st : [st, '']; return (i ? '<span class="arr" aria-hidden="true">→</span>' : '') + `<div class="box"><b>${esc(t)}</b>${rich(d)}</div>`; }).join('') + '</div>';
}

function topicPage(m, id) {
  const t = F.topics[id], ref = topicRefs(m).find(r => r.id === id);
  if (!t || !ref) return notFound();
  const errs = (F.errors[m.id] || []).filter(e => e.topics.includes(id));
  let h = `<div class="crumb"><a href="#m--${m.id}">${esc(m.title)}</a> › ${esc(ref.section.id)}. ${esc(ref.section.title)}</div>
    <h1>${esc(ref.title)}</h1><p>${levelChip(ref.level)}${t.release ? `<span class="chip rel">Docs: ${esc(t.release)}</span>` : ''}</p>`;
  BLOCKS.forEach(([k, label]) => {
    let body = t[k];
    if (k === 'errors') {
      if (!errs.length && !body) return;
      body = (body ? rich(body) : '') + (errs.length ? '<ul>' + errs.map(e => `<li><a href="#errors--${m.id}--${e.id}">${esc(e.title)}</a> ${tagChip(e.tag)}</li>`).join('') + '</ul>' : '');
    } else if (!body) return;
    else if (k === 'flow') body = flowHtml(body);
    else if (k === 'sources') body = '<ol>' + body.map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>${s.note ? ` — ${esc(s.note)}` : ''}</li>`).join('') + '</ol>';
    else body = rich(body);
    h += `<section class="block b-${k}"><h2>${label}</h2>${body}</section>`;
  });
  const ins = INS().filter(x => (x.topics || []).includes(id));
  if (ins.length) h += `<section class="block b-errors"><h2>Details people miss</h2><ul>${ins.map(x => `<li><a href="#insight--${x.id}">${esc(x.title)}</a>${x.modules.length > 1 ? ` <small>(${esc(insMods(x))})</small>` : ''}</li>`).join('')}</ul></section>`;
  const fl = (F.flows || []).filter(f => (f.topics || []).includes(id));
  if (fl.length) h += `<section class="block b-accounting"><h2>Try it in the Flow lab</h2><ul>${fl.map(f => `<li><a href="#flow--${f.id}">${esc(f.title)}</a></li>`).join('')}</ul></section>`;
  const avail = written(m), i = avail.findIndex(r => r.id === id), prev = avail[i - 1], next = avail[i + 1];
  h += `<div class="bar"><button class="btn ${P.done[id] ? '' : 'primary'}" id="doneBtn">${P.done[id] ? '✓ Completed (undo)' : 'Mark as complete'}</button>${window.self === window.top ? '<button class="btn" onclick="print()">Print</button>' : ''}`;
  const tq = (F.quizzes[quizKey(m, ref.section)] || []).filter(q => q.topic === id).length;
  if (tq) h += `<a class="btn" href="#quiz--${m.id}--${ref.section.id}--${id}">Topic quiz (${tq})</a>`;
  if (F.quizzes[quizKey(m, ref.section)]) h += `<a class="btn" href="#quiz--${m.id}--${ref.section.id}">Section quiz</a>`;
  h += `</div><div class="pager"><span>${prev ? `<a href="#t--${m.id}--${prev.id}">← ${esc(prev.title)}</a>` : ''}</span><span>${next ? `<a href="#t--${m.id}--${next.id}">${esc(next.title)} →</a>` : ''}</span></div>`;
  return { html: h, after() { $('#doneBtn').onclick = () => { if (P.done[id]) delete P.done[id]; else P.done[id] = Date.now(); save(); render(); }; } };
}

// One renderer for section quizzes and the revise view. key=null means "don't record a section score".
function quizPage(title, crumb, qs, key, covers) {
  if (!qs.length) return `${crumb}<h1>${esc(title)}</h1><div class="status info">No questions here yet.</div>`;
  let h = `${crumb}<h1>${esc(title)}</h1><p class="lede">${qs.length} questions. Pick one answer each, then check. Wrong answers go to Revise weak areas.</p>`;
  if (covers) {
    const refs = [...new Set(qs.map(q => q.topic))].map(topicRef).filter(Boolean), todo = refs.filter(r => !P.done[r.id]);
    h += `<div class="status ${todo.length ? 'info' : 'ok'}">This quiz covers ${refs.length === 1 ? 'one topic' : refs.length + ' topics'}: <ul>${refs.map(r => `<li>${topicLink(r)} ${P.done[r.id] ? '✓' : '<small>(not completed yet)</small>'}</li>`).join('')}</ul>${todo.length ? 'Finish the unchecked topics first, or take a topic quiz from the end of each topic.' : ''}</div>`;
  }
  h += '<form id="quiz">';
  qs.forEach((q, i) => {
    h += `<div class="q" data-i="${i}">${q.scenario ? `<div class="scen"><b>Scenario:</b> ${rich(q.scenario)}</div>` : ''}<p><b>${i + 1}.</b> ${rich(q.q)} ${levelChip(q.level)}</p>`;
    q.options.forEach((o, j) => { h += `<label><input type="radio" name="q${i}" value="${j}"> <span>${rich(o)}</span></label>`; });
    h += '<div class="exp" hidden></div></div>';
  });
  h += '<div class="bar"><button class="btn primary" type="submit">Check answers</button><button class="btn" type="reset">Clear</button></div><div id="score"></div></form>';
  return { html: h, after() {
    const form = $('#quiz');
    form.onreset = () => setTimeout(() => { form.querySelectorAll('.exp').forEach(e => { e.hidden = true; }); form.querySelectorAll('label').forEach(l => l.className = ''); $('#score').innerHTML = ''; });
    form.onsubmit = ev => {
      ev.preventDefault(); let score = 0;
      qs.forEach((q, i) => {
        const box = form.querySelector(`.q[data-i="${i}"]`), picked = form.querySelector(`input[name="q${i}"]:checked`), ok = picked && +picked.value === q.answer;
        if (ok) { score++; delete P.wrong[q.id]; } else P.wrong[q.id] = Date.now();
        box.querySelectorAll('label').forEach((l, j) => { l.className = j === q.answer ? 'right' : (picked && +picked.value === j ? 'wrong' : ''); });
        const exp = box.querySelector('.exp'); exp.hidden = false;
        const tr = topicRef(q.topic);
        exp.innerHTML = `<b>${ok ? '✓ Correct.' : '✗ Not quite.'}</b> ${rich(q.explain)}${tr ? `<br><small>Learn it in the course: ${topicLink(tr)}</small>` : ''}${q.source ? `<br><small>Oracle source: ${srcLinks([q.source])}</small>` : ''}`;
      });
      if (key) { const prev = P.quiz[key]; P.quiz[key] = { best: Math.max(score, prev ? prev.best : 0), last: score, total: qs.length, at: Date.now() }; }
      save(); renderSide(route());
      $('#score').innerHTML = `<div class="status ${score / qs.length >= 0.7 ? 'ok' : 'no'}">You scored ${score} of ${qs.length}.</div>`;
    };
  } };
}

function qaPage(m) {
  const qs = bank(m);
  const tags = [...new Set(qs.flatMap(q => q.tags || []))].sort();
  let h = `<div class="crumb"><a href="#m--${m.id}">${esc(m.title)}</a></div><h1>${esc(m.title)}: Q&amp;A bank</h1><p class="lede">Easy-to-miss rules, support scenarios and interview questions. Open a question to see the answer. <a href="#cards--${m.id}">Flashcard mode →</a></p>
    <input class="filter" id="qaf" type="search" placeholder="Filter questions…"><div class="bar"><select id="qat" class="btn"><option value="">All tags</option>${tags.map(t => `<option>${esc(t)}</option>`).join('')}</select><span id="qac" style="color:var(--muted);font-size:14px"></span></div><div id="qal"></div>`;
  return { html: h, after() {
    const draw = () => {
      const f = $('#qaf').value.toLowerCase(), tg = $('#qat').value;
      const list = qs.filter(q => (!tg || (q.tags || []).includes(tg)) && (!f || strip(q.q + ' ' + (q.scenario || '') + ' ' + q.explain).toLowerCase().includes(f)));
      $('#qac').textContent = `${list.length} of ${qs.length}`;
      $('#qal').innerHTML = list.map(q => `<details class="q"><summary>${q.scenario ? `<i>${rich(q.scenario)}</i> ` : ''}<b>${rich(q.q)}</b> ${levelChip(q.level)}</summary><div class="exp"><b>Answer:</b> ${rich(q.options[q.answer])}<br>${rich(q.explain)}${q.source ? `<br><small>Source: ${srcLinks([q.source])}</small>` : ''}</div></details>`).join('');
    };
    $('#qaf').oninput = draw; $('#qat').onchange = draw; draw();
  } };
}

function cardsPage(m) {
  const qs = bank(m);
  if (!qs.length) return `<h1>Flashcards</h1><div class="status info">No questions yet.</div>`;
  let i = 0, flipped = false;
  const h = `<div class="crumb"><a href="#m--${m.id}">${esc(m.title)}</a></div><h1>${esc(m.title)}: Flashcards</h1><p class="lede">Tap the card to flip it. "Missed it" adds the card to Revise weak areas.</p>
    <div class="flash" id="fc" tabindex="0" role="button" aria-label="Flip card"></div>
    <div class="bar"><button class="btn" id="fprev">←</button><button class="btn" id="fmiss">Missed it</button><button class="btn primary" id="fgot">Knew it</button><button class="btn" id="fnext">→</button><button class="btn" id="fshuf">Shuffle</button><span id="fpos" style="color:var(--muted)"></span></div>`;
  return { html: h, after() {
    const draw = () => {
      const q = qs[i];
      $('#fc').innerHTML = flipped
        ? `<div class="side-label">Answer</div><p><b>${rich(q.options[q.answer])}</b></p><p>${rich(q.explain)}</p>${q.source ? `<small>Source: ${srcLinks([q.source])}</small>` : ''}`
        : `<div class="side-label">Question ${levelChip(q.level)}</div>${q.scenario ? `<p><i>${rich(q.scenario)}</i></p>` : ''}<p style="font-size:18px"><b>${rich(q.q)}</b></p>`;
      $('#fpos').textContent = `${i + 1} / ${qs.length}`;
    };
    const go = d => { i = (i + d + qs.length) % qs.length; flipped = false; draw(); };
    $('#fc').onclick = e => { if (e.target.closest('a')) return; flipped = !flipped; draw(); };
    $('#fc').onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flipped = !flipped; draw(); } };
    $('#fprev').onclick = () => go(-1); $('#fnext').onclick = () => go(1);
    $('#fmiss').onclick = () => { P.wrong[qs[i].id] = Date.now(); save(); renderSide(route()); go(1); };
    $('#fgot').onclick = () => { delete P.wrong[qs[i].id]; save(); renderSide(route()); go(1); };
    $('#fshuf').onclick = () => { for (let k = qs.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [qs[k], qs[j]] = [qs[j], qs[k]]; } i = 0; flipped = false; draw(); };
    draw();
  } };
}

function errorsPage(m, focus) {
  const list = F.errors[m.id] || [];
  const topicTitle = id => (topicRefs(m).find(t => t.id === id) || {}).title || id;
  const card = e => `<article class="err" id="err-${e.id}"><h3>${esc(e.title)} ${tagChip(e.tag)}</h3>${e.message ? `<div class="msg">${esc(e.message)}</div>` : ''}<dl>
    <dt>Why</dt><dd>${rich(e.cause)}</dd><dt>Fix</dt><dd><ol>${e.fix.map(f => `<li>${rich(f)}</li>`).join('')}</ol></dd><dt>Prevent</dt><dd>${rich(e.prevention)}</dd>
    <dt>Topics</dt><dd>${e.topics.map(t => F.topics[t] ? `<a href="#t--${m.id}--${t}">${esc(topicTitle(t))}</a>` : esc(topicTitle(t))).join(', ')}</dd><dt>Sources</dt><dd>${srcLinks(e.sources)}</dd></dl></article>`;
  const h = `<div class="crumb"><a href="#m--${m.id}">${esc(m.title)}</a></div><h1>${esc(m.title)}: Errors and solutions</h1><p class="lede">Symptom → cause → fix → prevention. Each fix cites the Oracle doc that confirms it; anything not in the docs is tagged.</p>
    <input class="filter" id="ef" type="search" placeholder="Filter by message, symptom or cause…" value=""><p id="ec" style="color:var(--muted);font-size:14px"></p><div id="el"></div>`;
  return { html: h, after() {
    const draw = () => { const f = $('#ef').value.toLowerCase(); const l = list.filter(e => !f || strip([e.title, e.message, e.cause, e.fix.join(' '), e.prevention].join(' ')).toLowerCase().includes(f)); $('#ec').textContent = `${l.length} of ${list.length} entries`; $('#el').innerHTML = l.map(card).join(''); };
    $('#ef').oninput = draw; draw();
    if (focus) { const el = document.getElementById('err-' + focus); if (el) el.scrollIntoView(); }
  } };
}

function glossaryPage(focus) {
  const h = `<h1>Glossary</h1><p class="lede">Every Oracle term used in the course, in plain language. Terms in topics link here.</p><input class="filter" id="gf" type="search" placeholder="Filter terms…"><div id="gl"></div>`;
  return { html: h, after() {
    const draw = () => { const f = $('#gf').value.toLowerCase(); $('#gl').innerHTML = F.glossary.slice().sort((a, b) => a.term.localeCompare(b.term)).filter(g => !f || (g.term + ' ' + strip(g.def)).toLowerCase().includes(f)).map(g => `<div class="gl-term" id="g-${slug(g.term)}"><b>${esc(g.term)}</b><div>${rich(g.def)}</div>${g.source ? `<small>Source: ${srcLinks([g.source])}</small>` : ''}</div>`).join(''); };
    $('#gf').oninput = draw; draw();
    if (focus) { const el = document.getElementById('g-' + focus); if (el) el.scrollIntoView({ block: 'center' }); }
  } };
}

// Plain scored search: all words must match; title hits weigh more. shortcut: substring matching, fine for a few hundred pages; add an index if search gets slow.
function searchPage(q) {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const hits = [];
  const score = (title, text) => { const T = title.toLowerCase(), X = text.toLowerCase(); if (!words.every(w => T.includes(w) || X.includes(w))) return 0; return words.reduce((s, w) => s + (T.includes(w) ? 5 : 0) + (X.split(w).length - 1), 0); };
  const snip = text => { const X = text.toLowerCase(), at = Math.max(0, X.indexOf(words[0]) - 60); let s = esc(text.slice(at, at + 200)); words.forEach(w => { s = s.replace(new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), m => `<mark>${m}</mark>`); }); return (at ? '…' : '') + s + '…'; };
  mods().forEach(m => {
    written(m).forEach(r => { const t = F.topics[r.id], text = strip(BLOCKS.map(([k]) => k === 'sources' ? '' : (Array.isArray(t[k]) ? t[k].flat().join(' ') : t[k] || '')).join(' ')); const s = score(r.title, text); if (s) hits.push({ s, kind: m.title + ' topic', title: r.title, href: `#t--${m.id}--${r.id}`, text }); });
    (F.errors[m.id] || []).forEach(e => { const text = strip([e.message, e.cause, e.fix.join(' ')].join(' ')); const s = score(e.title, text); if (s) hits.push({ s, kind: m.title + ' error', title: e.title, href: `#errors--${m.id}--${e.id}`, text }); });
    (F.qa[m.id] || []).forEach(x => { const text = strip(x.explain); const s = score(strip(x.q), text); if (s) hits.push({ s: s / 2, kind: m.title + ' Q&A', title: strip(x.q), href: `#qa--${m.id}`, text }); });
  });
  F.glossary.forEach(g => { const s = score(g.term, strip(g.def)); if (s) hits.push({ s: s * 1.5, kind: 'Glossary', title: g.term, href: `#glossary--${slug(g.term)}`, text: strip(g.def) }); });
  hits.sort((a, b) => b.s - a.s);
  return `<h1>Search: ${esc(q)}</h1><p class="lede">${hits.length} result${hits.length === 1 ? '' : 's'} · <a href="#ask" onclick="askQ=searchQ">Ask it as a question</a></p>` + hits.slice(0, 60).map(x => `<div class="hit"><small>${esc(x.kind)}</small><br><a href="${x.href}"><b>${esc(x.title)}</b></a><div>${snip(x.text)}</div></div>`).join('');
}

function revisePage() {
  const ids = P.wrong, qs = allQuestions().filter(q => ids[q.id]);
  return quizPage('Revise weak areas', '<div class="crumb"><a href="#">Dashboard</a></div>', qs, null);
}
const notFound = () => '<h1>Page not found</h1><p><a href="#">Back to the dashboard</a></p>';

// ---------- Oracle guides: PDFs saved on this device, citation cards, built-in reader ----------
// The guides come from Oracle to the learner's own device; the site never hosts them (Oracle copyright).
const GUIDES = () => F.guides || [];
const guideOf = code => GUIDES().find(g => g.code === code);
const docCode = url => (String(url).match(/docs\.oracle\.com\/en\/cloud\/saas\/[^/]+\/26d\/([a-z]+)\//) || [])[1];
const squash = s => String(s).toLowerCase().replace(/[‘’`]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/\s+/g, '');
const fromFile = location.protocol === 'file:';
let idbP;
const idb = () => idbP || (idbP = new Promise((res, rej) => {
  const r = indexedDB.open('ffa-guides', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('guides');
  r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
}));
const store = (mode, fn) => idb().then(db => new Promise((res, rej) => {
  const t = db.transaction('guides', mode), req = fn(t.objectStore('guides'));
  t.oncomplete = () => res(req && req.result); t.onerror = () => rej(t.error); t.onabort = () => rej(t.error);
}));
const savedCodes = () => store('readonly', s => s.getAllKeys()).catch(() => null); // null: storage unavailable here
let saved = new Set(); // codes saved on this device, refreshed by refreshSaved()
const refreshSaved = () => savedCodes().then(k => { saved = new Set(k || []); return k; });
let pdfjsP;
const pdfjs = () => pdfjsP || (pdfjsP = import(new URL('vendor/pdfjs/pdf.min.js', location.href).href).then(m => {
  m.GlobalWorkerOptions.workerSrc = new URL('vendor/pdfjs/pdf.worker.min.js', location.href).href; return m;
}));
const pageText = async (doc, n) => (await (await doc.getPage(n)).getTextContent()).items;

// Which guide is this file? Oracle's file name first (copies like "using-tax (1).pdf" too), then the cover title.
async function identify(file) {
  const key = file.name.toLowerCase().replace(/\.pdf$/, '').replace(/\s*\(\d+\)$/, '').trim().replace(/[\s_]+/g, '-');
  const byName = GUIDES().find(g => g.file === key + '.pdf'); if (byName) return byName;
  try {
    const doc = await (await pdfjs()).getDocument({ data: await file.arrayBuffer() }).promise;
    const cover = squash((await pageText(doc, 1)).map(i => i.str).join(' ')); await doc.destroy();
    return GUIDES().filter(g => cover.includes(squash(g.cover))).sort((a, b) => b.cover.length - a.cover.length)[0];
  } catch (e) { return undefined; }
}
async function addGuides(files) {
  const done = [], unknown = [];
  for (const f of files) {
    const g = await identify(f);
    if (!g) { unknown.push(f.name); continue; }
    await store('readwrite', s => s.put({ blob: f, name: f.name, size: f.size, at: Date.now() }, g.code)); done.push(g.title);
  }
  try { if (navigator.storage && navigator.storage.persist) await navigator.storage.persist(); } catch (e) { /* best effort */ }
  await refreshSaved();
  return { done, unknown };
}

function guidesPage() {
  const n = GUIDES().length;
  const h = `<h1>Oracle guides on this device</h1>
    <p class="lede">Every citation points to a page in one of ${n} Oracle guides. Save the guides here once and citations open inside the app at the right page, with no internet.</p>
    <div id="gstat"></div>
    <ol class="steps"><li><b>Download</b> each guide from Oracle with the links below (free, about 86 MB in all). The app can't fetch them for you: Oracle's site doesn't allow it, and the guides are Oracle's, so they aren't part of this site.</li>
    <li><b>Add guides</b> and select all the downloaded PDFs at once (long-press to multi-select on Android; "Select" in Files on iPhone).</li>
    <li>On iPhone, use the app from the Home Screen, or iOS may clear saved files after a few weeks unused.</li></ol>
    <div class="bar"><label class="btn primary" id="gaddl">Add guides<input type="file" id="gadd" accept=".pdf,application/pdf" multiple hidden></label><span id="gmsg" style="color:var(--muted)"></span></div>
    <div id="glist"></div>`;
  return { html: h, async after() {
    const draw = async () => {
      const keys = await refreshSaved();
      if (fromFile || keys === null) {
        $('#gstat').innerHTML = `<div class="status info">${fromFile ? 'This offline file can\'t keep guides.' : 'This browser view can\'t keep guides.'} Use the installed app at <a href="https://allamvamshidhar.github.io/Allamvamshidhar/#guides" target="_blank" rel="noopener">allamvamshidhar.github.io/Allamvamshidhar</a>.</div>`;
        $('#gaddl').hidden = true;
      } else {
        let use = ''; try { const e = await navigator.storage.estimate(); use = ` · ${(e.usage / 1e6).toFixed(0)} MB used`; } catch (e) { /* no estimate */ }
        $('#gstat').innerHTML = `<div class="status ${saved.size === n ? 'ok' : 'info'}"><b>${saved.size} of ${n}</b> guides saved on this device${use}.</div>`;
      }
      $('#glist').innerHTML = `<table class="guides"><tr><th>Guide</th><th>On this device</th><th></th></tr>${GUIDES().map(g => `<tr><td>${esc(g.title)}<br><small>${esc(g.file)}</small></td><td>${saved.has(g.code) ? '✓ Saved' : '—'}</td><td><a href="${esc(g.url)}" target="_blank" rel="noopener" data-raw>Get PDF</a>${saved.has(g.code) ? ` · <a href="#guides" data-del="${g.code}">Remove</a>` : ''}</td></tr>`).join('')}</table>`;
      $('#glist').querySelectorAll('[data-del]').forEach(a => { a.onclick = async e => { e.preventDefault(); await store('readwrite', s => s.delete(a.dataset.del)); draw(); }; });
    };
    $('#gadd').onchange = async e => {
      const files = [...e.target.files]; if (!files.length) return;
      $('#gmsg').textContent = `Saving ${files.length} file${files.length === 1 ? '' : 's'}…`;
      try {
        const r = await addGuides(files);
        $('#gmsg').innerHTML = `Saved ${r.done.length}.` + (r.unknown.length ? ` <b>Not recognised:</b> ${esc(r.unknown.join(', '))}` : '');
      } catch (err) { $('#gmsg').textContent = 'Could not save: ' + (err && err.message || err) + '. The device may be out of space.'; }
      e.target.value = ''; draw();
    };
    await draw();
  } };
}

// Citation card: what the source is, and where to read it.
function citeCard(a) {
  const url = a.href, code = docCode(url), g = guideOf(code);
  const label = a.getAttribute('title') || a.textContent, title = (label.split(' › ')[1] || '').trim();
  const page = g && title && (F.guidePages[code] || {})[title];
  // The text a source supports: for a [n] marker, the sentence it ends; for an answer's source, the answer's explanation.
  let ctx = '', sent = '';
  const tidy = t => t.replace(/\[\d+\]/g, '').replace(/\s+([.,;:)])/g, '$1').replace(/\s+/g, ' ').trim();
  if (a.classList.contains('cite')) {
    const blk = a.closest('li, p, td, dd'), mark = '\u0001';
    if (blk) { const c = blk.cloneNode(true); c.querySelectorAll('a.cite').forEach(x => { x.replaceWith(x.href === a.href && x.textContent === a.textContent ? mark : ' '); });
      const t = tidy(c.textContent), i = t.indexOf(mark), before = t.slice(0, i), j = Math.max(before.search(/[.!?;:]\s[^.!?;:]*$/) + 1, 0);
      sent = before.slice(j).trim(); ctx = i < 0 ? tidy(t) : [before.slice(0, j), '\u0002', sent, '\u0003', t.slice(i + 1)].join('').replace(mark, ''); }
  } else { const ex = a.closest('.exp, .side'); if (ex) { sent = tidy(ex.textContent.split('Source:')[0].replace(/^Answer:/, '')); ctx = '\u0002' + sent + '\u0003'; } }
  const ctxHtml = () => { let t = ctx; if (t.length > 360) { const k = t.indexOf('\u0002'); t = (k > 120 ? '…' + t.slice(k - 60) : t); if (t.length > 360) t = t.slice(0, 360) + '…'; if (!t.includes('\u0003') && t.includes('\u0002')) t += '\u0003'; }
    return esc(t).replace('\u0002', '<mark>').replace('\u0003', '</mark>'); };
  const have = saved.has(code), online = navigator.onLine;
  const box = document.createElement('div'); box.className = 'card-wrap';
  box.innerHTML = `<div class="cite-card" role="dialog" aria-modal="true" aria-label="Source">
    <div class="side-label">Source</div><b>${esc(title || label)}</b><div style="color:var(--muted)">${esc(g ? g.title : label.split(' › ')[0])}${page ? ` · PDF page ${page}` : ''}</div>
    ${ctx ? `<p class="cite-ctx">${ctxHtml()}</p>` : ''}
    <div class="bar">${page && have && !fromFile ? `<a class="btn primary" href="#guide--${code}--${page}" data-title="${esc(title)}">Open in guide</a>` : ''}
    <a class="btn" href="${esc(url)}" target="_blank" rel="noopener" data-raw>Open Oracle page</a><button class="btn" data-close>Close</button></div>
    ${!online ? `<div class="status ${have ? 'info' : 'no'}">You're offline. ${have ? 'The saved guide works offline.' : `The Oracle page needs internet${g ? `, and ${esc(g.title)} isn't saved on this device. <a href="#guides">Add guides</a>` : ''}.`}</div>`
      : (g && !have ? `<small>Read it offline: <a href="#guides">save ${esc(g.title)} on this device</a>.</small>` : '')}</div>`;
  const close = () => { box.remove(); document.removeEventListener('keydown', esc_); };
  const esc_ = e => { if (e.key === 'Escape') close(); };
  box.onclick = e => {
    if (e.target === box || e.target.closest('[data-close]')) return close();
    const go = e.target.closest('[data-title]'); if (go) { readerTitle = go.dataset.title; readerLine = sent; close(); return; }
    if (e.target.closest('a')) close();
  };
  document.addEventListener('keydown', esc_);
  document.body.appendChild(box); box.querySelector('.btn').focus();
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href*="docs.oracle.com"]');
  if (!a || a.hasAttribute('data-raw') || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault(); citeCard(a);
}, true);

// Reader: #guide--<code>--<page>. readerTitle, set by the card, is the heading to find and highlight.
let readerTitle = '', readerLine = '';
// Best-matching lines for a sentence: content words shared with the section's lines, rarer words weigh more.
const STOP = new Set('the and for are you your can that this with from when what which into each than then them they their its not but all any use used using also has have had was were will would should could may must only such other more most some been being does how why who where there these those our out per via set sets one two'.split(' '));
const words = t => (t.toLowerCase().match(/[a-z0-9]+/g) || []).filter(w => w.length > 2 && !STOP.has(w)).map(w => w.replace(/(ies|es|s|ed|ing)$/, ''));
function bestLines(lines, sentence) {
  const want = new Set(words(sentence)); if (want.size < 3) return null; // too few words to tell lines apart
  const df = {}; lines.forEach(l => new Set(l.w).forEach(w => { df[w] = (df[w] || 0) + 1; }));
  const wt = w => 1 / Math.sqrt(df[w] || 1), total = [...want].reduce((s, w) => s + wt(w), 0);
  let best = null;
  for (let i = 0; i < lines.length; i++) for (let n = 1; n <= 3 && i + n <= lines.length; n++) {
    const got = new Set(lines.slice(i, i + n).flatMap(l => l.w).filter(w => want.has(w)));
    const sc = [...got].reduce((s, w) => s + wt(w), 0) / total - 0.04 * n; // prefer the tightest span
    if (got.size >= 2 && (!best || sc > best.sc)) best = { i, n, sc, got: got.size };
  }
  // Thresholds from a 40-citation check: a wrong highlight misleads, so weak matches fall back to the heading.
  return best && best.sc >= 0.45 && best.got / want.size >= 0.55 ? Object.assign(lines.slice(best.i, best.i + best.n), { sc: best.sc, got: best.got, of: want.size }) : null;
}
// Lines of a page: text items grouped by baseline, with their font height.
const pageLines = async (doc, p) => { const by = {};
  (await pageText(doc, p)).forEach(it => { if (!it.str.trim()) return; const y = Math.round(it.transform[5]); (by[y] = by[y] || []).push(it); });
  return Object.entries(by).sort((a, b) => b[0] - a[0]).map(([, items]) => ({ p, items, h: Math.max(...items.map(i => Math.hypot(i.transform[2], i.transform[3]))), text: items.map(i => i.str).join(' ') }))
    .map(l => Object.assign(l, { w: words(l.text) })); };
function readerPage(code, n) {
  const g = guideOf(code); if (!g) return notFound();
  const want = readerTitle, line = readerLine; readerTitle = readerLine = '';
  const h = `<div class="reader-bar"><b>${esc(g.title)}</b><span class="grow"></span><button class="btn" id="rprev" aria-label="Previous page">◀</button>
    <input id="rnum" type="number" min="1" value="${+n || 1}" aria-label="Page"><span id="rtot"></span><button class="btn" id="rnext" aria-label="Next page">▶</button>
    <button class="btn" id="rout" aria-label="Zoom out">−</button><button class="btn" id="rin" aria-label="Zoom in">+</button></div>
    <div id="rmsg" class="status info">Opening the guide…</div><div class="reader" id="rbody"><canvas id="rcv"></canvas><div id="rhl"></div></div>`;
  return { html: h, async after() {
    let doc, task, page = +n || 1, zoom = 1, lib;
    const msg = (t, k = 'info') => { const m = $('#rmsg'); if (!m) return; m.hidden = !t; m.className = 'status ' + k; m.textContent = t; };
    try {
      const rec = await store('readonly', s => s.get(code));
      if (!rec) { $('#rmsg').innerHTML = `${esc(g.title)} isn't saved on this device. <a href="#guides">Add guides</a>`; return; }
      lib = await pdfjs(); doc = await lib.getDocument({ data: await rec.blob.arrayBuffer() }).promise;
    } catch (e) { msg('Could not open the guide here. Use the installed app, or open the Oracle page online.', 'no'); return; }
    $('#rtot').textContent = '/ ' + doc.numPages;
    const has = async (p, t) => { const items = await pageText(doc, p), all = items.map(i => i.str).join(''); return !/\.{8,}/.test(all) && squash(all).includes(t); };
    if (want) { // The PDF may be a newer edition: confirm the heading, else search the guide for it.
      const t = squash(want); let at = 0;
      for (const p of [page, page + 1, page - 1, page + 2, page - 2]) if (p >= 1 && p <= doc.numPages && await has(p, t)) { at = p; break; }
      if (!at) { msg('Finding the page in this edition…'); for (let p = 1; p <= doc.numPages && !at; p++) if (await has(p, t)) at = p; }
      if (at) page = at; else msg('This heading wasn\'t found in your copy; showing the expected page.', 'no');
    }
    // Lines to highlight: the heading, and the lines in its section that match the cited sentence.
    const marks = {}; // page -> [{items, kind}]
    const addMark = (l, kind) => { (marks[l.p] = marks[l.p] || []).push({ items: l.items, kind, text: l.text }); };
    if (want) try {
      const t = squash(want), sec = []; let head = null;
      for (let p = page; p <= Math.min(page + 3, doc.numPages); p++) {
        let stop = false;
        for (const l of await pageLines(doc, p)) {
          if (!head) { if (t.startsWith(squash(l.text)) && squash(l.text).length > 2) { head = l; addMark(l, 'head'); } continue; }
          if (l.h >= head.h * 0.97 && !t.includes(squash(l.text))) { stop = true; break; } // next heading of the same level: section ends
          if (l.h < head.h * 0.97 && !/^(oracle fusion|chapter \d|\d+)$/i.test(l.text.trim())) sec.push(l);
        }
        if (stop || (!head && p === page)) break;
      }
      const hit = line && bestLines(sec, line);
      if (hit) { hit.forEach(l => addMark(l, 'line')); page = hit[0].p; }
    } catch (e) { /* highlighting is a nicety; the page still shows */ }
    const show = async () => {
      if (!$('#rcv')) return; // left the page
      page = Math.min(Math.max(1, page), doc.numPages); $('#rnum').value = page;
      try { history.replaceState(history.state, '', `#guide--${code}--${page}`); } catch (e) { /* history API blocked */ }
      const pg = await doc.getPage(page), body = $('#rbody'), cv = $('#rcv');
      const vp = pg.getViewport({ scale: Math.max(0.3, (body.clientWidth - 2) / pg.getViewport({ scale: 1 }).width * zoom) }), dpr = window.devicePixelRatio || 1;
      cv.width = Math.floor(vp.width * dpr); cv.height = Math.floor(vp.height * dpr); cv.style.width = vp.width + 'px'; cv.style.height = vp.height + 'px';
      if (task) task.cancel();
      task = pg.render({ canvasContext: cv.getContext('2d'), viewport: vp, transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : null });
      try { await task.promise; } catch (e) { return; } // cancelled by a newer render
      const hl = $('#rhl'); hl.innerHTML = '';
      const mks = marks[page] || [], lineItems = mks.filter(m => m.kind === 'line').flatMap(m => m.items); // matched lines: one box
      for (const mk of mks.filter(m => m.kind !== 'line').concat(lineItems.length ? [{ kind: 'line', items: lineItems, text: mks.filter(m => m.kind === 'line').map(m => m.text).join(' / ') }] : [])) {
        const r = mk.items.map(it => { const m = lib.Util.transform(vp.transform, it.transform), fh = Math.hypot(m[2], m[3]); return [m[4], m[5] - fh, m[4] + it.width * vp.scale, m[5]]; });
        const d = document.createElement('div'); d.className = 'rhl ' + mk.kind; d.dataset.text = mk.text;
        const x0 = Math.min(...r.map(q => q[0])), y0 = Math.min(...r.map(q => q[1])), x1 = Math.max(...r.map(q => q[2])), y1 = Math.max(...r.map(q => q[3]));
        Object.assign(d.style, { left: x0 - 3 + 'px', top: y0 - 3 + 'px', width: x1 - x0 + 6 + 'px', height: y1 - y0 + 6 + 'px' }); hl.appendChild(d);
      }
      const focus = hl.querySelector('.line') || hl.querySelector('.head'); if (focus) focus.scrollIntoView({ block: 'center' });
      if (!/Finding|wasn't/.test($('#rmsg').textContent)) msg('');
    };
    $('#rprev').onclick = () => { page--; show(); }; $('#rnext').onclick = () => { page++; show(); };
    $('#rnum').onchange = () => { page = +$('#rnum').value || 1; show(); };
    $('#rin').onclick = () => { zoom = Math.min(4, zoom * 1.25); show(); }; $('#rout').onclick = () => { zoom = Math.max(0.5, zoom / 1.25); show(); };
    await show(); if (/Finding/.test($('#rmsg')?.textContent || '')) msg('');
  } };
}
refreshSaved();

// ---------- daily insights: one detail a day, the same one in the app, the phone notification and the Claude push ----------
// Day n (local time) since INS_START shows insight n in list order; new insights are appended so earlier days keep theirs.
// shortcut: after the last insight the cycle wraps to the first; keep adding insights faster than days pass.
const INS_START = new Date(2026, 11, 24);
const INS = () => F.insights || [];
const dayNo = (d = new Date()) => Math.floor((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - INS_START) / 864e5);
const todayIns = () => { const n = INS().length; return n ? INS()[((dayNo() % n) + n) % n] : null; };
const insMods = i => i.modules.map(id => (mod(id) || { title: id }).title).join(' + ');
const insNew = () => { const t = todayIns(); return !!t && !P.ins.seen[t.id]; };
const INS_BLOCKS = [['problem', 'The situation'], ['flow', 'How it works'], ['config', 'Settings that change it'], ['resolution', 'What to do'], ['why', 'Why it matters']];
function insightPage(id) {
  const all = INS(), i = all.findIndex(x => x.id === id), t = all[i];
  if (!t) return notFound();
  if (!P.ins.seen[id]) { P.ins.seen[id] = Date.now(); save(); }
  const today = todayIns(), next = all[(i + 1) % all.length], prev = all[(i - 1 + all.length) % all.length];
  let h = `<div class="crumb"><a href="#insights">Daily insights</a>${today && today.id === id ? ' › Today' : ''}</div><h1>${esc(t.title)}</h1>
    <p>${levelChip(t.level)}<span class="chip rel">${esc(insMods(t))}</span>${tagChip(t.tag)}</p>`;
  INS_BLOCKS.forEach(([k, label]) => { if (t[k]) h += `<section class="block b-${k === 'resolution' ? 'process' : 'concept'}"><h2>${label}</h2>${k === 'flow' && Array.isArray(t.flow) ? flowHtml(t.flow) : rich(t[k])}</section>`; });
  const links = (t.topics || []).map(tid => { const m = mods().find(m => topicRefs(m).some(r => r.id === tid)); const r = m && topicRefs(m).find(r => r.id === tid); return r && F.topics[tid] ? `<a href="#t--${m.id}--${tid}">${esc(r.title)}</a>` : ''; }).filter(Boolean);
  if (links.length) h += `<section class="block b-learn"><h2>Learn the topic</h2>${links.join(' · ')}</section>`;
  h += `<section class="block b-sources"><h2>Sources</h2><ol>${t.sources.map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a></li>`).join('')}</ol></section>`;
  h += `<div class="pager"><span><a href="#insight--${prev.id}">← Previous</a></span><span><a class="btn primary" href="#insight--${next.id}">Next insight →</a></span></div>`;
  return h;
}
function tricksPage() {
  const by = {}; INS().filter(x => x.trick).forEach(x => x.modules.forEach(m => (by[m] = by[m] || []).push(x)));
  let h = `<h1>Consultant tricks</h1><p class="lede">Results you can get from configuration Oracle already ships: sweeps, netting, switches and run orders that save rework at close. Each is cited; they also appear in the daily insights.</p>`;
  mods().filter(m => by[m.id]).forEach(m => { h += `<h2>${esc(m.title)}</h2><ul>${by[m.id].map(x => `<li>${P.ins.seen[x.id] ? '✓ ' : ''}<a href="#insight--${x.id}">${esc(x.title)}</a></li>`).join('')}</ul>`; });
  return h;
}
function insightsPage() {
  const all = INS(), t = todayIns(), seen = all.filter(x => P.ins.seen[x.id]).length;
  let h = `<h1>Daily insights</h1><p class="lede">One detail a day that changes the result: the step that unlocks an option, the date Oracle uses, the setting behind a behaviour, the flow across modules. Each is cited; unconfirmed points are tagged.</p>`;
  if (t) h += `<div class="card"><div class="side-label">Today${insNew() ? ' · new' : ''}</div><h3><a href="#insight--${t.id}">${esc(t.title)}</a></h3><p>${esc(insMods(t))}</p><a class="btn primary" href="#insight--${t.id}">Read today's insight</a></div>`;
  h += `<p>${seen} of ${all.length} read.</p><div class="bar"><button class="btn" id="xSeen">Excel: insights I've read</button><button class="btn" id="xAll">Excel: all insights</button></div>
    <h2>Reminders</h2><div id="notif"></div>
    <h2>All insights</h2><ol class="ins-list">${all.map(x => `<li>${P.ins.seen[x.id] ? '✓ ' : ''}<a href="#insight--${x.id}">${esc(x.title)}</a> <small style="color:var(--muted)">${esc(insMods(x))}${x.trick ? ' · trick' : ''}</small></li>`).join('')}</ol>`;
  return { html: h, after() {
    $('#xSeen').onclick = () => exportInsights(all.filter(x => P.ins.seen[x.id]).sort((a, b) => P.ins.seen[a.id] - P.ins.seen[b.id]), 'fusion-insights-read.xlsx');
    $('#xAll').onclick = () => exportInsights(all, 'fusion-insights-all.xlsx');
    notifPanel();
  } };
}

// Excel: a real .xlsx built here (stored zip, inline strings), so export works offline with no library.
const textOf = html => { const d = document.createElement('div'); d.innerHTML = Array.isArray(html) ? html.map((s, i) => `${i + 1}. ${Array.isArray(s) ? rich(s[0]) + ': ' + rich(s[1] || '') : rich(s)}`).join('<br>') : rich(html || ''); d.querySelectorAll('li').forEach(li => li.append('\n')); d.querySelectorAll('p,br').forEach(p => p.append('\n')); return d.textContent.replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim(); };
function exportInsights(list, name) {
  if (!list.length) { alert('Nothing to export yet.'); return; }
  const head = ['Date read', 'Module(s)', 'Title', 'Level', 'The situation', 'How it works', 'Settings that change it', 'What to do', 'Why it matters', 'Verified', 'Oracle sources'];
  const rows = list.map(x => [P.ins.seen[x.id] ? new Date(P.ins.seen[x.id]).toLocaleDateString() : '', insMods(x), x.title, x.level || '', textOf(x.problem), textOf(x.flow), textOf(x.config), textOf(x.resolution), textOf(x.why),
    x.tag ? strip(tagChip(x.tag)) : 'Yes, Oracle 26D', x.sources.map((s, i) => `[${i + 1}] ${s.label} ${s.url}`).join('\n')]);
  download(xlsx([head, ...rows]), name, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
}
function download(bytes, name, type) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([bytes], { type })); a.download = name; a.setAttribute('data-raw', '');
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}
function xlsx(rows) {
  const x = s => String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const col = n => { let s = ''; for (n++; n; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + (n - 1) % 26) + s; return s; };
  const W = [12, 18, 40, 12, 50, 60, 50, 60, 40, 14, 60];
  const sheet = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${W.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData>${rows.map((r, ri) => `<row r="${ri + 1}">${r.map((v, ci) => `<c r="${col(ci)}${ri + 1}" t="inlineStr" s="${ri ? 2 : 1}"><is><t xml:space="preserve">${x(v)}</t></is></c>`).join('')}</row>`).join('')}</sheetData><autoFilter ref="A1:${col(rows[0].length - 1)}${rows.length}"/></worksheet>`;
  const files = {
    '[Content_Types].xml': '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>',
    '_rels/.rels': '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>',
    'xl/workbook.xml': '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Insights" sheetId="1" r:id="rId1"/></sheets></workbook>',
    'xl/_rels/workbook.xml.rels': '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>',
    'xl/styles.xml': '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="3"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment wrapText="1" vertical="top"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment wrapText="1" vertical="top"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>',
    'xl/worksheets/sheet1.xml': sheet };
  return zipStore(files);
}
function zipStore(files) { // ZIP with stored (uncompressed) entries
  const enc = new TextEncoder(), crcT = [...Array(256)].map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
  const crc = b => { let c = ~0; for (const v of b) c = crcT[(c ^ v) & 255] ^ (c >>> 8); return ~c >>> 0; };
  const parts = [], cen = []; let off = 0;
  const hdr = (sig, fields) => { const b = new DataView(new ArrayBuffer(fields.reduce((s, [, n]) => s + n, 4))); b.setUint32(0, sig, true); let o = 4; fields.forEach(([v, n]) => { n === 2 ? b.setUint16(o, v, true) : b.setUint32(o, v, true); o += n; }); return new Uint8Array(b.buffer); };
  for (const [name, text] of Object.entries(files)) {
    const nb = enc.encode(name), data = enc.encode(text), c = crc(data);
    const common = [[20, 2], [0x0800, 2], [0, 2], [0, 2], [0x21, 2], [c, 4], [data.length, 4], [data.length, 4], [nb.length, 2], [0, 2]];
    const loc = hdr(0x04034b50, common); parts.push(loc, nb, data);
    cen.push(hdr(0x02014b50, [[20, 2], ...common, [0, 2], [0, 2], [0, 2], [0, 4], [off, 4]]), nb);
    off += loc.length + nb.length + data.length;
  }
  const cl = cen.reduce((s, b) => s + b.length, 0), n = Object.keys(files).length;
  return new Blob([...parts, ...cen, hdr(0x06054b50, [[0, 2], [0, 2], [n, 2], [n, 2], [cl, 4], [off, 4], [0, 2]])]);
}

// Phone notification (Android, installed app): Chrome wakes the service worker about daily; it shows that day's title.
// The worker reads the list from the 'ffa-notify' cache, written here whenever the app runs.
async function notifyList() {
  try { const c = await caches.open('ffa-notify'); await c.put('list', new Response(JSON.stringify({ start: [2026, 11, 24], items: INS().map(x => [x.id, x.title]) }))); } catch (e) { /* no cache here */ }
}
async function notifPanel() {
  const el = $('#notif'); if (!el) return;
  const reg = 'serviceWorker' in navigator && await navigator.serviceWorker.getRegistration().catch(() => null);
  const can = reg && 'periodicSync' in reg && 'Notification' in window;
  let st = '';
  if (can) { const tags = await reg.periodicSync.getTags().catch(() => []); st = tags.includes('ffa-daily') && Notification.permission === 'granted' ? 'on' : 'off'; }
  el.innerHTML = `<p>${can ? (st === 'on' ? '✓ Daily phone notification is on. Chrome picks the time and may skip days if the app is rarely used.' : 'Get a daily notification with that day\'s insight.') : 'This browser can\'t schedule notifications by itself (iPhone, desktop or a browser tab). The daily Claude push covers it.'}</p>
    ${can && st !== 'on' ? '<button class="btn primary" id="notifOn">Turn on daily notification</button>' : ''}${can && st === 'on' ? '<button class="btn" id="notifTest">Show one now</button>' : ''}<span id="notifMsg" style="color:var(--muted)"></span>`;
  const on = $('#notifOn');
  if (on) on.onclick = async () => {
    const p = await Notification.requestPermission();
    if (p !== 'granted') { $('#notifMsg').textContent = ' Notifications are blocked for this app in your phone settings.'; return; }
    try { await reg.periodicSync.register('ffa-daily', { minInterval: 24 * 3600 * 1000 }); await notifyList(); notifPanel(); }
    catch (e) { $('#notifMsg').textContent = ' Chrome allows this only for the app installed on the Home Screen.'; }
  };
  const test = $('#notifTest');
  if (test) test.onclick = () => { const t = todayIns(); if (t) reg.showNotification('Fusion insight of the day', { body: t.title, icon: 'icons/icon-192.png', data: '#insight--' + t.id, tag: 'ffa-daily' }); };
}

// ---------- Flow lab: pick what happens next; each step's journal entry posts to a running T-account ledger ----------
const FLOWS = () => F.flows || [];
const money = n => n ? n.toLocaleString('en-IN') : '';
function flowsPage() {
  const by = {}; FLOWS().forEach(f => (by[f.module] = by[f.module] || []).push(f));
  let h = `<h1>Flow lab</h1><p class="lede">Walk a business flow step by step. At each step pick what happens next, see the journal entry Oracle creates, and watch the account balances change. Every entry is cited.</p>`;
  mods().filter(m => by[m.id]).forEach(m => { h += `<h2>${esc(m.title)}</h2><ul>${by[m.id].map(f => `<li><a href="#flow--${f.id}">${esc(f.title)}</a></li>`).join('')}</ul>`; });
  return h;
}
function flowPage(id, pathStr) {
  const f = FLOWS().find(x => x.id === id); if (!f) return notFound();
  const path = (pathStr ? pathStr.split('.') : [f.start]).filter(s => f.steps[s]);
  if (!path.length) path.push(f.start);
  const bal = {}, order = [];
  path.forEach(s => f.steps[s].entries.forEach(([a, d, c]) => { if (!(a in bal)) { bal[a] = 0; order.push(a); } bal[a] += d - c; }));
  const cur = f.steps[path[path.length - 1]], go = s => `#flow--${id}--${path.concat(s).join('.')}`, m = mod(f.module);
  let h = `<div class="crumb"><a href="#flows">Flow lab</a> › ${esc(m ? m.title : f.module)}</div><h1>${esc(f.title)}</h1><p class="lede">${rich(f.intro)}</p>
    <ol class="flow-path">${path.map((s, i) => `<li>${i < path.length - 1 ? `<a href="#flow--${id}--${path.slice(0, i + 1).join('.')}">${esc(f.steps[s].title)}</a>` : `<b>${esc(f.steps[s].title)}</b>`}</li>`).join('')}</ol>
    <div class="flow-grid"><section class="block b-process flow-step"><h2>Step ${path.length}: ${esc(cur.title)}</h2><p><b>What you do:</b> ${rich(cur.did)}</p>
    ${cur.tag === 'derived' ? `<p class="tag-warn">⚠ Unverified — field knowledge: Oracle describes this event but doesn't print its journal. The entry shown is the standard pattern; check it in your instance's subledger journal.</p>` : ''}
    ${f.process ? (cur.event ? `<p><b>Recorded:</b> ${rich(cur.event)}</p>` : '<p><i>Nothing is recorded at this step.</i></p>') : cur.entries.length ? `<table class="je"><tr><th>Account</th><th>Debit</th><th>Credit</th></tr>${cur.entries.map(([a, d, c]) => `<tr><td>${c && !d ? '&emsp;' : ''}${esc(a)}</td><td>${money(d)}</td><td>${money(c)}</td></tr>`).join('')}</table>` : '<p><i>No accounting entry at this step.</i></p>'}
    <p>${rich(cur.note)}</p>
    ${cur.end ? `<div class="status ok">End of this path. Go back to any step above and try another branch, or <a href="#flow--${id}">start again</a>.</div>` : ''}
    ${(cur.choices || []).length ? `<div class="side-label">${cur.end ? 'Or continue:' : 'What happens next?'}</div><div class="choices">${cur.choices.map(([label, s]) => `<a class="btn" href="${go(s)}">${esc(label)}</a>`).join('')}</div>` : ''}
    ${path.length > 1 ? `<p><a href="#flow--${id}--${path.slice(0, -1).join('.')}">← Undo this step</a></p>` : ''}</section>
    ${f.process ? `<section class="block b-accounting flow-ledger"><h2>Recorded so far</h2><ol>${path.map(s => f.steps[s].event ? `<li class="${s === path[path.length - 1] ? 'hit' : ''}">${rich(f.steps[s].event)}</li>` : '').join('')}</ol><small>Oracle's 26D guides name these events but print no journal lines, so this flow shows what each step records, not amounts.</small></section></div>` : `<section class="block b-accounting flow-ledger"><h2>Account balances so far</h2><table class="je"><tr><th>Account</th><th>Debit</th><th>Credit</th></tr>
    ${order.map(a => `<tr class="${cur.entries.some(e => e[0] === a) ? 'hit' : ''}"><td>${esc(a)}</td><td>${bal[a] > 0 ? money(bal[a]) : ''}</td><td>${bal[a] < 0 ? money(-bal[a]) : ''}</td></tr>`).join('')}
    <tr class="tot"><td>Total</td><td>${money(order.reduce((s, a) => s + Math.max(bal[a], 0), 0))}</td><td>${money(order.reduce((s, a) => s + Math.max(-bal[a], 0), 0))}</td></tr></table>
    <small>Highlighted rows changed in this step. Zero balances are blank.</small></section></div>`}`;
  const links = (f.topics || []).map(tid => { const r = m && topicRefs(m).find(r => r.id === tid); return r && F.topics[tid] ? `<a href="#t--${m.id}--${tid}">${esc(r.title)}</a>` : ''; }).filter(Boolean);
  if (links.length) h += `<section class="block b-learn"><h2>Learn the topics</h2>${links.join(' · ')}</section>`;
  h += `<section class="block b-sources"><h2>Sources</h2><ol>${f.sources.map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a></li>`).join('')}</ol></section>`;
  return h;
}

// ---------- Ask: answers from the course's own passages; in the Claude copy, Claude writes them up ----------
let askQ = '', askIdx = null, askAbort = null;
// sample resolves null outside the Claude copy (the website, the offline file), so the Claude button never shows there.
const sampleP = window.claude && window.claude.use ? window.claude.use('sample').catch(() => null) : Promise.resolve(null);
const askPrompt = (q, hits) => `You are a tutor for Oracle Fusion Cloud Financials, release 26D. Answer the learner's question using ONLY the numbered course passages below.
Rules:
- Cite every claim with its passage number in square brackets, like [P2]. Use only numbers from the list.
- Never add field names, navigation paths, profile options, process names or setup steps that the passages don't state.
- If the passages don't answer the question, say "The course doesn't cover this yet." and name the passages closest to it.
- Keep any "⚠ Unverified" or "⚠ Community-sourced" tag when you use that passage.
- Plain text. Short paragraphs; lists as lines starting with "- ". At most 200 words.

Passages:
${hits.map((h, i) => `[P${i + 1}] (${h.kind}: ${h.title}) ${F.askContext(h, askIdx)}`).join('\n')}

Question: ${q}`;
const askAnswerHtml = (text, hits) => esc(text).split(/\n{2,}/).map(par => {
  const lines = par.split('\n'), li = lines.every(l => /^\s*[-•*] /.test(l));
  const cite = t => t.replace(/\[P(\d+)\]/g, (m, n) => hits[n - 1] ? `<a class="cite" href="${hits[n - 1].href}" title="${esc(hits[n - 1].title)}">[P${n}]</a>` : m);
  return li ? `<ul>${lines.map(l => `<li>${cite(l.replace(/^\s*[-•*] /, ''))}</li>`).join('')}</ul>` : `<p>${cite(lines.join('<br>'))}</p>`;
}).join('');
function askPage() {
  if (!askQ && searchQ) askQ = searchQ;
  return { html: `<h1>Ask a question</h1><p class="lede">Type a question in your own words. The course's own passages that answer it are listed with their Oracle sources. Works offline.</p>
    <form id="askForm" class="bar" style="align-items:stretch"><textarea id="askIn" class="filter" rows="2" style="flex:1;margin:0;font:inherit" placeholder="For example: which accounting date is used when I unapply a receipt?">${esc(askQ)}</textarea><button class="btn primary">Ask</button></form>
    <div id="askOut"></div>`, after() {
    const out = $('#askOut');
    const run = () => {
      const q = $('#askIn').value.trim(); askQ = q; if (askAbort) { askAbort.abort(); askAbort = null; }
      if (!q) { out.innerHTML = ''; return; }
      askIdx = askIdx || F.askIndex(F);
      const hits = F.askRank(q, askIdx, 8);
      if (!hits.length) { out.innerHTML = '<p>No passage in the course matches those words. Try the names Oracle uses (for example "unapply", "sweep", "void").</p>'; return; }
      out.innerHTML = `<div id="askAI"></div><h2>Best matches in the course</h2>` + hits.map((h, i) => `<div class="hit"><small>P${i + 1} · ${esc(h.kind)}</small><br><a href="${h.href}"><b>${esc(h.title)}</b></a><div>${esc(h.text)}${h.cites.map(c => ` <a class="cite" href="${esc(c.url)}" target="_blank" rel="noopener" title="${esc(c.label)}">[source]</a>`).join('')}</div></div>`).join('');
      sampleP.then(sample => {
        const box = $('#askAI'); if (!sample || !box || askQ !== q) return;
        box.innerHTML = '<button class="btn" id="askGo">Ask Claude to write the answer from these passages</button>';
        $('#askGo').onclick = async () => {
          const ac = new AbortController(); askAbort = ac;
          box.innerHTML = `<section class="block b-concept"><h2>Answer</h2><div id="askTxt">${loading('Claude is reading the passages…')}</div><p class="tag-warn" style="font-size:13px">Written by Claude from passages P1–P${hits.length} only. Check the cited pages before you rely on it.</p></section>`;
          try {
            const r = await sample(askPrompt(q, hits), { signal: ac.signal, modelTier: 'default', onText: ({ text }) => { const el = $('#askTxt'); if (el && text) el.innerHTML = askAnswerHtml(text, hits); } });
            const el = $('#askTxt'); if (el) el.innerHTML = askAnswerHtml(r.text, hits) + (r.truncated ? '<p><i>The answer was cut short.</i></p>' : '');
          } catch (e) {
            const el = $('#askTxt'); if (!el || ac.signal.aborted) return;
            el.innerHTML = e && e.code === 'not_granted' ? '<p>Claude answers aren\'t allowed here. The passages below still answer from the course.</p>' : e && e.code === 'rate_limited' ? '<p>Too many questions just now. Try again in a minute.</p>' : '<p>Claude couldn\'t answer just now. The passages below still answer from the course.</p>';
          }
        };
      });
    };
    $('#askForm').onsubmit = e => { e.preventDefault(); run(); };
    $('#askIn').onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); run(); } };
    if (askQ) run(); else $('#askIn').focus();
  } };
}

// ---------- router ----------
// Hashes use only letters, digits and '--' separators (#t--gl--gl-1b-1) so claude.ai keeps them in the address bar.
const route = () => location.hash.replace(/^#\/?/, '').split(/--|\//).filter(Boolean);
let searchQ = '';
// Q&A banks are a third of the content, so they load only when a page needs them.
const needQA = r => ['qa', 'cards', 'search', 'revise', 'ask'].includes(r[0]);
let qaReady = Object.keys(F.qa).length > 0, qaLoading = null; // the offline file has them inline
const loading = text => `<div class="loading" role="status"><span class="spin"></span>${text}</div>`;
function render() {
  const r = route(); document.body.classList.remove('nav-open');
  $('#backBtn').hidden = !r.length && depth() === 0;
  if (needQA(r) && !qaReady) {
    $('#main').innerHTML = `<div class="col">${loading('Loading questions…')}</div>`;
    qaLoading = qaLoading || loadScript('content/qa-bundle.js').then(() => { qaReady = true; });
    qaLoading.then(() => { if (needQA(route())) render(); }, () => { $('#main').innerHTML = '<div class="col"><div class="status no">Could not load the questions. Check your connection and reload.</div></div>'; });
    return;
  }
  let out;
  const m = r[1] && mod(r[1]);
  switch (r[0]) {
    case undefined: out = dashboard(); break;
    case 'm': out = m ? modulePage(m) : notFound(); break;
    case 't': out = m ? topicPage(m, r[2]) : notFound(); break;
    case 'quiz': { const sec = m && m.sections.find(s => s.id === r[2]), tr = r[3] && topicRef(r[3]), crumb = m && `<div class="crumb"><a href="#m--${m.id}">${esc(m.title)}</a></div>`;
      // a topic quiz is the section quiz filtered to one topic; it doesn't overwrite the section score
      out = !sec ? notFound() : tr ? quizPage(`${sec.id}. ${tr.title}: topic quiz`, crumb, (F.quizzes[quizKey(m, sec)] || []).filter(q => q.topic === tr.id), null, true)
        : quizPage(`${sec.id}. ${sec.title}: quiz`, crumb, F.quizzes[quizKey(m, sec)] || [], quizKey(m, sec), true); break; }
    case 'qa': out = m ? qaPage(m) : notFound(); break;
    case 'cards': out = m ? cardsPage(m) : notFound(); break;
    case 'errors': out = m ? errorsPage(m, r[2]) : notFound(); break;
    case 'glossary': out = glossaryPage(r[1]); break;
    case 'search': out = searchQ ? searchPage(searchQ) : '<h1>Search</h1><p>Type in the search box above.</p>'; break;
    case 'revise': out = revisePage(); break;
    case 'ask': out = askPage(); break;
    case 'guides': out = guidesPage(); break;
    case 'insights': out = insightsPage(); break;
    case 'flows': out = flowsPage(); break;
    case 'tricks': out = tricksPage(); break;
    case 'flow': out = flowPage(r[1], r[2]); break;
    case 'insight': out = insightPage(r[1]); break;
    case 'guide': out = readerPage(r[1], r[2]); break;
    default: out = notFound();
  }
  const page = typeof out === 'string' ? { html: out } : out;
  $('#main').innerHTML = `<div class="col">${page.html}</div>`;
  renderSide(r);
  window.scrollTo(0, 0);
  if (page.after) page.after(); // errors/glossary pages scroll to their focus entry here
}

// Content ships as two bundles built by academy/tools/bundle.cjs from content/manifest.js.
function loadScript(src) {
  return new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('Could not load ' + src)); document.body.appendChild(s); });
}
$('#searchForm').onsubmit = e => { e.preventDefault(); const q = $('#q').value.trim(); if (!q) return; searchQ = q; if (location.hash === '#search') render(); else location.hash = '#search'; };
$('#menuBtn').onclick = () => document.body.classList.toggle('nav-open');
$('#themeBtn').onclick = () => { const dark = document.documentElement.dataset.theme !== 'dark'; document.documentElement.dataset.theme = dark ? 'dark' : 'light'; LS.set('ffa-theme', dark ? 'dark' : 'light'); };
// Back button: history.state.d counts steps taken inside the app, so Back never leaves it.
const depth = () => (history.state && history.state.d) || 0;
try { if (!history.state) history.replaceState({ d: 0 }, ''); } catch (e) { /* history API blocked */ }
let lastDepth = depth();
window.addEventListener('hashchange', () => { try { if (!history.state) history.replaceState({ d: lastDepth + 1 }, ''); } catch (e) { /* history API blocked */ } lastDepth = depth(); render(); });
$('#backBtn').onclick = () => { if (depth() > 0) history.back(); else location.hash = ''; };
(F.modules.length ? Promise.resolve() : loadScript('content/bundle.js')).then(() => { render(); initSync(); notifyList(); }, () => { $('#main').innerHTML = '<div class="col"><div class="status no">Could not load the course. Check your connection and reload.</div></div>'; });
window.FFA_render = render;
// Installable app: cache the site for offline use when served from a web address (not the offline file, not inside the Claude artifact frame).
try { if ('serviceWorker' in navigator && location.protocol !== 'file:' && window.top === window) {
  // The app opens from its offline copy; when a newer version has downloaded and taken over, reload once to show it.
  const had = !!navigator.serviceWorker.controller; let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (had && !reloaded) { reloaded = true; location.reload(); } });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => r.update()).catch(() => {});
} } catch (e) { /* not available here */ }
})();
