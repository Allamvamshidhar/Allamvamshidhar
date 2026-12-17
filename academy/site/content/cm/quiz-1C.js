// Section quiz for CM 1C.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
const E = 'How You Process Electronic Bank Statements', TR = 'Overview of Bank Statement Processing and Troubleshooting';
FFA.quizzes['cm/1C'] = [
  Q('q-cm-1c-001', 'cm-1c-1', 'basic', 'In which phase do parsing rules run?', ['Retrieve', 'Load', 'Import', 'Reconcile'], 2, 'Import validates the staged data and runs the parsing rules.', 'faofc', E),
  Q('q-cm-1c-002', 'cm-1c-1', 'intermediate', 'Which format needs no balance code mapping?', ['BAI2', 'SWIFT MT940', 'EDIFACT FINSTA', 'CAMT053'], 1, 'It\'s position-based.', 'faofc', E),
  Q('q-cm-1c-003', 'cm-1c-1', 'intermediate', 'How many intraday statements are allowed per bank account per day?', ['One', 'Two', 'Unlimited', 'One per format'], 0, 'Several prior-day statements are allowed in a date range.', 'faofc', E),
  Q('q-cm-1c-004', 'cm-1c-1', 'advanced', 'An incremental intraday file arrives and a manual intraday statement exists for the same date range. What happens?', ['The lines are appended', 'The manual statement is replaced', 'Import Error', 'A new statement is created'], 2, 'Appending happens only to an imported intraday statement.', 'faofc', E, 'Vision US intraday'),
  Q('q-cm-1c-005', 'cm-1c-2', 'intermediate', 'A statement fails because a transaction code isn\'t set up. Which status does it get?', ['Load Error', 'Import Error', 'Import Warning', 'None'], 1, 'Functional validation fails after a successful load.', 'faofc', TR),
  Q('q-cm-1c-006', 'cm-1c-2', 'advanced', 'You fixed an already-fetched file. How do you process the edited version?', ['Retry', 'Purge the fetched file and resubmit', 'Rerun import', 'Edit the interface tables'], 1, 'Retry doesn\'t fetch the file again from its source.', 'faofc', TR),
  Q('q-cm-1c-007', 'cm-1c-2', 'intermediate', 'Your new code map group isn\'t taking effect. Why?', ['It needs approval', 'It isn\'t assigned to the format in Payments', 'Profile option', 'Cache'], 1, 'Assign the code map group to the format.', 'faofc', TR),
  Q('q-cm-1c-008', 'cm-1c-3', 'advanced', 'A 1-M reconciliation has a difference. Which account receives it?', ['Bank charges account on BU access', 'Reconciliation differences account on the bank account', 'Suspense', 'Exchange gain or loss'], 1, 'The automatic split applies only to 1-1 matching of payments and receipts.', 'faofc', 'Overview of External Cash Transactions'),
  Q('q-cm-1c-009', 'cm-1c-4', 'basic', 'After Load Interface File for Import completes, which job runs automatically for external transactions?', ['Autoreconciliation', 'Import External Transactions', 'Create Accounting', 'Transaction Creation'], 1, 'It\'s invoked automatically when the load finishes.', 'faofc', 'How External Transactions Import Data is Processed'),
];
})();
