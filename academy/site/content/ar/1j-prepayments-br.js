// Section 1J (Prepayments and bills receivable): ar-1j-1 to ar-1j-3.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('faofc', t), I = t => S('fairp', t);
const SRC = {
  ppov: I('Overview of Prepayments in Receivables'),
  ppact: I('Create Prepayment Receivables Activities'),
  pptype: I('Create Prepayment Transaction Types'),
  ppsrc: I('Create Prepayment Transaction Sources'),
  ppman: I('Create and Apply Manual Prepayments to Transactions'),
  ppmc: I('Manually Create Prepayment Invoices'),
  ppma: I('Manually Apply Prepayment Invoices to Sales Invoices'),
  ppimp: I('Create and Apply Imported Prepayments to Transactions'),
  ppic: I('Create Imported Prepayment Invoices'),
  ppia: I('Apply Imported Prepayment Invoices to Sales Invoices'),
  ppcm: I('How can I use prepayment credit memos?'),
  brapp: U('Guidelines for Applying Transactions to Bills Receivable'),
  brbatch: U('Guidelines for Batching Transactions for Bills Receivable'),
  brnum: U('How Bills Receivable Are Numbered in a Batch'),
  brcomp: U('Requirements for Completing a Bill Receivable'),
  bracc: U('Record Drawee Acceptance of a Bill Receivable'),
  brwhat: U("What's a bill receivable?"),
  drawee: U("What's a drawee?"),
  bramt: U('What happens if I assign an amount to the bill receivable?'),
  brnodate: U("Why doesn't the bill receivable have an accounting date?"),
  brwhy: U("Why can't I create bills receivable from transactions?"),
  brinc: U('Can I incomplete and delete a bill receivable?'),
  brrov: U('Overview of Bills Receivable Remittances'),
  brrb: U('Create a Bills Receivable Remittance Batch'),
  brrc: U('Create and Clear Receipts for Bills Receivable Remittances'),
  brcm: U('Close Matured Bills Receivable Process'),
  brappr: U('When can I approve a bills receivable remittance batch?'),
  brpay: U('What happens if the drawee makes a payment prior to remittance approval?'),
  brrev: U('Can I reverse or unapply bills receivable receipts?'),
  brst: U('Bills Receivable Statuses'),
  brrisk: U('Bills Receivable Risk'),
  brunp: U('Unpaid Bills Receivable'),
  brrecall: U('Recall a Bill Receivable from Remittance'),
  bracct: U('Examples of Accounting Entries for Bills Receivable Activities'),
  brcan: U('When do I cancel a bill receivable?'),
  brhold: U("What's the difference between holding and protesting a bill receivable?"),
  brbrpt: U('Overview of the Automatic Bills Receivable Transactions Batch Report'),
  brrrpt: U('Overview of the Bills Receivable Remittance Batch Management Report'),
};

