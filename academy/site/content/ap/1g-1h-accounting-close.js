// Sections 1G (accounting) ap-1g-1 to 1g-3 and 1H (period close) ap-1h-1 to 1h-3.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const P = t => S('fappp', t), IP = t => S('faipp', t);
const SRC = {
  acct: P('How Invoices and Payments Are Accounted'),
  var: P('Variance Accounts'),
  accr: P("What's the difference between perpetual accrual and period end accrual accounting?"),
  miss: P('How Missing Conversion Rates Are Applied to Invoices'),
  xacct: P('How Cross-Currency Payments Are Accounted'),
  popt: IP('Guidelines for Payment Accounting Options'),
  close: P('Considerations for Closing a Payables Period'),
  cancel: P('Cancel Unsubmitted Invoices to Expedite Period Closure'),
  pcex: P('Overview of Payables Period Close Exceptions Report'),
  sweep: P('Payables Unaccounted Transactions and Sweep Report'),
  prep: P('Prepare Payables to General Ledger Reconciliation'),
  recon: P('Considerations For Payables to Ledger Reconciliation Report'),
  reconov: P('Overview of Payables to Ledger Reconciliation Report'),
  tb: P('Overview of Payables Trial Balance Report'),
  pir: P('Overview of Payables Posted Invoice Register'),
  ppr: P('Overview of Payables Posted Payment Register'),
  reval: P('Overview of Payables Open Items Revaluation Report'),
};

FFA.topics['ap-1g-1'] = T(['acct', 'accr'], c => ({
  learn: `<ul><li>How Subledger Accounting turns Payables events into journals.</li><li>The Payables event classes.</li><li>Receipt versus period-end accrual.</li></ul>`,
  concept: `<p>Payables accounting is created by [[Subledger Accounting]], which builds the final subledger journals and transfers them to GL. It uses predefined rules, which you can replace with your own${c('acct')}. You can choose which events are accounted${c('acct')}.</p>
    <table><tr><th>Event class</th><th>Example event types</th></tr>
      <tr><td>Invoices</td><td>Invoice Validated, Adjusted, Canceled${c('acct')}</td></tr>
      <tr><td>Credit Memos / Debit Memos</td><td>Validated, Adjusted, Canceled${c('acct')}</td></tr>
      <tr><td>Prepayments; Prepayment Applications</td><td>Prepayment Validated; Prepayment Applied, Unapplied${c('acct')}</td></tr>
      <tr><td>Payments</td><td>Payment Created, Adjusted, Canceled; Manual Payment Adjusted${c('acct')}</td></tr>
      <tr><td>Reconciled Payments</td><td>Payment Cleared, Uncleared, Clearing Adjusted${c('acct')}</td></tr>
      <tr><td>Bills Payable; Refunds; Escheated Payments; Third-Party Merge; Adjustment Entry</td><td>Bill Payable Matured; Refund Recorded; Payment Escheated; Full Merge; Manual${c('acct')}</td></tr></table>`,
  accounting: `<table><tr><th>Accrual method</th><th>At receipt</th><th>Invoice accounting</th></tr>
      <tr><td>Perpetual (on receipt)</td><td>Dr receipt inventory, Cr uninvoiced receipts${c('accr')}</td><td>Dr accrual, Cr liability${c('accr')}</td></tr>
      <tr><td>Period end</td><td>No entry${c('accr')}</td><td>Dr expense, Cr liability${c('accr')}</td></tr></table>
    <p>Inventory items always accrue on receipt; period end applies only to expense items${c('accr')}.</p>`,
  process: `<ol><li>Validate the invoice: an Invoice Validated event${c('acct')}.</li><li>Create accounting in Subledger Accounting${c('acct')}.</li><li>Transfer to GL${c('acct')}.</li></ol>
    <p>For period-end accrual, if receipts aren't invoiced by period end, run <b>Create Uninvoiced Receipt Accruals</b>, then <b>Create Accrual Reversal Accounting</b> to complete and transfer the reversal${c('accr')}.</p>`,
  example: `<p>Vision India buys office furniture (an expense item) with period-end accrual. The March receipt isn't invoiced by 31 March, so the period-end accrual process books the accrual. When the April invoice is accounted, it debits expense and credits liability${c('accr')}.</p>`,
  gotchas: `<ul><li>With perpetual accrual you don't run the uninvoiced receipts accrual process${c('accr')}.</li></ul>`,
  takeaways: `<ul><li>SLA creates all Payables journals.</li><li>Events drive accounting.</li><li>Perpetual: accrual at receipt. Period end: expense on the invoice.</li></ul>`,
}));

