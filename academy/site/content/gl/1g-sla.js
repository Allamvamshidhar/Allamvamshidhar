// Section 1G: Subledger Accounting for GL users (gl-1g-1 to gl-1g-4).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const SRC = {
  ca: S('fausl', 'How You Submit Accounting Process'),
  post: S('fausl', 'Post Subledger Transactions to the General Ledger'),
  err: S('fausl', 'Review and Correct Accounting Exceptions'),
  slaopt: S('faisl', 'Subledger Accounting Options'),
  am: S('faisl', 'Accounting Method'),
  jers: S('faisl', 'Subledger Journal Entry Rule Set'),
  jlr: S('faisl', 'Journal Line Rules'),
  ar: S('faisl', 'Account Rules'),
  ms: S('faisl', 'Mapping Sets'),
  dr: S('faisl', 'Description Rules'),
  adj: S('fausl', 'How You Manage Subledger Journal Adjustments'),
  rev: S('fausl', 'Guidelines for Reviewing a Subledger Journal Entry'),
  ana: S('fausl', 'Analyze Journal Entry'),
  inq: S('faugl', 'How You Inquire on Detail Balances'),
  cbwhen: S('faups', 'Understanding When a Cash Basis Ledger Should be Used'),
  cbdef: S('faups', 'Definition of Cash Basis of Accounting'),
};

FFA.topics['gl-1g-1'] = T(['ca', 'post', 'err', 'slaopt'], c => ({
  learn: `<ul><li>How Payables, Receivables and other subledger transactions become GL journals.</li><li>The Create Accounting parameters a GL user should know.</li><li>Summarization options and where to fix accounting errors.</li></ul>`,
  concept: `
    <p><b>The accounting idea.</b> Invoices, receipts and asset additions are recorded in their own modules ([[Subledger|subledgers]]). GL needs their accounting effect, not every transaction detail.</p>
    <p>In Fusion, [[Subledger Accounting]] (SLA) turns each transaction event into a subledger journal entry, then transfers it to GL. The <b>Create Accounting</b> process does this for a batch of events${c('ca')}.</p>`,
  process: `
    <table><tr><th>Parameter</th><th>Meaning</th><th>Default</th></tr>
      <tr><td>Subledger Application, Ledger, Process Category</td><td>What to account${c('ca')}</td><td></td></tr>
      <tr><td>End Date</td><td>Only events dated on or before it${c('ca')}</td><td>System date</td></tr>
      <tr><td>Accounting Mode</td><td>Draft (review only) or Final${c('ca')}</td><td>Final</td></tr>
      <tr><td>Process Events</td><td>All, Errors, or Invalid Accounts (replace invalid accounts with suspense)${c('ca')}</td><td>All</td></tr>
      <tr><td>Report Style</td><td>Summary, Detail, No report${c('ca')}</td><td>Summary</td></tr>
      <tr><td>Transfer to General Ledger</td><td>Submit transfer${c('ca')}</td><td>Yes</td></tr>
      <tr><td>Post in General Ledger</td><td>Post too, if you have GL_POST_JOURNAL_PRIV${c('ca')}</td><td>Yes</td></tr>
      <tr><td>Journal Batch</td><td>GL batch name; blank uses the journal import default${c('ca')}</td><td></td></tr></table>
    <p>If you account in Final without transfer, run <b>Post Subledger Journal Entries</b> later${c('post')}.</p>`,
  config: `
    <p><b>Manage Subledger Accounting Options</b> (per primary/secondary ledger and subledger)${c('slaopt')}:</p>
    <table><tr><th>Option</th><th>What it does</th><th>Default</th></tr>
      <tr><td>General Ledger Journal Entry Summarization</td><td><b>Summarize by GL period</b> (one line per period, category, account, currency, side, balance type; date = period end; not with daily balancing), <b>Summarize by GL date</b>, <b>Group by GL period</b>, <b>Group by GL date</b> (keep line detail and descriptions; Oracle subledgers only)</td><td>Summarize by GL period</td></tr>
      <tr><td>Reversal Method</td><td>Switch debit and credit, or Change Sign</td><td>Switch debit and credit</td></tr>
      <tr><td>Enable Posting from Subledger</td><td>Off = subledger users can transfer but not post</td><td>On</td></tr>
      <tr><td>Rounding Rule</td><td>Up, Down, Nearest</td><td></td></tr>
      <tr><td>Journal Category</td><td>Override per event class</td><td>From accounting rules</td></tr>
      <tr><td>Subledger Accounting Enabled</td><td>Secondary ledgers only: turn SLA off for a subledger</td><td></td></tr></table>`,
  flow: [['Subledger transaction'], ['Create Accounting', 'Draft or Final'], ['Subledger journal'], ['Transfer to GL', 'Summarized or grouped'], ['Post', 'If allowed'], ['Fix errors', 'Manage Accounting Errors']],
  example: `<p>Vision US runs Create Accounting for Payables nightly in Final with transfer and post. Summarization is "Summarize by GL period", so GL shows one Payables line per account per month, and auditors drill from GL to the invoices.</p>`,
  usecases: `<ul><li>Draft mode to preview accounting before close${c('ca')}.</li><li>Group by GL date to keep descriptions in GL${c('slaopt')}.</li></ul>`,
  gotchas: `<ul><li>With either Summarize option, header descriptions and line descriptions aren't carried to GL${c('slaopt')}.</li><li>Manage Accounting Errors (General Ledger Journals work area) shows up to 1,000 errors; export to Excel for all${c('err')}.</li><li>"Create Accounting and Replace Invalid Account" posts to the ledger's suspense account; clear it later${c('err')}.</li></ul>`,
  reports: `<ul><li>Create Accounting Execution Report${c('ca')}.</li><li>Manage Accounting Errors with recommended actions${c('err')}.</li></ul>`,
  security: `<p>Posting from Create Accounting needs GL_POST_JOURNAL_PRIV${c('post')}.</p>`,
  takeaways: `<ul><li>Create Accounting = subledger events → journals → GL.</li><li>Summarization decides GL detail.</li><li>Fix in Manage Accounting Errors and rerun.</li></ul>`,
}));

