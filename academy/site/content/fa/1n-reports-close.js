// Section 1N (Reports and period close): fa-1n-1, fa-1n-2.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const A = t => S('faalm', t);
const SRC = {
  pre: A('Oracle Assets Predefined Reports'),
  tr: A('Assets Transaction Reports'),
  ma: A('Assets Mass Additions Reports'),
  rec: A('Assets Reconciliation Reports'),
  grp: A('Assets Group Reports'),
  oth: A('Other Assets Reports'),
  otbi: A('Assets Subject Areas, Folders, and Attributes'),
  land: A('Overview of Using the Assets Landing Page'),
  calc: A('How Depreciation Is Calculated'),
  after: A('How can I execute additional transactions after processing depreciation?'),
  run: A('Run the Create Accounting for Assets Process'),
  what: A('What happens when I run the Create Accounting for Assets process?'),
  lease: A('Guidelines for Classifying Leases'),
};

FFA.topics['fa-1n-1'] = T(['pre', 'tr', 'ma', 'rec', 'grp', 'oth', 'otbi'], c => ({
  learn: `<ul><li>Which Assets reports exist and what each one is for.</li><li>The reconciliation reports that tie Assets to GL.</li><li>Real-time OTBI subject areas for your own analyses.</li></ul>`,
  usecases: `<ul><li>Vision India's controller reconciles the plant and machinery cost account at year end.</li><li>Vision US lists every asset added from Payables this quarter, with invoice details.</li></ul>`,
  concept: `<p>The predefined reports run from Scheduled Processes and are used for period close and to check transactions${c('pre')}. They fall into these families${c('pre')}:</p>
    <ul><li>Transaction</li><li>Mass additions</li><li>Reconciliation</li><li>Group</li><li>Other</li></ul>
    <p>For your own analyses, OTBI has real-time subject areas such as Fixed Assets - Asset Balances Real Time, Asset Transactions Real Time and Asset Depreciation Real Time. Each has a fact folder of measures and dimension folders${c('otbi')}.</p>`,
  process: `<ol><li>Navigator > Scheduled Processes > Schedule New Process and pick the report${c('tr')}.</li><li>Enter the book, currency and period range (or a single period and an asset range for reconciliation reports)${c('tr')}${c('rec')}.</li><li>To change the output format, edit the fixed asset catalog and choose a layout${c('tr')}.</li></ol>`,
  accounting: `<p>To reconcile journal entries to GL, match GL batch totals in the Unposted Journals Report with the asset batch totals in the Subledger Accounting Account Analysis report${c('rec')}.</p>`,
  config: `<table><tr><th>Report</th><th>Use</th></tr>
    <tr><td>Asset Additions / Additions by Source</td><td>Additions in the periods; by Source adds invoice lines${c('tr')}</td></tr>
    <tr><td>Asset Retirements / Transfers / Transaction History</td><td>What happened to assets${c('tr')}</td></tr>
    <tr><td>Cost Adjustment / CIP Capitalization / Asset Category Change / Asset Impairment</td><td>Specific transaction types${c('tr')}</td></tr>
    <tr><td>Create / Delete / Post Mass Additions Reports</td><td>Track lines from Payables or Projects to posting${c('ma')}</td></tr>
    <tr><td>Cost and Reserve Detail / Summary</td><td>Cost and reserve account balances by period${c('rec')}</td></tr>
    <tr><td>CIP Detail / Summary; Revaluation Reserve Detail / Summary</td><td>CIP and revaluation reserve balances${c('rec')}</td></tr>
    <tr><td>Journal Entry Reserve Ledger</td><td>Depreciation for the period by expense and reserve account${c('rec')}</td></tr>
    <tr><td>Cost Clearing Reconciliation</td><td>Entries to cost clearing accounts${c('rec')}</td></tr>
    <tr><td>Asset Leases Expense / Liability</td><td>Lease interest, expense and liability${c('rec')}</td></tr>
    <tr><td>Asset Cost and Reserve Report</td><td>Closed periods only${c('rec')}</td></tr>
    <tr><td>Group Asset Detail / Summary / Listing</td><td>Indian income tax and Canadian CCA${c('grp')}</td></tr>
    <tr><td>Property Tax; What-If; Assets by Cash Generating Unit</td><td>Property tax forms, projections, impairments by CGU${c('oth')}</td></tr></table>`,
  flow: [['Scheduled Processes', 'Pick report'], ['Parameters', 'Book, currency, periods'], ['Review', 'Totals by balancing segment and account'], ['Tie to GL', 'Account Analysis vs GL']],
  example: `<p>At year end Vision India runs the Cost Summary Report and Reserve Summary Report for March. It compares each balancing segment and account total with the GL trial balance. Where they differ, it drills into the Cost Detail Report${c('rec')}.</p>`,
  gotchas: `<ul><li>The Asset Cost and Reserve Report runs only for closed periods${c('rec')}.</li>
    <li>Payables won't send the same invoice line twice to Create Mass Additions, so it can be rerun safely${c('ma')}.</li>
    <li>The Hypothetical Depreciation Analysis Report needs category, date in service and cost, and is submitted from the What-If Analysis window${c('oth')}.</li></ul>`,
  reports: `<p>See the table above${c('pre')}.</p>`,
  security: `<p>Asset books are secured by book; see 1A.1.</p>`,
  takeaways: `<ul><li>Summary reports for totals, detail reports for asset level.</li><li>Account Analysis vs GL to tie out journals.</li><li>OTBI real-time subject areas for ad hoc analysis.</li></ul>`,
}));

