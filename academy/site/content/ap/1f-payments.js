// Section 1F (part 1): payments ap-1f-1 to ap-1f-5.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const P = t => S('fappp', t);
const SRC = {
  ppr: P('How Payment Process Requests Are Processed'),
  tmpl: P('Payment Process Request Template'),
  dates: P('Pay Through Dates and Payment Dates in Payment Process Requests'),
  maxc: P('How the Maximize Credits Option Is Processed'),
  zero: P('How You Can Apply Credits Up to Zero Amount Payments'),
  notsel: P("Why didn't an installment get selected for payment?"),
  ptypes: P('Considerations for Payment Types'),
  pact: P('Payment Actions, Types, and Statuses'),
  elec: P('Electronic Payments'),
  chk: P('Check Payments'),
  ppay: P('How a Positive Pay File Is Generated'),
  sra: P('How a Separate Remittance Advice Report Is Processed'),
  spoil: P('Skipped and Spoiled Payment Documents'),
  trans: P('Options for Resolving Payment File Transmission Failures'),
  fval: P('Options for Resolving Payment File Validation Errors'),
  term: P('What happens if I terminate the payment process?'),
  lock: P('How can I unlock payment documents locked by another payment file?'),
  reprint: P('What happens to payment numbering if I reprint a range of numbered payment documents?'),
};

FFA.topics['ap-1f-1'] = T(['ppr', 'tmpl'], c => ({
  learn: `<ul><li>What a payment process request does, stage by stage.</li><li>Selection criteria, payment attributes and processing options.</li><li>Why templates help.</li></ul>`,
  concept: `<p>A [[Payment process request]] (PPR) is a group of installments submitted for payment. You submit one on <b>Submit Payment Process Request</b>, or save the settings as a template on <b>Create Payment Process Request Template</b> and schedule it${c('tmpl')}. Each PPR has selection criteria, payment attributes and processing options${c('tmpl')}.</p>
    <table><tr><th>Stage</th><th>Statuses that need you</th></tr>
      <tr><td>Installment selection</td><td>Pending installments review; Missing payment conversion rates; Missing cross-currency rates${c('ppr')}</td></tr>
      <tr><td>Document validation</td><td>Pending action to complete information (missing bank account or [[Payment process profile|profile]]); Pending action to address document validation errors${c('ppr')}</td></tr>
      <tr><td>Payment validation</td><td>Pending action to address payment validation errors; Pending proposed payment review${c('ppr')}</td></tr>
      <tr><td>Payment file build</td><td>Waiting for payment file processing${c('ppr')}</td></tr></table>`,
  config: `<table><tr><th>Tab</th><th>Key fields</th></tr>
      <tr><td>Selection Criteria</td><td>Pay through date, pay from date, payment priority range, date basis, pay groups, currencies, business units, legal entities, supplier type, payment method, supplier, invoice group${c('tmpl')}</td></tr>
      <tr><td>Payment attributes</td><td>Payment date, payment process profile, disbursement bank account; these don't affect selection${c('tmpl')}</td></tr>
      <tr><td>Processing Options</td><td>Apply credits up to zero amount payment; Review installments; Review proposed payments; Create payment files immediately; validation failure handling for documents and payments${c('tmpl')}</td></tr></table>`,
  process: `<ol><li>Submit the PPR or let the template run${c('tmpl')}.</li><li>Installments are selected; review them if Review installments is on: add or remove, edit amounts, enter user rates, calculate withholding and interest${c('tmpl')}.</li><li>Documents are validated and grouped into payments; review proposed payments if that option is on${c('tmpl')}.</li><li>Payment files are built, formatted and printed or transmitted${c('ppr')}.</li></ol>`,
  flow: [['Selection', 'Installments by criteria'], ['Document validation', 'Bank account and profile'], ['Payment creation', 'Grouped and validated'], ['Payment file', 'Format, print or transmit']],
  example: `<p>Vision US schedules a weekly template "US weekly EFT" for pay group EFT. Before each run, the AP manager runs the <b>Payables Cash Requirement</b> report against the template to see the cash needed${c('tmpl')}.</p>`,
  usecases: `<ul><li>Weekly supplier runs by pay group.</li><li>Ad hoc urgent runs with review stops.</li></ul>`,
  gotchas: `<ul><li>If the process needs your input it pauses, whatever the processing options say${c('tmpl')}.</li>
    <li>Adding business units and currencies to the internal bank account narrows selection and avoids rejections at build${c('ppr')}.</li>
    <li>Choosing a payment BU selects installments of every invoice BU it services${c('tmpl')}.</li></ul>`,
  reports: `<p>Payables Cash Requirement report against a template, before it runs${c('tmpl')}.</p>`,
  takeaways: `<ul><li>Select, validate, create, build.</li><li>Templates plus schedules for routine runs.</li><li>Payment attributes don't change what's selected.</li></ul>`,
}));

