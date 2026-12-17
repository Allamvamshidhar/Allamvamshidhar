// Section 1G (Lockbox): ar-1g-1 to ar-1g-2.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('faofc', t), I = t => S('fairp', t);
const SRC = {
  lbp: U('Lockbox Standard Receipt Import Process'),
  lbrpt: U('Process Receipts Through Lockbox Execution Report'),
  lbxc: U('Lockbox and Cross Currency Receipts'),
  lbpay: U("Can one customer pay for another customer's transactions using lockbox?"),
  lbbu: U('Can I process receipts from multiple business units in one lockbox transmission?'),
  lbdup: U('Why are there duplicate transactions in a lockbox?'),
  lbover: U('Can lockbox overapply a receipt?'),
  lbval: I('How Lockbox File Transmissions Are Validated'),
  mrb: I('Receipt Application Using the Match Receipts By Rule'),
  under: I('Lockbox Underpaid Receipt Processing'),
  fmt: I('Lockbox Transmission Formats'),
  src: I("Why can't I find a receipt source in the lockbox?"),
  bsz: I('How can I calculate the lockbox batch size?'),
  ads: I('How can I use the accounting date source?'),
  famt: I('Can I reformat the transmission amount?'),
  ovf: I("What's an overflow record?"),
  inv: I('How does AutoApply manage invalid transaction numbers?'),
  zen: I('Zengin Format for Japan Lockbox Processing'),
};

FFA.topics['ar-1g-1'] = T(['lbp', 'lbrpt', 'lbbu', 'lbpay', 'lbdup', 'lbover', 'lbxc'], c => ({
  learn: `<ul><li>The three lockbox steps: import, validate, post.</li><li>Key Process Receipts Through Lockbox parameters.</li><li>Cross-currency and overapplication in lockbox.</li></ul>`,
  usecases: `<ul><li>Vision US's bank sends a daily file of customer cheques it collected.</li></ul>`,
  concept: `<p>Lockbox creates receipts from your remittance bank's file and applies them${c('lbp')}. After posting, lockbox receipts behave like any other receipt${c('lbp')}.</p>`,
  process: `<ol><li><b>Import</b>: bank file (or Receivables Standard Receipt Import FBDI) into the lockbox interface using the transmission format${c('lbp')}.</li>
    <li><b>Validate</b>: duplicates, customer and receipt data, applied amounts not above the receipt, currency information. Passing receipts move to interim tables where you can review them${c('lbp')}.</li>
    <li><b>Post</b>: apply receipts and update balances; unmatched receipts get recommendations${c('lbp')}.</li>
    <li>Fix failed records on Manage Lockbox Transmission (correct and upload, or Mark for Deletion)${c('lbrpt')}.</li></ol>`,
  config: `<table><tr><th>Parameter</th><th>Effect${c('lbrpt')}</th></tr>
    <tr><td>New Transmission / Submit Import / Submit Validation / Submit Post Receipts</td><td>Run steps together or separately; resubmit an existing transmission</td></tr>
    <tr><td>Accounting Date</td><td>Required when validating; used if the lockbox uses Constant Date</td></tr>
    <tr><td>Complete Batches Only</td><td>Yes: transfer a batch only if every record passes</td></tr>
    <tr><td>Allow Payment of Unrelated Invoices</td><td>Apply to unrelated customers' items</td></tr>
    <tr><td>Post Receipt with Invalid Transaction Reference as Unapplied</td><td>Yes: keep valid applications, rest unapplied</td></tr>
    <tr><td>Report Format</td><td>All or Rejects Only</td></tr></table>`,
  example: `<p>Vision US's file is imported and validated in one run; the specialist reviews receipts in the interim tables, then posts. The execution report shows two rejects, corrected in Manage Lockbox Transmission and resubmitted${c('lbp')}${c('lbrpt')}.</p>`,
  gotchas: `<ul><li>One lockbox run = one business unit; a transmission's lockboxes must share one bank origination number${c('lbbu')}.</li>
    <li>Duplicate transaction numbers (allowed across sources) can't be auto-applied: receipt goes Unapplied (customer known) or Unidentified${c('lbdup')}.</li>
    <li>Overapplication needs profile option Overapplication in Lockbox Allowed = Yes and a type allowing it; otherwise the excess stays unapplied${c('lbover')}.</li>
    <li>Paying another customer's items needs a relationship or Allow payment of unrelated transactions; all items on one receipt must belong to one customer, or it's imported Unapplied${c('lbpay')}.</li>
    <li>Cross-currency: if rate and one amount are missing and no Cross Currency Rate Type is set, the receipt is rejected. Customers summing before converting can leave 0.01 unapplied${c('lbxc')}.</li></ul>`,
  reports: `<p>Process Receipts Through Lockbox Execution Report: Import and Validation sections, record counts and amounts${c('lbrpt')}.</p>`,
  takeaways: `<ul><li>Import → validate → post.</li><li>One BU per run.</li><li>Use Complete Batches Only and the invalid-reference option to control partial loads.</li></ul>`,
}));

