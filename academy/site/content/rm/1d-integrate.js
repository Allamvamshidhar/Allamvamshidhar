// Revenue Management section 1D (rm-1d-1, rm-1d-2).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('fafrm', t);
const SRC = {
  iov: U('Overview of Revenue Management Integration'),
  ar: U('Guidelines for Integrating Revenue Management with Receivables'),
  om: U('Guidelines for Integrating Revenue Management with Order Management and Cost Management'),
  sub: U('Guidelines for Integrating Revenue Management with Subscription Management'),
  imp: U('How Revenue Basis Import Data Is Processed'),
  bill: U('How Imported Billing Data Is Processed'),
  purge: U('Purge Unprocessed or Rejected Source Records'),
  att: U('Guidelines for Reviewing Contracts That Require Attention'),
  refc: U('Resolve Reference Currency Errors'),
  cae: U('Revenue Contract Account Activity Report'),
  sspr: U('Standalone Selling Price Report'),
  opo: U('Open Performance Obligation Report'),
  sa: U('Revenue Management Subject Areas, Folders, and Attributes'),
};
const L = (h, t) => `<a href="#t--${h}">${t}</a>`;

FFA.topics['rm-1d-1'] = T(['iov', 'ar', 'om', 'sub', 'imp', 'bill', 'purge'], c => ({
  learn: `<ul><li>Which applications feed Revenue Management.</li><li>How Receivables invoices and Order Management orders come in.</li><li>Loading third-party data with the import templates.</li></ul>`,
  usecases: `<ul><li>Vision US moves revenue for one Receivables transaction source into Revenue Management.</li><li>Vision US loads orders from a third-party system.</li></ul>`,
  concept: `<p>Revenue Management integrates with Order Management, Cost Management, Subscription Management, Enterprise Contracts and Project Billing, Receivables and General Ledger, with EBS applications, and with third-party applications${c('iov')}.</p>
    <p>From <b>Receivables</b>, Extract Revenue Basis Data from Oracle Fusion Applications (document type Oracle Fusion Receivables) brings in invoices and credit memos for transaction sources enabled in system options${c('ar')}. Import Billing Data from Oracle Fusion Receivables brings in their billing${c('ar')}.</p>
    <p>From <b>Order Management</b>, Extract Sales Orders for Revenue Management brings orders, returns, revisions and fulfilment. Each order line becomes one promised detail line${c('om')}.</p>`,
  process: `<ol><li>Receivables: enter a start date for the transaction source in system options. It is based on transaction creation date and can't be changed once saved${c('ar')}.</li>
    <li>Order Management: define lookup code VRM_COSTING_INTEGRATION under ORA_AR_FEATURES, set the extraction start date for DOO Sales Order, the conversion type, contract accounts, thresholds and adoption period, then define pricing dimensions${c('om')}.</li>
    <li>Subscription Management: run Send Subscription Revenue Information to Oracle Revenue Management Cloud, then Validate Customer Contract Source Data and Identify Customer Contracts${c('sub')}.</li>
    <li>Third party: fill the Revenue Basis Data Import template, generate the DAT zip, upload it to fin/revenueManagement/import, then run Load Interface File for Import with Import Revenue Basis Data${c('imp')}.</li>
    <li>Third-party billing: use the Billing Data Import template, then Import Billing Data and Recognize Revenue of Customer Contracts${c('bill')}.</li></ol>`,
  config: `<table><tr><th>Template tab</th><th>Holds</th></tr>
    <tr><td>VRM_SOURCE_DOCUMENTS</td><td>Document headers${c('imp')}</td></tr>
    <tr><td>VRM_SOURCE_DOC_LINES</td><td>Lines: quantity, unit price, amount${c('imp')}</td></tr>
    <tr><td>VRM_SOURCE_DOC_SUB_LINES</td><td>Satisfaction events${c('imp')}</td></tr>
    <tr><td>Billing Line Details</td><td>Billing lines (Billing Data Import template)${c('bill')}</td></tr></table>`,
  accounting: `<p>With Order Management, the Receivables invoice debits Receivables and credits Revenue Clearing; applying it in Revenue Management debits Revenue Clearing and credits Contract Asset${c('om')}. Cost Management recognizes cost of goods sold in the same period and proportion as revenue${c('om')}.</p>`,
  flow: [['Source', 'AR, OM, Subscription, file'], ['Extract or load', 'Interface'], ['Validate', 'Fix or purge'], ['Identify', 'Contracts'], ['Billing', 'Clears asset']],
  example: `<p>Vision US (illustrative): a Receivables transaction source gets a Revenue Management start date of 1 July. The date is compared with each transaction's creation date, not its transaction date, to decide when its revenue is managed in Revenue Management.</p>`,
  gotchas: `<ul><li>An end date on the transaction source hands revenue back to Receivables${c('ar')}.</li>
    <li>If any row in a DAT load fails, all rows from that file are deleted; fix and reload the whole file${c('imp')}.</li>
    <li>Rejected lines (duplicates, invalid keys) can't be corrected in the spreadsheet: set them to Purged, then reload${c('purge')}.</li>
    <li>After fulfilment, an order change needs a return (RMA), which Revenue Management treats as a contract modification${c('om')}.</li>
    <li>The first Order Management extract may include orders up to 90 days old${c('om')}.</li></ul>`,
  reports: `<p>The Validate Customer Contract Source Data output lists purged records for audit${c('purge')}.</p>`,
  security: `<p>Not described for these topics.</p>`,
  takeaways: `<ul><li>Receivables: by transaction source and start date.</li><li>Order Management: one order line, one promised detail.</li><li>Load, validate, identify.</li></ul>`,
}));