FFA.topics['ar-1j-1'] = T(['ppov', 'ppact', 'pptype', 'ppsrc', 'ppman', 'ppmc', 'ppma', 'ppimp', 'ppic', 'ppia', 'ppcm'], c => ({
  learn: `<ul><li>Why prepayment invoices exist and what they post to.</li><li>The three setups: activity, transaction type, source.</li><li>Manual vs imported creation and application.</li></ul>`,
  usecases: `<ul><li>Vision India must issue a taxable prepayment invoice for a customer advance before delivery.</li><li>Vision US takes a 30% deposit on a sales order and nets it on the final invoice.</li></ul>`,
  concept: `<p>A prepayment invoice records an advance from a customer. When applied to a sales invoice, it reduces or settles the sales invoice balance and reverses its own accounting and tax${c('ppov')}. All prepayment accounting sits in the Prepayment account of the Prepayment activity, not in revenue${c('ppov')}${c('ppia')}.</p>
    <p>Prepayments work only in the ledger currency, across the business units of the primary ledger. Standard lines of invoices with prepayment application lines get the Immediate revenue scheduling rule, which must exist and be enabled${c('ppov')}.</p>`,
  process: `<ol><li><b>Manual</b>: create the prepayment invoice with a prepayment transaction type and exactly one line, then Complete${c('ppmc')}.</li>
    <li>Open the incomplete sales invoice, Apply Prepayments, pick the prepayment, enter an amount up to the sales line amount; a negative application line is added. Complete the sales invoice${c('ppma')}.</li>
    <li><b>Imported</b>: load prepayment lines with the AutoInvoiceImportTemplate and run Import Receivables Transactions Using AutoInvoice with a prepayment source and type. Imported prepayments are created Complete${c('ppic')}.</li>
    <li>Apply in a separate run: sales lines plus negative prepayment lines in the template${c('ppia')}${c('ppimp')}.</li></ol>`,
  config: `<table><tr><th>Setup</th><th>Settings</th></tr>
    <tr><td>Prepayment receivables activity (per business unit)</td><td>Activity Type Prepayment; Prepayment Invoice Applications = Use any prepayment or Use paid prepayments only; activity GL account${c('ppact')}</td></tr>
    <tr><td>Prepayment transaction type</td><td>Class Invoice, Subclass Prepayment (forces Positive Sign and Natural application only), status Open, Open Receivable and Post to GL on${c('pptype')}</td></tr>
    <tr><td>Prepayment transaction source (imported)</td><td>Imported, no Standard Transaction Type, Transaction Completion = No control required, Invalid Line = Reject Invoice, Accounting Date in a Closed Period = Reject${c('ppsrc')}</td></tr></table>`,
  accounting: `<p>Prepayment invoice distributions go to the Prepayment activity's GL account, not revenue${c('ppact')}. Application to the sales invoice reverses the prepayment invoice's accounting and tax and reduces the sales invoice's balance${c('ppov')}${c('ppma')}.</p>`,
  flow: [['Advance received', 'Prepayment invoice (Prepayment account)'], ['Final invoice', 'Apply prepayment line (negative)'], ['Result', 'Sales invoice balance reduced, prepayment accounting reversed']],
  example: `<p>Vision India issues a prepayment invoice for INR 3,00,000 and receives the cash. The final sales invoice is INR 10,00,000; applying the prepayment leaves INR 7,00,000 due${c('ppma')}.</p>`,
  gotchas: `<ul><li>Manual prepayments apply only while creating the sales invoice, and only to invoices with the same customer, source, business unit and currency; not to invoices from upstream systems${c('ppman')}${c('ppma')}.</li>
    <li>You can't create and apply a prepayment in the same import run; the sales invoice type must differ from the prepayment type${c('ppimp')}${c('ppia')}.</li>
    <li>The application line's Additional Line DFF must match the prepayment's Line Transaction DFF exactly, or AutoInvoice errors${c('ppia')}.</li>
    <li>Prepayment credit memos apply in full only; credit the sales invoice before the prepayment invoice${c('ppcm')}.</li>
    <li>No prepayment activity for the business unit = no prepayment transactions${c('ppact')}.</li></ul>`,
  takeaways: `<ul><li>Activity + type + source.</li><li>Ledger currency only.</li><li>Apply on the sales invoice, not with a receipt.</li></ul>`,
}));