FFA.topics['ar-1g-2'] = T(['fmt', 'lbval', 'mrb', 'under', 'src', 'bsz', 'ads', 'famt', 'ovf', 'inv', 'zen'], c => ({
  learn: `<ul><li>Transmission formats and validation levels.</li><li>Match Receipts By document types.</li><li>Underpaid receipt processing and Zengin.</li></ul>`,
  usecases: `<ul><li>Choosing BAI2 or the FBDI format with a bank.</li><li>Auto-closing invoices short-paid by bank charges.</li></ul>`,
  concept: `<p><b>Transmission formats</b> (control files): BAI, BAI 2.0, BAI2 Extended, ORA_BAI2-EXTENDED_GENERIC, EDI823, Receivables Standard Receipt Import (FBDI, comma-delimited), Zengin and Zengin with VAN for Japan. The bank file name prefix picks the control file${c('fmt')}.</p>
    <p><b>Validation</b> runs at transmission, lockbox, batch, receipt, overflow, customer and currency level${c('lbval')}. An overflow record carries extra invoice numbers for a receipt${c('ovf')}.</p>
    <p><b>Match Receipts By</b> document types, searched in order: transaction number, sales order, purchase order, balance forward billing number (lockbox only), shipping reference, contract number. Rule location: bill-to site → customer → lockbox → system options. No match → AutoCash → else Unapplied${c('mrb')}.</p>`,
  config: `<table><tr><th>Lockbox setting</th><th>Meaning</th></tr>
    <tr><td>Receipt source</td><td>Type Manual, default receipt method and bank account, Automatic batch numbering${c('src')}</td></tr>
    <tr><td>Batch Size</td><td>Receipts per batch; set above the file count plus Complete Batches Only for one batch${c('bsz')}</td></tr>
    <tr><td>Accounting Date Source</td><td>Constant Date, Deposit Date or Import Date${c('ads')}</td></tr>
    <tr><td>Format Amount</td><td>Yes formats 50000 as 500.00 for a 2-decimal currency${c('famt')}</td></tr>
    <tr><td>Post Partial Amount as Unapplied</td><td>Invalid numbers: apply valid ones, rest Unapplied${c('inv')}</td></tr></table>
    <p><b>Underpaid receipt processing</b>: AutoCash rule set with Include application tolerance amount and Match payment with invoice; exception rule Underpayment less than → Adjustment; system options Exception Rule Adjustment Activity, AutoCash Tolerance Amount; site profile tolerance per currency. Works per BU, site and currency, for Natural Application Only types${c('under')}.</p>`,
  example: `<p>Vision US sets an AutoCash tolerance of USD 100. A receipt of 9,900 plus the 100 tolerance equals a 10,000 invoice, so lockbox applies it and creates a 100 adjustment that closes the invoice${c('under')}.</p>`,
  gotchas: `<ul><li>Receipt sources for a lockbox are limited to those of BUs in the lockbox set${c('src')}.</li>
    <li>Constant Date without an accounting date: lockbox won't validate${c('ads')}.</li>
    <li>Duplicate receipts (same number, amount, currency, customer) within a source aren't allowed${c('lbval')}.</li>
    <li>Zengin: identifies customers by alternate payer name mapping rules; converts Japanese era dates; file name prefix arlockboximportzenginr_${c('zen')}.</li></ul>`,
  takeaways: `<ul><li>Format = control file chosen by file name prefix.</li><li>Match Receipts By: six document types, site first.</li><li>Underpayment tolerance closes short-paid invoices automatically.</li></ul>`,
}));
})();
