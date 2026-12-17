// Section 1D: validation and holds ap-1d-1 to ap-1d-5.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const P = t => S('fappp', t), IP = t => S('faipp', t);
const SRC = {
  val: P('How Invoices Are Validated'),
  notpick: P("Why didn't my invoices get picked up for validation?"),
  tol: P('Invoice Tolerances'),
  poqty: P('How PO Quantity Tolerance Is Validated'),
  poqtyset: IP('Setting Up Tolerance Validation for PO Quantity'),
  wavg: P('How Invoice Price Corrections and Tolerances Are Calculated'),
  types: P('Types of Holds'),
  hr: P('Invoice Holds and Releases'),
  how: P('How Invoice Holds Work'),
  udh: P('Overview of User-Defined Holds'),
  udhrel: P('How User-Defined Holds Are Released'),
  udhcfg: P('How You Configure User-Defined Holds'),
  taxh: P('How Tax Calculation Holds Work'),
  acct: P('Fix an Account Hold'),
  route: P('How Routing Invoices with Manually-Releasable Holds Are Processed'),
  cons: P('Overview of Consolidating Workflow Hold Notification for Similar Matched Holds'),
  consact: P('How can I activate the Consolidated Workflow Notification for Similar Matched Holds feature?'),
  mhrep: P('Overview of Payables Matching Hold Detail Report'),
};

FFA.topics['ap-1d-1'] = T(['val', 'notpick'], c => ({
  learn: `<ul><li>Everything the validation process does to an invoice.</li><li>Two ways to run it.</li><li>Why an invoice may be skipped.</li></ul>`,
  concept: `<p>Validation is the check every invoice must pass before it can be paid. You run it with the <b>Validate</b> action on the invoice or with the <b>Validate Payables Invoices</b> process${c('val')}. It:</p>
    <ul><li>generates distributions from default distributions, distribution sets, overlays and freight or miscellaneous allocations;</li>
    <li>calculates tax and creates tax lines and distributions;</li>
    <li>calculates withholding and creates withholding invoices;</li>
    <li>checks quantity and amount variances against the PO, receipt and consumption advice;</li>
    <li>applies or releases holds;</li>
    <li>validates project data, conversion rates and period status;</li>
    <li>reserves funds when budgetary control applies${c('val')}.</li></ul>`,
  process: `<ol><li>Enter the invoice (1C).</li><li>Validate online or in batch${c('val')}.</li><li>Clear any holds: release manually where allowed, or correct the invoice or PO and validate again${c('val')}.</li><li>Approve (1E), account (1G) and pay (1F).</li></ol>`,
  flow: [['Invoice entered', 'Not validated'], ['Validation', 'Distributions, tax, withholding, matching'], ['Holds?', 'Release or fix and revalidate'], ['Validated', 'Ready for approval and payment']],
  example: `<p>Vision US receives an invoice for 6 units against a receipt of 5. Validation puts it on a matching hold. When receiving records the sixth unit, the specialist validates again and the hold is released${c('val')}.</p>`,
  usecases: `<ul><li>Online validation for an urgent invoice.</li><li>A scheduled Validate Payables Invoices run several times a day for volume.</li></ul>`,
  gotchas: `<ul><li>Invoices with account coding status <b>Initiated</b> aren't picked up by validation, because accounting information is still being entered${c('notpick')}.</li>
    <li>Only validated invoices are automatically initiated into the invoice account coding workflow, and only if they have a distribution variance hold and none of a list of blocking holds such as Invalid PO or Final matching${c('notpick')}.</li></ul>`,
  takeaways: `<ul><li>Validation builds distributions, tax and withholding, and checks matching.</li><li>Holds come out of validation.</li><li>Fix, then validate again.</li></ul>`,
}));

