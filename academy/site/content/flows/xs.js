// Flow lab: cross-module. Cancel an invoice that is already paid and reconciled (interactive version of scenario xs-1-1).
(function () {
const S = FFA.S, P = t => S('fappp', t), I = t => S('faipp', t), O = t => S('faofc', t);
const SRC = { act: P('Payment Actions, Types, and Statuses'), status: P('How Payment Statuses Change'), void: P('What happens if I void a payment?'),
  nocan: P("Why can't I cancel an invoice?"), can: P('What happens if I cancel an invoice?'), man: P('How You Manually Reconcile a Bank Statement'),
  ev: P('How Invoices and Payments Are Accounted'), opt: I('Guidelines for Payment Accounting Options'), mark: O('Automatic Reconciliation') };
(FFA.flows = FFA.flows || []).push(FFA.topic(SRC, Object.keys(SRC), c => ({
  id: 'xs-cancel-paid-reconciled', module: 'xs', title: 'Cross-module: cancel an invoice that is paid and reconciled (Payables, Cash Management, SLA)',
  intro: `Vision India paid a ₹50,000 supplier invoice, the payment cleared, and Cash Management reconciled it. Now the invoice turns out to be a duplicate. Try to cancel it and follow what Oracle makes you do, in order. The business unit accounts payments at issue and clearing ${c('opt')}.`,
  topics: ['xs-1-1', 'xs-1-4', 'ap-1f-10', 'cm-1d-2'],
  start: 'inv',
  steps: {
    inv: { title: 'Invoice validated and accounted', did: 'The ₹50,000 invoice was validated and accounted.', entries: [['Expense', 50000, 0], ['Liability', 0, 50000]],
      note: `Standard invoice entry ${c('ev')}.`, choices: [['Pay it', 'pay']] },
    pay: { title: 'Payment issued', did: 'The payment was created and accounted.', entries: [['Liability', 50000, 0], ['Cash Clearing', 0, 50000]],
      note: `At issue: Liability debited, Cash Clearing credited ${c('opt')}.`, choices: [['Bank statement arrives: reconcile it', 'rec']] },
    rec: { title: 'Payment reconciled in Cash Management', did: 'The statement line was reconciled to the payment.', entries: [['Cash Clearing', 50000, 0], ['Cash', 0, 50000]],
      note: `At clearing: Cash Clearing debited, Cash credited ${c('opt')}. Reconciling makes the payment status Cleared ${c('status')}.`,
      choices: [['The invoice is a duplicate: cancel it', 'try1']] },
    try1: { title: 'Cancel Invoice is refused', did: 'Try Cancel Invoice in Payables.', entries: [],
      note: `A fully or partially paid invoice can't be canceled ${c('nocan')}. The payment has to go first.`, choices: [['Void the payment instead', 'try2'], ['The supplier will offset it against the next invoice instead', 'cm']] },
    try2: { title: 'Void is refused too', did: 'Try Void on the payment.', entries: [],
      note: `Void is allowed only for payments that are Negotiable, Issued or Stop initiated ${c('act')}. This one is Cleared because it's reconciled ${c('status')}. The reconciliation has to go first. If someone used <b>Mark Reviewed</b> on the statement, that also guards against reversing the reconciliation ${c('mark')}.`,
      choices: [['Unreconcile in Cash Management', 'unrec']] },
    unrec: { title: 'Unreconcile the payment', did: 'In Cash Management, reverse the reconciliation of the statement line and the payment; then run Create Accounting.', tag: 'derived',
      entries: [['Cash', 50000, 0], ['Cash Clearing', 0, 50000]],
      note: `Payables has a Payment Uncleared accounting event ${c('ev')}, which reverses the clearing entry. The 26D guides don't describe the exact unreconcile action or the date it uses.`,
      choices: [['Void the payment, choosing Cancel invoices', 'void']] },
    void: { title: 'Void the payment and cancel the invoice', did: 'Void the payment; in the void, select Cancel invoices. Run Create Accounting.',
      entries: [['Cash Clearing', 50000, 0], ['Liability', 0, 50000], ['Liability', 50000, 0], ['Expense', 0, 50000]],
      note: `Voiding reverses the payment accounting ${c('void')}, and choosing Cancel invoices cancels the invoice in the same action ${c('void')}. Canceling zeroes the invoice and reverses its distributions ${c('can')}. Every account is back to zero.`,
      choices: [['The supplier refunds ₹50,000: what about the bank?', 'refund']] },
    refund: { title: 'Reconcile the refund', did: 'When the refund reaches the bank, reconcile that statement line.', entries: [],
      note: `Reconcile the refund line to its transaction, manually if needed ${c('man')}. Agree with the supplier how the money comes back before you void; a void doesn't move cash at the bank.`, end: true },
    cm: { title: 'Credit memo route instead', did: 'Leave the payment alone. Enter a ₹50,000 credit memo for the supplier and apply it to their next invoice.', tag: 'derived',
      entries: [['Liability', 50000, 0], ['Expense', 0, 50000]],
      note: `No unreconcile and no void. The original invoice stays paid, and the credit memo offsets the next one. If you apply the credit memo to the duplicate invoice itself, that invoice can no longer be canceled afterwards ${c('nocan')}.`, end: true },
  },
})));
})();
