// Generates site/content/drawn.js: drawn setup and process pages whose field names come only from 26D field tables
// (fieldtables.cjs). MAP is hand-checked: each entry names the topic, the guide section and which of its tables to draw.
// The control shown (check box, list, date) is inferred from the field name or description. Run, then bundle.cjs.
const fs = require('fs'), path = require('path'), { tables } = require('./fieldtables.cjs');
const site = path.join(__dirname, '../site'), src = path.join(__dirname, '../sources');
// [topic, book, guide section, table indexes]
const MAP = [
  ['gl-1b-3', 'faugl', 'Enter Foreign Currency Journals', [0, 1]],
  ['gl-1c-5', 'faigl', 'Revalue Across Multiple Balancing Segments', [0]],
  ['gl-1d-1', 'faugl', 'Create an Intercompany Agreement', [0, 1]],
  ['gl-2c-3', 'faigl', 'Create a Chart of Accounts Structure and Instance', [0]],
  ['gl-2e-2', 'faigl', 'Create a Primary Ledger', [0]],
  ['gl-2e-2', 'faigl', 'Accounting Calendar Options', [0]],
  ['gl-2f-4', 'faigl', 'How to Define Journal Sequences Manually', [0, 1]],
  ['gl-2g-1', 'faigl', 'Define Transaction Type for Multitier Flow', [0]],
  ['ap-1c-10', 'fappp', 'Example of Creating Recurring Invoices', [0, 1]],
  ['ap-1c-16', 'faipp', 'Payment Requests', [0]],
  ['ap-1f-6', 'fappp', 'How You Set Up Third-Party Payments', [0]],
  ['ap-2e-1', 'faipp', 'Withholding Tax Options', [0, 1]],
  ['ap-2e-2', 'faipp', 'Withholding Tax Codes', [0]],
  ['ap-2f-2', 'faipp', 'Guidelines For Invoice Options', [0]],
  ['cm-2b-3', 'faipp', 'How You Set Up Oracle Fusion Payments for Cash Management', [0]],
  ['cm-2e-1', 'faipp', 'How You Set Up Cash Positioning and Forecasting', [0]],
  ['ar-1i-3', 'fairp', 'Example of Setting Up Balance Forward Billing', [0, 1]],
  ['ar-1i-4', 'faofc', 'Example of Setting Up a Late Charge Policy', [0, 1]],
  ['co-1b-1', 'fairp', 'Create an Aging Method', [0, 1]],
  ['co-1b-1', 'fairp', 'Create Collectors', [0]],
  ['co-1b-2', 'fairp', 'Create a Collections Strategy', [0, 1]],
  ['co-1b-2', 'fairp', 'Create a Task', [0]],
  ['fa-1c-1', 'faalm', 'Perform a Mass Category Change', [0]],
  ['fa-1c-4', 'faalm', 'Enter Mass Depreciation Rules', [0, 1]],
  ['fa-1d-3', 'faalm', 'Perform What-if Depreciation Analysis on Existing Assets', [0, 1, 2]],
  ['fa-1g-1', 'faalm', 'Perform a Mass Cost Retirement', [0]],
  ['fa-1i-1', 'faalm', 'Create a Group Asset', [0, 1]],
  ['fa-1j-1', 'faalm', 'Create a Leased Asset', [0, 1]],
  ['fa-1j-2', 'faalm', 'Terminate a Lease', [0]],
  ['fa-1k-2', 'faalm', 'Create an Asset Cost Revaluation Transaction', [0]],
  ['fa-1n-2', 'faalm', 'Run the Create Accounting for Assets Process', [0]],
  ['fa-2c-1', 'faias', 'Create a Corporate Book', [0, 1, 2, 3]],
  ['fa-2c-1', 'faias', 'Create a Tax Book', [0, 1]],
  ['fa-2d-1', 'faias', 'Create an Asset Calendar', [0, 1]],
  ['fa-2e-1', 'faias', 'Set Capitalization and Low Value Thresholds', [0]],
  ['fa-2f-1', 'faias', 'Set Up a Life in Periods Depreciation Method', [0]],
  ['fa-2f-1', 'faias', 'Create an Annuity Depreciation Method', [0]],
  ['fa-2g-1', 'faias', 'Create an Asset Category', [0, 1, 2]],
  ['tx-1b-3', 'faitx', 'Example of Setting Up Minimum Tax Configuration', [0, 1]],
  ['tx-1b-4', 'faitx', 'Example of Setting Up Tax Configuration Options', [0]],
  ['tx-1c-1', 'faitx', 'Considerations for Specifying Third-Party Tax Profile Options', [0]],
  ['tx-1f-1', 'faitx', 'Example of Setting Up VAT Reporting', [0, 1]],
  ['ex-1c-1', 'faiex', 'Example of Completing a Mileage Rate Spreadsheet', [0]],
  ['rm-1c-3', 'fafrm', 'Example of Creating a Performance Obligation Template', [0]],
  ['rm-1c-3', 'fafrm', 'Create an Implied Performance Obligation Template', [0, 1]],
  ['la-1a-2', 'faula', 'Create Expense Leases', [0, 1, 2, 3]],
  ['la-1a-3', 'faula', 'Create Payment Terms for Expense Leases', [0, 1]],
  ['la-1a-4', 'faula', 'Create Options for Expense Leases', [0, 1]],
  ['la-1c-1', 'faula', 'Create Lease Amendment', [0]],
  ['la-1c-2', 'faula', 'Terminate a Lease or an Asset', [0]],
  ['la-1d-1', 'faula', 'Create Revenue Leases', [0, 1, 2]],
  ['la-1e-1', 'faila', 'User Interface Setup', [0, 1, 2]],
];
const ctl = (name, desc, head) => {
  const d = /Description|Meaning/.test(head) ? desc : '';
  if (/check ?box|^select to |^deselect|^enable |^indicates whether/i.test(d) || /checkbox$/i.test(name) || /^(Allow|Enable|Use|Require|Include|Hold|Recalculate|Validate|Automatically|Apply|Review|Exclude)\b/.test(name)) return '☐';
  if (/date$/i.test(name)) return 'dd-mmm-yyyy';
  if (/^(select|choose)|list of values|one of the following/i.test(d)) return 'Select ▾';
  return '';
};
const bad = /, and |\b(of|it|the|for)$|\(Add row icon\)|^How long/;
const show = t => ({ 'Accounting Calendar Options': 'Specify Ledger Options' })[t] || t.replace(/^(Examples? of|How You|How to|Considerations for Specifying)\s+/, '').replace(/^./, c => c.toUpperCase());
const noise = /^(Example|Scenario|Steps|Spreadsheet|Attributes|Creating|How to)\b/;
const links = {};
for (const f of fs.readdirSync(src).filter(f => f.endsWith('.links.tsv')))
  for (const l of fs.readFileSync(path.join(src, f), 'utf8').split('\n')) { const [t, u] = l.split('\t'); if (u) links[f.split('.')[0] + '|' + t] = u; }
