// Section 2G: Intercompany setup (gl-2g-1 to gl-2g-3).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const I = t => S('faigl', t);
const SRC = {
  sys: I('Intercompany System Options'),
  tt: I('Intercompany Transaction Types'),
  per: I('Intercompany Period Status'),
  org: I('Manage Intercompany Organizations'),
  orgbsv: I('Associate Intercompany Organization with One or More Balancing Segment Values'),
  cs: I('Customer and Supplier Assignment'),
  cm: I('Configure Credit Memo Processing for Negative Intercompany Transactions'),
  ra: I('Intercompany Receivables Assignments'),
  orgex: I('Example of Intercompany Organization Configuration'),
  mt: I('Define Transaction Type for Multitier Flow'),
  bal: I('Intercompany Balancing Rules'),
  balex: I('Example of Intercompany Balancing Rules'),
  coar: I('Examples of Using Chart of Accounts Rules for Intercompany Balancing'),
  clr: I('Example of Additional Intercompany Balancing and Clearing Options'),
  slo: I('Specify Ledger Options'),
};

FFA.topics['gl-2g-1'] = T(['sys', 'tt', 'per', 'mt'], c => ({
  learn: `<ul><li>Every intercompany system option.</li><li>What transaction types control.</li><li>How intercompany period status works.</li></ul>`,
  concept: `<p>Define intercompany processing rules once for the whole enterprise to reduce disputes, processing time and cost${c('sys')}. Transaction usage is in 1D; this topic is the setup.</p>`,
  process: `<ol><li>Decide policy: enterprise currency or local currencies, can receivers reject, minimum amount${c('sys')}.</li><li><b>Manage Intercompany System Options</b>.</li><li><b>Manage Intercompany Transaction Types</b>${c('tt')}.</li><li>If you use an intercompany calendar, open periods per transaction type on <b>Intercompany Period Status</b>${c('per')}.</li></ol>`,
  config: `<p><b>Intercompany system options</b>${c('sys')}: changes affect only new transactions, never ones in progress.</p>
    <table><tr><th>Option</th><th>What it does</th><th>Values / rules</th></tr>
      <tr><td>Intercompany Batch Numbering</td><td>How batch numbers are created</td><td>System Generated or Manual</td></tr>
      <tr><td>Intercompany Currency</td><td>All Intercompany-module transactions use this currency</td><td>Removes rate risk; also fills and locks Minimum Transaction Currency</td></tr>
      <tr><td>Minimum Transaction Amount</td><td>Blocks immaterial transactions</td><td>Requires an Intercompany Currency first</td></tr>
      <tr><td>Conversion Rate Type</td><td>Rate type for transfers to GL, Receivables, Payables</td><td>Foreign currency transactions aren't stored in ledger currency in Intercompany</td></tr>
      <tr><td>Allow Receiver to Reject Transaction</td><td>Whether receivers can reject</td><td>Yes / No</td></tr>
      <tr><td>Intercompany Calendar and Period Type</td><td>Separate open/close control by transaction type</td><td>Any GL calendar; to change it, all IC period statuses must be Never Opened or Closed; period type is fixed by the calendar</td></tr>
      <tr><td>Default Transaction Type</td><td>Defaults on new batches</td><td>A transaction type</td></tr>
      <tr><td>Summarize Distributions for Receivables Invoicing</td><td>Yes = one invoice line with the transaction description; No = one line per provider distribution</td><td>Accounting still shows each provider line</td></tr></table>
    <p><b>Transaction types</b>${c('tt')}: decide whether transactions go straight to GL or need Receivables/Payables invoicing, and whether manual approval is required. Change a type only when all its transactions are New or Complete. A type enabled for multitier can't be used in the standard flow${c('tt')}${c('mt')}.</p>
    <p><b>Period status</b>${c('per')}: a period can't close while transactions are Sent, Error or Received; move them to the next period first.</p>`,
  example: `<p>Vision Group: Intercompany Currency USD, Minimum Transaction Amount USD 100, Allow Receiver to Reject = Yes, intercompany calendar = the Jan–Dec calendar. Transaction type "Management Fee" requires invoicing; "Cost Recharge" goes straight to GL. Closing "Management Fee" on the 20th stops late recharges while other types stay open to the 25th, as Oracle's example describes${c('sys')}.</p>`,
  gotchas: `<ul><li>System option changes aren't retroactive${c('sys')}.</li><li>An intercompany calendar can only be switched when every transaction type's period is Never Opened or Closed${c('sys')}.</li></ul>`,
  takeaways: `<ul><li>Set enterprise-wide rules once.</li><li>Transaction types drive invoicing and approval.</li><li>Use the intercompany calendar for cut-offs by type.</li></ul>`,
}));

