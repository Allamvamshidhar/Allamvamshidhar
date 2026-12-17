// Section 1D (reconciliation): cm-1d-1 to cm-1d-5.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('faofc', t), P = t => S('fappp', t);
const SRC = {
  auto: U('Automatic Reconciliation'),
  man: U('How You Manually Reconcile a Bank Statement'),
  exc: U('Overview of Reconciliation Exceptions'),
  rimp: U('How Bank Statement Reconciliation Data is Imported'),
  mass: U('How Mass Reconciliation of Bank Statement Lines and System Transactions Is Processed'),
  rej: P('Overview of Reconciling Rejected Payments'),
  rev: P('How can I exclude reversal journal entries from the bank statement reconciliation?'),
  remit: U('Considerations for Remitting Receipts'),
  clr: U('Automatic Clearing of Receipts'),
  acc: U('Receivables Accrual Accounting Entries'),
};

FFA.topics['cm-1d-1'] = T(['auto', 'rej'], c => ({
  learn: `<ul><li>What automatic reconciliation needs before it runs.</li><li>The Autoreconciliation parameters.</li><li>How rejected payments are reconciled.</li></ul>`,
  concept: `<p>Automatic reconciliation matches [[Bank statement|bank statement]] lines to system transactions using the reconciliation rule set assigned to the bank account. Use it for high volumes or to automate reconciliation${c('auto')}.</p>`,
  process: `<p><b>Prerequisites</b>${c('auto')}: banks, branches and accounts; parse rule sets; transaction codes that match your bank's codes; transaction type mapping; matching rules; tolerance rules; a matching rule set (rules in priority order); transaction creation rules; subledger accounting rules for external transactions.</p>
    <ol><li>Create a matching rule set and assign it to the bank account${c('auto')}.</li>
    <li>Submit <b>Autoreconciliation</b> from the Bank Statements and Reconciliation page${c('auto')}.</li>
    <li>Review reconciled and unreconciled lines. Reconcile the rest manually or resubmit${c('auto')}.</li>
    <li>Review exceptions on the Review Exception page${c('auto')}.</li>
    <li>Use <b>Mark Reviewed</b> to stop a reconciled statement being reversed by accident${c('auto')}.</li></ol>`,
  config: `<table><tr><th>Parameter</th><th>Meaning</th></tr>
    <tr><td>Bank Account, Statement ID</td><td>The account and statement to process${c('auto')}</td></tr>
    <tr><td>From / To Statement End Date</td><td>Statement date range${c('auto')}</td></tr>
    <tr><td>Number of Days</td><td>Use instead of the From and To dates, for example when scheduling${c('auto')}</td></tr>
    <tr><td>Generate Cash Transactions</td><td>Runs Create Bank Statement Transactions afterwards, creating external transactions from unreconciled lines with the account's transaction creation rules${c('auto')}</td></tr>
    <tr><td>Legal Entity, Bank, Bank Branch, Bank Account Name</td><td>Filters. All by default, wildcards allowed${c('auto')}</td></tr>
    <tr><td>From / To System Transaction Date</td><td>Narrows the unreconciled system transactions considered. All by default${c('auto')}</td></tr></table>`,
  flow: [
    ['Statement imported', '1C; optionally Submit Autoreconciliation.'],
    ['Rule set applied', 'Matching rules in sequence, tolerance rules checked.'],
    ['Leftovers', 'Exceptions (1D.3), manual reconciliation (1D.2), transaction creation (2D).'],
  ],
  example: `<p>Vision US schedules Autoreconciliation daily with Number of Days 3 and Generate Cash Transactions set to Yes. Matched checks and ACH payments reconcile. The bank fee line becomes an external transaction through the account's creation rule${c('auto')}.</p>`,
  gotchas: `<ul><li>With the opt-in feature enabled, a rejected payment line is identified by bank transaction code and reversal indicator. The process looks back 6 months for the original line with the same amount and reconciliation reference, then unreconciles the original and reconciles the two lines together${c('rej')}.</li></ul>`,
  takeaways: `<ul><li>No rule set on the account means no autoreconciliation.</li><li>Generate Cash Transactions handles fees and interest.</li></ul>`,
}));