FFA.topics['ar-1j-2'] = T(['brwhat', 'drawee', 'brapp', 'brbatch', 'brnum', 'brcomp', 'bracc', 'bramt', 'brnodate', 'brwhy', 'brinc', 'brbrpt', 'bracct'], c => ({
  learn: `<ul><li>What a bill receivable and a drawee are.</li><li>Creating bills manually or in a batch.</li><li>Completion, acceptance and when you can undo.</li></ul>`,
  usecases: `<ul><li>A customer of Vision India pays by bills of exchange that the company later discounts with its bank.</li></ul>`,
  concept: `<p>A [[Bill receivable|bill receivable]] is a document the customer formally agrees to pay at a future maturity date. It replaces the open debit items applied to it, and is often remitted for collection or used to raise short-term funding${c('brwhat')}. The customer is the [[Drawee|drawee]]; only bill-to sites can be drawees${c('drawee')}.</p>`,
  process: `<ol><li>Assign transactions a bills receivable creation receipt method and a bill-to customer that is a drawee${c('brwhy')}.</li>
    <li>Run Create Bills Receivable Batch (Draft first if you want to preview), or create a bill manually and apply transactions${c('brbatch')}${c('brbrpt')}.</li>
    <li>Complete: transactions in the bill's currency at one conversion rate, totalling any designated amount${c('brcomp')}.</li>
    <li>Signed bills go to Pending Acceptance; record acceptance with the Accept action and an acceptance date after the issue date${c('bracc')}.</li>
    <li>The bill is then Pending Remittance and first accounting is recorded${c('bracc')}.</li></ol>`,
  config: `<table><tr><th>Setting</th><th>Rule</th></tr>
    <tr><td>Bills receivable transaction source</td><td>Type Manual, automatic batch numbering, Last Number, active on the issue date${c('brbatch')}</td></tr>
    <tr><td>Number of Bills Receivable Rule</td><td>One per Customer / Customer Due Date need a primary drawee site; One per Invoice, Payment Schedule, Site or Site Due Date need the bill-to site to be a drawee site${c('brbatch')}</td></tr>
    <tr><td>Inherit transaction number option</td><td>A one-transaction bill takes the transaction number if unused for that source${c('brnum')}</td></tr>
    <tr><td>Issue date / maturity date</td><td>Issue on or after system date; maturity not before issue, else derived from the receipt method${c('brbatch')}</td></tr></table>`,
  accounting: `<p>On completion (or acceptance): DR Bills Receivable, CR Receivables${c('bracct')}.</p>`,
  example: `<p>Vision India applies three invoices totalling INR 5,00,000 to one signed bill. It stays Pending Acceptance with no accounting date until the drawee's signed copy arrives; then Accept records the accounting date and moves it to Pending Remittance${c('bracc')}${c('brnodate')}.</p>`,
  gotchas: `<ul><li>Applied transactions follow natural application even if their type allows overapplication; partial amounts leave the rest open${c('brapp')}.</li>
    <li>By default only the drawee's and related customers' transactions apply, unless Allow payment of unrelated transactions is on${c('brapp')}.</li>
    <li>A designated amount is a maximum the applications must equal${c('bramt')}.</li>
    <li>While Pending Acceptance, no receipts, credit memos or adjustments on the applied transactions${c('brcomp')}.</li>
    <li>Incomplete is allowed only if Pending Acceptance (signed) or Pending Remittance (unsigned), never posted, and unpaid${c('brinc')}.</li></ul>`,
  reports: `<p>Automatic Bills Receivable Transactions Batch Report (Receivables Balances folder)${c('brbrpt')}.</p>`,
  takeaways: `<ul><li>Drawee + creation receipt method = eligible.</li><li>Signed bills wait for acceptance.</li></ul>`,
}));