FFA.topics['gl-2g-2'] = T(['org', 'orgbsv', 'cs', 'cm', 'ra', 'orgex'], c => ({
  learn: `<ul><li>How to define intercompany organizations.</li><li>Customer/supplier and receivables assignments for invoicing.</li><li>Credit memo setup for negative transactions.</li></ul>`,
  concept: `<p>An <b>intercompany organization</b> is the provider or receiver in a transaction. Each must belong to one [[Legal entity|legal entity]] (a legal entity can have several)${c('org')}${c('orgex')}. Invoicing needs Receivables and Payables business units, a customer account and supplier per legal entity, and receivables assignments${c('org')}${c('cs')}${c('ra')}.</p>`,
  process: `<ol><li><b>Manage Intercompany Organizations</b>: legal entity, optional receivables and payables business units, organization-specific rate type, short code${c('org')}.</li><li>For multitier flows, associate each organization with a balancing segment value (effective dated, one at a time)${c('orgbsv')}.</li><li><b>Customer and Supplier Assignment</b> per legal entity${c('cs')}.</li><li><b>Manage Intercompany Receivables Assignments</b>: map transaction type + receivables BU to Receivables transaction type and memo line; set credit memo behaviour${c('ra')}.</li><li>For negative transactions: Customer Billing → Manage AutoInvoice Grouping Rules → GLOBAL_INTERCOMPANY → add Credit Memo class and group-by INTERFACE_LINE_ATTRIBUTE1 and INTERFACE_LINE_ATTRIBUTE2${c('cm')}.</li></ol>`,
  config: `<table><tr><th>Field</th><th>Rule</th><th>Change after use?</th></tr>
    <tr><td>Legal Entity</td><td>Required</td><td>—</td></tr>
    <tr><td>Receivables / Payables Business Unit</td><td>From BUs of the legal entity's ledger; needed for invoicing</td><td>Only until the organization is used in a transaction${c('org')}</td></tr>
    <tr><td>Organization Specific Rate Type</td><td>Accounted amounts for batch-based transactions</td><td>—</td></tr>
    <tr><td>Short Code</td><td>Required; used for multitier transaction numbers</td><td>—</td></tr>
    <tr><td>Customer Account</td><td>One per LE; type Internal; active primary bill-to site${c('cs')}</td><td>—</td></tr>
    <tr><td>Supplier</td><td>One per LE; active primary pay site${c('cs')}</td><td>—</td></tr>
    <tr><td>Credit memo for reversals</td><td>Standard or On-Account; default On-Account if not enabled; overridable per reversal${c('ra')}</td><td>Yes</td></tr></table>
    <p>Disable an organization only when it has no open transactions${c('org')}.</p>`,
  example: `<p>Organizations "Vision India Org" (LE Vision India, AR BU India, AP BU India), "Vision US Org" and "Vision Gulf Org". Vision US Inc is set up as an Internal customer and as a supplier for Vision India's management fee invoices.</p>`,
  gotchas: `<ul><li>Users can only create transactions for organizations they have access to; grant access when adding a new organization${c('org')}.</li></ul>`,
  takeaways: `<ul><li>Organization → LE → BUs.</li><li>One customer and one supplier per LE for invoicing.</li></ul>`,
}));

FFA.topics['gl-2g-3'] = T(['bal', 'balex', 'coar', 'clr', 'slo'], c => ({
  learn: `<ul><li>How intercompany balancing rules generate IC receivable/payable lines.</li><li>Rule precedence.</li><li>Second/third balancing segment and clearing company options.</li></ul>`,
  concept: `<p>When a journal is out of balance by legal entity or primary balancing segment, intercompany balancing adds lines using <b>balancing rules</b> as templates for the IC receivables and IC payables accounts. The same rules build accounts for Intercompany-module transactions${c('bal')}. Lines are summarized and balanced by legal entity first, using the lowest balancing segment value per legal entity, then across values within each legal entity${c('bal')}. The ledger option <b>Enable intercompany accounting</b> must be on${c('slo')}.</p>`,
  accounting: `<p>Oracle's example: an expense split across four legal entities generates IC AR lines in the paying entity and IC AP lines in each receiving entity, each using the most specific rule available${c('balex')}.</p>`,
  config: `<p><b>Rule levels, in precedence order</b>${c('bal')}: 1 Primary balancing segment, 2 Legal entity, 3 Ledger, 4 Chart of accounts. A single chart of accounts rule can cover everything; add finer rules for exceptions.</p>
    <p><b>Within a level, source/category precedence</b>${c('bal')}: specific source + category → specific source + Other → Other + specific category → Other + Other${c('coar')}. Rules can also target an intercompany transaction type.</p>
    <p>IC receivables should be an asset account, IC payables a liability${c('bal')}.</p>
    <p><b>Additional Intercompany Balancing and Clearing options</b> (per ledger, by source/category)${c('bal')}${c('clr')}</p>
    <table><tr><th>Setting</th><th>Values</th></tr>
      <tr><td>IC Receivables / Payables accounts</td><td>Templates for balancing segment 2 and 3 when already balanced by primary</td></tr>
      <tr><td>Summarization</td><td>Summary Net or Detail (cross-LE always summarized)</td></tr>
      <tr><td>Clearing Company Condition</td><td>Use only for intracompany journals; use for all many-to-many journals; Error out if many-to-many journal (default)</td></tr>
      <tr><td>Clearing Company Source</td><td>Default clearing balancing segment value, or Manually entered (not for subledger journals)</td></tr>
      <tr><td>Clearing Company Value</td><td>Required with the default source</td></tr></table>`,
  flow: [['Unbalanced journal', 'By LE or BSV'], ['Find rule', 'BSV → LE → Ledger → COA; then source/category'], ['Generate lines', 'IC AR / IC AP'], ['Many-to-many?', 'Clearing company or error'], ['Post / Create Accounting', 'Balanced journal']],
  example: `<p>Vision Group chart of accounts rule: AR template xxx-0000-13050-000-xxx-0000, AP template xxx-0000-21050-000-xxx-0000, source Other, category Other. A legal entity rule between Vision India and Vision Gulf uses separate accounts 13060/21060 to track Gulf balances. Clearing company condition: use for all many-to-many journals, default value 199 (values illustrative).</p>`,
  gotchas: `<ul><li>Rules can't be modified after creation: end-date and create a new one${c('bal')}.</li><li>Oracle recommends always setting clearing company options so many-to-many journals don't fail at posting or Create Accounting${c('bal')}.</li></ul>`,
  takeaways: `<ul><li>Most specific rule wins.</li><li>Start with one COA rule.</li><li>Set clearing company options.</li></ul>`,
}));
})();
