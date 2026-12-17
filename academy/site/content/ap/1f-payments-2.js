// Section 1F (part 2): payments ap-1f-6 to ap-1f-11.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const P = t => S('fappp', t), IP = t => S('faipp', t);
const SRC = {
  xcur: P('Cross-Currency Payments'),
  xuser: P('How You Add Cross-Currency User Rates to a Payment'),
  xmiss: P("How can I fix a payment process request that's missing cross-currency rates?"),
  tp: P("What's a third-party payment?"),
  tpset: P('How You Set Up Third-Party Payments'),
  central: P('Centralized Payment Processing Across Business Units'),
  assign: P('How Disbursement Bank Accounts and Payment Process Profiles Are Assigned'),
  ccbank: P('Automatic Population of Bank Accounts by Company Codes'),
  perm: P('Why do I get a permissions error when I click on an invoice number link from the Manage Payments page?'),
  pappr: P('How Payment Approval Is Processed'),
  papset: IP('How You Set Up Payment Approval'),
  int: P('Interest Invoices'),
  intcalc: P('How Interest on Overdue Invoices is Calculated'),
  intnone: P("What happens if I don't define an interest rate for an overdue invoice?"),
  status: P('How Payment Statuses Change'),
  void: P('What happens if I void a payment?'),
  stop: P("What's a stop payment request?"),
  esch: P('How Payments Are Escheated'),
  eschx: P('Transfer Escheated Funds to the Escheatment Authority'),
  isog: P('How You Group ISO 20022 SEPA and CGI Credit Transfer Messages'),
  isov: P('Validations for ISO 20022 SEPA and CGI Credit Transfer Messages'),
  isoack: P('Disbursement Acknowledgment for ISO 20022 Payments'),
  iso19: P('How You Upgrade ISO 20022 Templates to 2019 Version'),
  elec: P('Electronic Payments'),
};

FFA.topics['ap-1f-6'] = T(['xcur', 'xuser', 'xmiss', 'tp', 'tpset'], c => ({
  learn: `<ul><li>Paying in a currency other than the invoice currency.</li><li>The three conversion rates involved.</li><li>Paying a third party on behalf of a supplier.</li></ul>`,
  concept: `<p><b>Cross-currency payments</b> pay an invoice in any currency. The payment currency defaults from setup or is chosen on the invoice, and a cross-currency rate converts the invoice amount to the payment amount, for example 100 GBP × 1.25 = 125 EUR${c('xcur')}.</p>
    <table><tr><th>Rate</th><th>Converts</th></tr>
      <tr><td>Invoice conversion rate</td><td>Invoice currency → ledger currency${c('xcur')}</td></tr>
      <tr><td>Cross-currency rate</td><td>Invoice currency → payment currency${c('xcur')}</td></tr>
      <tr><td>Payment conversion rate</td><td>Payment currency → ledger currency${c('xcur')}</td></tr></table>
    <p>A <b>third-party payment</b> is a payment made to one party on behalf of a supplier, for example to a collections agency that bought the supplier's receivables${c('tp')}.</p>`,
  config: `<ul><li><b>Third party</b>: create it as a supplier with a Remit to address (optionally with bank account and payment method); no site needed unless it also invoices you${c('tpset')}.</li>
    <li><b>Relationship</b>: on the supplier's site, Invoicing tab, Third-Party Payment Relationship: Remit-to Supplier, Address Name, From/To Date, Description; optionally mark it default${c('tpset')}.</li>
    <li><b>User cross-currency rates</b> on a single payment: Advanced tab, Cross-Currency Rate Type User, then Add Cross-Currency User Rates before selecting invoices${c('xuser')}.</li></ul>`,
  process: `<ol><li>Invoice entered in one currency with a different payment currency${c('xcur')}.</li><li>PPR runs. If it stops at <b>Missing cross-currency rates</b>, enter user rates on Edit Cross-Currency Conversion Rates, load daily rates for other types, or choose a rate type${c('xmiss')}.</li><li>Payment is created in the payment currency${c('xcur')}.</li></ol>`,
  example: `<p>Vision Gulf (ledger AED) receives a EUR invoice from a German supplier but must pay in USD from its USD account. The invoice rate converts EUR to AED, the cross-currency rate EUR to USD, and the payment rate USD to AED${c('xcur')}.</p>`,
  gotchas: `<ul><li>Ending a third-party relationship means reviewing every unpaid or partly paid invoice that uses it${c('tpset')}.</li>
    <li>Merge Supplier doesn't merge third-party payment relationships${c('tpset')}.</li>
    <li>Select invoices before adding user rates and you get a missing cross-currency rates warning${c('xuser')}.</li></ul>`,
  takeaways: `<ul><li>Three rates: invoice, cross-currency, payment.</li><li>Missing rates stop the PPR.</li><li>Third parties hang off the supplier site.</li></ul>`,
}));