FFA.topics['ap-1d-2'] = T(['tol', 'poqty', 'poqtyset', 'wavg', 'mhrep'], c => ({
  learn: `<ul><li>Quantity- and amount-based tolerances.</li><li>What a zero or blank tolerance means.</li><li>Overbilling from the Supplier Portal.</li></ul>`,
  concept: `<p><b>Invoice tolerances</b> decide whether validation places matching holds for differences between an invoice and the documents it's matched to. Over tolerance means a hold, and the invoice can't be paid until it's released${c('tol')}. You define tolerances by quantity or amount, as percentages or amounts, and assign them to a supplier site${c('tol')}.</p>`,
  config: `<table><tr><th>Tolerance</th><th>Checks</th><th>Match basis</th></tr>
      <tr><td>Ordered Percentage / Maximum Ordered</td><td>Billed vs ordered${c('tol')}</td><td>Quantity and Amount</td></tr>
      <tr><td>Received Percentage / Maximum Received</td><td>Billed vs received${c('tol')}</td><td>Quantity and Amount</td></tr>
      <tr><td>Consumed Percentage / Maximum Consumed</td><td>Billed vs consumption advice${c('tol')}</td><td>Quantity</td></tr>
      <tr><td>Price Percentage</td><td>Invoice price vs PO schedule price${c('tol')}</td><td>Quantity</td></tr>
      <tr><td>Schedule Amount</td><td>All invoice amounts vs schedule amount${c('tol')}</td><td>Quantity</td></tr>
      <tr><td>Conversion Rate Amount / Total Amount</td><td>Ledger-currency difference from rates; Total combines it with Schedule Amount${c('tol')}</td><td>Quantity and Amount</td></tr></table>
    <p>For Supplier Portal overbilling, enable <b>Allow overbilled quantity for quantity-based matches</b> and/or <b>Allow overbilling for amount-based matches</b> in the Self-Service Invoices section of Manage Invoice Options${c('poqtyset')}.</p>`,
  process: `<ol><li>Define the tolerance with the values you need${c('tol')}.</li><li>Assign it to the supplier site${c('tol')}.</li><li>Validation compares each matched line and places a hold if a limit is exceeded${c('tol')}.</li></ol>`,
  example: `<p>Vision India gives Sunrise IT Services a Received Percentage of 5%. An invoice for 105 units against 100 received passes; 106 goes on hold until more is received or the hold is released${c('tol')}.</p>
    <p>For price corrections, validation compares a weighted average unit price. Oracle's example: 2 units at 350 USD plus a 5 USD price correction gives (700 + 10) / 2 = 355 USD${c('wavg')}.</p>`,
  gotchas: `<ul><li>A percentage of <b>zero</b> allows no variance; an active tolerance with <b>no value</b> allows infinite variance${c('tol')}.</li>
    <li>Overbilled Portal invoices are checked at validation, not when the supplier creates them${c('poqty')}.</li></ul>`,
  reports: `<p>Payables Matching Hold Detail Report: matching holds and their releases, with Payables and Purchasing details; use it to spot suppliers who often invoice outside tolerance${c('mhrep')}.</p>`,
  takeaways: `<ul><li>Tolerances live on the supplier site.</li><li>Zero = none allowed; blank = unlimited.</li><li>Breaching one means a matching hold.</li></ul>`,
}));

FFA.topics['ap-1d-3'] = T(['types', 'hr', 'how', 'udh', 'udhrel', 'udhcfg'], c => ({
  learn: `<ul><li>The main hold families.</li><li>Which hold types allow your own holds.</li><li>Placing and releasing holds; user-defined hold rules.</li></ul>`,
  concept: `<p>A hold stops payment and sometimes accounting. Holds are placed automatically or manually. Some can be released manually; others need the cause fixed first${c('types')}.</p>
    <table><tr><th>Family</th><th>Examples</th><th>Typical fix</th></tr>
      <tr><td>Account</td><td>Dist Acct Invalid, ERV Acct Invalid; no accounting allowed${c('types')}</td><td>Correct the account and validate</td></tr>
      <tr><td>Funds</td><td>Funds Check, Insufficient Funds (budgetary control only)${c('types')}</td><td>Budget change, transfer or override, then validate</td></tr>
      <tr><td>Invoice</td><td>Amount, Supplier, Natural Account Tax, Withholding Tax, Pay When Paid${c('types')}</td><td>Varies; several are manually releasable</td></tr>
      <tr><td>Matching</td><td>Amount/Quantity Ordered or Received, Max Rate Amount, Final Matching, Matching Required${c('types')}</td><td>Correct PO or invoice, adjust tolerance, or release</td></tr></table>`,
  config: `<p>Define holds and releases on <b>Manage Invoice Holds and Releases</b>. For each one, say whether accounting is allowed and whether it uses the holds resolution workflow${c('hr')}. Only the Invoice Hold Reason and Invoice Line Reason types accept your own holds${c('hr')}.</p>
    <p><b>User-defined holds</b> are rules that place and release holds automatically, built in a downloadable spreadsheet template through the task <b>Manage User-Defined Rules for Payables</b>${c('udh')}. Rules are evaluated for all sources, including Supplier Portal, IDR and electronic invoices${c('udh')}.</p>`,
  process: `<ol><li>Place a hold: Manage Holds on the invoice, the Holds section on Invoice Details, a voided payment, validation, or REST${c('how')}.</li>
    <li>Release: Release on the dashboard, landing page or Invoice Details; Release Holds on Manage Invoices; Validate; the hold resolution workflow; or REST${c('how')}.</li></ol>`,
  example: `<p>Oracle's own user-defined hold case: hold every unmatched invoice over 5,000 USD for review, and hold capital purchases where asset tracking isn't enabled${c('udhcfg')}. Vision US uses the same idea for unmatched invoices over USD 5,000.</p>`,
  gotchas: `<ul><li>A manual hold must be released manually${c('hr')}.</li>
    <li>User-defined holds don't apply to incomplete IDR invoices, One Time Payment invoices or invoices created already Validated, such as Receivables refunds${c('udhrel')}.</li>
    <li>Release a user-defined hold manually and the rule never places it on that invoice again${c('udhrel')}.</li>
    <li>Automatic release only covers holds the application placed, unless you enable <b>Release Manual Holds</b> in the template's settings tab${c('udhrel')}.</li></ul>`,
  takeaways: `<ul><li>Account, funds, invoice and matching holds.</li><li>Own holds only under Invoice Hold Reason or Invoice Line Reason.</li><li>User-defined holds automate place-and-release.</li></ul>`,
}));