FFA.topics['ap-1f-2'] = T(['dates', 'maxc', 'zero', 'notsel', 'tmpl'], c => ({
  learn: `<ul><li>How pay through date and payment date decide selection and discounts.</li><li>Apply credits up to zero amount payment.</li><li>Why an installment isn't selected.</li></ul>`,
  concept: `<p>The <b>Pay Through Date</b> and <b>Payment Date</b> decide whether an installment is selected and which discount is taken${c('dates')}. With Date Basis Pay Date and a supplier site Pay Date Basis of Discount, an installment is selected once the pay through date reaches its first discount date. The discount then depends on the payment date, unless <b>Always Take Discount</b> is on, which takes the first discount even after the discount dates or the due date${c('dates')}.</p>`,
  config: `<p><b>Apply credits up to zero amount payment</b> (maximize credits): when selected credits exceed the invoices, Payments applies credits only up to the invoice total and creates a zero payment; without it, those documents aren't selected${c('zero')}${c('maxc')}.</p>`,
  accounting: `<p>A zero amount payment settles the invoice against the credit memo; the unused credit stays open${c('zero')}.</p>`,
  example: `<p>Oracle's case: an invoice of 200 USD and a credit memo of 225 USD. With the option on, 200 of the credit is applied and a 0 USD payment is created, leaving 25 USD of credit. With it off, neither is selected because the payment would be -25 USD${c('zero')}.</p>
    <p>In the larger example, invoices total 500 and credits 750: Payments uses credits up to 500, partly using one memo and leaving another unselected${c('maxc')}.</p>`,
  gotchas: `<ul><li>If bank charges apply, the option can make the PPR reject installments, because charges could push the payment below zero${c('tmpl')}.</li>
    <li>Date Basis Due Date, or Pay Date with supplier basis Due, selects an installment only when the pay through date reaches the due date${c('dates')}.</li>
    <li>Not selected? Check the Not Selected tab on Review Installments: reasons include invoice not validated or needs revalidation, approval required or rejected, holds on the installment or supplier site, payment date in a closed period, credits below zero, and zero amount installments excluded${c('notsel')}.</li></ul>`,
  takeaways: `<ul><li>Pay through date selects; payment date sets the discount.</li><li>Always Take Discount overrides late dates.</li><li>The Not Selected tab tells you why.</li></ul>`,
}));

