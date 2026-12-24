// Scenarios section 2: Receivables and cash (xs-2-1 … xs-2-4).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('faofc', t), P = t => S('fappp', t);
const SRC = {
  revdiff: U("What's the difference between reversing a receipt, unapplying a receipt, and deleting a receipt?"),
  rev: U('Considerations for Reversing Receipts'),
  revno: U("Why can't I reverse a receipt?"),
  dmr: U('Debit Memo Reversals'),
  revrpt: U('Overview of the Reversed Receipts Report'),
  apply: U('Guidelines for Applying Receipts and On-Account Credit Memos'),
  ref: U('How You Issue Manual Refunds'),
  types: P('Invoice Types'),
  man: P('How You Manually Reconcile a Bank Statement'),
  nsr: S('ocuar', 'Netting Settlement Report'),
  nsl: S('ocuar', 'Netting Settlement Letter'),
  nrl: S('ocuar', 'Netting Reversal Letter'),
  void: P('What happens if I void a payment?'),
  reval: S('faugl', 'Revaluation Process'),
  pgl: U('Overview of the Projected Gains and Losses Report'),
};
const L = (h, t) => `<a href="#t--${h}">${t}</a>`;

FFA.topics['xs-2-1'] = T(['revdiff', 'rev', 'revno', 'dmr', 'revrpt', 'man'], c => ({
  learn: `<ul><li>Why the reconciliation must come off before the receipt is reversed.</li><li>Standard reversal vs debit memo reversal.</li><li>Handling the bank's returned-item line.</li></ul>`,
  usecases: `<ul><li>Vision India deposited a customer cheque for INR 2,00,000, it was reconciled, and then the bank returned it unpaid.</li></ul>`,
  concept: `<p>Reverse a receipt when no money was actually received; reversal reopens the items it closed and reverses the GL entries${c('revdiff')}. A receipt that is <b>reconciled in Cash Management can't be reversed</b>${c('revno')}, so Cash Management acts first.</p>`,
  process: `<ol><li><b>Cash Management:</b> remove the reconciliation between the original deposit line and the receipt: Manual Reconciliation › Reconciled tab › Unreconcile, which unmatches the whole group with no confirmation prompt. ✓ Checked in a test instance (Dec 2026) on a statement line and an external transaction, not yet on a receipt; the 26D guides don't describe this action.</li>
    <li><b>Receivables:</b> reverse the receipt, choosing a reversal category and a user-defined reason that records why (here, insufficient funds)${c('rev')}. Oracle names the Reverse Payment category for receipts with incorrect data entry${c('rev')}; The categories offered depend on your setup; one test instance offered Credit card chargeback reversal, Nonsufficient funds, Reverse payment and Stop payment, and a standard reversal with Nonsufficient funds worked. ✓ Checked in a test instance (Dec 2026). Use a debit memo reversal instead if the receipt has a posted chargeback or other blocking activity${c('rev')}${c('dmr')}.</li>
    <li>The invoices it paid reopen and return to collections${c('rev')}.</li>
    <li><b>Cash Management:</b> reconcile the bank's returned-item line to the reversal (see ${L('cm--cm-1d-2', 'CM 1D.2')})${c('man')}.</li>
    <li>Run Create Accounting for Receivables.</li></ol>`,
  accounting: `<p>Standard reversal reverses the receipt's accounting and reopens the receivable${c('revdiff')}. Debit memo reversal: Dr Receivable (debit memo transaction type), Cr Cash; the applications stay and one new debit memo carries the amount${c('dmr')}.</p>`,
  flow: [['Bank', 'Returns cheque'], ['CM', 'Unreconcile deposit'], ['AR', 'Reverse receipt'], ['AR', 'Invoices reopen'], ['CM', 'Reconcile return line']],
  example: `<p>Vision India's cheque for INR 2,00,000 paid invoices 1023 and 1024. After unreconciling, the specialist reverses the receipt with an insufficient-funds reason; both invoices reopen. The bank's return line is reconciled to the reversal.</p>`,
  gotchas: `<ul><li>Debit memo reversal isn't allowed for reconciled, miscellaneous or unidentified receipts${c('revno')}.</li>
    <li>Don't unapply instead of reversing: unapply is for returning or redirecting money that was received${c('revdiff')}.</li></ul>`,
  reports: `<p>Reversed Receipts Report: reversals by date and bank, with totals by bank, customer or reason${c('revrpt')}.</p>`,
  security: `<p>Cash Management reconciliation and Receivables receipt privileges.</p>`,
  takeaways: `<ul><li>Reconciled receipts can't be reversed: unreconcile first.</li><li>Bounced = reverse, not unapply.</li><li>Use a debit memo reversal when activity blocks a standard one.</li></ul>`,
}));

