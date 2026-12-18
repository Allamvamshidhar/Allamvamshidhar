// Tax section 1F: tax reporting (tx-1f-1, tx-1f-2).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('fautx', t);
const SRC = {
  ov: U('Overview of Transaction Tax Reports'),
  trl: U('Tax Reporting Ledger'),
  reg: U('Tax Register and Financial Tax Register'),
  rec: U('Tax Reconciliation and Audit Reports'),
  itr: U('Interim Tax Register'),
  stx: U('Sales Tax Report'),
  tba: U('Tax Box Allocations'),
  tbr: U('Generate Tax Returns Based on Tax Box Allocation Rules'),
};

FFA.topics['tx-1f-1'] = T(['ov', 'trl', 'reg', 'rec', 'itr', 'stx'], c => ({
  learn: `<ul><li>How tax reports get their data.</li><li>Which report answers which question.</li></ul>`,
  usecases: `<ul><li>Preparing a monthly tax return.</li><li>Reconciling tax accounts to GL.</li></ul>`,
  concept: `<p>Tax reports support reporting, auditing, reconciliation and planning${c('ov')}. Each report calls the <b>Tax Reporting Ledger</b>, which extracts tax and accounting details from Receivables, Payables and the Tax Repository for your parameters; then a template presents it${c('trl')}.</p>`,
  reports: `<table><tr><th>Report</th><th>Shows</th></tr>
    <tr><td>Tax Register</td><td>Receivables tax totals by tax type, class and company, including deferred tax${c('reg')}</td></tr>
    <tr><td>Financial Tax Register</td><td>Input and/or output tax with accounting, from Receivables, Payables and the Tax Repository${c('reg')}</td></tr>
    <tr><td>Interim Tax Register</td><td>Tax still in the interim account (for example Payment basis) before it moves to the final account${c('itr')}</td></tr>
    <tr><td>Tax Reconciliation Report</td><td>Receivables taxable and tax amounts by tax account for a period${c('rec')}</td></tr>
    <tr><td>Tax Reconciliation by Taxable Account</td><td>Taxable transactions from Payables, Receivables and the repository${c('rec')}</td></tr>
    <tr><td>Tax Audit Trail</td><td>Payables tax and invoice detail by tax rate code, entered and ledger currency${c('rec')}</td></tr>
    <tr><td>Sales Tax Report</td><td>Receivables taxable, exempt and tax amounts by jurisdiction; sales tax type and accrual basis only${c('stx')}</td></tr></table>`,
  process: `<ol><li>Pick the report for the question.</li><li>Run it with ledger, legal entity or registration level and the period${c('stx')}.</li>
    <li>Tie report totals to the GL tax accounts with the reconciliation reports${c('rec')}.</li></ol>`,
  flow: [['Parameters', 'Level + period'], ['Tax Reporting Ledger', 'Extract'], ['Template', 'Present'], ['Reconcile', 'To GL']],
  example: `<p>Oracle's interim example: a 20% tax invoice of 400 shows tax of 80 in the Interim Tax Register, and a partial cash application reverses part of it as the tax moves to the final register${c('itr')}.</p>`,
  gotchas: `<ul><li>Financial Tax Register amounts are in transaction entered currency${c('reg')}.</li>
    <li>For Sales Tax Report adjustments, jurisdictions need a rate${c('stx')}.</li></ul>`,
  security: `<p>Tax reporting access.</p>`,
  takeaways: `<ul><li>All reports go through the Tax Reporting Ledger.</li><li>Registers to file, reconciliation reports to tie to GL.</li></ul>`,
}));

FFA.topics['tx-1f-2'] = T(['tba', 'tbr'], c => ({
  learn: `<ul><li>What tax box allocation is.</li><li>The steps to produce a tax box return.</li></ul>`,
  usecases: `<ul><li>A VAT return with numbered boxes.</li></ul>`,
  concept: `<p>Authorities often want returns grouped into boxes by location, transaction type, rate, product type and recovery. Tax box allocation rules assign box numbers to transaction lines each reporting period, for periodic and annual returns, and can be shared across legal entities or set per legal entity${c('tba')}.</p>`,
  process: `<ol><li>Run the Tax Reporting Selection Process to extract transactions${c('tbr')}.</li>
    <li>Run the Tax Allocation Process to assign box numbers${c('tbr')}.</li>
    <li>Review the Tax Allocation Exceptions Report and fix errors${c('tbr')}.</li>
    <li>Run the Tax Box Return Preparation Report and submit the declaration${c('tbr')}.</li></ol>`,
  flow: [['Selection', 'Extract'], ['Allocation', 'Assign boxes'], ['Exceptions', 'Fix'], ['Return report', 'Submit']],
  example: `<p>Vision Gulf (illustrative) defines box rules once and reuses them for each quarterly return.</p>`,
  gotchas: `<ul><li>Separate periodic and annual rule sets${c('tba')}.</li></ul>`,
  reports: `<p>Tax Allocation Exceptions Report; Tax Box Return Preparation Report${c('tbr')}.</p>`,
  security: `<p>Tax reporting access.</p>`,
  takeaways: `<ul><li>Select → allocate → exceptions → return.</li></ul>`,
}));
})();
