// Flow lab: Expenses. Cash advance and corporate card accounting from 26D fawde; amounts are a Vision India example (INR).
(function () {
const S = FFA.S, W = t => S('fawde', t);
const SRC = { ca: W('How Accounting Entries for Cash Advances Are Distributed'), card: W('How Accounting Entries for Corporate Card Transactions Are Distributed') };
(FFA.flows = FFA.flows || []).push(FFA.topic(SRC, Object.keys(SRC), c => ({
  id: 'ex-advance-and-card', module: 'ex', title: 'Expenses: cash advance, expense report, and corporate card payment options',
  intro: `A Vision India employee travels to a client. Choose how the trip is funded and see what reaches Payables and the ledger. Expense reports and advances go to Payables as payment requests ${c('ca')}.`,
  topics: ['ex-1a-3', 'ex-1b-1', 'ex-1b-2', 'ex-1c-2'],
  start: 'pick',
  steps: {
    pick: { title: 'Plan the trip', did: 'Decide how the employee pays for the trip.', entries: [],
      note: `Nothing is accounted until a cash advance or expense report reaches Payables ${c('ca')}.`,
      choices: [['Take a ₹5,000 cash advance; spend ₹7,000 out of pocket', 'ca'], ['Use the corporate card (₹6,500) plus ₹5,000 cash: Individual Pay', 'ind'], ['Same trip, card on Both Pay', 'both']] },
    ca: { title: 'Cash advance approved and paid', did: 'The advance is approved and audited, then sent to Payables as a payment request and paid.',
      entries: [['Cash Advance Clearing', 5000, 0], ['Employee Liability', 0, 5000], ['Employee Liability', 5000, 0], ['Cash', 0, 5000]],
      note: `The amount to reclaim sits in Cash Advance Clearing ${c('ca')}. That account is the natural account from <b>Cash Advance Clearing</b> on Manage Expenses System Options, overlaid on the employee's default expense account, set per business unit ${c('ca')}.`,
      choices: [['Submit a ₹7,000 expense report and apply the advance', 'er']] },
    er: { title: 'Expense report applies the advance', did: 'The approved report is processed in Payables with the advance applied.',
      entries: [['Expense', 7000, 0], ['Employee Liability', 5000, 0], ['Cash Advance Clearing', 0, 5000], ['Employee Liability', 0, 7000]],
      note: `Applying the advance reverses it out of the clearing account. The employee is owed only the difference ${c('ca')}.`,
      choices: [['Pay the employee the ₹2,000 balance', 'erpay']] },
    erpay: { title: 'Reimburse ₹2,000', did: 'Payables pays the employee.', entries: [['Employee Liability', 2000, 0], ['Cash', 0, 2000]],
      note: `Liability and Cash Advance Clearing are both back to zero ${c('ca')}.`, end: true },
    ind: { title: 'Expense report, Individual Pay', did: 'The employee submits ₹11,500: ₹5,000 cash spend and ₹6,500 card spend.',
      entries: [['Cash and other expenses', 5000, 0], ['Corporate card business expenses', 6500, 0], ['Employee Liability', 0, 11500]],
      note: `With Individual Pay, one payment request reimburses the employee for everything; the employee pays the card issuer ${c('card')}.`,
      choices: [['Pay the employee ₹11,500', 'indpay']] },
    indpay: { title: 'Reimburse ₹11,500', did: 'Payables pays the employee.', entries: [['Employee Liability', 11500, 0], ['Cash', 0, 11500]], note: `Single payment to the employee ${c('card')}.`, end: true },
    both: { title: 'Expense report, Both Pay', did: 'The same report is processed; Both Pay creates two payment requests.', tag: 'derived',
      entries: [['Cash and other expenses', 5000, 0], ['Due to employee', 0, 5000], ['Corporate card business expenses', 6500, 0], ['Expenses clearing', 0, 6500], ['Expenses clearing', 6500, 0], ['Due to card issuer', 0, 6500]],
      note: `Both Pay creates one payment request for the employee's out-of-pocket spend and one for the card issuer. Card spend passes through the expenses clearing account ${c('card')}. Oracle's 26D table for this case is laid out ambiguously, so the clearing lines are shown as we read them.`,
      choices: [['Pay both requests', 'bothpay']] },
    bothpay: { title: 'Pay the employee and the card issuer', did: 'Payables pays ₹5,000 to the employee and ₹6,500 to the card issuer.',
      entries: [['Due to employee', 5000, 0], ['Due to card issuer', 6500, 0], ['Cash', 0, 11500]], note: `Two payments, one per payment request ${c('card')}.`, end: true },
  },
})));
})();
