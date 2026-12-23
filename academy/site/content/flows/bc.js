// Flow lab: Budgetary Control, from funds check to payment with invoice encumbrance. Process flow: 26D names the events but prints no journal lines.
(function () {
const S = FFA.S, B = t => S('faups', t), P = t => S('fappp', t);
const SRC = { fail: B('Budgetary Control Validation Failures and Corrective Actions'), res: B('Budgetary Control Results'), inv: B('Overview of Invoice Encumbrance Accounting'),
  enc: B('Enable Encumbrance Accounting'), cm: P('What happens when I validate a credit memo that requires budgetary control?'), poenc: P('When does the encumbrance on a purchase order get reversed?') };
(FFA.flows = FFA.flows || []).push(FFA.topic(SRC, ['fail', 'res', 'enc', 'inv', 'cm', 'poenc'], c => ({
  id: 'bc-funds-to-payment', module: 'bc', title: 'Budgetary Control: funds check, failure fixes and invoice encumbrance to payment', process: true,
  intro: `Vision US runs budgetary control with encumbrance accounting. A department buys laptops. Follow the funds check and the encumbrance from PO to payment ${c('enc')} ${c('inv')}.`,
  topics: ['bc-1c-2', 'bc-1d-1', 'bc-1a-1'],
  start: 'chk',
  steps: {
    chk: { title: 'Submit the purchase order: funds check', did: `Submitting or approving the transaction runs the funds check against the budget account and period ${c('fail')}.`, entries: [],
      note: `Read the result in Budgetary Control Results ${c('res')}.`, choices: [['It passes', 'po'], ['Insufficient funds', 'f1'], ['Pending lines exceeds funds available', 'f2']] },
    f1: { title: 'Fails: insufficient funds', did: `Reduce the amount below funds available, ask the budget manager for funds, or override if you're allowed to ${c('fail')}.`, entries: [],
      note: `Override needs the right access; otherwise request one from someone who has it ${c('fail')}.`, choices: [['Funds added: resubmit', 'po']] },
    f2: { title: 'Fails: pending lines exceed funds', did: `Temporary: another transaction is still processing. Resubmit after it finishes ${c('fail')}.`, entries: [], note: `No change to the budget is needed ${c('fail')}.`,
      choices: [['Resubmit', 'po']] },
    po: { title: 'PO reserved', did: 'The PO passes and funds are reserved.', entries: [], event: 'PO encumbrance (obligation) recorded',
      note: `With Accrual with encumbrance accounting on the ledger, purchase orders create encumbrance journals ${c('enc')}.`, choices: [['Supplier invoice is matched and validated', 'iv']] },
    iv: { title: 'Invoice validated', did: 'The invoice is matched to the PO and validated.', entries: [], event: 'PO obligation liquidated; invoice encumbrance created (no expense yet)',
      note: `With invoice encumbrance, no expense is recorded at invoice. Validation liquidates the PO obligation and creates an invoice encumbrance ${c('inv')}. If you accrue at period end instead, the PO encumbrance reverses when the matched invoice is accounted ${c('poenc')}.`,
      choices: [['Pay the invoice', 'pay'], ['The supplier sends a credit memo first', 'cm']] },
    cm: { title: 'Credit memo validated', did: 'A credit memo against the invoice is validated.', entries: [], event: 'Available funds increase',
      note: `The credit memo reverses the invoice's charges, so validating it increases available funds ${c('cm')}.`, choices: [['Pay the net invoice', 'pay']] },
    pay: { title: 'Payment', did: 'The invoice is paid.', entries: [], event: 'Invoice encumbrance liquidated; expense recorded',
      note: `At payment the invoice encumbrance is liquidated and the expense recorded ${c('inv')}.`, end: true },
  },
})));
})();
