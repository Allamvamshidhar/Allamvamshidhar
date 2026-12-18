// Section 1B (Accounting rules), part 4: sla-1b-8, sla-1b-9.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const SRC = {
  tab: S('faisl', 'Transaction Account Builder'),
  icx: S('faugl', 'Example of Setting Up Transaction Account Definition for Intercompany'),
  tadov: S('fappp', 'Overview of Transaction Account Definition'),
  tadvs: S('fappp', 'Transaction Account Definition vs. Intelligent Account Combination Defaulting'),
  tadact: S('faipp', 'Activating Transaction Account Definition'),
  map: S('faiac', 'Segment Rules and Account Rules for Chart of Accounts Mapping'),
  mapdiff: S('faiac', "What's the difference between mapping with segment rules and mapping with account rules?"),
  mapov: S('faiac', 'When do account rules override segment rules in a chart of accounts mapping?'),
};

FFA.topics['sla-1b-8'] = T(['tab', 'icx', 'tadov', 'tadvs', 'tadact'], c => ({
  learn: `<ul><li>How the Transaction Account Builder differs from Create Accounting rules.</li><li>Its parts: transaction account types, sources, account rules, definitions.</li><li>Where it's used: Intercompany, Purchasing and Payables.</li></ul>`,
  usecases: `<ul><li>Vision US wants intercompany distributions filled in automatically, with the trading partner's company in the intercompany segment.</li><li>Vision India wants imported non-PO invoice lines to get an expense account without manual coding.</li></ul>`,
  concept: `<p>Accounting rules (1B.1–1B.7) build the journal when Create Accounting runs. The <b>Transaction Account Builder</b> works earlier: it derives <b>default accounts on the transaction</b> before it's accounted${c('tab')}.</p>
    <ul><li><b>Transaction account types</b> (predefined) group the accounts a transaction needs. Accounts that need the same derivation everywhere share one type, which also lets users see or override the account on the transaction${c('tab')}.</li>
    <li><b>Sources</b> are predefined and assigned to each type; you can't define your own${c('tab')}${c('tadov')}.</li>
    <li><b>Account rules</b> (predefined or yours) use those sources${c('tab')}.</li>
    <li>A <b>transaction account definition</b> assigns account combination or segment rules to each type and is assigned at ledger and subledger level${c('tab')}.</li></ul>
    <p>Oracle lists Intercompany and Purchasing as users of the builder${c('tab')}; Payables also uses Transaction Account Definition for invoice lines (see <a href="#t--ap--ap-2d-6">AP 2D.6</a>)${c('tadov')}.</p>`,
  process: `<p>Oracle's intercompany example${c('icx')}:</p><ol>
    <li>Manage Account Rules: a constant account combination rule for the provider distribution, and one for the receiver.</li>
    <li>Two mapping sets: provider organizations to company values, receiver organizations to company values.</li>
    <li>Two segment account rules that use those mapping sets to override the intercompany segment.</li>
    <li>Manage Transaction Account Definitions: map the combination rule and intercompany segment rule for provider and receiver; Activate.</li>
    <li>Manage Subledger Accounting Options: on the ledger, edit Financials Common Module and select the definition.</li>
    <li>Create an intercompany transaction and click Assign Distributions.</li></ol>`,
  accounting: `<p>The builder fills distribution accounts on the transaction. The subledger journal is still created later by Create Accounting, using the accounting method's rules.</p>
    <p>⚠ Unverified — field knowledge: whether the journal uses the derived distribution account depends on the journal line rule's account rule (for example, one that takes the distribution account source).</p>`,
  config: `<table><tr><th>Part</th><th>Who defines it</th></tr>
    <tr><td>Transaction account type</td><td>Predefined${c('tab')}</td></tr>
    <tr><td>Sources</td><td>Predefined${c('tab')}</td></tr>
    <tr><td>Account rules</td><td>Predefined or user${c('tab')}</td></tr>
    <tr><td>Transaction account definition</td><td>User; assigned to ledger and subledger${c('tab')}</td></tr>
    <tr><td>Payables switch</td><td>Manage Payables Invoice Options: Account Derivation Method = Transaction Account Definition${c('tadact')}</td></tr></table>`,
  flow: [['Transaction', 'Created'], ['Definition', 'For ledger + subledger'], ['Account rules', 'Sources, mapping sets'], ['Default account', 'On distribution'], ['Create Accounting', 'Journal later']],
  example: `<p>Vision US (provider) charges Vision India (receiver) for shared services. Both legal entities' ledgers have the definition assigned, so Assign Distributions fills both sides. The intercompany segment shows the other company's value, taken from the mapping sets${c('icx')}.</p>`,
  gotchas: `<ul><li>Distributions are generated only for a ledger that has the definition assigned${c('icx')}.</li>
    <li>User-defined formulas can't be used in the builder${c('tab')}.</li>
    <li>In Payables, Derive Account overwrites the account already on the line, while intelligent account defaulting fills only empty fields and doesn't run in import or validation${c('tadvs')}.</li></ul>`,
  reports: `<p>Check derived accounts on the transaction's distributions before accounting.</p>`,
  security: `<p>Setup task; see 2A.1.</p>`,
  takeaways: `<ul><li>Builder = default accounts on the transaction, before accounting.</li><li>Types and sources are predefined; rules and definitions are yours.</li><li>Assign the definition to the ledger.</li></ul>`,
}));