FFA.topics['ap-1g-2'] = T(['var', 'miss', 'xacct'], c => ({
  learn: `<ul><li>Which accounts quantity, price and rate variances go to.</li><li>Tax rate variance and how to avoid it.</li><li>Accounting a cross-currency payment.</li></ul>`,
  concept: `<p>Variance distributions are created at validation, and their accounts depend on the accrual method and item type${c('var')}.</p>
    <table><tr><th>Accrual</th><th>Item distribution / quantity variance</th><th>Invoice price variance</th><th>Conversion rate variance</th></tr>
      <tr><td>Expense, at receipt</td><td>Expense accrual account${c('var')}</td><td>IPV account</td><td>Conversion rate variance account</td></tr>
      <tr><td>Expense, period end</td><td>PO charge account${c('var')}</td><td>PO charge account</td><td>PO charge account</td></tr>
      <tr><td>Inventory, at receipt</td><td>Inventory accrual account${c('var')}</td><td>IPV account</td><td>Conversion rate variance account</td></tr></table>`,
  config: `<p><b>Accrue Expense Items</b> on Manage Common Options for Payables and Procurement sets receipt or period-end accrual for expense items. If set to receipt, it can be changed to period end on the PO schedule${c('var')}.</p>`,
  accounting: `<p>Oracle's cross-currency example (ledger USD): a 100 GBP invoice at 1.75 is accounted at 175.00 USD. It's paid as 125 EUR at a payment rate of 1.45, which is 181.25 USD. The payment relieves the 175.00 liability, credits cash clearing 181.25, and books a 6.25 USD loss${c('xacct')}.</p>`,
  example: `<p>Vision US matches an invoice to a PO for an expense item accrued at receipt. The invoice price is higher than the PO, so validation creates an IPV distribution to the invoice price variance account${c('var')}.</p>`,
  gotchas: `<ul><li>Nonrecoverable tax on an invoice but not on the PO creates <b>tax rate variance</b> lines when you don't accrue at receipt. Avoid it with no tax on either, the same tax on both, or 100% recoverable PO tax${c('var')}.</li>
    <li>Missing conversion rates: run <b>Apply Missing Conversion Rates</b>; the next validation removes the No rate hold${c('miss')}.</li></ul>`,
  takeaways: `<ul><li>Period-end accrual sends every variance to the PO charge account.</li><li>Receipt accrual separates IPV and rate variance.</li><li>Cross-currency gains and losses are booked at payment.</li></ul>`,
}));