FFA.topics['ap-1f-3'] = T(['ptypes', 'pact'], c => ({
  learn: `<ul><li>The four payment types.</li><li>Which actions each payment status allows.</li></ul>`,
  concept: `<table><tr><th>Type</th><th>Meaning</th></tr>
      <tr><td>Payment Process Request</td><td>Made by a PPR${c('ptypes')}</td></tr>
      <tr><td>Quick</td><td>A single payment without a PPR${c('ptypes')}</td></tr>
      <tr><td>Manual</td><td>Made outside Payables and recorded in it${c('ptypes')}</td></tr>
      <tr><td>Refund</td><td>A negative payment that closes a credit balance${c('ptypes')}</td></tr></table>`,
  config: `<table><tr><th>Action</th><th>Types</th><th>Statuses</th></tr>
      <tr><td>Void</td><td>All four</td><td>Negotiable, Issued, Stop initiated${c('pact')}</td></tr>
      <tr><td>Initiate stop</td><td>All four</td><td>Negotiable, Issued${c('pact')}</td></tr>
      <tr><td>Cancel stop</td><td>All four</td><td>Stop initiated${c('pact')}</td></tr>
      <tr><td>Add or remove invoices</td><td>Manual</td><td>Negotiable, Issued${c('pact')}</td></tr>
      <tr><td>Reissue</td><td>Quick</td><td>Negotiable${c('pact')}</td></tr></table>`,
  example: `<p>Vision India's specialist records a manual payment for a cheque written by hand at a branch, then adds the second invoice it covered with Add or remove invoices while the payment is Negotiable${c('pact')}${c('ptypes')}.</p>`,
  gotchas: `<ul><li>You can't void a payment for an applied prepayment until you unapply the prepayment, and you can't initiate a stop on one${c('pact')}.</li>
    <li>You can't reissue a payment for documents with a bill payable or electronic payment method${c('pact')}.</li></ul>`,
  takeaways: `<ul><li>PPR, Quick, Manual, Refund.</li><li>Actions depend on type and status.</li></ul>`,
}));

FFA.topics['ap-1f-4'] = T(['elec', 'chk', 'ppay', 'sra'], c => ({
  learn: `<ul><li>Setting up and running electronic and check payments.</li><li>Positive pay files and separate remittance advice.</li></ul>`,
  concept: `<p><b>Electronic payments</b> send payment files to your bank or payment system. Oracle's walkthrough uses an ISO 20022 profile: SEPA for European countries, CGI for others${c('elec')}. <b>Check payments</b> print onto a payment document (check stock) defined on the disbursement bank account${c('chk')}.</p>`,
  config: `<table><tr><th>Setup</th><th>Where and what</th></tr>
      <tr><td>Payment process profile</td><td>Setup and Maintenance › Financials › Payments › <b>Manage Payment Process Profiles</b>: format, Processing Type (Electronic or Printed), payment confirmation point, usage rules, payment system, grouping, reporting${c('elec')}${c('chk')}</td></tr>
      <tr><td>Payment document</td><td>Cash Management and Banking › <b>Manage Bank Accounts</b> › Payment Documents: name, paper stock type, format, first and last document number${c('chk')}</td></tr>
      <tr><td>Auto print status</td><td><b>Automatically record check print status</b> on a Printed profile${c('chk')}</td></tr>
      <tr><td>Separate remittance advice</td><td>Profile Reporting tab: format, automatic submission on confirmation, condition, delivery method such as email${c('elec')}${c('sra')}</td></tr>
      <tr><td>Positive pay</td><td>Payment system account POSITIVE_PAY_TRANSMIT_CONFIG for transmission${c('ppay')}</td></tr></table>`,
  process: `<ol><li>Submit the PPR with the profile and bank account; optionally stop to review installments and proposed payments${c('elec')}.</li>
    <li>Electronic: the file is transmitted, automatically if the profile says so, and the PPR shows Payments completed${c('elec')}.</li>
    <li>Checks: print, inspect, then <b>Record Print Status</b> for any spoiled or skipped checks${c('chk')}.</li>
    <li>Send remittance advice (Send Separate Remittance Advice) and, for checks, the positive pay file (Create Positive Pay File)${c('sra')}${c('ppay')}.</li></ol>`,
  flow: [['Profile', 'Format and processing type'], ['PPR', 'Selection and review'], ['File', 'Transmit or print'], ['Confirm', 'Print status or transmission'], ['Advise', 'Remittance and positive pay']],
  example: `<p>Vision US prints checks for its smaller suppliers from numbered stock 373001–373100 on its operating account. After each run, it sends a positive pay file to the bank so that only listed checks and amounts are honoured${c('chk')}${c('ppay')}.</p>`,
  usecases: `<ul><li>ISO 20022 CGI transfers from Vision India and Vision Gulf.</li><li>Checks plus positive pay in the US.</li><li>Emailed remittance advice to every supplier.</li></ul>`,
  gotchas: `<ul><li>A check profile must use the same format as the payment document${c('chk')}.</li>
    <li>Checkbook details you record on the payment document aren't printed on checks; they're for internal tracking${c('chk')}.</li>
    <li>Positive pay works for printed and electronic (outsourced) checks; unlisted checks aren't paid by the bank${c('ppay')}.</li></ul>`,
  reports: `<p>Separate Remittance Advice (lists invoices paid; fax, email or print)${c('sra')}; Positive Pay File${c('ppay')}; Payment File Register via the profile's Reporting tab${c('elec')}.</p>`,
  takeaways: `<ul><li>The profile drives format, transmission and reports.</li><li>Check stock lives on the bank account.</li><li>Positive pay protects against check fraud.</li></ul>`,
}));

