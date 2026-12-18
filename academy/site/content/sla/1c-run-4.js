// Section 1C, part 4: sla-1c-5.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('fausl', t);
const SRC = {
  tpe: U('How to Enable Third Party Control Account'),
  tpv: U('Guidelines for Validating a Third-Party Control Account'),
  acb: U('Adjust Control Balances'),
  tpr: U('Third-Party Control Account Balances Report'),
  upd: U('Update Subledger Accounting Balances Process'),
  cf: U('Carry Forward Subledger Accounting Balances Process'),
  rpts: U('Subledger Accounting Predefined Reports'),
  aar: U('Account Analysis Reports'),
  jr: U('Journal Reports'),
  tdr: U('Third-Party Detail and Balances Reports'),
};

FFA.topics['sla-1c-5'] = T(Object.keys(SRC), c => ({
  learn: `<ul><li>Third-party control accounts: types and what they block.</li><li>How SLA keeps and carries forward third-party and supporting reference balances.</li><li>Which SLA reports reconcile subledger to GL.</li></ul>`,
  usecases: `<ul><li>Vision US must stop GL users posting manual journals to the supplier liability account.</li><li>Vision India's auditors want an account ledger showing subledger detail behind every GL balance.</li></ul>`,
  concept: `<p>The <b>Third Party Control Account</b> attribute on a natural account value keeps balances by supplier or customer for that account. GL blocks manual journals to any account where it isn't No${c('tpe')}.</p>
    <ul><li><b>Customer Control Account</b> / <b>Supplier Control Account</b> / <b>Third Party Control Account</b>: subledger lines must carry that party${c('tpe')}.</li>
    <li><b>Restrict GL Manual Journals</b>: blocks GL manual journals but doesn't require party information${c('tpe')}.</li>
    <li><b>No</b>: not a control account${c('tpe')}.</li></ul>
    <p>Third-party and supporting reference balances are updated when journals are Final. Draft doesn't count${c('tpv')}${c('upd')}.</p>`,
  process: `<ol><li>Set the attribute on the natural account segment value, then run Inherit Segment Value Attributes to update existing combinations${c('tpe')}.</li>
    <li>Create Accounting runs Update Subledger Accounting Balances automatically; rerun it manually if it failed or after online accounting${c('upd')}${c('tdr')}.</li>
    <li>Opening a period starts Carry Forward Subledger Accounting Balances; resubmit it if that run ended abnormally${c('cf')}.</li>
    <li>To initialize or move balances (for example after a party merge), use the Adjust Control Balances spreadsheet${c('acb')}.</li>
    <li>Run the Third-Party Control Account Balances Report and the account analysis reports to reconcile${c('tpr')}${c('aar')}.</li></ol>`,
  accounting: `<p>Adjust Control Balances journals are Final and not transferred to GL, so they work regardless of period status. Existing Final journals stay unchanged, which keeps the audit trail${c('acb')}.</p>`,
  config: `<table><tr><th>Report</th><th>Use</th></tr>
    <tr><td>Third-Party Control Account Balances Report</td><td>Balances and activity by supplier or customer${c('tpr')}</td></tr>
    <tr><td>General Ledger and Subledger Account Analysis Report</td><td>Account balances with subledger journal detail${c('aar')}</td></tr>
    <tr><td>Account Analysis by Legal Entity Report</td><td>Balances by combination and segments with third-party detail${c('aar')}</td></tr>
    <tr><td>Daily Journals Report</td><td>Subledger lines before GL summarization, in sequence${c('jr')}</td></tr>
    <tr><td>Journal Ledger Report</td><td>Audit trail between GL and subledgers${c('jr')}</td></tr>
    <tr><td>Third-Party Account Balance Report</td><td>Find why subledger and GL differ${c('tdr')}</td></tr></table>`,
  flow: [['Control account', 'Attribute set'], ['Subledger journal', 'Party on line'], ['Final', 'Balances updated'], ['New period', 'Carry forward'], ['Reports', 'Reconcile to GL']],
  example: `<p>Vision US sets its supplier liability natural account to Supplier Control Account and runs Inherit Segment Value Attributes. A GL user's manual journal to that account is now rejected. Payables journals carry the supplier and site, and month end uses the Third-Party Control Account Balances Report to tie supplier balances to GL${c('tpe')}${c('tpr')}.</p>`,
  gotchas: `<ul><li>Don't make exchange gain or loss accounts control accounts; those lines have no party${c('tpe')}.</li>
    <li>Accounts used for transactions without a supplier or customer (for example AP payment requests, AR miscellaneous receipts) shouldn't be control accounts${c('tpe')}.</li>
    <li>Restrict GL Manual Journals accounts don't appear in the Third-Party Control Account Balances Report${c('tpr')}.</li>
    <li>Draft accounting doesn't update balances${c('upd')}.</li></ul>`,
  reports: `<p>SLA reports run from Scheduled Processes, and some from Reports and Analytics. They show subledger detail and can be used instead of GL-only journal and account analysis reports${c('rpts')}.</p>`,
  security: `<p>The balances report needs ledger access through a data access set, business unit, asset book or payroll security assignment${c('tpr')}.</p>`,
  takeaways: `<ul><li>Control accounts block GL manual journals and keep party balances.</li><li>Balances update on Final; carry forward on period open.</li><li>Reconcile with third-party and account analysis reports.</li></ul>`,
}));
})();