FFA.topics['ap-1f-7'] = T(['central', 'assign', 'ccbank', 'perm'], c => ({
  learn: `<ul><li>The shared payment service model.</li><li>How the bank account and payment process profile are found for each document.</li></ul>`,
  concept: `<p>In <b>centralized payment processing</b>, one BU with the Payables Payment business function pays for several BUs with the Payables Invoicing function. It groups invoices, prepayments and credit memos for the same supplier and site across those BUs into one payment, while still honouring each invoice BU's own setup${c('central')}.</p>
    <table><tr><th>Setup task</th><th>Applies to</th></tr>
      <tr><td>Manage Common Options for Payables and Procurement</td><td>Invoice BU${c('central')}</td></tr>
      <tr><td>Manage Invoice Options</td><td>Invoice BU${c('central')}</td></tr>
      <tr><td>Manage Payment Options</td><td>Payment BU${c('central')}</td></tr>
      <tr><td>Manage Tax Reporting and Withholding Tax Options</td><td>Invoice BU${c('central')}</td></tr></table>`,
  process: `<ol><li>Bank account and profile chosen on the PPR (or its template) apply to all documents${c('assign')}.</li>
    <li>Missing? Payments derives them from usage rules by BU and currency. One matching bank account defaults; more than one gives <b>Missing Account</b>, and you assign it on Assign Payment Process Attributes${c('assign')}.</li>
    <li>The profile is the one whose usage rules match payment method, BU, bank account and currency${c('assign')}.</li></ol>`,
  config: `<p>Alternatively, lookup type <b>ORA_IBY_DEFAULT_BANK_ACCOUNT</b> maps company code (balancing segment) plus currency, e.g. 001_USD, to a bank account number; the company-and-currency entry takes priority over the company-only one${c('ccbank')}.</p>`,
  example: `<p>Oracle's case: US Headquarters pays for US West and US East. Four invoices for one supplier site go out as one payment, but discounts are accounted using each BU's own Discount Allocation Method${c('central')}. Vision Group could do the same with a Vision US payment BU serving several US invoice BUs.</p>`,
  gotchas: `<ul><li>A payment user without access to the invoice BU sees the Paid Invoices tab but gets a permissions error drilling into the invoice${c('perm')}.</li>
    <li>For the lookup, the bank account number must be unique and active${c('ccbank')}.</li></ul>`,
  takeaways: `<ul><li>Payment BU serves invoice BUs.</li><li>One payment per supplier site, each BU's rules kept.</li><li>Ambiguous bank accounts give Missing Account.</li></ul>`,
}));