FFA.topics['fa-1n-2'] = T(['land', 'calc', 'after', 'run', 'what', 'lease', 'rec'], c => ({
  learn: `<ul><li>The order of the Assets month-end close.</li><li>What can and can't be undone.</li><li>Reconciling Assets to GL.</li></ul>`,
  usecases: `<ul><li>Vision US closes January in Assets before GL closes.</li><li>Vision India closes March, its fiscal year end.</li></ul>`,
  concept: `<p>The Assets landing page infotiles follow the close order. Clear Additions, Adjustments, Transfers and Retirements, then run Depreciation${c('land')}. A closed depreciation period can't be reopened${c('calc')}.</p>`,
  process: `<ol><li>Post all pending source lines and mass transactions from the infotiles${c('land')}.</li>
    <li>Leases: run Calculate Lease Expenses; the period can't close without it${c('lease')}.</li>
    <li>Run Calculate Depreciation without closing and review it. Late transactions roll back the affected asset; run again${c('after')}.</li>
    <li>Run Create Accounting for Assets in Final mode, transferring and posting to GL${c('run')}${c('what')}.</li>
    <li>Run the reconciliation reports and tie them to GL (see 1N.1)${c('rec')}.</li>
    <li>Run Calculate Depreciation with close. The period closes and the next one opens${c('calc')}.</li></ol>`,
  accounting: `<p>Create Accounting for Assets creates journals for the period's transactions and depreciation, transfers them to GL and optionally posts them${c('run')}${c('what')}.</p>`,
  config: `<table><tr><th>Step</th><th>Watch for</th></tr>
    <tr><td>Infotiles</td><td>Nothing left pending${c('land')}</td></tr>
    <tr><td>Calculate Lease Expenses</td><td>All lease assets done${c('lease')}</td></tr>
    <tr><td>Calculate Depreciation</td><td>No failed assets in the log${c('calc')}</td></tr>
    <tr><td>Create Accounting for Assets</td><td>Final mode; transfer and post${c('run')}</td></tr>
    <tr><td>Reconciliation</td><td>Account Analysis equals GL${c('rec')}</td></tr></table>`,
  flow: [['Clear infotiles', 'Additions to retirements'], ['Lease expenses', 'If leases'], ['Depreciation', 'Without close; review'], ['Create Accounting', 'Final, to GL'], ['Reconcile', 'Reports vs GL'], ['Close', 'Next period opens']],
  example: `<p>Vision US posts January's last mass additions and transfers, runs lease expenses and depreciation, then Create Accounting. Its Reserve Summary matches GL, so it runs depreciation with close, and February opens${c('land')}${c('calc')}${c('rec')}.</p>`,
  gotchas: `<ul><li>Close Assets before GL so depreciation journals reach the right GL period. ⚠ Unverified — field knowledge.</li>
    <li>Depreciation errors and running depreciation block Post Mass Additions, Post Mass Transfers and Post Mass Financial Transactions (see the errors library and 1B, 1C, 1E).</li>
    <li>A closed period can't be reopened${c('calc')}.</li></ul>`,
  reports: `<p>Reconciliation reports (1N.1)${c('rec')}.</p>`,
  security: `<p>Asset books are secured by book; see 1A.1.</p>`,
  takeaways: `<ul><li>Clear, depreciate, account, reconcile, close.</li><li>Leases must be calculated first.</li><li>No reopening a closed period.</li></ul>`,
}));
})();