FFA.topics['xs-2-2'] = T(['apply', 'ref', 'types', 'man'], c => ({
  learn: `<ul><li>Holding an overpayment on account.</li><li>The refund path from Receivables to Payables to Payments.</li><li>Reconciling the refund payment.</li></ul>`,
  usecases: `<ul><li>A Vision US customer pays USD 5,200 on a USD 5,000 invoice and asks for the USD 200 back.</li></ul>`,
  concept: `<p>The extra USD 200 stays on the receipt as unapplied or on account until you decide. To refund, first unapply it. You can't refund more than the receipt or its unapplied amount, and only remitted or cleared receipts can be refunded${c('ref')}.</p>
    <p>A non-card refund becomes a <b>payment request</b> in Payables, a payee who isn't a supplier being paid on behalf of Receivables${c('types')}${c('ref')}.</p>`,
  process: `<ol><li><b>Receivables:</b> apply USD 5,000 to the invoice; USD 200 stays unapplied (or is placed on account).</li>
    <li><b>Receivables:</b> unapply the 200 and issue a manual refund with the Payables values; for a bank transfer, enter the customer bank account${c('ref')}.</li>
    <li><b>Payables:</b> the refund request is validated and sent to Payments${c('ref')}.</li>
    <li><b>Payments:</b> the payment is made.</li>
    <li><b>Cash Management:</b> reconcile the outgoing payment on the bank statement (see ${L('cm--cm-1d-1', 'CM 1D.1')})${c('man')}.</li></ol>`,
  accounting: `<p>Receivables: receipt Dr Cash / Cr Receivable 5,000 and Cr Unapplied or On-account 200; refund clears the 200. Payables accounts the payment request and its payment. ⚠ Unverified — field knowledge: exact accounts come from your receivables activities and SLA rules.</p>`,
  flow: [['AR', 'Receipt 5,200'], ['AR', 'Apply 5,000'], ['AR', 'Unapply + refund 200'], ['AP', 'Payment request'], ['Payments', 'Pay'], ['CM', 'Reconcile']],
  example: `<p>Vision US refunds USD 200 by bank transfer. The payment request appears in Payables, is paid in the next payment run and reconciled when the bank statement shows it.</p>`,
  gotchas: `<ul><li>An on-account credit memo can also fund a refund, but only in the same currency as the transaction${c('apply')}${c('ref')}.</li>
    <li>Card receipts are refunded through Payments directly to the same card, not through Payables${c('ref')}.</li></ul>`,
  reports: `<p>Unapplied Receipts Register to find overpayments waiting for action.</p>`,
  security: `<p>Receivables refund privileges; Payables and Payments for the disbursement.</p>`,
  takeaways: `<ul><li>Unapply before refund.</li><li>Non-card refunds flow AR → AP payment request → Payments.</li><li>Reconcile the disbursement in CM.</li></ul>`,
}));

