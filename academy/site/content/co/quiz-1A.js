(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, topic, level, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src, scenario });
FFA.quizzes['co/1A'] = [
  Q('q-co-1a-001', 'co-1a-1', 'basic', 'A collector sees no delinquent customers. Which process refreshes the dashboard?', ['Update Collections Summary Data', 'Create Accounting', 'AutoInvoice', 'Revaluation'], 0, 'Also check collector setup and assignment.', 'faofc', 'Why did my collections dashboard fail to display delinquent customers?'),
  Q('q-co-1a-002', 'co-1a-1', 'intermediate', 'A Follow-up date passes and the delinquency is unresolved. New status?', ['Open', 'Hold', 'Ignore', 'Closed'], 0, 'It reverts automatically.', 'faofc', 'Delinquent Customers Work Status'),
  Q('q-co-1a-003', 'co-1a-2', 'basic', 'How many transactions can one Collections payment cover?', ['One', 'Unlimited', 'Up to ten', 'All of the customer\'s'], 0, 'One transaction, one payment type at a time.', 'faofc', 'Overview of Processing Payments'),
  Q('q-co-1a-004', 'co-1a-2', 'intermediate', 'Tax and shipping on one invoice are both disputed. How many disputes?', ['Two', 'One', 'None', 'Three'], 0, 'One dispute per section.', 'faofc', 'Create a Dispute'),
  Q('q-co-1a-005', 'co-1a-2', 'intermediate', 'When does a dispute reduce the customer\'s balance?', ['After approval creates a credit memo that is applied', 'At submission', 'Never', 'At period close'], 0, 'Approved in Receivables.', 'faofc', "How does the dispute apply to my customer's outstanding balance?"),
  Q('q-co-1a-006', 'co-1a-2', 'intermediate', 'An adjustment is within the submitter\'s approval limit. Result?', ['Approved automatically', 'Sent for approval', 'Rejected', 'Held'], 0, 'Above the limit it goes for approval.', 'faofc', 'Create an Adjustment Request'),
  Q('q-co-1a-007', 'co-1a-3', 'intermediate', 'Can a mass promise be for a partial amount?', ['No, full amount only', 'Yes', 'Only by card', 'Only for disputes'], 0, 'Partial only for a single transaction.', 'faofc', 'Create Promise to Pay'),
  Q('q-co-1a-008', 'co-1a-3', 'advanced', 'Which program sets a promise to Fulfilled or Broken?', ['Promise Reconciliation', 'Update Collections Summary Data', 'Delinquency Identification', 'Send Dunning Letters'], 0, 'Schedule it after cash application.', 'faofc', 'Promise to Pay'),
  Q('q-co-1a-009', 'co-1a-3', 'advanced', 'A transaction is added to a case folder with an open promise. What happens?', ['Open or collectible promises for the group are canceled', 'Nothing', 'The promise doubles', 'The folder closes'], 0, 'Enter a new promise.', 'faofc', 'Manage Case Folder'),
  Q('q-co-1a-010', 'co-1a-4', 'intermediate', 'Staged dunning is driven mainly by what?', ['Days since the last letter', 'Invoice amount', 'Customer size', 'Tax'], 0, 'Aged uses the oldest overdue item.', 'fairp', 'Aged or Staged Dunning'),
  Q('q-co-1a-011', 'co-1a-4', 'advanced', 'Minimum dunning invoice amount 25; overdue items 15, 50, 75. Which are listed?', ['50 and 75', 'All three', '75 only', 'None'], 0, 'Per-item threshold.', 'fairp', "What's the difference between minimum dunning amount and minimum dunning invoice amount?"),
];
})();