FFA.topics['ap-1f-8'] = T(['pappr', 'papset'], c => ({
  learn: `<ul><li>When payment approval runs and what approvers can do.</li><li>The setup steps.</li></ul>`,
  concept: `<p>With payment approval on, every PPR stops at Review Proposed Payments and its status becomes <b>Payments Approval Initiated</b>. Approvers get email and BPM Worklist notifications${c('pappr')}. They can remove payments and approve${c('papset')}.</p>
    <table><tr><th>Where</th><th>Actions</th></tr>
      <tr><td>Review Proposed Payments page</td><td>Approve${c('pappr')}</td></tr>
      <tr><td>Email</td><td>Approve, Reject${c('pappr')}</td></tr>
      <tr><td>BPM Worklist</td><td>Withdraw approval, Resubmit, Reassign, Delegate, Request more information${c('pappr')}</td></tr></table>`,
  config: `<ol><li>Setup and Maintenance › Financials › Payments › <b>Manage Disbursement System Options</b>: select <b>Enable payment approval</b>${c('papset')}.</li>
    <li>Select the Payment Process Request Status Report format and Automatically submit at payment process request completion, so an approval document is created${c('papset')}.</li>
    <li>Define the approval policy: when to start, and criteria such as bank account or pay group${c('papset')}.</li>
    <li>Configure the approval rules${c('papset')}.</li></ol>`,
  example: `<p>Vision India requires treasury approval for any payment run from its main INR account. The run stops for approval, the treasurer removes one disputed payment and approves the rest, and the request resumes automatically${c('papset')}${c('pappr')}.</p>`,
  gotchas: `<ul><li>Payment approval covers only PPR payments, not payments created on Create Payments${c('papset')}.</li></ul>`,
  takeaways: `<ul><li>Enable in Manage Disbursement System Options.</li><li>PPRs only.</li><li>After approval, processing resumes automatically.</li></ul>`,
}));

FFA.topics['ap-1f-9'] = T(['int', 'intcalc', 'intnone'], c => ({
  learn: `<ul><li>Automatic interest invoices for late payment.</li><li>How interest is calculated.</li></ul>`,
  concept: `<p>If automatic interest is enabled for a supplier and you pay an overdue invoice, an interest invoice is created and paid automatically, as long as you pay through a PPR or a quick payment${c('int')}. Calculation follows the US Prompt Payment Act, compounding monthly up to 365 days${c('int')}. It uses the days overdue from the due date and the rate in effect the day after the due date${c('intcalc')}.</p>`,
  config: `<ol><li>Define rates on <b>Manage Interest Rates</b>${c('int')}.</li><li>Set <b>Create Interest Invoices</b> on the supplier${c('int')}.</li><li>Enable <b>Create interest invoices</b> on Manage Invoice Options, and optionally a Minimum Interest Amount${c('int')}${c('intcalc')}.</li></ol>`,
  accounting: `<p>Interest invoices are in the overdue invoice's invoice and payment currencies, with immediate payment terms if defined${c('int')}.</p>`,
  example: `<p>Oracle's figure: a 100 USD invoice at 7% owes 7.23 USD after a year, because interest compounds monthly${c('intcalc')}. The third interest invoice on Vision US invoice 54362 is numbered 54362-INT3${c('int')}.</p>`,
  gotchas: `<ul><li>No rate for the day after the due date: no interest and no interest invoice${c('intnone')}.</li><li>Manual payments don't create interest invoices; use a PPR or quick payment${c('int')}.</li></ul>`,
  takeaways: `<ul><li>Three switches: rates, supplier, invoice options.</li><li>Number suffix -INTx.</li><li>Prompt Payment Act formula.</li></ul>`,
}));

