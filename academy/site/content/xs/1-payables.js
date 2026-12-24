// Scenarios section 1: Payables (xs-1-1 … xs-1-5).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const P = t => S('fappp', t);
const SRC = {
  act: P('Payment Actions, Types, and Statuses'),
  ptype: P('Considerations for Payment Types'),
  zero: P('How You Can Apply Credits Up to Zero Amount Payments'),
  cmr: P('Payables Credit Memo Matching Report'),
  status: P('How Payment Statuses Change'),
  void: P('What happens if I void a payment?'),
  voidb: P('Void Payment or Payment File'),
  nocan: P("Why can't I cancel an invoice?"),
  can: P('What happens if I cancel an invoice?'),
  man: P('How You Manually Reconcile a Bank Statement'),
  dup: P('How can I find duplicate invoices without considering the invoice number as the only check?'),
  pre: P('Prepayments'),
  prepo: P('Can I match a prepayment to a purchase order?'),
};
const L = (h, t) => `<a href="#t--${h}">${t}</a>`;

FFA.topics['xs-1-1'] = T(['act', 'status', 'void', 'nocan', 'can', 'man'], c => ({
  learn: `<ul><li>Why a paid, reconciled invoice can't be cancelled in one step.</li><li>The order: reconciliation, payment, invoice, accounting.</li><li>What each step books.</li></ul>`,
  usecases: `<ul><li>Vision US paid a supplier invoice by check, the check cleared and was reconciled, and then the invoice turned out to be invalid. The supplier will return the money.</li></ul>`,
  concept: `<p>Three blocks sit in the way, one per module:</p>
    <ol><li><b>Payables won't cancel a paid invoice</b>, fully or partly paid${c('nocan')}.</li>
    <li><b>The payment can't be voided while it's Cleared.</b> Void is allowed only for Negotiable, Issued or Stop initiated payments${c('act')}. A payment is Cleared when it's reconciled to a bank statement in Cash Management${c('status')}.</li>
    <li>So the reconciliation comes off first, then the payment, then the invoice.</li></ol>`,
  process: `<ol><li><b>Cash Management:</b> reverse the reconciliation of the bank statement line and the payment, so the payment is no longer Cleared: Manual Reconciliation › Reconciled tab › Unreconcile. The payment returns from Cleared to Negotiable, Reconciled No. ✓ Checked in a test instance (Dec 2026); the 26D guides don't describe this action.</li>
    <li><b>Payables:</b> Manage Payments, void the payment. When voiding, choose <b>Cancel invoices</b> (or hold them, or leave them available for payment)${c('void')}.</li>
    <li><b>Payables:</b> if you didn't cancel during the void, cancel the invoice now. It is unpaid again, so the paid block no longer applies${c('nocan')}.</li>
    <li><b>Accounting:</b> run Create Accounting for Payables (see ${L('sla--sla-1c-1', 'SLA 1C.1')}) and check the reversals in GL.</li>
    <li><b>Cash Management:</b> when the supplier's refund reaches the bank, reconcile that statement line (see ${L('cm--cm-1d-2', 'CM 1D.2')})${c('man')}.</li></ol>`,
  accounting: `<table><tr><th>Step</th><th>Effect</th></tr>
    <tr><td>Void payment</td><td>Payment accounting and the invoice's payment records are reversed automatically; realized gain or loss, interest invoices and withholding are reversed where they apply${c('void')}</td></tr>
    <tr><td>Cancel invoice</td><td>Invoice and installment amounts become zero, distributions are reversed and PO matches are reversed${c('can')}</td></tr></table>`,
  flow: [['CM', 'Unreconcile'], ['AP', 'Void payment'], ['AP', 'Cancel invoice'], ['SLA', 'Create Accounting'], ['GL', 'Check reversals'], ['CM', 'Reconcile refund']],
  example: `<p>Vision US invoice 7781 for USD 4,000 was paid by check 50213, which cleared and was reconciled on 10-Feb. On 20-Feb the invoice is found to be a duplicate of a service already billed. Cash Management removes the reconciliation, Payables voids check 50213 with Cancel invoices selected, and Create Accounting reverses both the payment and the invoice entries. The supplier's refund is reconciled when it appears on the statement.</p>`,
  gotchas: `<ul><li>Also blocked from cancel: invoices on hold, selected for payment, corrected by a credit or debit memo, or with a prepayment applied${c('nocan')}.</li>
    <li>If the supplier will offset the money against a future invoice instead of refunding it, a credit memo route may suit better than a void (see ${L('xs--xs-1-4', 'scenario 1.4')}).</li>
    <li>⚠ Unverified — field knowledge: if the bank never returns the funds, voiding a cleared check misstates cash; agree the money flow before voiding.</li></ul>`,
  reports: `<p>Payables to Ledger Reconciliation and Cash to General Ledger Reconciliation reports after the period's accounting (see ${L('ap--ap-1h-1', 'AP close')}, ${L('cm--cm-1g-1', 'CM reports')}).</p>`,
  security: `<p>Needs Cash Management reconciliation and Payables payment privileges, often held by different people.</p>`,
  takeaways: `<ul><li>Order: unreconcile → void (with cancel) → account.</li><li>Void works only on payments that aren't Cleared.</li><li>A paid invoice can't be cancelled until its payment is voided.</li></ul>`,
}));

