// Section 3: What's New 26A–27A for Payables and Payments (ap-3-1). Sources: Financials What's New readiness pages.
(function () {
const T = (keys, fn) => FFA.topic(SRC, keys, fn);
const W = (rel, id, t) => ({ label: "Financials What's New " + rel.toUpperCase() + ' › ' + t, url: 'https://docs.oracle.com/en/cloud/saas/readiness/erp-all.html' + rel + '/fins' + rel + '/' + rel.toUpperCase() + '-fin-wn-' + id + '.htm' });
const SRC = {
  pa26a: W('26a', 'f44034', 'Payables Agent for Invoice Ingestion, Compliance, and Control'),
  proj: W('26a', 'f41830', 'Project Details Capture on Purchase Order Matched Invoices'),
  t25: W('26a', 'f41994', 'US 1099 Forms and Electronic Reporting Updates for Tax Year 2025'),
  pa26b: W('26b', 'f43769', 'Payables Agent for Invoice Ingestion, Compliance, and Control'),
  tr: W('26b', 'f43122', 'Partner E-Invoice Integration with Thomson Reuters'),
  lcc: W('26b', 'f43384', 'Landed Cost Line Classification of Payables Invoices from File-Based Data Import'),
  vc: W('26b', 'f46317', 'Integrated Virtual Card Payments for Supplier Invoices - Additional Banks'),
  bank: W('26c', 'f49280', 'Invoice Import with Supplier Bank Account Details Using Collaboration Messaging Framework'),
  jp: W('26c', 'f49476', 'Split Installments Based on Payment Threshold Amount for Japan Supplier Payments'),
  cbpr: W('26c', 'f49480', 'Postal Address Validation for Cross-Border Payments'),
  ava: W('26c', 'f50121', 'Partner E-Invoice Integration with Avalara'),
  close: W('26d', 'f51249', 'Payables Period Close Workspace'),
  pa26d: W('26d', 'f51289', 'Payables Agent for invoice ingestion, compliance and control'),
  payag: W('26d', 'f51180', 'Payments Agent for Payment Options, Offers, and Execution'),
  sp: W('26d', 'f50881', 'Redwood Supplier Portal Invoice Submission and Status Tracking'),
  lcref: W('26d', 'f50875', 'Landed cost charge association to invoice lines using file-based data import'),
  iris: W('26d', 'f50748', 'Electronic Filing of Forms 1099-MISC, 1099-NEC, 1099-G, and 1099-INT using Information Returns Intake System'),
  t26: W('26d', 'f52419', 'US 1099 forms and electronic reporting updates for tax year 2026'),
  ppv: W('26d', 'f50872', 'ISO Positive Pay File for Voided Checks'),
  site: W('26d', 'f50501', 'Derive supplier site from invoice account numbers'),
  mat: W('27a', 'f52371', 'Maturity date calculation as month end or fixed date'),
  unmask: W('27a', 'f52336', 'Role based unmasking of bank account digits'),
  exp: { label: 'Oracle Cloud Applications › Current Opt-In Expirations', url: 'https://docs.oracle.com/en/cloud/saas/readiness/common/opt-in-features/optincurrent.html' },
};

FFA.topics['ap-3-1'] = T(Object.keys(SRC), c => ({
  learn: `<ul><li>Payables and Payments features in updates 26A to 26D, and what 27A brings.</li><li>How each one is enabled.</li><li>Opt-in expirations that affect AP.</li></ul>`,
  concept: `<p>Each quarterly update adds features. Some are on automatically, some need opt-in, some need a role or a service request, and some need setup such as a lookup or profile option. Always read the feature's "Steps to enable and configure" first.</p>`,
  config: `
    <table><tr><th>Update</th><th>Feature</th><th>What it does</th><th>How to enable</th><th>Course topic</th></tr>
      <tr><td>26A</td><td>Payables Agent</td><td>AI support across the invoice lifecycle, aiming at near-touchless processing${c('pa26a')}</td><td>Early adoption program only in 26A${c('pa26a')}</td><td>1C.17</td></tr>
      <tr><td>26A</td><td>Project details on PO-matched invoices</td><td>Add project information when you record the invoice instead of on the PO${c('proj')}</td><td>Opt In UI${c('proj')}</td><td>1C.14</td></tr>
      <tr><td>26A</td><td>US 1099 updates for tax year 2025</td><td>2025 IRS changes. Excess golden parachute payments move from 1099-MISC Box 14 to 1099-NEC Box 3${c('t25')}</td><td>Automatic${c('t25')}</td><td>2E.3</td></tr>
      <tr><td>26B</td><td>Payables Agent</td><td>Further agent capabilities${c('pa26b')}</td><td>Enabled by default in 26B. The page also gives access steps, including a service request naming the agent${c('pa26b')}</td><td>1C.17</td></tr>
      <tr><td>26B</td><td>E-invoice integration with Thomson Reuters</td><td>Receive suppliers' e-invoices through a partner network${c('tr')}</td><td>Controlled availability, by contacting the partner${c('tr')}</td><td>1C.12</td></tr>
      <tr><td>26B</td><td>Landed cost line classification in FBDI</td><td>Landed Cost Enabled flag (Y/N/null) on import lines sends them to Landed Cost Management${c('lcc')}</td><td>Automatic. The column is hidden by default in the spreadsheet${c('lcc')}</td><td>1C.14</td></tr>
      <tr><td>26B</td><td>Virtual cards: more issuing banks</td><td>Adds Banco Bradesco, Emirates NBD, NatWest and RBS${c('vc')}</td><td>Steps are in 25B What's New. Talk to your bank${c('vc')}</td><td>1F</td></tr>
      <tr><td>26C</td><td>B2B invoice import with supplier bank details</td><td>Remit-to bank account number and IBAN come in through Collaboration Messaging${c('bank')}</td><td>Automatic${c('bank')}</td><td>1C.11</td></tr>
      <tr><td>26C</td><td>Split installments by payment threshold (Japan)</td><td>The payment process request splits installments into immediate and deferred parts above a threshold${c('jp')}</td><td>Opt In (Financials) and split payment method setup${c('jp')}</td><td>1F.2</td></tr>
      <tr><td>26C</td><td>Postal address validation for cross-border payments</td><td>CBPR+ checks on payment parties' addresses for delivered B2B bank artifacts${c('cbpr')}</td><td>Automatic for the delivered banks. Copied or custom ISO 20022 formats need review${c('cbpr')}</td><td>1F.11</td></tr>
      <tr><td>26C</td><td>E-invoice integration with Avalara</td><td>Partner e-invoicing${c('ava')}</td><td>Agreement and buyer account with the partner first${c('ava')}</td><td>1C.12</td></tr>
      <tr><td>26D</td><td>Payables Period Close Workspace</td><td>Brings invoice, payment and period status together to show what's blocking close${c('close')}</td><td>Grant the access listed on the page${c('close')}</td><td>1H</td></tr>
      <tr><td>26D</td><td>Payables Agent</td><td>Opened from the new ERP Agents menu${c('pa26d')}</td><td>No setup if the agent is already enabled${c('pa26d')}</td><td>1C.17</td></tr>
      <tr><td>26D</td><td>Payments Agent</td><td>Moves from inquiry to evaluating payment options, supplier virtual card offers and execution${c('payag')}</td><td>No setup if enabled. Buyer Onboarding needs a customer-defined job role${c('payag')}</td><td>1F</td></tr>
      <tr><td>26D</td><td>Redwood Supplier Portal invoice submission</td><td>New Redwood pages for suppliers to submit invoices and track status${c('sp')}</td><td>Opt in under Procurement › Supplier Portal${c('sp')}</td><td>1C.12</td></tr>
      <tr><td>26D</td><td>Landed cost charge association in FBDI</td><td>Charge name, reference type and value on import lines${c('lcref')}</td><td>Lookup code AP_39450994 in ORA_ERP_CONTROLLED_CONFIG${c('lcref')}</td><td>1C.14</td></tr>
      <tr><td>26D</td><td>IRIS e-filing for 1099s</td><td>Files 1099-MISC, NEC, G and INT through the IRS Information Returns Intake System. 1099-INT is new, with limited boxes${c('iris')}</td><td>Automatic${c('iris')}</td><td>2E.3</td></tr>
      <tr><td>26D</td><td>US 1099 updates for tax year 2026</td><td>2026 IRS form and file changes${c('t26')}</td><td>Automatic${c('t26')}</td><td>2E.3</td></tr>
      <tr><td>26D</td><td>ISO positive pay file for voided checks</td><td>Sends voided checks to the bank in ISO 20022 format${c('ppv')}</td><td>Automatic. Run Create Positive Pay File after each void${c('ppv')}</td><td>1F.4</td></tr>
      <tr><td>26D</td><td>Derive supplier site from invoice account numbers</td><td>Picks the pay site for GHX inbound invoices${c('site')}</td><td>B2B features and a new profile option, CMK_DERIVE_PAYSITE_FROM_ACCOUNT_NUMBER${c('site')}</td><td>1C.11</td></tr>
      <tr><td>27A <span class="tag">Upcoming</span></td><td>Maturity date as month end or fixed date</td><td>Bills payable maturity by day of month and months ahead${c('mat')}</td><td>Payment method › Bills Payable tab${c('mat')}</td><td>2G.1</td></tr>
      <tr><td>27A <span class="tag">Upcoming</span></td><td>Role-based unmasking of bank account digits</td><td>Users with an elevated privilege see full bank account numbers or IBANs${c('unmask')}</td><td>Manage System Security Options › User Masking Override (not with Display All)${c('unmask')}</td><td>2G.6</td></tr></table>
    <p><b>Opt-in expirations affecting AP</b>${c('exp')}: Project Details Capture on Purchase Order Matched Invoices (introduced in 26A) expired in 26C. It is now enabled with small-scale impact and needs no action. Lease Payments in Arrears (25D) and Project-Based Expense Lease Payments (26A) also expired, in 26B and 26C, both small scale. Two equipment-lease features from 26C expire in 27A and need setup.</p>`,
  example: `<p>Vision Group's 26D review:
    <ul><li>Vision US checks its 1099 setup against the tax year 2026 changes and IRIS filing.</li>
    <li>Vision US starts sending voided checks in its positive pay files.</li>
    <li>The AP managers trial the Payables Period Close Workspace once access is granted.</li>
    <li>Vision Gulf asks its bank about virtual cards, because Emirates NBD and First Abu Dhabi are listed issuers${c('vc')}.</li></ul></p>`,
  gotchas: `<ul><li>Voided checks are reported by hand: submit Create Positive Pay File after each void${c('ppv')}.</li>
    <li>User Masking Override can't be used while masking is Display All${c('unmask')}.</li>
    <li>If you copied ISO 20022 formats, review them yourself for CBPR+ address checks${c('cbpr')}.</li>
    <li>The 26D landed cost feature needs a lookup code, not opt-in${c('lcref')}.</li></ul>`,
  takeaways: `<ul><li>Agents, 1099/IRIS and B2B e-invoicing are the big AP themes in 26A–26D.</li><li>Each feature is enabled differently: opt-in, automatic, lookup, profile option, role or SR.</li></ul>`,
}));
})();