FFA.topics['ar-1j-3'] = T(['brrov', 'brrb', 'brrc', 'brcm', 'brappr', 'brpay', 'brrev', 'brst', 'brrisk', 'brunp', 'brrecall', 'bracct', 'brcan', 'brhold', 'brrrpt'], c => ({
  learn: `<ul><li>Standard vs factored (with and without recourse) remittance.</li><li>Statuses and risk elimination.</li><li>Unpaid, recall, cancel, hold and protest, with their entries.</li></ul>`,
  usecases: `<ul><li>Vision India discounts bills with recourse to fund working capital.</li></ul>`,
  concept: `<p><b>Standard</b>: the bank collects at maturity; you carry default risk. <b>Factored with recourse</b>: cash advance, you carry the risk as short-term debt. <b>Factored without recourse</b>: the bank takes the risk and the bill closes on remittance${c('brrov')}.</p>
    <p>Statuses: Pending Acceptance, Pending Remittance, Remitted, Factored, Matured Pending Risk Elimination, Unpaid, Protested, Canceled, Closed${c('brst')}.</p>`,
  process: `<ol><li>Create the remittance batch: currency and bank select Pending Remittance bills (and Unpaid with Include Unpaid Status), earliest maturity first${c('brrb')}.</li>
    <li>Approve: status becomes Standard Remitted or Factored Remitted${c('brappr')}.</li>
    <li>Run Close Matured Bills Receivable: creates and applies receipts for standard remittances at maturity (or remittance date + collection days if later); for factoring with recourse, moves the receipt from short-term debt to the bill after maturity + risk elimination days${c('brcm')}.</li>
    <li>Clear receipts Directly, by Automatic Clearing, or By Matching in Cash Management${c('brrc')}.</li></ol>`,
  accounting: `<table><tr><th>Event</th><th>Entry${c('bracct')}</th></tr>
    <tr><td>Standard remittance</td><td>DR Remitted Bills Receivable, CR Bills Receivable</td></tr>
    <tr><td>Receipt at maturity</td><td>DR Remittance (Cash if clearance Direct), CR Remitted Bills Receivable</td></tr>
    <tr><td>Factor with recourse</td><td>Bill: DR Factored Bills Receivable, CR Bills Receivable. Receipt: DR Remittance or Cash, CR Short Term Debt</td></tr>
    <tr><td>Eliminate risk</td><td>DR Short Term Debt, CR Factored Bills Receivable</td></tr>
    <tr><td>Factor without recourse</td><td>DR Remittance or Cash, CR Bills Receivable</td></tr>
    <tr><td>Mark unpaid (Pending Remittance)</td><td>DR Unpaid Bills Receivable, CR Bills Receivable${c('brunp')}</td></tr>
    <tr><td>Restate an unpaid bill</td><td>DR Bills Receivable, CR Unpaid Bills Receivable${c('brunp')}</td></tr></table>`,
  config: `<table><tr><th>Setting</th><th>Effect</th></tr>
    <tr><td>Remittance receipt class and method</td><td>Class sets the remittance process; method sets accounting, collection, clearing and risk elimination days${c('brrov')}${c('brrc')}</td></tr>
    <tr><td>Minimum / Maximum Remittance Total</td><td>Batch is created only within these totals${c('brrrpt')}</td></tr></table>`,
  example: `<p>Vision India factors a INR 5,00,000 bill with recourse, maturity 30 June, 10 risk elimination days. Approval creates the receipt against short-term debt; Close Matured Bills Receivable on or after 10 July applies it to the bill and eliminates risk${c('brrisk')}${c('brcm')}.</p>`,
  gotchas: `<ul><li>Once in a remittance batch, a bill can't take payments or join another batch; deselect it if the drawee pays before approval${c('brrb')}${c('brpay')}.</li>
    <li>Receipts applied to short-term debt can't be reversed; recall the bill instead. Reversal before maturity → Pending Remittance; after → Unpaid${c('brrev')}${c('brrecall')}.</li>
    <li>Eliminate Risk and Reestablish Risk actions handle early payment or renewed doubt${c('brrisk')}.</li>
    <li>Cancel returns the debt to the original transactions; no accounting if Pending Acceptance${c('brcan')}.</li>
    <li>Hold (Pending Remittance or Unpaid) excludes from remittance; Protest (Unpaid only) has no accounting${c('brhold')}.</li></ul>`,
  reports: `<p>Bills Receivable Remittance Batch Management Report, from Create Bills Receivable Remittance Batch${c('brrrpt')}.</p>`,
  takeaways: `<ul><li>Recourse = short-term debt until risk elimination.</li><li>Close Matured Bills Receivable drives receipts.</li><li>Recall, don't reverse, factored-with-recourse receipts.</li></ul>`,
}));
})();
