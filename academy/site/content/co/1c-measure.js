// Advanced Collections section 1C (co-1c-1, co-1c-2).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('faofc', t), I = t => S('fairp', t);
const SRC = {
  cei: U('Collections Effectiveness Index Metrics'),
  dso: U('Days Sales Outstanding'),
  wam: U('How You Calculate Weighted Average Metrics'),
  pm: U('Promise Metrics'),
  met: U("What's a metric?"),
  mgr: U('Overview of Collections Manager Dashboard'),
  pref: I('Define Collections Preferences'),
  wa: U('Overview of Advanced Collections Work Area'),
  rep: U('Oracle Fusion Advanced Collections Predefined Reports'),
  aging: U('Aging Reports'),
  vds: U('Validate Customer Dunning Setup Report'),
  prr: U('Promise Reconciliation Report'),
  ruse: U('Guidelines for Using the Receivables to General Ledger Reconciliation Report'),
};

FFA.topics['co-1c-1'] = T(['cei', 'dso', 'wam', 'pm', 'met', 'mgr', 'pref', 'wa'], c => ({
  learn: `<ul><li>The Collections Effectiveness Index.</li><li>DSO variants.</li><li>Weighted averages and promise metrics.</li></ul>`,
  usecases: `<ul><li>The Vision US collections manager compares collectors and decides where to add staff.</li></ul>`,
  concept: `<p>Collections metrics use industry-standard formulas to show the health of receivables, the efficiency of the collections team and where to focus${c('met')}. The Collections Manager Dashboard shows them as KPIs you can slice by business unit, customer, collector, profile class, geography, salesperson or aging bucket${c('mgr')}.</p>`,
  process: `<ol><li>Set the metrics common currency and inception date in Collections preferences${c('cei')}${c('pref')}.</li>
    <li>Run Initialize and Load Collections Metrics, then Incremental Load Collections Metrics, so the dashboard has data${c('wa')} (see ${`<a href="#t--co--co-1a-1">the work area</a>`}).</li>
    <li>Read the KPIs on the dashboard and drill through by dimension${c('mgr')}.</li></ol>`,
  config: `<table><tr><th>Metric</th><th>Formula (Oracle)</th></tr>
    <tr><td>CEI</td><td>(Beginning + Credit Sales − Ending) / N ÷ (Beginning + Credit Sales − Current Receivables) / N × 100; closer to 100% is better${c('cei')}</td></tr>
    <tr><td>Percent Current</td><td>Current Receivables / Ending Balance × 100${c('cei')}</td></tr>
    <tr><td>DSO</td><td>Ending Balance × N / Credit Sales${c('dso')}</td></tr>
    <tr><td>Best Possible DSO</td><td>Current Receivables × N / Credit Sales${c('dso')}</td></tr>
    <tr><td>Average Days Delinquent</td><td>DSO − Best Possible DSO${c('dso')}</td></tr>
    <tr><td>Weighted Average Terms</td><td>Sum(Original Amount Due × Terms) / Sum(Original Amount Due); closed, fully paid items only${c('wam')}</td></tr>
    <tr><td>Weighted Average Days Paid</td><td>Sum((Date Paid − Invoice Date) × Amount Paid) / Total Payments${c('wam')}</td></tr></table>`,
  flow: [['Preferences', 'Currency, inception'], ['Load metrics', 'Processes'], ['Dashboard', 'KPIs'], ['Drill', 'Collector, aging…'], ['Act', 'Reassign, change strategy']],
  example: `<p>Oracle's DSO example: open receivables 8,000 USD, credit sales 16,000 USD, 91 days → DSO 45.5. Current receivables 3,000 → Best Possible DSO 17. Average Days Delinquent 28.5${c('dso')}.</p>
    <p>Oracle's promise example: 10 promises for 1,000 USD; 5 broken for 700 → Broken Promise Percent 50%, Broken Promise Amount Percent 70%${c('pm')}.</p>`,
  gotchas: `<ul><li>Open items before the inception date become the opening balance on that date${c('cei')}.</li>
    <li>The activity date, usually the accounting date, decides which time bucket a document falls in${c('cei')}.</li>
    <li>Weighted averages: 25 days terms plus 5 days late means paying about 30 days after invoice${c('wam')}.</li></ul>`,
  reports: `<p>Collections Manager Dashboard${c('mgr')}.</p>`,
  security: `<p>Managers use the dashboard to allocate collectors${c('mgr')}.</p>`,
  takeaways: `<ul><li>CEI near 100% = effective.</li><li>DSO − Best Possible DSO = Average Days Delinquent.</li></ul>`,
}));

FFA.topics['co-1c-2'] = T(['rep', 'aging', 'vds', 'prr', 'ruse'], c => ({
  learn: `<ul><li>The predefined Collections reports.</li><li>When to use each one.</li></ul>`,
  usecases: `<ul><li>A weekly aging review and a check before turning on email dunning.</li></ul>`,
  concept: `<p>Predefined Collections reports cover aging, dunning and promises; schedule them from Scheduled Processes or Reports and Analytics${c('rep')}.</p>`,
  process: `<ol><li>Aging: run Collections Aging 4 Bucket, Aging by Collector 7 Bucket, or Aging by Common Currency${c('aging')}.</li>
    <li>Before dunning: run the Validate Customer Dunning Setup Report to find missing email, fax or contact details${c('vds')}.</li>
    <li>Promises: run the Collections Promise Reconciliation Report by business unit, collector, currency and dates${c('prr')}.</li></ol>`,
  config: `<table><tr><th>Report</th><th>Key parameters</th></tr>
    <tr><td>Collections Aging 4 Bucket</td><td>Aging Bucket Method (Staged or Aged), Order By, Report Summary, Show Open Credits, Show Receipts At Risk${c('aging')}</td></tr>
    <tr><td>Aging by Collector 7 Bucket</td><td>Aging Bucket Method, As-of Accounting Date, Order By, Report Format, Report Summary${c('aging')}</td></tr>
    <tr><td>Aging by Common Currency</td><td>Targeted Currency (default USD), Aging Bucket Method${c('aging')}</td></tr>
    <tr><td>Validate Customer Dunning Setup</td><td>Business unit; collector, account and name ranges${c('vds')}</td></tr>
    <tr><td>Promise Reconciliation</td><td>Business unit, collector, currency, date range, format${c('prr')}</td></tr></table>`,
  flow: [['Aging', 'Daily / weekly'], ['Dunning check', 'Before letters'], ['Promises', 'Track'], ['Act', 'Strategies, calls']],
  example: `<p>Vision US (illustrative) runs Aging by Collector 7 Bucket every Monday and the dunning setup check before each new dunning plan goes live.</p>`,
  gotchas: `<ul><li>The dunning setup report shows only customers with open transactions${c('vds')}.</li>
    <li>Don't reconcile to GL with the Collections aging reports: they carry no GL account information. Use the Receivables aging by GL account instead${c('ruse')} (see <a href="#t--ar--ar-1m-2">AR aging</a>).</li></ul>`,
  reports: `<p>All are BI Publisher reports${c('aging')}${c('vds')}${c('prr')}.</p>`,
  security: `<p>Typical users: financial manager and financial specialist${c('aging')}.</p>`,
  takeaways: `<ul><li>Aging to plan; dunning check before sending; promises to follow up.</li></ul>`,
}));
})();