FFA.topics['xs-1-2'] = T(['act', 'void', 'voidb'], c => ({
  learn: `<ul><li>What a void books and where it is dated.</li><li>Reissuing after a void.</li></ul>`,
  usecases: `<ul><li>Vision India issued a payment in March (year-end). In May the supplier reports the check lost. March is closed.</li></ul>`,
  concept: `<p>A void reverses the payment's accounting${c('void')}. The void carries its own <b>Void Accounting Date</b>; by default the budget date for the void equals it${c('voidb')}.</p>
    <p>⚠ Unverified — field knowledge: the reversal lands in the period of the void accounting date, which must be an open Payables period; the original payment's closed period isn't reopened.</p>`,
  process: `<ol><li>Confirm the payment status allows void: Negotiable, Issued or Stop initiated${c('act')}.</li>
    <li>Manage Payments: void, enter the Void Accounting Date, and choose what happens to the invoices (cancel, hold or leave available)${c('void')}${c('voidb')}.</li>
    <li>Leave the invoice available and pay it again, or for a Quick payment use Reissue, which voids and issues in one step${c('act')}${c('voidb')}.</li>
    <li>Run Create Accounting. ⚠ Unverified — field knowledge: the reversal is dated by the void accounting date, which must be in an open Payables period.</li></ol>`,
  accounting: `<p>March: Dr Liability / Cr Cash (original). May: Cr Liability / Dr Cash (void reversal), then the new payment repeats the original entry in May${c('void')}.</p>`,
  flow: [['Original payment', 'Closed period'], ['Void', 'Open-period date'], ['Invoice', 'Left available'], ['New payment', 'Open period'], ['Account', 'Create Accounting']],
  example: `<p>Vision India's March check for INR 85,000 is lost. In May the specialist records a stop, the bank confirms it, and the check is voided with a May void accounting date, leaving the invoice available. A new payment is issued in May. March's results are unchanged; May shows the void and the new payment.</p>`,
  gotchas: `<ul><li>A payment for an applied prepayment can't be voided until the prepayment is unapplied${c('act')}.</li>
    <li>Reissue isn't available for bills payable or electronic payment methods${c('act')}.</li>
    <li>With budgetary control, the void reverses funds using its budget date; you can change that date${c('voidb')}.</li></ul>`,
  reports: `<p>Check the void on Manage Payments and the reversal journal in SLA (see ${L('sla--sla-1c-1', 'SLA 1C.1')}).</p>`,
  security: `<p>Payables payment privileges.</p>`,
  takeaways: `<ul><li>The void has its own accounting date.</li><li>The reversal is dated by the void, not the original payment (open-period rule: ⚠ Unverified — field knowledge).</li><li>Reissue only for Quick payments.</li></ul>`,
}));