const T = tables(), byTopic = {};
for (const [id, book, title, idx] of MAP) {
  const tabs = (T[book] || {})[title], url = links[book + '|' + title];
  if (!tabs || !url) throw new Error('no table or link: ' + book + ' ' + title);
  const seen = new Set(['Description']);
  const secs = idx.map(i => { const tb = tabs[i]; if (!tb) throw new Error('no table ' + i + ' in ' + title);
    return [tb.sub && !noise.test(tb.sub) && tb.sub !== title ? tb.sub : '', tb.fields.filter(x => !bad.test(x.name) && !seen.has(x.name) && seen.add(x.name)).slice(0, 14).map(x => [x.name, ctl(x.name, x.desc, tb.head)])]; })
    .filter(s => s[1].length).map((s, i, a) => i && a[i - 1][0] === s[0] ? ['', s[1]] : s);
  (byTopic[id] = byTopic[id] || []).push([show(title), url, secs, title]);
}
const D = Object.entries(byTopic);
fs.writeFileSync(path.join(site, 'content/drawn.js'), `// Generated by tools/drawn.cjs from the 26D field tables. Do not edit.
// Drawn pages: Oracle's field names, in the guide's order; the controls are inferred and the layout is ours.
(function () {
const D = ${JSON.stringify(D)};
for (const [id, pages] of D) {
  const t = FFA.topics[id]; if (!t) throw new Error('drawn.js: no topic ' + id);
  t.config = (t.config || '') + '<h4>Page layout</h4>' + pages.map(([title, url, secs, src]) => FFA.screen(title, secs.map(([h, f]) => [h, f.map(([n, v]) => [n, v || '\u00a0'])]),
    'Controls are inferred. Source: <a href="' + url + '" target="_blank" rel="noopener">' + src + '</a>.')).join('');
}
})();
`);
console.log(D.length, 'topics,', MAP.length, 'pages');
if (process.argv[2] === '-v') for (const [id, p] of D) for (const [t, , s] of p) console.log(id, '|', t, '|', s.map(([h, f]) => (h ? '[' + h + '] ' : '') + f.map(x => x[0] + (x[1] ? '{' + x[1] + '}' : '')).join(', ')).join(' // '));
