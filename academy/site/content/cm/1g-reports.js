// Section 1G (reports and analytics): cm-1g-1, cm-1g-2.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('faofc', t);
const SRC = {
  pre: U('Oracle Fusion Cash Management Predefined Reports'),
  bsr: U('Cash Management Bank Statement Report'),
  cit: U('Cash in Transit Report'),
  c2g: U('Cash to General Ledger Reconciliation Report'),
  otbi: U('Cash Management Subject Areas, Folders, and Attributes'),
  rev: S('fappp', 'How can I exclude reversal journal entries from the bank statement reconciliation?'),
};

FFA.topics['cm-1g-1'] = T(['pre', 'bsr', 'cit', 'c2g', 'rev'], c => ({
  learn: `<ul><li>The three predefined Cash Management report areas and when to use each report.</li><li>How to use Cash to GL reconciliation at period close.</li></ul>`,
  concept: `<p>Predefined reports cover bank statements, cash in transit and reconciliation to the general ledger. Run them from Scheduled Processes (Schedule New Process); some are also in Reports and Analytics${c('pre')}.</p>`,
  reports: `<table><tr><th>Report</th><th>Use</th><th>Parameters</th><th>Type</th></tr>
    <tr><td>Cash Management Bank Statement Report</td><td>Review a bank account's statements and their reconciliation status over a period${c('bsr')}</td><td>Bank Account, From / To Statement End Date${c('bsr')}</td><td>Oracle Analytics Publisher${c('bsr')}</td></tr>
    <tr><td>Bank Statement Analysis Report</td><td>Analyze statement balances and transaction details${c('pre')}</td><td>None listed${c('pre')}</td><td>—</td></tr>
    <tr><td>Cash in Transit Report</td><td>Transactions remitted to the bank but not cleared as of a date. Excludes voided transactions and reversals dated on or before the As of Date${c('cit')}</td><td>Bank Account, Transaction Source, As of Date${c('cit')}</td><td>Oracle Business Intelligence${c('cit')}</td></tr>
    <tr><td>Cash to General Ledger Reconciliation Report</td><td>Compares GL cash account balance with the bank account balance. Shows unreconciled GL cash journal entries and unreconciled statement lines${c('c2g')}</td><td>Bank Account, From / To Accounting Period${c('c2g')}</td><td>Oracle Analytics Publisher${c('c2g')}</td></tr></table>`,
  process: `<ol><li>At month end, finish reconciliation (1D) and run Create Accounting for Cash Management transactions (1E.3).</li>
    <li>Run Cash in Transit to list items not yet cleared${c('cit')}.</li>
    <li>Run Cash to General Ledger Reconciliation for each bank account. Investigate subledger transactions that are accounted in GL but not reconciled in Cash Management${c('c2g')}.</li></ol>`,
  example: `<p>At Vision India's March year-end close, Cash to GL for VIN Operating shows INR 1,20,000 of supplier payments accounted in GL but not on the bank statement. Cash in Transit confirms they're uncleared checks${c('c2g')}${c('cit')}.</p>`,
  gotchas: `<ul><li>Cash to GL works best when each bank account has its own GL cash account${c('c2g')}.</li>
    <li>With Exclude Reversal Journal Entries enabled, reversed journals and their originals are left out of this report${c('rev')}.</li>
    <li>Users: Cash Manager, Financial Manager and Financial Specialist${c('c2g')}.</li></ul>`,
  takeaways: `<ul><li>Bank Statement = what the bank says. Cash in Transit = what hasn't cleared. Cash to GL = book versus bank.</li></ul>`,
}));

FFA.topics['cm-1g-2'] = T(['otbi'], c => ({
  learn: `<ul><li>The four Cash Management real-time subject areas.</li><li>Fact folders, dimension folders and attributes.</li></ul>`,
  concept: `<p>The Cash Management subject areas are${c('otbi')}:
    <ol><li>Cash Management - Bank Statement Balances Real Time</li><li>Cash Management - Bank Statement Line Charges Real Time</li>
    <li>Cash Management - Bank Statements Real Time</li><li>Cash Management - External Cash Transactions Real Time</li></ol></p>
    <p>Each has one fact folder (measures, named after the subject area, usually at the end) and several dimension folders. Some folders, such as Time, are common across subject areas${c('otbi')}. For example, Bank Statement Balance Detail holds Balance Code, Balance Code Description, Credit Debit Indicator, Float Days and Funds Date${c('otbi')}.</p>`,
  example: `<p>Vision Gulf builds an analysis of bank fees by month from Bank Statement Line Charges Real Time${c('otbi')}.</p>`,
  takeaways: `<ul><li>Four real-time subject areas: balances, line charges, statements and external transactions.</li></ul>`,
}));
})();