FFA.topics['xs-1-3'] = T(['nocan', 'can', 'zero', 'cmr'], c => ({
  learn: `<ul><li>Why partial payment blocks cancel.</li><li>Closing the invoice with a credit memo.</li></ul>`,
  usecases: `<ul><li>Vision US paid USD 3,000 of a USD 10,000 invoice, then the supplier agreed the rest isn't owed.</li></ul>`,
  concept: `<p>A partially paid invoice can't be cancelled${c('nocan')}. Oracle's route: create a credit memo and reconcile it with the invoice so the invoice becomes fully paid${c('nocan')}.</p>`,
  process: `<ol><li>Create a credit memo for the unpaid amount (USD 7,000) for the same supplier and site (see ${L('ap--ap-1c-1', 'AP 1C.1')}).</li>
    <li>Validate it.</li>
    <li>Reconcile the credit memo with the invoice so it becomes fully paid${c('nocan')}. Select both in one payment process request: it builds one 0 payment for the two. ⚠ Seen in a test instance (Dec 2026), not in Oracle's guide: the disbursement bank account must allow zero amount payments, or the 0 payment is rejected and neither document is paid.</li>
    <li>If the credit were larger than the remaining balance, enable <b>Apply credits up to zero amount payment</b>: the run applies credit up to the invoice amount, makes a 0 payment and leaves the rest of the credit open${c('zero')}.</li>
    <li>Run Create Accounting.</li></ol>`,
  accounting: `<p>Credit memo: Dr Liability / Cr Expense for 7,000. Invoice liability left: 10,000 − 3,000 − 7,000 = 0.</p>`,
  flow: [['Invoice', 'Partly paid'], ['Credit memo', 'Unpaid amount'], ['Net', 'Invoice fully paid'], ['Account', 'Create Accounting']],
  example: `<p>Vision US enters credit memo CM-7781 for USD 7,000. After netting, the invoice shows fully paid and the expense is reduced by 7,000.</p>`,
  gotchas: `<ul><li>Cancel, where allowed, zeroes the invoice and reverses distributions and PO matches${c('can')}. A credit memo keeps both documents for audit.</li>
    <li>An invoice already corrected by a credit or debit memo can't be cancelled either${c('nocan')}.</li>
    <li>Request ends with Failed payment validation? Check the rejected payment for "The disbursement bank account doesn't allow payments of amount zero". The invoice and credit memo stay unpaid.</li>
    <li>Without that option, a credit larger than the invoice keeps both out of the payment run${c('zero')}.</li></ul>`,
  reports: `<p>Payables Credit Memo Matching Report: credit and debit memo lines and the invoices they were matched to${c('cmr')}.</p>`,
  security: `<p>Payables invoice privileges.</p>`,
  takeaways: `<ul><li>Partly paid: no cancel.</li><li>Credit memo for the rest, then net.</li></ul>`,
}));