FFA.topics['cm-1d-2'] = T(['man', 'rev'], c => ({
  learn: `<ul><li>How manual reconciliation works.</li><li>How to reconcile bank errors corrected by reversal or adjustment.</li></ul>`,
  concept: `<p>In manual reconciliation you select statement lines and system transactions and reconcile them together. If a system transaction isn't cleared yet, the process clears it first${c('man')}. All matching types are supported (1-1, 1-M, M-1, M-M), and you can reconcile across statements of the same bank account${c('man')}.</p>`,
  process: `<p><b>Bank errors</b>, using Oracle's example of a USD 100 check that the bank recorded as USD 10${c('man')}:
    <ul><li><b>Reversal method</b>: the bank reverses the USD 10 (a USD 10 receipt line) and enters a USD 100 payment line. Reconcile all three lines to the check.</li>
    <li><b>Adjustment method</b>: the bank adds a USD 90 payment line. Reconcile the error line and the adjustment line to the check.</li></ul></p>`,
  example: `<p>Vision India's bank posted a INR 50,000 supplier payment as INR 5,000, then added an INR 45,000 adjustment. Treasury selects both statement lines and the payment, and reconciles them as many-to-one${c('man')}.</p>`,
  gotchas: `<ul><li>The page processes at most 10,000 system transactions${c('man')}. For more, use mass reconciliation (1D.4).</li>
    <li>To reconcile directly from GL journal lines and exclude reversed journals, set profile option CE_GL_RECON_ENABLED to Yes and enable <b>Exclude Reversal Journal Entries from Bank Statement Reconciliation</b> on the Opt In page. Reversals and their originals are then also left out of the Cash to General Ledger Reconciliation Report${c('rev')}.</li></ul>`,
  takeaways: `<ul><li>Manual reconciliation clears and reconciles in one step.</li><li>Reversal: three lines. Adjustment: two lines.</li></ul>`,
}));

FFA.topics['cm-1d-3'] = T(['exc'], c => ({
  learn: `<ul><li>The three exception types and the order they're checked.</li></ul>`,
  concept: `<p>A reconciliation exception occurs when autoreconciliation can't find a transaction to match a statement line${c('exc')}:
    <ul><li><b>Ambiguous</b>: more than one transaction could match the line, or the transaction could match more than one line.</li>
    <li><b>Date</b>: everything matches except the date, which is outside tolerance.</li>
    <li><b>Amount</b>: everything matches except the amount, which is outside tolerance.</li></ul></p>`,
  process: `<ol><li>For each one-to-one rule, the program checks Ambiguous, then Date, then Amount. Once it finds one type for a line, it stops checking other types under that rule${c('exc')}.</li>
    <li>Exceptions are shown with their statement line. Pick the right transaction and reconcile${c('exc')}.</li></ol>`,
  example: `<p>Two Vision Gulf supplier payments of AED 12,000 on the same day meet the rule for one statement line, giving an Ambiguous exception. Treasury uses the check number to pick the right one${c('exc')}.</p>`,
  gotchas: `<ul><li>A transaction that's an exception for several lines can be reconciled with only one of them${c('exc')}.</li></ul>`,
  takeaways: `<ul><li>Ambiguous → Date → Amount.</li><li>Date and Amount exceptions point to tolerance rules (2C).</li></ul>`,
}));