FFA.topics['sla-1b-9'] = T(['map', 'mapdiff', 'mapov'], c => ({
  learn: `<ul><li>Chart of accounts mapping: segment rules and account rules.</li><li>Which rule wins when both apply.</li><li>How it differs from SLA account rules.</li></ul>`,
  usecases: `<ul><li>Vision India keeps a secondary ledger on a different chart of accounts and needs primary accounts translated.</li><li>Many source cost centers should roll up to one target value.</li></ul>`,
  concept: `<p>A <b>chart of accounts mapping</b> translates a source chart of accounts into a target one. Posting uses it to carry journals from a primary ledger to a secondary ledger, and balance transfers use it too${c('map')}.</p>
    <ul><li><b>Segment rules</b> map one target segment at a time: a constant, a copy of the source value (value sets must share values), or rollup rules from one or two source segments${c('map')}.</li>
    <li><b>Account rules</b> map a complete target account combination from source combinations, given as detail values, ranges or parent values${c('map')}${c('mapdiff')}.</li></ul>
    <p>Where both overlap, the <b>account rule wins</b>${c('mapov')}. SLA account rules (1B.3) choose the account on the primary journal; the mapping translates it for the other chart. Full setup is in <a href="#t--gl--gl-2c-9">GL 2C.9</a>.</p>`,
  process: `<ol><li>Manage Chart of Accounts Mapping: choose source and target charts${c('map')}.</li>
    <li>Add segment rules for broad, segment-by-segment mapping${c('mapov')}.</li>
    <li>Add account rules for specific combinations that need a precise target${c('mapov')}.</li>
    <li>For segment-rule-only mappings you can also load the Chart of Accounts Mapping Rules Import FBDI${c('map')}.</li></ol>`,
  accounting: `<p>The secondary ledger's journal uses the mapped target account; amounts are copied from the source ledger${c('map')}.</p>`,
  config: `<table><tr><th>Method</th><th>Maps</th><th>Use for</th></tr>
    <tr><td>Segment rule: constant</td><td>One target segment</td><td>Fixed value${c('map')}</td></tr>
    <tr><td>Segment rule: copy</td><td>One target segment</td><td>Identical value sets${c('map')}</td></tr>
    <tr><td>Segment rule: rollup</td><td>One target segment</td><td>Single values or parent hierarchies${c('map')}</td></tr>
    <tr><td>Account rule</td><td>Full combination</td><td>Exceptions; overrides segment rules${c('mapov')}</td></tr></table>`,
  flow: [['Primary journal', 'SLA account rules'], ['Mapping', 'Segment rules'], ['Override', 'Account rules win'], ['Secondary ledger', 'Target account']],
  example: `<p>Vision India's mapping copies the natural account and rolls up cost centers by parent value. One revenue combination must go to a special target account, so an account rule handles it and overrides the segment rules for that combination${c('mapov')}${c('map')}.</p>`,
  gotchas: `<ul><li>Copy works only when source and target value sets share values${c('map')}.</li>
    <li>Parent-value rollups follow the date-effective hierarchy, so hierarchy changes update the mapping automatically${c('map')}.</li>
    <li>The FBDI covers segment-rule-only mappings${c('map')}.</li></ul>`,
  reports: `<p>Compare primary and secondary trial balances after posting (see GL 2E).</p>`,
  security: `<p>Setup task; see 2A.1.</p>`,
  takeaways: `<ul><li>Segment rules for broad mapping, account rules for exceptions.</li><li>Account rules override segment rules.</li><li>Used by posting to secondary ledgers and balance transfers.</li></ul>`,
}));
})();
