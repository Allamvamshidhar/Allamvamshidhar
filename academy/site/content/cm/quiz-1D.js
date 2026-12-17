// Section quiz for CM 1D.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
const A = 'Automatic Reconciliation', M = 'How You Manually Reconcile a Bank Statement';
FFA.quizzes['cm/1D'] = [
  Q('q-cm-1d-001', 'cm-1d-1', 'basic', 'What must be assigned to a bank account before autoreconciliation can run on it?', ['A parse rule set', 'A reconciliation matching rule set', 'A payment document', 'A code map group'], 1, 'Create the rule set and assign it to the account.', 'faofc', A),
  Q('q-cm-1d-002', 'cm-1d-1', 'intermediate', 'What does Generate Cash Transactions do?', ['Creates receipts', 'Runs Create Bank Statement Transactions after reconciliation', 'Creates GL journals', 'Generates payments'], 1, 'It creates external transactions from unreconciled lines using transaction creation rules.', 'faofc', A),
  Q('q-cm-1d-003', 'cm-1d-1', 'intermediate', 'Which feature prevents a reconciled statement from being reversed by accident?', ['Lock Statement', 'Mark Reviewed', 'Close Period', 'Freeze'], 1, 'Use it after you review.', 'faofc', A),
  Q('q-cm-1d-004', 'cm-1d-2', 'intermediate', 'The bank recorded a USD 100 check as USD 10, then reversed it and posted USD 100. How many lines do you reconcile to the check?', ['1', '2', '3', '4'], 2, 'The error, the reversal and the correction.', 'faofc', M, 'Reversal method'),
  Q('q-cm-1d-005', 'cm-1d-2', 'basic', 'What is the maximum number of system transactions on the manual reconciliation page?', ['1,000', '10,000', '50,000', 'Unlimited'], 1, 'Use mass reconciliation for more.', 'faofc', M),
  Q('q-cm-1d-006', 'cm-1d-3', 'intermediate', 'In what order are exceptions checked for a one-to-one rule?', ['Date, Amount, Ambiguous', 'Ambiguous, Date, Amount', 'Amount, Date, Ambiguous', 'Any order'], 1, 'The check stops at the first type found.', 'faofc', 'Overview of Reconciliation Exceptions'),
  Q('q-cm-1d-007', 'cm-1d-4', 'intermediate', 'You export for mass reconciliation without selecting dates. What range is used?', ['30 days', '90 days', '180 days', 'All'], 2, 'The application picks the last 180 days.', 'faofc', 'How Mass Reconciliation of Bank Statement Lines and System Transactions Is Processed'),
  Q('q-cm-1d-008', 'cm-1d-4', 'advanced', 'Which source code identifies a general ledger transaction in the reconciliation import?', ['GL', 'ORA_GL', 'XT', 'JE'], 1, 'XT is a cash transaction.', 'faofc', 'How Bank Statement Reconciliation Data is Imported'),
  Q('q-cm-1d-009', 'cm-1d-5', 'intermediate', 'Which receipts does Clear Receipts Automatically process?', ['All receipts', 'Receipts whose receipt class has clearance method Automatic', 'Only factored receipts', 'Only manual receipts'], 1, 'Others are cleared by reconciliation or manually.', 'faofc', 'Automatic Clearing of Receipts'),
];
})();