FFA.topics['ap-1d-4'] = T(['taxh', 'acct'], c => ({
  learn: `<ul><li>Tax Calculation and Tax Distribution Generation holds.</li><li>The four common causes of an account hold error and their fixes.</li></ul>`,
  concept: `<p>With partner tax integration, batch validation places <b>Tax Calculation</b> or <b>Tax Distribution Generation</b> system holds on invoices with tax errors. Neither can be released manually, and both are released automatically once the cause is fixed, at validation or cancellation${c('taxh')}.</p>`,
  config: `<table><tr><th>Account hold cause</th><th>Fix</th></tr>
      <tr><td>No Rate (missing conversion rate)</td><td>Run <b>Apply Missing Conversion Rate</b>, which uses daily rates for rate types other than User; the next validation removes the hold${c('acct')}</td></tr>
      <tr><td>Funds Reservation</td><td>Budget adjustment or override, optional funds check, then revalidate; the person with override authority revalidates${c('acct')}</td></tr>
      <tr><td>Invalid Distribution Account</td><td>Check the account is valid for the ledger and the segment value security${c('acct')}</td></tr>
      <tr><td>Lines in approval</td><td>Approve, Force Approve, Reject or Withdraw${c('acct')}</td></tr></table>`,
  example: `<p>Vision Gulf enters a USD invoice in its AED ledger with conversion rate type Corporate but no rate loaded for the date. It gets a No Rate hold. After treasury loads the rate, Apply Missing Conversion Rate fills it and validation releases the hold${c('acct')}.</p>`,
  gotchas: `<ul><li>Tax Calculation holds appear only with batch Validate Payables Invoices, not online or REST validation${c('taxh')}.</li>
    <li>Force Approve needs the Force Approve Payables Invoice privilege and <b>Allow force approval</b> on Manage Invoice Options${c('acct')}.</li></ul>`,
  takeaways: `<ul><li>Tax holds release themselves once fixed.</li><li>No Rate: Apply Missing Conversion Rate.</li><li>Check segment value security for account holds.</li></ul>`,
}));

FFA.topics['ap-1d-5'] = T(['route', 'cons', 'consact'], c => ({
  learn: `<ul><li>Sending manually-releasable holds to the right person.</li><li>One notification for similar matching holds.</li></ul>`,
  concept: `<p>The predefined hold resolution workflow notifies someone when an invoice has a manually-releasable hold. By default, PO-matched invoices go to the PO's buyer and unmatched invoices to the invoice's requester. The hold can be released from the notification${c('route')}.</p>
    <p><b>Consolidated hold notifications</b> group similar matching holds, such as Amount Ordered with Maximum Ordered Amount, into one notification, where you can acknowledge or release several holds together${c('cons')}.</p>`,
  config: `<ul><li>Turn on routing per hold with <b>Allow Holds Resolution Routing</b> on the Create or Edit Invoice Hold or Release page${c('route')}.</li>
    <li>Enable consolidation in Offerings: Financials › Payables › feature <b>Consolidated Workflow Notification for Similar Matched Holds</b>${c('consact')}.</li></ul>`,
  process: `<ol><li>A manually-releasable hold is placed: by validation, manually, by voiding a payment with Place hold on invoice, or by import with a hold parameter${c('route')}.</li><li>The workflow notifies the buyer or requester${c('route')}.</li><li>They release or acknowledge from the notification${c('route')}${c('cons')}.</li></ol>`,
  flow: [['Hold placed', 'Manually releasable'], ['Routing enabled?', 'Allow Holds Resolution Routing'], ['Notification', 'Buyer or requester'], ['Release', 'From the notification']],
  example: `<p>Vision US enables routing for quantity received holds. A Lakeside Office Supply invoice over received quantity goes to the PO's buyer, who confirms the extra delivery and releases the hold from the notification${c('route')}.</p>`,
  gotchas: `<ul><li>Once a hold is enabled for routing, invoices with that hold must go through the workflow${c('route')}.</li></ul>`,
  takeaways: `<ul><li>Routing is per hold.</li><li>Buyer for PO invoices, requester otherwise.</li><li>Consolidation cuts the number of notifications.</li></ul>`,
}));
})();
