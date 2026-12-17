// Section quiz for CM 1E.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
FFA.quizzes['cm/1E'] = [
  Q('q-cm-1e-001', 'cm-1e-1', 'basic', 'How many external transactions does a bank account transfer create?', ['One', 'Two', 'Three', 'None'], 1, 'An outflow for From and an inflow for To.', 'faofc', 'When does the accounting for bank transfers take place?'),
  Q('q-cm-1e-002', 'cm-1e-1', 'intermediate', 'When can a transfer be cancelled?', ['Any time', 'Both external transactions unreconciled and no payment action pending', 'Only before approval', 'Only by an administrator'], 1, 'The two transactions are then voided.', 'faofc', 'Cancel Bank Account Transfers'),
  Q('q-cm-1e-003', 'cm-1e-2', 'basic', 'How many external transactions does an ad hoc payment create?', ['One, for the From Bank Account', 'Two', 'None', 'One per approver'], 0, 'Only the outflow.', 'faofc', 'When does the accounting for ad hoc payments take place?'),
  Q('q-cm-1e-004', 'cm-1e-3', 'intermediate', 'Which BPM task do you configure for parallel transfer approval?', ['The Payables invoice approval task', 'BankAcctTransferRequestForAction', 'The GL journal approval task', 'None: approval is a profile option'], 1, 'Add a Parallel participant on the Assignees tab.', 'faofc', 'Additional Governance for Bank Account Transfers and Ad Hoc Payments'),
  Q('q-cm-1e-005', 'cm-1e-3', 'advanced', 'A transfer isn\'t accounted after Create Accounting. What is the most likely cause?', ['No approval', 'Its external transactions aren\'t reconciled', 'Wrong currency', 'Ledger closed'], 1, 'Transfer external transactions must be reconciled before they\'re accounted.', 'faofc', 'When does the accounting for bank transfers take place?'),
];
})();
