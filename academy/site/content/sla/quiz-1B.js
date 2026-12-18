// Section quiz for SLA 1B (built up as parts are added).
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
FFA.quizzes['sla/1B'] = [
  Q('q-sla-1b-001', 'sla-1b-1', 'basic', 'What does an accounting method group?', ['Journal entry rule sets', 'Ledgers', 'Event classes', 'Users'], 0, 'One set of treatments assigned to a ledger.', 'faisl', 'Accounting Method'),
  Q('q-sla-1b-002', 'sla-1b-1', 'intermediate', 'You change an account rule used by an assigned rule set. What is the method\'s status?', ['Incomplete until reactivated', 'Active', 'Deleted', 'Frozen'], 0, 'Activate the assignments again.', 'faisl', 'Accounting Method'),
  Q('q-sla-1b-003', 'sla-1b-1', 'intermediate', 'How do you change a predefined accounting method\'s assignment?', ['End-date it and add a new assignment with a start date', 'Overwrite it', 'Delete it', 'Edit the predefined rule set'], 0, 'Keeps history intact.', 'faisl', 'Accounting Method'),
  Q('q-sla-1b-004', 'sla-1b-1', 'basic', 'Where do you assign an accounting method to a ledger?', ['Specify Ledger Options, Subledger Accounting region', 'Manage Journal Line Rules', 'Create Accounting', 'Manage Mapping Sets'], 0, 'Per primary or secondary ledger.', 'faisl', 'Create an Accounting Method'),
  Q('q-sla-1b-005', 'sla-1b-2', 'intermediate', 'Merge Matching Lines = All. A debit and credit match. Result?', ['One net line', 'Two lines', 'No line', 'An error'], 0, 'Debit or Credit merges by side.', 'faisl', 'Journal Line Rules'),
  Q('q-sla-1b-006', 'sla-1b-2', 'advanced', 'No journal line rule condition is true for an event. What happens?', ['No journal; event status Processed', 'Error', 'A suspense line', 'The event stays Unprocessed'], 0, 'Check conditions if journals seem missing.', 'faisl', 'Journal Line Rules'),
  Q('q-sla-1b-007', 'sla-1b-2', 'intermediate', 'Which header item is required in a rule set?', ['Accounting date', 'Description rule', 'Accrual reversal date', 'Supporting reference'], 0, 'The others are optional.', 'faisl', 'Subledger Journal Entry Rule Set'),
  Q('q-sla-1b-008', 'sla-1b-2', 'advanced', 'Which Link Journal Lines option isn\'t available in Accounting Hub?', ['Business flow', 'None', 'Copy from corresponding line', 'All are available'], 0, 'Business flow links invoice and payment accounting.', 'faisl', 'Journal Line Rules'),
  Q('q-sla-1b-009', 'sla-1b-2', 'intermediate', 'The predefined Payables rule set doesn\'t fit. What do you do?', ['Copy, rename and modify the copy, then assign it', 'Edit the predefined set', 'Raise a service request', 'Use a GL journal'], 0, 'Predefined sets exist for every subledger.', 'faisl', 'Subledger Journal Entry Rule Set'),
];
})();