FFA.topics['ap-1g-3'] = T(['popt', 'close'], c => ({
  learn: `<ul><li>The three payment accounting options and the entries each makes.</li></ul>`,
  concept: `<p>On <b>Manage Payment Options</b>, the payment accounting option decides when payment entries are created${c('popt')}.</p>
    <table><tr><th>Option</th><th>Entries</th><th>Gain/loss calculated</th></tr>
      <tr><td>At payment issue</td><td>Dr liability, Cr cash on creation (bills payable: Cr bills payable, then Dr bills payable / Cr cash at maturity)${c('popt')}</td><td>At creation (and maturity)</td></tr>
      <tr><td>At payment clearing</td><td>Dr liability, Cr cash when it clears${c('popt')}</td><td>At clearing</td></tr>
      <tr><td>At payment issue and clearing</td><td>Issue: Dr liability, Cr cash clearing. Clearing: Dr cash clearing, Cr cash${c('popt')}</td><td>At every point</td></tr></table>`,
  example: `<p>Illustrative choice: Vision US picks issue and clearing so cash clearing shows checks in transit until the bank clears them${c('popt')}.</p>`,
  gotchas: `<ul><li>Choose carefully at first implementation: changing the option later leaves accounting stuck. If you need a different option, create a new BU${c('popt')}.</li>
    <li>If you account at clearing, make sure payments are cleared in Cash Management before close${c('close')}.</li></ul>`,
  takeaways: `<ul><li>Issue, clearing, or both.</li><li>Don't change it after go-live.</li></ul>`,
}));

FFA.topics['ap-1h-1'] = T(['close', 'sweep', 'pcex', 'cancel'], c => ({
  learn: `<ul><li>The Payables close checklist.</li><li>Sweeping unaccounted transactions.</li><li>Cancelling unsubmitted Supplier Portal invoices.</li></ul>`,
  concept: `<p>You can close a Payables period once its transactions are accounted and transferred to GL${c('close')}.</p>`,
  process: `<ol><li><b>Complete transactions</b>: import and fix rejections, approve, resolve holds, validate, finish payment files, run the registers, Update Matured Bills Payable Status and Apply Missing Conversion Rates${c('close')}.</li>
    <li><b>Reconcile payments</b> to the bank in Cash Management; clear them if you account at clearing${c('close')}.</li>
    <li><b>Account and transfer</b>: Create Accounting with Transfer to General Ledger = Yes; Post Journal Entries to General Ledger for final entries not yet transferred${c('close')}.</li>
    <li><b>Sweep</b>: run Unaccounted Transactions and Sweep to move unaccounted transactions to the next open period, if your practice allows${c('close')}.</li>
    <li><b>Close</b> the period and review the Period Close Exceptions report${c('close')}.</li>
    <li><b>Reconcile</b> (1H.2, 1H.3), then open the next period and run Create Mass Additions, Transfer Costs to Cost Management and the tax reports${c('close')}.</li></ol>`,
  flow: [['Complete', 'Import, approve, validate, pay'], ['Account', 'Create Accounting + transfer'], ['Sweep', 'Unaccounted to next period'], ['Close', 'Exceptions report'], ['Reconcile', 'Trial balance and SLA'], ['Open next', 'Interfaces and reports']],
  example: `<p>Vision India closes March (period 12 of its April–March year). Two invoices have holds that can't be resolved, so sweep moves their accounting dates to 1 April and March closes${c('close')}.</p>`,
  gotchas: `<ul><li>Sweep doesn't move accounted transactions or accounted transactions with errors: fix the errors and rerun Create Accounting${c('close')}.</li>
    <li>Leave Period Name and Accounting Date blank on the sweep report and it lists all unaccounted entries regardless of date${c('sweep')}.</li>
    <li>Unsubmitted Supplier Portal invoices can block close; users with Cancel Payables Invoice can cancel them, found via Manage Invoices or the Period Close Exceptions report${c('cancel')}.</li></ul>`,
  reports: `<p>Payables Period Close Exceptions Report: transactions that stop the period closing, generated by the close process; you can sweep from it${c('pcex')}. Unaccounted Transactions and Sweep Report: unaccounted transactions and why${c('sweep')}.</p>`,
  security: `<p>Cancelling unsubmitted Supplier Portal invoices needs AP_CANCEL_PAYABLES_INVOICE_PRIV${c('cancel')}.</p>`,
  takeaways: `<ul><li>Complete, account, sweep, close, reconcile.</li><li>Sweep only moves unaccounted items.</li></ul>`,
}));