FFA.topics['ap-1f-10'] = T(['status', 'void', 'stop', 'esch', 'eschx'], c => ({
  learn: `<ul><li>Payment statuses and what moves them.</li><li>Voids and stop payments.</li><li>Escheating unclaimed checks.</li></ul>`,
  concept: `<table><tr><th>Status</th><th>When</th></tr>
      <tr><td>Negotiable</td><td>Created and ready to cash; stop cancelled; matured bills payable updated${c('status')}</td></tr>
      <tr><td>Issued</td><td>Bills payable not yet matured or not yet updated${c('status')}</td></tr>
      <tr><td>Stop initiated</td><td>Stop payment request recorded${c('status')}</td></tr>
      <tr><td>Voided</td><td>No longer valid${c('status')}</td></tr>
      <tr><td>Cleared</td><td>Reconciled to a bank statement in Cash Management${c('status')}</td></tr></table>`,
  process: `<ol><li><b>Stop</b>: supplier says the check didn't arrive → ask the bank to stop it → record a stop payment request in Manage Payments → void if stopped, or cancel the stop if it had cleared${c('stop')}.</li>
    <li><b>Void</b>: choose to cancel the invoices, hold them, or leave them available for payment${c('void')}.</li>
    <li><b>Escheat</b>: in Manage Payments find stale Negotiable ledger-currency checks → Initiate Escheat → send stop instructions to the bank → after due diligence, Escheat → create the remittance invoice to the escheatment authority${c('esch')}${c('eschx')}.</li></ol>`,
  accounting: `<p>A void reverses the payment accounting and, where relevant, realized gains/losses and interest invoices; with withholding at payment, a reversing withholding invoice is created${c('void')}.</p>
    <table><tr><th>Escheat event</th><th>Debit</th><th>Credit</th></tr>
      <tr><td>Payment</td><td>Supplier liability</td><td>Cash / cash clearing${c('eschx')}</td></tr>
      <tr><td>Escheat</td><td>Cash / cash clearing</td><td>Unclaimed fund${c('eschx')}</td></tr>
      <tr><td>Remittance invoice</td><td>Unclaimed fund</td><td>Escheatment authority liability${c('eschx')}</td></tr></table>
    <p>That table is Oracle's for Offset Segments None and Account for Payment at issue and clearing${c('eschx')}.</p>`,
  example: `<p>Vision US finds a check issued 18 months ago and never cashed. Treasury initiates escheat, sends the stop to the bank and, after contacting the supplier, escheats it and creates the remittance invoice to the state authority${c('esch')}${c('eschx')}.</p>`,
  gotchas: `<ul><li>Only payments from a Printed profile can be escheated; not cross-BU, manual, refund, prepayment or netting payments${c('esch')}.</li><li>Escheat needs status Negotiable and ledger currency${c('esch')}.</li></ul>`,
  takeaways: `<ul><li>Stop first, void when confirmed.</li><li>Voids reverse accounting automatically.</li><li>Escheat: initiate, stop, escheat, remit.</li></ul>`,
}));

FFA.topics['ap-1f-11'] = T(['isog', 'isov', 'isoack', 'iso19', 'elec'], c => ({
  learn: `<ul><li>The ISO 20022 credit transfer message and its SEPA and CGI versions.</li><li>Validations, acknowledgments and the 2019 templates.</li></ul>`,
  concept: `<p>The ISO 20022 credit transfer message (CustomerCreditTransferInitiation, pain.001) requests movement of funds from your account to a creditor. Payments ships a SEPA version for euro payments in Europe and a CGI version for wider use${c('isog')}. It has three levels: group header, payment information and supplementary data${c('isog')}.</p>`,
  config: `<ul><li>The profile's <b>Grouping</b> tab holds the mandatory ISO 20022 transaction grouping rules${c('isog')}; Oracle's setup example selects Payment Date, Disbursement Bank Account, Service Level and Delivery Channel${c('elec')}.</li>
    <li>SEPA format validations include payment method alias TRF, payment currency EUR and Eurozone bank branch countries${c('isov')}.</li>
    <li>Acknowledgments need payment system account settings: retrieval interval, automatic voiding option, format, transmission configuration, voiding invoice action, email details and payment file register format${c('isoack')}.</li>
    <li>2019 templates: ISO20022 Common Global Implementation 2019, ISO20022 Single Euro Payments Areas 2019 and two direct debit templates. Create a format per template, then a profile using it${c('iso19')}.</li></ul>`,
  process: `<ol><li>File built and transmitted: status Completed and pending acknowledgment${c('isoack')}.</li><li>The bank returns L0 (file syntax, minutes), L1 (file and payment status, hours) and L2 (clearing rejections, 2–3 days)${c('isoack')}.</li><li>File becomes Acknowledged or Rejected; rejected payments can be voided and their invoices acted on${c('isoack')}.</li></ol>`,
  example: `<p>Vision India pays overseas suppliers with a CGI 2019 profile. An L2 acknowledgment reports one rejected payment for a closed beneficiary account; it's voided automatically per the voiding option and the invoice is left available for payment once the supplier's bank details are fixed${c('isoack')}.</p>`,
  gotchas: `<ul><li>Can't see a 2019 template? It may have been customized in BI; rename (or, carefully, delete) the copy in Shared Folders › Custom › Financials › Payments${c('iso19')}.</li></ul>`,
  takeaways: `<ul><li>SEPA for euro in Europe, CGI elsewhere.</li><li>Grouping rules are mandatory for ISO profiles.</li><li>Three acknowledgment levels.</li></ul>`,
}));
})();