FFA.topics['gl-1g-2'] = T(['am', 'jers', 'jlr', 'ar', 'ms', 'dr'], c => ({
  learn: `<ul><li>The SLA rule hierarchy.</li><li>What account rules and mapping sets decide.</li><li>Why a changed rule needs activation.</li></ul>`,
  concept: `
    <p>An [[Accounting method]] groups journal entry rule sets for each event class and type and is assigned to a ledger; different methods on related ledgers give multiple accounting representations (e.g. US GAAP and local)${c('am')}.</p>
    <table><tr><th>Component</th><th>Decides</th></tr>
      <tr><td>Journal entry rule set</td><td>The full journal for an event: header (accounting date, description) and lines${c('jers')}</td></tr>
      <tr><td>Journal line rule</td><td>Side, accounting class, merge matching lines, conditions (e.g. only when Line Type = Tax)${c('jlr')}</td></tr>
      <tr><td>Account rule</td><td>The account: whole combination, one segment, or by value set; with priorities and conditions${c('ar')}</td></tr>
      <tr><td>Mapping set</td><td>Input values (up to 10 sources) → segment or account, with default output${c('ms')}</td></tr>
      <tr><td>Description rule</td><td>Header or line description text${c('dr')}</td></tr></table>`,
  process: `<ol><li>Copy a predefined rule set if it doesn't meet needs; rename and change the copy${c('jers')}.</li><li>Assign it to the event class/type in the accounting method${c('am')}.</li><li>Activate the assignments (page or <b>Activate Subledger Journal Entry Rule Set Assignments</b>). Until then the method is Incomplete and can't be used${c('am')}.</li></ol>`,
  config: `<table><tr><th>Rule</th><th>Detail</th></tr>
    <tr><td>Segment vs account rule</td><td>Segment rules override that segment of the account rule; if no segment condition is met, the account rule's value stays${c('ar')}</td></tr>
    <tr><td>End-dated account</td><td>Alternate account is used if defined; original kept for audit${c('ar')}</td></tr>
    <tr><td>Rule references</td><td>Maximum two levels${c('ar')}</td></tr>
    <tr><td>Condition constants</td><td>Can't contain " , & | ( ) '${c('ar')}</td></tr>
    <tr><td>Merge Matching Lines</td><td>All (net one line), Debit or Credit (by side), No${c('jlr')}</td></tr></table>`,
  flow: [['Accounting method', 'Per ledger'], ['Journal entry rule set', 'Per event class/type'], ['Line rules + account rules'], ['Activate'], ['Create Accounting']],
  example: `<p>Vision India needs the cost centre on AP liability lines to follow the invoice's department. A segment rule with a mapping set (department → cost centre) overrides the cost centre segment of the predefined liability account rule. After activating the copy, new invoices account correctly.</p>`,
  usecases: `<ul><li>Region segment from a region name via a mapping set${c('ms')}.</li><li>Different accounting for a secondary ledger (IFRS vs local) by assigning another method${c('am')}.</li></ul>`,
  gotchas: `<ul><li>Changing any component makes the method Incomplete again; re-activate${c('am')}.</li><li>A method with a chart of accounts only works for ledgers with that chart${c('am')}.</li></ul>`,
  takeaways: `<ul><li>Method → rule sets → line, account, description rules.</li><li>Copy predefined rules; don't edit them.</li><li>Always activate after a change.</li></ul>`,
}));

