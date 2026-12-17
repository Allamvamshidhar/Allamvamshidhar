// Section quizzes for CM 2C and 2D.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
const TO = 'Overview of Tolerance Rules', MR = 'Reconciliation Matching Rules';
FFA.quizzes['cm/2C'] = [
  Q('q-cm-2c-001', 'cm-2c-1', 'intermediate', 'In automatic reconciliation, what does a date tolerance breach do?', ['Warns only', 'Prevents reconciliation', 'Creates an external transaction', 'Nothing'], 1, 'In manual reconciliation it only warns.', 'fairp', TO),
  Q('q-cm-2c-002', 'cm-2c-1', 'advanced', 'The rule has ±USD 5 and ±1%, and the statement line is USD 100. What range matches?', ['95–105', '99–101', '99–105', '95–101'], 1, 'The more conservative tolerance applies.', 'fairp', TO),
  Q('q-cm-2c-003', 'cm-2c-1', 'intermediate', 'Amount tolerances work in which matching type?', ['All', 'One to One only', 'Many to Many only', 'One to Many'], 1, 'Other types need equal amounts.', 'fairp', TO),
  Q('q-cm-2c-004', 'cm-2c-2', 'intermediate', 'Which rules should come first in a rule set?', ['Many to Many', 'One to One', 'Zero Amount', 'Journals'], 1, 'Also rules where the bank gives a reference ID.', 'fairp', 'Overview of Reconciliation Rules Sets'),
  Q('q-cm-2c-005', 'cm-2c-2', 'advanced', 'A 1-M rule with Payables and Receivables sources groups across both. How do you keep each group to one source?', ['Split the bank account', 'Add Transaction Source as a grouping attribute', 'Use tolerance', 'You can\'t'], 1, 'Mixing is otherwise allowed.', 'fairp', MR),
];
FFA.quizzes['cm/2D'] = [
  Q('q-cm-2d-001', 'cm-2d-1', 'basic', 'What should you run before Bank Statement Transaction Creation?', ['Nothing', 'Autoreconciliation and any manual reconciliation', 'Create Accounting', 'Cash Position Data Extraction'], 1, 'This avoids duplicates.', 'fairp', 'Overview of Bank Statement Transaction Creation Rules'),
  Q('q-cm-2d-002', 'cm-2d-1', 'intermediate', 'Where are transaction creation rules assigned?', ['Business unit', 'Bank account', 'Legal entity', 'Ledger'], 1, 'The sequenced rules form the account\'s rule set.', 'fairp', 'Overview of Bank Statement Transaction Creation Rules'),
];
})();