FFA.topics['xs-1-4'] = T(['ptype', 'act', 'nocan', 'man', 'dup'], c => ({
  learn: `<ul><li>Recovering a duplicate payment: offset or refund.</li><li>Recording the supplier's refund and reconciling it.</li></ul>`,
  usecases: `<ul><li>Vision US paid the same USD 2,500 invoice twice under two invoice numbers. Both payments cleared.</li></ul>`,
  concept: `<p>Both invoices are paid, so neither can be cancelled${c('nocan')}. Enter a <b>credit memo</b> for the duplicate amount. Then either let it offset the supplier's next invoice, or, if the supplier sends the money back, record a <b>Refund</b>: a payment for a negative amount that closes an outstanding credit balance${c('ptype')}.</p>`,
  process: `<ol><li>Enter a credit memo for USD 2,500 against the supplier and site.</li>
    <li><b>Offset option:</b> leave the credit memo open; it reduces the next payment to that supplier.</li>
    <li><b>Refund option:</b> when the supplier's money arrives, record a Refund payment for the credit memo${c('ptype')}.</li>
    <li>Cash Management: reconcile the bank statement receipt line with the refund (see ${L('cm--cm-1d-2', 'CM 1D.2')})${c('man')}.</li>
    <li>Run Create Accounting.</li></ol>`,
  accounting: `<table><tr><th>Step</th><th>Debit</th><th>Credit</th></tr>
    <tr><td>Credit memo</td><td>Liability</td><td>Expense</td></tr>
    <tr><td>Refund</td><td>Cash (or cash clearing)</td><td>Liability</td></tr></table>
    <p>⚠ Unverified — field knowledge: the entries shown follow the standard Payables pattern; accounts come from your SLA rules.</p>`,
  flow: [['Duplicate found', 'Both paid'], ['Credit memo', 'Duplicate amount'], ['Offset or refund', 'Supplier choice'], ['CM', 'Reconcile refund'], ['Account', 'SLA']],
  example: `<p>The supplier agrees to refund. Vision US enters a USD 2,500 credit memo, records a Refund against it when the wire arrives, and reconciles the receipt line to the refund.</p>`,
  gotchas: `<ul><li>A refund can be voided or stopped like other payment types${c('act')}.</li>
    <li>To prevent a repeat, enable the duplicate invoice check that compares supplier, invoice type, amount, currency and date, not only the invoice number (lookup type ADD_DUPLICATE_INV_CHECK, code DUPLICATE_INVOICE_CHECK)${c('dup')}.</li></ul>`,
  reports: `<p>Supplier balance and unapplied credit reports to follow up open credit memos.</p>`,
  security: `<p>Payables invoice and payment privileges; Cash Management reconciliation.</p>`,
  takeaways: `<ul><li>Paid twice: credit memo, not cancel.</li><li>Refund = negative payment closing a credit.</li><li>Reconcile the refund in CM.</li></ul>`,
}));

FFA.topics['xs-1-5'] = T(['pre', 'prepo', 'act', 'nocan'], c => ({
  learn: `<ul><li>The full advance cycle with a return.</li><li>What blocks voids and cancels while a prepayment is applied.</li></ul>`,
  usecases: `<ul><li>Vision Gulf pays a supplier an AED 20,000 advance against a PO. The AED 50,000 invoice arrives, the prepayment is applied, then AED 5,000 of goods are returned.</li></ul>`,
  concept: `<p>The prepayment must be paid in full before it can be applied${c('pre')}. A PO-matched prepayment can only be applied to an invoice with at least one line matched to the same PO${c('prepo')}. Returns after the invoice need a credit: the supplier's credit memo, or your own debit memo if they send none (see ${L('ap--ap-1c-1', 'AP 1C.1')}).</p>`,
  process: `<ol><li>Create the prepayment (invoice type Prepayment) and pay it in full; it can't be applied until fully paid${c('pre')}.</li>
    <li>When the invoice arrives, apply the prepayment (inclusive or exclusive, as the supplier billed)${c('pre')}.</li>
    <li>Pay the balance due.</li>
    <li>For the return, enter a debit memo (or the supplier's credit memo) for AED 5,000 against the same PO.</li>
    <li>Run Create Accounting.</li></ol>`,
  accounting: `<p>Prepayment payment: prepaid asset up, cash down. Application: liability reduced by AED 20,000 against the prepaid asset${c('pre')}. Debit memo: liability down by AED 5,000. ⚠ Unverified — field knowledge: account names depend on your SLA rules.</p>`,
  flow: [['Prepayment', 'Pay in full'], ['Invoice', 'Matched to PO'], ['Apply', 'Same PO'], ['Pay balance', ''], ['Return', 'Debit or credit memo']],
  example: `<p>Vision Gulf: prepayment AED 20,000 paid. Invoice AED 50,000 with the prepayment applied exclusive leaves AED 30,000, which is paid. The return produces a AED 5,000 debit memo that offsets the supplier's next invoice.</p>`,
  gotchas: `<ul><li>You can't cancel an invoice that has a prepayment applied; unapply first${c('nocan')}.</li>
    <li>You can't void or stop the payment of an applied prepayment; unapply it, then void${c('act')}.</li></ul>`,
  reports: `<p>Prepayment Remittance Notice lists prepayments applied to invoices${c('pre')}.</p>`,
  security: `<p>Payables invoice and payment privileges.</p>`,
  takeaways: `<ul><li>Pay the prepayment in full, then apply.</li><li>Unapply before cancel or void.</li><li>Returns: debit or credit memo.</li></ul>`,
}));
})();
