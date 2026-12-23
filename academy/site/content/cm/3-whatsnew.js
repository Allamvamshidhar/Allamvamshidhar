// Section 3: What's New 26A–27A for Cash Management and treasury (cm-3-1). Sources: Financials What's New readiness pages.
(function () {
const T = (keys, fn) => FFA.topic(SRC, keys, fn);
const W = (rel, id, t) => ({ label: "Financials What's New " + rel.toUpperCase() + ' › ' + t, url: 'https://docs.oracle.com/en/cloud/saas/readiness/erp-all.html' + rel + '/fins' + rel + '/' + rel.toUpperCase() + '-fin-wn-' + id + '.htm' });
const SRC = {
  sepa: W('26a', 'f42542', 'Bank of America SEPA Payment Processing'),
  par: W('26a', 'f42530', 'Parallel Approval Workflows for Bank Account Transfers and Ad Hoc Payments'),
  cpb: W('26b', 'f44411', 'Cash Processing from Bank Statements and Remittance Advices'),
  gov: W('26b', 'f43608', 'Additional Governance for Bank Account Transfers and Ad Hoc Payments'),
  pcf: W('26b', 'f44369', 'Predictive Cash Forecasting with Subledger Transaction Traceability'),
  cpr: W('26c', 'f50544', 'Cash Processing Agent for Receipt Processing and Cash Application'),
  cpp: W('26c', 'f50616', 'Cash Processing Agent for Cash Positioning and Improved Liquidity'),
  rec: W('26d', 'f51246', 'Cash Processing Agent for bank statement reconciliation'),
  pos: W('26d', 'f51245', 'Cash Processing Agent for cash positioning and improved liquidity'),
  rcp: W('26d', 'f51477', 'Cash Processing Agent for receipt processing and cash application'),
  intr: W('26d', 'f51247', 'Embedded Banking Services - Intraday bank statement processing'),
  zen: W('26d', 'f51248', 'Automated Zengin master data upload for bulk maintenance of banks and bank branches in Japan'),
  rba: W('27a', 'f52860', 'Remittance Batch Approval Assistant'),
  pfs: W('27a', 'f52561', 'Partner File Processing Status Assistant'),
  exp: { label: 'Oracle Cloud Applications › Current Opt-In Expirations', url: 'https://docs.oracle.com/en/cloud/saas/readiness/common/opt-in-features/optincurrent.html' },
};

FFA.topics['cm-3-1'] = T(Object.keys(SRC), c => ({
  learn: `<ul><li>Cash Management and treasury features in 26A–26D, and what 27A brings.</li><li>How each one is enabled.</li></ul>`,
  concept: `<p>The main theme across 26A–26D is the <b>Cash Processing Agent</b>, a set of conversational AI flows for receipts, cash positioning and reconciliation. Alongside it come governance for transfers and ad hoc payments, and more Embedded Banking capability. Read each feature's "Steps to enable and configure" before relying on it.</p>`,
  config: `
    <table><tr><th>Update</th><th>Feature</th><th>What it does</th><th>How to enable</th><th>Course topic</th></tr>
      <tr><td>26A</td><td>SEPA payment processing with a participating bank</td><td>EUR disbursements to SEPA countries in ISO 20022 SEPA format, with preconfigured payment system account, profile and method${c('sepa')}</td><td>Service request${c('sepa')}</td><td>2F.1</td></tr>
      <tr><td>26A</td><td>Parallel approval for transfers and ad hoc payments</td><td>Several approvers review at the same time. Configured in BPM on BankAcctTransferRequestForAction${c('par')}</td><td>Nothing to enable. BPM configuration${c('par')}</td><td>1E.3</td></tr>
      <tr><td>26B</td><td>Cash processing from bank statements and remittance advices</td><td>Receipts created from statement lines. Remittance advices ingested and matched to receipts${c('cpb')}</td><td>Early adoption program only in 26B, through a service request${c('cpb')}</td><td>1D.5</td></tr>
      <tr><td>26B</td><td>Additional governance for transfers and ad hoc payments</td><td>Payment attributes, From bank account currency transfers, Memo field${c('gov')}</td><td>From-currency transfers are a controlled release through a service request. The rest needs no setup${c('gov')}</td><td>1E.3</td></tr>
      <tr><td>26B</td><td>Predictive Cash Forecasting traceability</td><td>Generally available. Drill through from forecasts to ERP aggregate and transaction views for AR, AP and CM${c('pcf')}</td><td>EPM Planning integration${c('pcf')}</td><td>1F.4</td></tr>
      <tr><td>26C</td><td>Cash Processing Agent: receipts and cash application</td><td>Receipt creation and cash application exceptions in one conversational view${c('cpr')}</td><td>Enabled by default. Configure security access${c('cpr')}</td><td>1D.5</td></tr>
      <tr><td>26C</td><td>Cash Processing Agent: cash positioning</td><td>Cash position, balances, intraday movements and shortfalls${c('cpp')}</td><td>Enabled by default. Set security, target or minimum balances, and intraday statements${c('cpp')}</td><td>1F.3</td></tr>
      <tr><td>26D</td><td>Cash Processing Agent: bank statement reconciliation</td><td>Unreconciled lines, transactions and exceptions, with recommendations and actions${c('rec')}</td><td>Enabled by default. Needs prior-day statements and autoreconciliation run within the past 3 days. Custom Cash Manager roles need ORA_AR_CASH_PROCESSING_INSIGHTS_DUTY and legal entity access${c('rec')}</td><td>1D.1, 1D.3</td></tr>
      <tr><td>26D</td><td>Cash Processing Agent: cash positioning</td><td>Recommends bank account transfers to cover shortfalls, then generates and monitors them${c('pos')}</td><td>Uses the 26C setup${c('pos')}</td><td>1E.1</td></tr>
      <tr><td>26D</td><td>Cash Processing Agent: receipts and cash application</td><td>Full or partial application, multi-transaction application, customer assignment, refunds${c('rcp')}</td><td>No additional setup${c('rcp')}</td><td>1D.5</td></tr>
      <tr><td>26D</td><td>Embedded Banking intraday statements</td><td>CAMT.052 intraday statements from participating banks. Missing transaction codes created automatically${c('intr')}</td><td>Embedded Banking connectivity, plus a request to the bank for incremental CAMT.052${c('intr')}</td><td>2F.1</td></tr>
      <tr><td>26D</td><td>Automated Zengin master data upload</td><td>Upload Zengin files as received. Shift-JIS handled, sub-branch rows filtered${c('zen')}</td><td>Nothing to enable${c('zen')}</td><td>1B.3</td></tr>
      <tr><td>27A (Upcoming)</td><td>Remittance Batch Approval Assistant</td><td>Approval of remittance batches of receipts entered online where physical cash is present. Approval order: Supervisory, Centralized Accounting, Treasury${c('rba')}</td><td>Custom role with ORA_AR_REMITTANCE_BATCH_APPROVAL_ASSISTANT_DUTY${c('rba')}</td><td>Receivables module</td></tr>
      <tr><td>27A (Upcoming)</td><td>Partner File Processing Status Assistant</td><td>Status of bank onboarding, statement, lockbox, payment, direct debit and acknowledgment files${c('pfs')}</td><td>Security role and privileges. Opened from AI Agents &gt; Explore${c('pfs')}</td><td>2F.1</td></tr></table>
    <p><b>Opt-in expirations</b>: the current Opt-In Expirations page lists no Cash Management features${c('exp')}. The Cash Management opt-ins in this course (rejected payment reconciliation, excluding reversal journals, user exchange rate on external transactions, legal entity data access for bank account setup) stay opt-in.</p>`,
  example: `<p>Vision US enables the reconciliation agent in 26D. Its first insight shows nothing, because no statements were imported in the past 3 days during a bank outage. Once statements resume and autoreconciliation runs, the insights appear${c('rec')}.</p>`,
  gotchas: `<ul><li>Intraday CAMT.052 statements don't start automatic reconciliation. Use prior-day statements for final reconciliation${c('intr')}.</li>
    <li>For a first transfer from a bank account, the 26D agent can't default payment attributes. Enter them yourself${c('pos')}.</li>
    <li>The 27A file status assistant doesn't restart failed files. A file in the wrong SFTP folder or with the wrong name isn't detected${c('pfs')}.</li>
    <li>The Zengin upload leaves records already prefixed "Deleted" unchanged${c('zen')}.</li></ul>`,
  takeaways: `<ul><li>The Cash Processing Agent arrives across 26B–26D for receipts, positioning and reconciliation.</li><li>Governance features land in 26A and 26B. Embedded Banking adds intraday statements in 26D.</li></ul>`,
}));
})();