FFA.topics['rm-1d-2'] = T(['att', 'refc', 'cae', 'sspr', 'opo', 'sa'], c => ({
  learn: `<ul><li>The three "requires attention" lists on the Overview page.</li><li>The three main Revenue Management reports.</li><li>The two OTBI subject areas.</li></ul>`,
  usecases: `<ul><li>Month-end: Vision US checks why contracts didn't recognize revenue.</li><li>Auditors want account balances by contract.</li></ul>`,
  concept: `<p>The Overview page lists contracts needing attention as Pending Review, Pending Allocation and Pending Revenue Recognition${c('att')}.</p>`,
  process: `<ol><li>Pending Review: open the contract, review it and mark it reviewed${c('att')}.</li>
    <li>Pending Allocation: load the missing SSP or rate, then run Identify Customer Contracts${c('att')}.</li>
    <li>Pending Revenue Recognition: on Promised Details, add the missing satisfaction plan, dates or duration${c('att')}.</li>
    <li>Run the reports below for analysis and audit.</li></ol>`,
  config: `<table><tr><th>Report</th><th>Use</th></tr>
    <tr><td>Revenue Contract Account Activity</td><td>Account balances by contract and obligation; BI Publisher; for audit and analysis${c('cae')}</td></tr>
    <tr><td>Standalone Selling Price Report</td><td>OTBI; SSPs by effective period, drill to Observed SSP Details. Shared Folders > Financials > Revenue Management > Standalone Selling Price${c('sspr')}</td></tr>
    <tr><td>Open Performance Obligation Report</td><td>OTBI; open obligations and expected recognition by ledger. Shared Folders > Financials > Revenue Management > Revenue Recognition${c('opo')}</td></tr>
    <tr><td>Subject areas</td><td>Revenue Management - Customer Contracts Real Time; Revenue Management - Standalone Selling Price Real Time${c('sa')}</td></tr></table>`,
  accounting: `<p>Analyse contract account balances by contract and obligation with the Revenue Contract Account Activity report${c('cae')}.</p>`,
  flow: [['Overview', 'Requires attention'], ['Review', 'Mark reviewed'], ['Allocation', 'SSP or rate'], ['Recognition', 'Plan data'], ['Reports', 'Audit']],
  example: `<p>Vision US (illustrative): a CAD contract sits in Pending Allocation because the reference currency rate is missing. After the daily rate is loaded and Identify Customer Contracts is rerun, it allocates${c('refc')}.</p>`,
  gotchas: `<ul><li>Pending Review includes contracts above the threshold in system options, contracts on Hold, and contracts with Manual Review Required = Yes on a line${c('att')}.</li>
    <li>Fixed or Variable plans take duration from scheduling rules, and you can't enter the plan end date. Daily Rate plans need the end date${c('att')}.</li>
    <li>A missing reference currency rate gives the pending reason "Reference currency conversion rate not available"${c('refc')}.</li>
    <li>The seeded Open Performance Obligation Report prints only visible rows; copy it to a custom folder to print all${c('opo')}.</li></ul>`,
  reports: `<p>See the table above.</p>`,
  security: `<p>The report pages name the Revenue Manager (and, for open obligations, the Revenue Analyst) as users${c('sspr')}${c('opo')}.</p>`,
  takeaways: `<ul><li>Work the three attention lists every close.</li><li>Missing SSP or rate means Pending Allocation.</li><li>Account Activity for audit.</li></ul>`,
}));
})();