FFA.topics['ap-1f-5'] = T(['spoil', 'reprint', 'lock', 'trans', 'fval', 'term'], c => ({
  learn: `<ul><li>Skipped and spoiled checks and reprinting.</li><li>Fixing payment file transmission failures and validation errors.</li><li>What terminating does.</li></ul>`,
  concept: `<table><tr><th>Case</th><th>Meaning</th><th>Action</th></tr>
      <tr><td>Skipped numbered document</td><td>Printed on a different number than intended${c('spoil')}</td><td>Mark skipped on Record Print Status; later documents are renumbered. Keep it for a single or manual payment, or destroy and void it in Cash Management${c('spoil')}</td></tr>
      <tr><td>Spoiled numbered document, reprint</td><td>Ruined in printing${c('spoil')}</td><td>Reprint Payment Documents onto new numbers, then record as issued${c('spoil')}</td></tr>
      <tr><td>Spoiled, no reprint</td><td>Ruined${c('spoil')}</td><td>Mark spoiled and destroy; the documents payable return to Payables${c('spoil')}${c('reprint')}</td></tr></table>`,
  config: `<table><tr><th>File problem</th><th>Options</th></tr>
      <tr><td>Transmission failure</td><td>Transmit again; ignore it (status set to Transmitted) when the bank confirms receipt or you sent it outside Fusion; or stop the process${c('trans')}</td></tr>
      <tr><td>Validation error (always stopped for review)</td><td>Override with justification; remove payments from the file; change payment method or format validations${c('fval')}</td></tr></table>`,
  process: `<ol><li>Read the error on the payment file.</li><li>Choose an option from the table${c('trans')}${c('fval')}.</li><li>If you terminate, the file becomes Terminated, its payments Canceled, and the invoices are unlocked for future selection${c('term')}.</li></ol>`,
  example: `<p>A Vision US check run jams on the 4th of 20 checks. The specialist reprints checks 4–20 as a range rather than the whole file, because checks 1–3 printed fine${c('reprint')}.</p>`,
  gotchas: `<ul><li>Reprinting a range voids the originals and assigns new numbers; reprinting the whole file keeps the old numbers and is only safe if nothing printed${c('reprint')}.</li>
    <li>Payment documents being printed by one file are locked: record the print status for file 1 before printing file 2${c('lock')}.</li>
    <li>You can't remove a single document payable from a payment at file level${c('fval')}.</li></ul>`,
  takeaways: `<ul><li>Record print status after every check run.</li><li>Reprint a range, not the file, after partial success.</li><li>Terminate releases the invoices.</li></ul>`,
}));
})();
