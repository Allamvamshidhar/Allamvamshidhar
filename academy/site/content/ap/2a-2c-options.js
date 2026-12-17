// Sections 2A-2C: common options, invoice options, payment options (ap-2a-1, 2a-2, 2b-1..3, 2c-1).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const IP = t => S('faipp', t);
const SRC = {
  common: IP('Guidelines for Common Options for Payables and Procurement'),
  dd: IP('Default Distributions'),
  accr: IP('Considerations for Accruing Expense Items'),
  esch: IP('Configure Escheatment Options'),
  gl: IP("What's the difference between conversion rate gain or loss distributions and realized gain or loss distributions?"),
  off: IP('Automatic Offsets'),
  offseg: IP('Considerations for Offset Segments'),
  offex: IP('Example of Creating Balanced Liability Account Entries by Primary Balancing Segment'),
  inv: IP('Guidelines For Invoice Options'),
  seq: IP('Document Sequencing in Payables'),
  att: IP('Manage Attachment Security for Payables'),
  disc: IP('Considerations for Discount Allocation Methods'),
  intal: IP('Interest Allocation Methods'),
  popt: IP('Guidelines for Payment Accounting Options'),
  central: S('fappp', 'Centralized Payment Processing Across Business Units'),
  curr: IP("What's the difference between the currency conversion settings on the common options page and the payment options page?"),
};

FFA.topics['ap-2a-1'] = T(['common', 'dd', 'accr', 'esch', 'gl'], c => ({
  learn: `<ul><li>What Manage Common Options for Payables and Procurement controls.</li><li>Every default distribution and when it's used.</li><li>Accrual and escheatment settings.</li></ul>`,
  concept: `<p><b>Manage Common Options for Payables and Procurement</b> holds procure-to-pay options for invoice and requisitioning BUs: default distributions, automatic offsets, currency conversion, expense accruals, self-billed invoices and legal entity information${c('common')}.</p>`,
  config: `<table><tr><th>Default distribution</th><th>Use</th></tr>
      <tr><td>Liability</td><td>Default liability for new invoices unless the supplier site assignment differs; must be a Liability account type${c('dd')}</td></tr>
      <tr><td>Prepayment</td><td>Prepaid expenses, unless the site assignment differs${c('dd')}</td></tr>
      <tr><td>Bill Payable</td><td>Future-dated payments, unless the site assignment differs${c('dd')}</td></tr>
      <tr><td>Conversion Rate Variance Gain and Loss</td><td>Rate variances for inventory items accrued on receipt${c('dd')}</td></tr>
      <tr><td>Discount Taken</td><td>Used when Discount Allocation Method is Single distribution${c('dd')}</td></tr>
      <tr><td>Miscellaneous; Freight</td><td>Charges on those line types; if blank, prorated across item lines${c('dd')}</td></tr>
      <tr><td>Prepayment Tax Difference</td><td>Tax differences between prepayment and invoice; only when Applied Amount Handling is Recalculate${c('dd')}</td></tr>
      <tr><td>Unclaimed Fund</td><td>Holds escheated amounts until remitted to the authority${c('esch')}</td></tr></table>
    <table><tr><th>Option</th><th>Values</th></tr>
      <tr><td>Accrue Expense Items</td><td>At receipt (overridable on the PO schedule) or Period end (accrued at close for uninvoiced receipts, reversed next period). Inventory items always accrue at receipt${c('accr')}</td></tr></table>`,
  process: `<p>For escheatment, also: set <b>Minimum days to initiate escheatment</b> on Manage Payment Options, and if you use a configured accounting method, add event class Escheated Payments (rule set Escheated Payments Accrual Basis), activate, then run Update Subledger Application Option for Payables${c('esch')}.</p>`,
  example: `<p>Vision India sets its Liability default to 101-000-21100 (illustrative account) and Prepayment to 101-000-13100; supplier sites without their own distributions use these.</p>`,
  gotchas: `<ul><li><b>Conversion rate gain/loss</b> (receipt-accrued items, at validation) isn't the same as <b>realized gain/loss</b> (invoice to payment, based on Account for Payment). Realized gain/loss is always calculated at foreign currency prepayment application${c('gl')}.</li>
    <li>Using escheatment needs the Escheat Unclaimed Payments privilege${c('esch')}.</li></ul>`,
  takeaways: `<ul><li>Defaults here; overrides on site assignments.</li><li>Accrual timing for expense items.</li><li>Unclaimed Fund for escheatment.</li></ul>`,
}));