FFA.topics['ap-1h-2'] = T(['prep', 'recon', 'reconov'], c => ({
  learn: `<ul><li>Preparing and reading the Payables to Ledger Reconciliation report.</li><li>Common reasons for differences.</li></ul>`,
  concept: `<p>The <b>Payables to Ledger Reconciliation</b> report reconciles Payables transactions with Subledger Accounting and GL, with a summary and a drill-down. The summary shows beginning and ending balances, activity, and how it was accounted${c('reconov')}. GL's view of the same reconciliation is in <a href="#t--gl--gl-1c-11">GL 1C.11</a>.</p>`,
  process: `<ol><li>Run <b>Prepare Payables to General Ledger Reconciliation</b> for the ledger and period (open or closed); this must succeed first${c('prep')}.</li>
    <li>Open the report from Reports and Analytics › Shared Folders › Financials › Payables › Payables to Ledger Reconciliation, choosing the ledger and the request name${c('reconov')}${c('recon')}.</li>
    <li>Drill down from the Difference column to the Differences Detail report${c('recon')}.</li></ol>`,
  config: `<ul><li>Reconcile by BU only if BUs are mapped to balancing segment values; otherwise reconcile by ledger${c('prep')}.</li>
    <li>With centralized payment processing (service provider model), don't specify a BU, or the output may be incomplete${c('prep')}.</li></ul>`,
  example: `<p>Vision US checks that the report's Payables Begin Balance equals the Payables Trial Balance for 31 May and the End Balance equals the trial balance for 30 June${c('recon')}.</p>`,
  gotchas: `<ul><li>Primary ledger and non-adjustment periods only${c('recon')}.</li>
    <li>Don't let other GL sources post to Payables liability accounts; it makes reconciling harder${c('recon')}.</li>
    <li>Differences commonly come from rounding, transactions not validated, and summary versus detail amounts${c('recon')}.</li></ul>`,
  takeaways: `<ul><li>Prepare, then report.</li><li>Begin and end balances should match the trial balance.</li><li>Keep Payables accounts Payables-only.</li></ul>`,
}));

FFA.topics['ap-1h-3'] = T(['tb', 'pir', 'ppr', 'reval'], c => ({
  learn: `<ul><li>The four core close reports and what each proves.</li></ul>`,
  concept: `<table><tr><th>Report</th><th>Shows</th><th>Use</th></tr>
      <tr><td>Payables Trial Balance</td><td>Unpaid and partly paid invoices transferred to GL, by supplier and liability account${c('tb')}</td><td>Cross-check the AP liability with GL${c('tb')}</td></tr>
      <tr><td>Posted Invoice Register</td><td>Accounting lines for invoices transferred to GL${c('pir')}</td><td>Reconcile Payables and GL${c('pir')}</td></tr>
      <tr><td>Posted Payment Register</td><td>Accounting lines for payments transferred to GL${c('ppr')}</td><td>Reconcile Payables and GL${c('ppr')}</td></tr>
      <tr><td>Open Items Revaluation</td><td>Change in value of open items from rate movements${c('reval')}</td><td>Revalue open balances, before close${c('reval')}</td></tr></table>`,
  process: `<ol><li>Run Open Items Revaluation before close${c('reval')}.</li><li>After transfer, run the trial balance and both posted registers${c('tb')}${c('pir')}.</li><li>Tie them to GL and the reconciliation report (1H.2)${c('pir')}.</li></ol>`,
  example: `<p>Vision Gulf's trial balance shows AED 4.2 million owed across 180 suppliers; GL's AP liability account shows the same, so the period ties out${c('tb')}.</p>`,
  reports: `<p>Trial balance and revaluation run from Scheduled Processes; the posted registers are in Shared Folders › Financials › Payables › Period Close${c('tb')}${c('pir')}${c('reval')}.</p>`,
  takeaways: `<ul><li>Trial balance = AP liability detail.</li><li>Posted registers = what went to GL.</li><li>Revalue foreign currency open items before close.</li></ul>`,
}));
})();