FFA.topics['xs-2-3'] = T(['nsr', 'nsl', 'nrl'], c => ({
  learn: `<ul><li>Offsetting what you owe a party against what it owes you.</li><li>The documents Oracle produces for each settlement.</li></ul>`,
  usecases: `<ul><li>Vision Gulf both buys from and sells to the same trading partner and agrees to settle only the net amount.</li></ul>`,
  concept: `<p>Netting offsets Payables invoices against Receivables transactions of the same party under a <b>netting agreement</b>. A <b>netting settlement</b> lists what is netted; the netting manager submits it or creates it without review${c('nsr')}. Each settlement records which Payables invoices and Receivables transactions were netted and by how much${c('nsr')}${c('nsl')}.</p>`,
  process: `<ol><li>Set up a netting agreement for the party (⚠ Unverified — field knowledge: agreement setup isn't covered in the 26D Payables or Receivables guides).</li>
    <li>Enable <b>Generate Netting Letter</b> on the agreement if both sides need a letter for each settlement${c('nsl')}.</li>
    <li>The netting manager creates the settlement and submits it, or creates it without review${c('nsr')}.</li>
    <li>Review the Netting Settlement Report that runs automatically, and send the letter${c('nsr')}${c('nsl')}.</li>
    <li>If a settlement must be undone, a Netting Reversal Letter details the reversed transactions${c('nrl')}.</li></ol>`,
  accounting: `<p>The settlement records the netted amount for each Payables invoice and Receivables transaction${c('nsr')}${c('nsl')}. The netted amount pays the Payables invoice (payment type Netting, Dr Liability / Cr Cash on the netting bank account) and the same amount is applied to the Receivables invoice by a receipt on the netting bank account. ✓ Checked in a test instance (Dec 2026); the Receivables journal wasn't viewed.</p>`,
  flow: [['Agreement', 'Party, options'], ['Settlement', 'Select AP + AR'], ['Submit', 'Netting manager'], ['Reports', 'Report + letter'], ['Reverse', 'If needed']],
  example: `<p>Vision Gulf owes the partner AED 40,000 and is owed AED 55,000. The settlement nets AED 40,000 on each side; the partner pays the AED 15,000 balance through Receivables. The letter lists every invoice and transaction with its netted amount.</p>`,
  gotchas: `<ul><li>The report shows the agreement and settlement options as they were at settlement time${c('nsr')}.</li>
    <li>Netting payments can't be escheated (see ${L('ap--ap-1f-10', 'AP 1F.10')}).</li></ul>`,
  reports: `<p>Netting Settlement Report and Listing, Netting Settlement Letter, Netting Reversal Letter${c('nsr')}${c('nsl')}${c('nrl')}.</p>`,
  security: `<p>Netting manager role${c('nsr')}.</p>`,
  takeaways: `<ul><li>Agreement → settlement → submit.</li><li>Reports and letters record every netted amount.</li></ul>`,
}));

FFA.topics['xs-2-4'] = T(['apply', 'void', 'reval', 'pgl'], c => ({
  learn: `<ul><li>Realized vs unrealized foreign exchange.</li><li>Where each is booked and when it reverses.</li></ul>`,
  usecases: `<ul><li>Vision India bills a US customer USD 10,000 in February; the customer pays in April. March is a period end in between.</li></ul>`,
  concept: `<ul><li><b>Realized</b>: when a foreign currency receipt application posts and the rate has changed, Receivables records a realized gain or loss${c('apply')}. Payables does the same at payment; a void reverses it${c('void')}.</li>
    <li><b>Unrealized</b>: at period end, GL revaluation adjusts foreign currency balances to the revaluation date's rate, offsetting an unrealized gain or loss account${c('reval')}.</li></ul>`,
  process: `<ol><li>February: invoice USD 10,000 at the invoice rate.</li>
    <li>March end: review exposure with the Projected Gains and Losses Report (open foreign currency items at a chosen rate)${c('pgl')}.</li>
    <li>March end: run GL revaluation for the receivables account (see ${L('gl--gl-1c-5', 'GL 1C.5')})${c('reval')}.</li>
    <li>April 1: the balance sheet revaluation reverses (AutoReverse can do this)${c('reval')}.</li>
    <li>April: apply the receipt; Receivables books the realized gain or loss against the invoice rate${c('apply')}.</li></ol>`,
  accounting: `<p>Revaluation debits go to unrealized gain, credits to unrealized loss (netted if one account is used for both)${c('reval')}. Balance sheet revaluations reverse next period; PTD income statement revaluations don't${c('reval')}.</p>`,
  flow: [['Invoice', 'Feb rate'], ['Projected report', 'Exposure'], ['Revalue', 'Mar rate, unrealized'], ['Reverse', 'Apr 1'], ['Receipt', 'Realized at Apr rate']],
  example: `<p>Rates (INR per USD): Feb 83, Mar 84, Apr 85. March revaluation books INR 10,000 unrealized gain (10,000 × 1), reversed on 1-Apr. The April receipt realizes INR 20,000 gain (10,000 × 2) in Receivables. Total gain over the cycle: INR 20,000, all realized.</p>`,
  gotchas: `<ul><li>Run revaluation before translation or remeasurement${c('reval')}.</li>
    <li>When scheduled, the revaluation period increments on each run${c('reval')}.</li>
    <li>The Projected Gains and Losses Report only reports projected unrealized gains or losses for open foreign currency items at a rate you specify${c('pgl')}.</li></ul>`,
  reports: `<p>Revaluation Execution Report and Projected Gains and Losses Report${c('reval')}${c('pgl')}.</p>`,
  security: `<p>GL revaluation and Receivables privileges.</p>`,
  takeaways: `<ul><li>Realized at settlement in the subledger.</li><li>Unrealized at period end in GL, reversed next period.</li></ul>`,
}));
})();
