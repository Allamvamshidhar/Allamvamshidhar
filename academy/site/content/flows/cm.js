// Flow lab: Cash Management, bank statement line by line. Clearing entries come from the Receivables and Payables
// accounting pages; external transaction journals aren't printed in 26D, so those steps are tagged 'derived'.
(function () {
const S = FFA.S, O = t => S('faofc', t), R = t => S('fairp', t), I = t => S('faipp', t);
const SRC = {
  ext: O('Overview of External Cash Transactions'), auto: O('Automatic Reconciliation'), exc: O('Overview of Reconciliation Exceptions'),
  tcr: R('Overview of Bank Statement Transaction Creation Rules'), xfer: O('How You Transfer Funds Between Bank Accounts'),
  aracc: O('Receivables Accrual Accounting Entries'), apopt: I('Guidelines for Payment Accounting Options'),
};
(FFA.flows = FFA.flows || []).push(FFA.topic(SRC, Object.keys(SRC), c => ({
  id: 'cm-statement-to-gl', module: 'cm', title: 'Cash Management: bank statement lines, reconciliation, bank charges and transfers',
  intro: `Vision India's INR bank statement arrives. Each line is a different case: pick one and follow it from statement to accounting. Remittance and Cash Clearing show only this flow's movement; the opposite balance was created earlier, in the Receivables or Payables flow.`,
  topics: ['cm-1c-1', 'cm-1d-1', 'cm-1d-3', 'cm-1d-5', 'cm-1c-3', 'cm-2d-1', 'cm-1e-1'],
  start: 'stmt',
  steps: {
    stmt: { title: 'Load the bank statement', did: 'Import the bank statement (automatically or from a spreadsheet) and review it in Manage Bank Statements.', entries: [],
      note: `Loading a statement creates no accounting. Accounting happens when the matched transaction clears, or when Cash Management creates an external transaction ${c('ext')}.`,
      choices: [['Line: customer cheque ₹11,800 (remitted earlier in Receivables)', 'arrec'], ['Line: supplier payment ₹50,000 (BU accounts at issue and clearing)', 'appay'],
        ['Line: bank charges ₹250, nothing in Oracle yet', 'chg'], ['Line: customer cheque, but the bank credited only ₹11,750', 'diff'], ["Move ₹1,00,000 to Vision India's other INR account (bank account transfer)", 'xfer']] },
    arrec: { title: 'Autoreconcile the receipt', did: 'Run Autoreconciliation; the matching rule set matches the line to the remitted receipt.',
      entries: [['Cash', 11800, 0], ['Remittance', 0, 11800]],
      note: `Autoreconciliation uses the bank account's rule set of matching and tolerance rules ${c('auto')}. Clearing the remitted receipt debits Cash and credits Remittance ${c('aracc')}. The Remittance balance came from the standard remittance in Receivables.`, end: true },
    appay: { title: 'Reconcile the payment', did: 'Reconcile the statement line to the supplier payment.',
      entries: [['Cash Clearing', 50000, 0], ['Cash', 0, 50000]],
      note: `With <b>At payment issue and clearing</b>, issuing the payment credited Cash Clearing; clearing now debits Cash Clearing and credits Cash ${c('apopt')}.`, end: true },
    chg: { title: 'Autoreconciliation leaves an exception', did: 'Run Autoreconciliation. The ₹250 line has no matching transaction.', entries: [],
      note: `A line with no matching application transaction becomes a reconciliation exception ${c('exc')}.`,
      choices: [['Let a transaction creation rule handle it', 'tcr'], ['Create the external transaction by hand and reconcile it', 'man']] },
    tcr: { title: 'Run Bank Statement Transaction Creation', did: 'A rule on the bank account recognises the bank-charge line and creates an external transaction; then run Create Accounting.', tag: 'derived',
      entries: [['Bank Charges', 250, 0], ['Cash', 0, 250]],
      note: `Transaction creation rules turn first-notice items like fees and interest into accounted transactions. Run them only after autoreconciliation and manual reconciliation, so you don't duplicate items already recorded ${c('tcr')}. The external transaction carries a cash account and an offset account ${c('ext')}.`, end: true },
    man: { title: 'Manual external transaction', did: 'Create an external transaction for ₹250 with the bank-charges offset account, reconcile it to the line, and account it.', tag: 'derived',
      entries: [['Bank Charges', 250, 0], ['Cash', 0, 250]],
      note: `Manual entry is one of the sources of external transactions ${c('ext')}. Same result as the rule, but done by hand each time. Use rules for charges that repeat every month.`, end: true },
    diff: { title: 'Reconcile with a ₹50 difference', did: 'Reconcile the ₹11,800 receipt to the ₹11,750 line, within the tolerance rule.', tag: 'derived',
      entries: [['Cash', 11750, 0], ['Bank Charges', 50, 0], ['Remittance', 0, 11800]],
      note: `For one-to-one matches of receipts and payments, the difference can be split automatically into the exchange gain or loss and bank charges accounts set at business unit access on the bank account. Other matches (one-to-many and so on) use the reconciliation differences account ${c('ext')}. The difference is recorded as a balancing external transaction ${c('ext')}.`, end: true },
    xfer: { title: 'Bank account transfer', did: 'Create the transfer in Manage Bank Account Transfers, get it approved, settle it, and run Create Accounting.', tag: 'derived',
      entries: [['Cash (to account)', 100000, 0], ['Cash (from account)', 0, 100000]],
      note: `A transfer creates two external transactions, one for each bank account ${c('xfer')}.`,
      choices: [['Cancel the transfer', 'xcan']] },
    xcan: { title: 'Cancel the transfer', did: 'Cancel the bank account transfer.', tag: 'derived',
      entries: [['Cash (from account)', 100000, 0], ['Cash (to account)', 0, 100000]],
      note: `Canceling a transfer automatically voids both external transactions ${c('xfer')}.`, end: true },
  },
})));
})();
