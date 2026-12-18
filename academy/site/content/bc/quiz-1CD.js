(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, topic, level, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src, scenario });
FFA.quizzes['bc/1CD'] = [
  Q('q-bc-1cd-001', 'bc-1c-1', 'basic', 'Where do you start a budget transfer?', ['Review Budgetary Control Balances', 'Manage Journals', 'Budget Monitor', 'Manage Invoices'], 0, 'Transfer Budget button.', 'faups', 'Budget Transfer'),
  Q('q-bc-1cd-002', 'bc-1c-1', 'intermediate', 'Which Allocation Method options exist on a transfer?', ['First budget period or All budget periods equally', 'Monthly or yearly', 'Absolute or Advisory', 'Header or line'], 0, 'On the transfer form.', 'faups', 'Budget Transfer'),
  Q('q-bc-1cd-003', 'bc-1c-2', 'intermediate', 'Pending lines exceeds funds available. What do you do?', ['Resubmit later', 'Delete the budget', 'Close the period', 'Override always'], 0, 'Another transaction is being checked.', 'faups', 'Budgetary Control Validation Failures and Corrective Actions'),
  Q('q-bc-1cd-004', 'bc-1c-2', 'intermediate', 'How is the budget account for a Payables payment built?', ['Invoice distribution segments with the bank cash account as natural account', 'The supplier site account', 'The liability account', 'The PO charge account'], 0, 'Controlled in Payables.', 'faups', 'Budgetary Control Validation of Payables Payments'),
  Q('q-bc-1cd-005', 'bc-1d-1', 'basic', 'Which method creates requisition and PO encumbrance journals?', ['Accrual with encumbrance accounting', 'Standard accrual', 'Cash basis', 'None'], 0, 'Also allows manual encumbrance.', 'faups', 'Enable Encumbrance Accounting'),
  Q('q-bc-1cd-006', 'bc-1d-1', 'advanced', 'With invoice encumbrance, when is expense recorded?', ['At payment', 'At invoice validation', 'At PO approval', 'At receipt'], 0, 'Invoice encumbrance in between.', 'faups', 'Overview of Invoice Encumbrance Accounting'),
  Q('q-bc-1cd-007', 'bc-1d-2', 'basic', 'Where is the Budget Monitor?', ['Budgetary Control Dashboard', 'Close Monitor', 'Payables dashboard', 'Tax Simulator'], 0, 'Drill down by hierarchy.', 'faups', 'Budget Monitor'),
  Q('q-bc-1cd-008', 'bc-1d-2', 'intermediate', 'Which Budgetary Control Analysis layout lists funds available by account and period?', ['View Funds Available', 'Funds Available Trend', 'Account Activities', 'Budget Import Analysis'], 0, 'Trend covers a range of periods.', 'faups', 'Budgetary Control Analysis Report'),
  Q('q-bc-1cd-009', 'bc-1d-3', 'advanced', 'After PO carry forward, when is the prior-year obligation NOT zeroed?', ['When Default Date Rule is system date', 'Never', 'Always', 'When encumbrance is off'], 0, 'Otherwise zeroed.', 'faups', 'Purchase Order Carry Forward'),
  Q('q-bc-1cd-010', 'bc-1d-3', 'intermediate', 'What should you finish before running PO carry forward?', ['Obligation reporting and invoice accounting', 'GL year-end close', 'Revaluation', 'Tax returns'], 0, 'Oracle\'s notes.', 'faups', 'Purchase Order Carry Forward'),
];
})();