FFA.topics['ap-2a-2'] = T(['off', 'offseg', 'offex'], c => ({
  learn: `<ul><li>When to use automatic offsets.</li><li>The three offset segment methods and how the liability account is built.</li></ul>`,
  concept: `<p><b>Automatic offsets</b> balance Payables entries when one invoice charges more than one primary balancing segment value. Without them, an invoice has one liability line and a payment one cash line${c('off')}.</p>
    <table><tr><th>Offset Segments</th><th>Liability line built from</th></tr>
      <tr><td>None</td><td>The header liability distribution, unchanged${c('offseg')}</td></tr>
      <tr><td>Primary balancing segment</td><td>Balancing segment from the line's charge distribution; other segments from the header liability${c('offseg')}</td></tr>
      <tr><td>All segments, except natural account</td><td>Natural account from the header liability; all other segments from the charge distribution${c('offseg')}</td></tr></table>`,
  accounting: `<p>Offsets cover invoice entries for liability, conversion rate variance, nonrecoverable tax (in stated cases) and withholding at validation; and payment entries for cash and cash clearing on pooled accounts, discount, realized gain/loss, bills payable and withholding at payment${c('off')}.</p>`,
  example: `<p>Oracle's case: a 100 USD invoice with item 1 (60 USD) for one company and item 2 (40 USD) for another. With Primary balancing segment, two liability lines are built, one per company${c('offex')}. Vision US could use this when one supplier invoice covers two of its balancing segment values.</p>`,
  gotchas: `<ul><li>Decide before go-live: changing automatic offsets after accounting exists can cause inconsistencies or slow performance${c('offseg')}.</li>
    <li>If you use additional balancing segments, define intracompany or intercompany rules in GL so entries balance${c('offseg')}.</li>
    <li>The option also drives the receiving inspection account in Receiving${c('offseg')}.</li></ul>`,
  takeaways: `<ul><li>None, primary balancing segment, or all but natural account.</li><li>Choose once.</li></ul>`,
}));

FFA.topics['ap-2b-1'] = T(['inv'], c => ({
  learn: `<ul><li>The Manage Invoice Options settings, section by section.</li><li>Which ones can be overridden on a supplier.</li></ul>`,
  concept: `<p>Invoice options are settings and defaults for one invoice BU, set on <b>Manage Invoice Options</b>. Where an option also exists on the supplier, the supplier's value wins${c('inv')}.</p>`,
  config: `<table><tr><th>Section</th><th>Key options</th></tr>
      <tr><td>Invoice entry</td><td>Require invoice grouping; Allow document category override; Allow adjustments to paid invoices; Allow remit-to supplier override for third-party payments; Recalculate invoice installments; Hold unmatched invoices (also on supplier); Enable invoice account coding workflow; Prevent deletion of invoice attachments; Enable duplicate invoice hold during validation; Receipt acceptance days; defaults for invoice and payment currency, pay group, payment priority, payment terms, terms date basis, pay date basis, accounting date basis, budget date basis${c('inv')}</td></tr>
      <tr><td>Matching</td><td>Allow final matching; Allow matching distribution override; Transfer PO distribution additional information; quantity and amount tolerances${c('inv')}</td></tr>
      <tr><td>Discounts</td><td>Exclude tax from calculation; Exclude freight from calculation; Discount allocation method; Always take discount${c('inv')}</td></tr>
      <tr><td>Prepayments</td><td>Payment terms; Settlement days; Use distribution from purchase order; Show available prepayments during invoice entry${c('inv')}</td></tr>
      <tr><td>Approvals</td><td>Enable invoice approval; Require validation before approval; Accounting Preference; Allow force approval${c('inv')}</td></tr>
      <tr><td>Interest</td><td>Create interest invoices; Minimum interest amount; Interest allocation method; Interest expense distribution${c('inv')}</td></tr></table>`,
  example: `<p>Vision US enables Hold unmatched invoices for most suppliers, but sets the supplier option to No for its utility companies, which never have POs${c('inv')}.</p>`,
  gotchas: `<ul><li>Allow adjustments to paid invoices lets you cancel or add lines to paid invoices, but never change distributions${c('inv')}.</li>
    <li>You can't override a matched distribution if you accrue at receipt, or for projects POs with inventory destination${c('inv')}.</li>
    <li>A prepayment can't be applied before its settlement date (system date plus Settlement days)${c('inv')}.</li>
    <li>Transfer PO distribution additional information needs matching flexfield structures on PO and invoice distributions${c('inv')}.</li>
    <li>Accounting Preference choices: account regardless of approval, require accounting before approval, or require approval before accounting${c('inv')}.</li></ul>`,
  takeaways: `<ul><li>One set of options per invoice BU.</li><li>Supplier values override where offered.</li><li>Approval, matching and discount behaviour all start here.</li></ul>`,
}));

