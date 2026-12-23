// Self-check for Ask: known questions must rank the page that answers them in the top 3.
const fs = require('fs'), path = require('path'), assert = require('assert'), site = path.join(__dirname, '../site');
global.window = {}; global.FFA = window.FFA = { modules: [], topics: {}, quizzes: {}, qa: {}, errors: {}, glossary: [], insights: [], flows: [] };
for (const f of ['content/bundle.js', 'content/qa-bundle.js']) (0, eval)(fs.readFileSync(path.join(site, f), 'utf8'));
const idx = FFA.askIndex(FFA);
const cases = [['which accounting date is used when I unapply a receipt', '#insight--ins-ar-unapply-date'], ['journal not posting because secondary ledger period closed', '#insight--ins-gl-not-posted'],
  ['how does sweep work in payables', 'ap-1h-1'], ['backdated adjustment after impairment', '#insight--ins-fa-impair-rollback']];
for (const [q, want] of cases) { const top = FFA.askRank(q, idx, 3).map(h => h.href); assert.ok(top.some(h => h.includes(want)), `${q} → ${top.join(', ')}`); }
assert.deepStrictEqual(FFA.askRank('the and of', idx), []);
assert.ok(FFA.askRank('receipt', idx, 8).length <= 8);
console.log(`ask self-check passed (${idx.passages.length} passages)`);