FFA.topics['gl-1g-3'] = T(['inq', 'rev', 'ana', 'adj'], c => ({
  learn: `<ul><li>Drilling from GL balances to subledger transactions.</li><li>Reviewing and analysing subledger journals.</li><li>When to use a subledger journal adjustment instead of a GL journal.</li></ul>`,
  concept: `<p>From Inquire on Detail Balances you can drill to journal lines and then to the journal entry or the subledger transaction${c('inq')}. In SLA, Review Journal Entries shows subledger entries, T-accounts, supporting references and the underlying transaction${c('rev')}.</p>`,
  process: `
    <ul><li><b>Analyze Journal Entry</b> shows how rules, conditions and sources produced each line. It shows <i>current</i> rule definitions, which may differ from when the entry was made. Open it from View Accounting, Review Journal Entries or Manage Accounting Errors${c('ana')}.</li>
      <li><b>Account correction</b>: edit the account on a completed subledger journal with the Override Subledger Journal Entry privilege; original and correction stay visible${c('rev')}.</li>
      <li><b>Subledger journal adjustment</b>: manual entry in SLA (UI or spreadsheet) that keeps transaction information for audit; edit, duplicate, reverse, delete, complete${c('adj')}.</li></ul>`,
  example: `<p>Vision Gulf's AP liability is AED 4,000 off from the AP trial balance. The accountant drills from GL to the journal, sees a Payables invoice line on the wrong liability account, corrects it in SLA with the override privilege, and the correction transfers to GL so subledger and GL stay reconciled.</p>`,
  usecases: `<ul><li>Fix subledger-sourced accounting in SLA, not with a GL manual journal, so reconciliation holds${c('rev')}.</li><li>Diagnose an unexpected account with Analyze Journal Entry${c('ana')}.</li></ul>`,
  gotchas: `<ul><li>Analyze Journal Entry needs a role with the Review Accounting Diagnostic function security policy${c('ana')}.</li><li>If Enable Posting from Subledger is off, adjustments and corrections transfer but don't post${c('adj')}${c('rev')}.</li></ul>`,
  security: `<p>Override Subledger Journal Entry (XLA_OVERRIDE_SUBLEDGER_JOURNAL_ENTRY_PRIV) for corrections${c('rev')}; Review Accounting Diagnostic for analysis${c('ana')}.</p>`,
  takeaways: `<ul><li>Drill GL → journal → subledger transaction.</li><li>Correct subledger accounting in SLA.</li></ul>`,
}));

FFA.topics['gl-1g-4'] = T(['cbwhen', 'cbdef', 'am'], c => ({
  learn: `<ul><li>What cash basis accounting is.</li><li>When an organisation needs a cash basis ledger.</li><li>How Fusion supports it.</li></ul>`,
  concept: `<p>Under the <b>cash basis</b>, revenue is recognised only when cash is received and expense only when cash is paid${c('cbdef')}. It isn't GAAP, so it's rarely the main basis; it's used for some public sector budgetary reporting and occasional internal reporting${c('cbwhen')}.</p>`,
  process: `<p>For a [[Secondary ledger|secondary ledger]], Oracle delivers the accounting method <b>Cash Basis for Secondary Ledger</b>. For a primary ledger, cash basis is built with SLA rules (Oracle points to a Customer Connect white paper)${c('cbdef')}. Methods are assigned to ledgers as in 1G.2${c('am')}.</p>`,
  example: `<p>A Vision India government-grant entity keeps its primary ledger on accrual and adds a secondary ledger with Cash Basis for Secondary Ledger to report grant spend on a cash basis to the funding agency.</p>`,
  usecases: `<ul><li>Budgetary comparison reporting on a cash basis${c('cbwhen')}.</li><li>Internal cash-based management reports${c('cbwhen')}.</li></ul>`,
  gotchas: `<ul><li>The primary-ledger cash basis guidance is on Customer Connect, which may need sign-in; it isn't used here${c('cbdef')}.</li></ul>`,
  takeaways: `<ul><li>Cash basis = recognise on cash movement.</li><li>Use a secondary ledger with the delivered method.</li></ul>`,
}));
})();
