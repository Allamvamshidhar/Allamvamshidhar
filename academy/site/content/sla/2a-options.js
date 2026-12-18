// Section 2A: sla-2a-1.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const I = t => S('faisl', t);
const SRC = {
  opt: I('Subledger Accounting Options'),
  perf: I('Tips to Improve Accounting Performance'),
  sec: I('Security for Subledger Accounting'),
  dis: I('Disable Posting Subledger Transactions to General Ledger'),
  svs: I('Subledger Accounting-Specific Considerations for Segment Value Security'),
  prof: I('Subledger Accounting Profile Options'),
  mig: I('Considerations for Migrating Accounting Rules'),
};

FFA.topics['sla-2a-1'] = T(Object.keys(SRC), c => ({
  learn: `<ul><li>Ledger-level subledger accounting options: summarization, reversal method, posting, rounding.</li><li>System options and performance tuning.</li><li>Security, profile options and migrating rules between environments.</li></ul>`,
  usecases: `<ul><li>Vision US wants invoice-level line descriptions visible in GL journals.</li><li>Vision India's Create Accounting run takes too long at month end.</li><li>Payables users should account but not post to GL.</li></ul>`,
  concept: `<p><b>Manage Subledger Accounting Options</b> sets, per primary or secondary ledger and subledger, how accounting is processed${c('opt')}.</p>
    <ul><li><b>General Ledger Journal Entry Summarization</b>: Summarize by GL period (default), Summarize by GL date, Group by GL period, Group by GL date${c('opt')}.</li>
    <li><b>Reversal Method</b>: Switch debit and credit (default) or Change Sign${c('opt')}.</li>
    <li><b>Enable Posting from Subledger</b>: on by default; off means transfer only${c('opt')}.</li>
    <li><b>Rounding Rule</b>: Up, Down, Nearest${c('opt')}.</li>
    <li><b>Subledger Accounting Enabled</b> (secondary ledgers only): off means no entries for that application in that ledger${c('opt')}.</li></ul>`,
  process: `<ol><li>Setup and Maintenance > Manage Subledger Accounting Options; pick the ledger and subledger${c('opt')}.</li>
    <li>Edit Accounting Options: summarization, reversal method, posting, rounding; override journal category per event class if needed${c('opt')}.</li>
    <li>Edit System Options: Number of Create Accounting Workers, Processing Unit Size, Stop at Error Limit, event class unit sizes, GL transfer workers${c('opt')}.</li>
    <li>If you added event classes after ledger setup, run Update Subledger Accounting Options${c('opt')}.</li>
    <li>To migrate rules, export and import the full task list (Define Subledger Accounting Rules, Define Transaction Account Rules) after activating rule sets and methods${c('mig')}.</li></ol>`,
  accounting: `<p>Summarize options merge lines with the same period or date, category, account, currency, side and balance type into one GL line. Summarize by GL period dates the GL journal on the period's last day. Group options keep each subledger line${c('opt')}.</p>`,
  config: `<table><tr><th>Option</th><th>Values</th><th>Note</th></tr>
    <tr><td>GL Journal Entry Summarization</td><td>Summarize / Group by period or date</td><td>Line descriptions reach GL only with Group; Group is for Oracle subledgers; Summarize by period not with daily balancing${c('opt')}</td></tr>
    <tr><td>Reversal Method</td><td>Switch Dr/Cr, Change Sign</td><td>Used by reversals and accrual reversals${c('opt')}</td></tr>
    <tr><td>Rounding Rule</td><td>Up, Down, Nearest</td><td>Nearest rounds a tie up${c('opt')}</td></tr>
    <tr><td>Stop at Error Limit</td><td>Number</td><td>Batches in progress still finish${c('opt')}</td></tr>
    <tr><td>Diagnostics Enabled (XLA_DIAGNOSTIC_MODE)</td><td>Profile option</td><td>Slows accounting${c('prof')}</td></tr>
    <tr><td>Zero Amount Journal Lines Displayed</td><td>Profile option</td><td>Show zero lines${c('prof')}</td></tr>
    <tr><td>Delete and Upload Mapping Set Values on Import</td><td>Profile option</td><td>Replaces target mapping values on import${c('prof')}</td></tr></table>`,
  flow: [['Options', 'Per ledger + subledger'], ['System options', 'Workers, unit size'], ['Security', 'Roles, posting'], ['Profiles', 'Diagnostics etc.'], ['Migrate', 'Full task list']],
  example: `<p>Vision US switches Payables summarization to Group by GL period, so each line description now reaches GL. Vision India's Payables volume is over 100K events, so it follows Oracle's guidance: 5 Create Accounting workers at unit size 5,000, and 3 GL transfer workers at 40K. It also staggers runs by application and ledger${c('opt')}${c('perf')}.</p>`,
  gotchas: `<ul><li>With Summarize options, journal header descriptions aren't copied to GL${c('opt')}.</li>
    <li>Over 10 workers per Accounting Hub application in parallel can cause contention${c('perf')}.</li>
    <li>Turn off SLA debug mode and Finest logging for performance${c('perf')}.</li>
    <li>Partial task list migration isn't supported; supporting references, accounting options and class usages migrate for all applications. Invalid rule sets or methods fail the import${c('mig')}.</li>
    <li>Dependent setup such as ledgers must be imported before accounting rules${c('mig')}.</li></ul>`,
  reports: `<p>Create Accounting Execution Report shows run results; see 1C.1.</p>`,
  security: `<p>Setup needs the Subledger Accounting Administration duty (in Financial Application Administrator)${c('sec')}. To stop subledger users posting, remove the Journal Posting Program Duty from their roles or turn off Enable Posting from Subledger${c('dis')}. SLA setup has no data security. Transaction and review pages are secured by ledger and journal source: GL roles see all subledgers for their ledgers, subledger roles only their own. Segment value security applies on the manual journal and review pages${c('svs')}.</p>`,
  takeaways: `<ul><li>Summarize to compress, Group to keep line detail.</li><li>Tune workers and unit size by volume.</li><li>Migrate full task lists with active rules.</li></ul>`,
}));
})();