FFA.topics['cm-1d-4'] = T(['mass', 'rimp'], c => ({
  learn: `<ul><li>Mass reconciliation by spreadsheet.</li><li>The reconciliation data import template and its source codes.</li></ul>`,
  concept: `<p>Mass reconciliation lets you export unreconciled statement lines and system transactions (mainly journal lines), group them in a spreadsheet and import the groups. Use the FBDI template Bank Statement Reconciliation Data Import for this${c('mass')}.</p>`,
  process: `<ol><li>Go to Bank Statements and Reconciliation, then Tasks, then <b>Manual Reconciliation</b>. Select the bank account and dates, then click <b>Export</b>. This produces the <b>Transactions Available for Reconciliation Report</b>${c('mass')}.</li>
    <li>Open the output from Process Monitor. Filter and sort, then add reconciliation groups${c('mass')}.</li>
    <li>Copy the groups into the XLSM template (tab CE_EXTERNAL_RECON_INT) and click <b>Generate CSV File</b>${c('mass')}${c('rimp')}.</li>
    <li>Run <b>Load Interface File for Import</b> with import process <b>Autoreconcile Bank Statements</b>${c('mass')}.</li>
    <li>Review the Automatic Reconciliation output for reconciled groups and exceptions, then check the Manual Reconciliation page${c('mass')}.</li></ol>`,
  config: `<table><tr><th>Source code</th><th>Meaning</th></tr>
    <tr><td>BS</td><td>Bank statement line${c('rimp')}</td></tr><tr><td>AP</td><td>Payables transaction</td></tr><tr><td>AR</td><td>Receivables transaction</td></tr>
    <tr><td>PR</td><td>Payroll transaction</td></tr><tr><td>XT</td><td>Cash transaction</td></tr><tr><td>ORA_GL</td><td>General ledger transaction</td></tr></table>`,
  example: `<p>At year end Vision India has 40,000 GL journal lines for interest sweeps. That's beyond the manual page's limit, so treasury exports them, groups by sweep reference and imports the groups${c('mass')}.</p>`,
  gotchas: `<ul><li>If you don't pick dates, the export takes the last 180 days${c('mass')}.</li>
    <li>The bank account's tolerance rules still apply to imported groups${c('mass')}.</li></ul>`,
  takeaways: `<ul><li>Export → group → import → review.</li></ul>`,
}));

FFA.topics['cm-1d-5'] = T(['remit', 'clr', 'auto', 'man', 'acc'], c => ({
  learn: `<ul><li>How Receivables receipts and Payables payments become system transactions that Cash Management reconciles.</li><li>Where to read more in the AP module and, later, the Receivables module.</li></ul>`,
  concept: `<p>Cash Management doesn't create receipts or payments. It reconciles the system transactions that Payables, Receivables, Payroll and GL produce against [[Bank statement|bank statement]] lines${c('auto')}.</p>
    <ul><li><b>Receipts</b>: you remit receipts to your bank. Automatic receipts are remitted so the bank can collect from customer accounts on the maturity date. Manual receipts are remitted so the bank credits your account when the check clears${c('remit')}. Clear Receipts Automatically clears remitted receipts for receipt classes with clearance method Automatic${c('clr')}.</li>
    <li><b>Payments</b>: Payables payments are reconciled like any system transaction. Manual reconciliation clears an uncleared transaction before reconciling it${c('man')}. Payables payment statuses include Cleared, meaning reconciled in Cash Management (<a href="#t--ap--ap-1f-10">AP 1F.10</a>). See <a href="#t--ap--ap-1g-3">AP 1G.3, payment accounting at issue or clearing</a>.</li></ul>`,
  accounting: `<ul><li>Receivables accrual entries: standard remittance DR Remittance, CR Confirmation; clearing DR Cash, DR Bank Charges, CR Remittance${c('acc')}. Oracle's clearing page words this the other way round ("credits your cash account")${c('clr')}, but both journal tables debit Cash, so this course follows the tables. Details in <a href="#t--ar--ar-1h-2">AR 1H.2</a>.</li>
    <li>Factored receipt clearing: DR Cash, DR Bank Charges, CR Short Term Debt. Eliminating risk: DR Short Term Debt, CR Factoring${c('remit')}.</li></ul>`,
  flow: [
    ['Receivables', 'Receipt → remittance batch → clearing.'],
    ['Payables', 'Payment → (accounting at issue or clearing).'],
    ['Cash Management', 'Statement line reconciled to the receipt or payment; uncleared items cleared first.'],
  ],
  example: `<p>Vision US remits a batch of customer checks to its operating account. When the bank statement shows the deposit, autoreconciliation matches it to the receipts${c('remit')}${c('auto')}.</p>`,
  gotchas: `<ul><li>Receipts with a receipt class whose clearance method isn't Automatic aren't picked up by Clear Receipts Automatically${c('clr')}.</li>
    <li>When remitting foreign currency receipts, set the Conversion Rate Type profile option to a value other than User${c('remit')}.</li>
    <li>Full receipt processing will be covered in the Receivables module.</li></ul>`,
  takeaways: `<ul><li>Subledgers create the transactions. Cash Management reconciles and clears them.</li></ul>`,
}));
})();