FFA.topics['ap-2b-2'] = T(['seq', 'att'], c => ({
  learn: `<ul><li>Setting up voucher numbering for invoices and payments.</li><li>Securing invoice attachments by category.</li></ul>`,
  concept: `<p>Document sequences give invoices and payments unique voucher numbers${c('seq')}. Setup: Specify Ledger Options, Manage Payables Document Sequences, and optionally Manage Invoice Options and Manage Payment Options${c('seq')}.</p>
    <table><tr><th>Sequencing By</th><th>Enforce Document Sequencing</th><th>Enforce Chronological Order</th><th>Voucher number</th></tr>
      <tr><td>Ledger</td><td>No</td><td>No</td><td>Optional${c('seq')}</td></tr>
      <tr><td>Ledger</td><td>Yes</td><td>No</td><td>Required${c('seq')}</td></tr>
      <tr><td>Legal entity</td><td>No</td><td>No</td><td>Optional${c('seq')}</td></tr>
      <tr><td>Legal entity</td><td>No</td><td>Yes</td><td>Required${c('seq')}</td></tr></table>`,
  config: `<p><b>Attachment security</b>: by default every role sees every Payables attachment category. To restrict, define data security policies for attachment categories, then enable attachment data security for the business objects${c('att')}.</p>`,
  example: `<p>Vision India sequences by legal entity with chronological order enforced, so each new invoice's accounting date must be on or after the latest one in the same legal entity and sequence${c('seq')}.</p>`,
  gotchas: `<ul><li>Enforce Chronological Order on Document Date applies only when sequencing by legal entity${c('seq')}.</li>
    <li>A policy on an attachment category applies to every business object enabled for attachment security that uses the category${c('att')}.</li></ul>`,
  takeaways: `<ul><li>Ledger options decide if voucher numbers are required.</li><li>Attachments are open to all until you secure categories.</li></ul>`,
}));

FFA.topics['ap-2b-3'] = T(['disc', 'intal', 'dd'], c => ({
  learn: `<ul><li>The three discount allocation methods.</li><li>The two interest allocation methods.</li></ul>`,
  concept: `<table><tr><th>Discount allocation method</th><th>Result</th></tr>
      <tr><td>All invoice lines</td><td>Prorated across all lines to the charge account; to price variance if the PO accrues on receipt${c('disc')}</td></tr>
      <tr><td>Tax lines and single distribution</td><td>Tax share of the discount prorated to tax lines; rest to Discount Taken${c('disc')}</td></tr>
      <tr><td>Single distribution</td><td>All to the Discount Taken distribution on common options${c('disc')}${c('dd')}</td></tr></table>
    <table><tr><th>Interest allocation method</th><th>Result</th></tr>
      <tr><td>Single distribution</td><td>Uses the Interest Expense distribution${c('intal')}</td></tr>
      <tr><td>All invoice lines</td><td>Uses the natural account of Interest Expense to build distributions${c('intal')}</td></tr></table>`,
  example: `<p>Oracle's example: tax is 10% of an invoice, so with Tax lines and single distribution 10% of the discount goes to tax distributions and 90% to Discount Taken${c('disc')}.</p>`,
  gotchas: `<ul><li>If you exclude tax from discount calculation, you can't use Tax lines and single distribution, and All invoice lines allocates only to expense lines${c('disc')}.</li>
    <li>Choose Single distribution with automatic offsets to spread discounts across balancing segments${c('disc')}.</li></ul>`,
  takeaways: `<ul><li>Discount: all lines, tax plus single, or single.</li><li>Interest: single or all lines.</li></ul>`,
}));

FFA.topics['ap-2c-1'] = T(['popt', 'curr', 'esch', 'central'], c => ({
  learn: `<ul><li>What Manage Payment Options controls in the 26D documentation.</li></ul>`,
  concept: `<p><b>Manage Payment Options</b> applies to the payment BU${c('central')} (1F.7). The 26D implementation guide documents these settings on it${c('popt')}:</p>`,
  config: `<table><tr><th>Option</th><th>Detail</th></tr>
      <tr><td>Payment accounting</td><td>At payment issue; At payment clearing; At payment issue and clearing (1G.3)${c('popt')}</td></tr>
      <tr><td>Currency conversion</td><td>Affects payment transactions; Common Options' settings affect invoices. For a BU doing both, Conversion Rate Type is shared and can be set on either page${c('curr')}</td></tr>
      <tr><td>Minimum days to initiate escheatment</td><td>Escheatment section: age before a Negotiable check can be escheated${c('esch')}</td></tr></table>`,
  example: `<p>Vision US sets Minimum days to initiate escheatment to match its state's dormancy period, so Manage Payments only offers checks older than that for escheat${c('esch')}.</p>`,
  gotchas: `<ul><li>Don't change payment accounting after the first implementation; use a new BU instead${c('popt')}.</li></ul>`,
  takeaways: `<ul><li>Payment BU options.</li><li>Accounting timing, currency conversion, escheatment age.</li></ul>`,
}));
})();
