// Section quiz for SLA 1A.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
FFA.quizzes['sla/1A'] = [
  Q('q-sla-1a-001', 'sla-1a-1', 'basic', 'What groups related event types?', ['A ledger', 'An event class', 'A journal source', 'A mapping set'], 1, 'Rules are defined by event class and type.', 'faiac', 'Accounting Event Model'),
  Q('q-sla-1a-002', 'sla-1a-1', 'basic', 'Transaction Date is a source. What is Aug 01, 2017 for one transaction?', ['A source value', 'An event type', 'An accounting class', 'A rule set'], 0, 'Source = metadata; value = data.', 'faiac', 'Accounting Sources'),
  Q('q-sla-1a-003', 'sla-1a-1', 'intermediate', 'Which is a required accounting attribute?', ['Entered Currency Code', 'Reconciliation Reference', 'Transfer to GL Indicator', 'Multiperiod Start Date'], 0, 'Also Accounting Date, Distribution Type, Entered Amount and First Distribution Identifier.', 'faisl', 'Accounting Attribute Assignments'),
  Q('q-sla-1a-004', 'sla-1a-1', 'intermediate', 'A source returns N for Transfer to GL Indicator. What happens to the journal?', ['It isn\'t transferred and doesn\'t block GL close', 'It errors', 'It transfers in summary', 'It reverses'], 0, 'Y or blank transfers.', 'faisl', 'Accounting Attribute Assignments'),
  Q('q-sla-1a-005', 'sla-1a-1', 'advanced', 'Entered currency equals ledger currency. What happens to the conversion rate?', ['It is ignored', 'It is applied anyway', 'It must be 1 or the entry errors', 'It is copied to reporting currencies only'], 0, 'Accounted = entered × rate otherwise.', 'faisl', 'Accounting Attribute Assignments'),
  Q('q-sla-1a-006', 'sla-1a-2', 'intermediate', 'How do you get two accounting representations of one transaction?', ['Assign a different accounting method to each related ledger', 'Run Create Accounting twice', 'Copy the journal manually', 'Use two event classes'], 0, 'Each ledger applies its own method.', 'faisl', 'Accounting Method'),
  Q('q-sla-1a-007', 'sla-1a-2', 'advanced', 'A manual subledger journal is entered in the primary ledger. Where is it copied?', ['Only to its reporting currencies', 'To secondary ledgers and reporting currencies', 'Nowhere', 'Only to secondary ledgers'], 0, 'Enter secondary ledger manual journals separately.', 'fausl', 'Overview of Subledger Journal Entry', 'Vision India keeps a secondary ledger and a USD reporting currency.'),
  Q('q-sla-1a-008', 'sla-1a-2', 'intermediate', 'Subledger Accounting Enabled is off for Payables in a secondary ledger. Result?', ['No Payables entries are created in that ledger', 'Entries are created but not posted', 'The primary ledger stops too', 'Payables can\'t validate invoices'], 0, 'The option shows only for secondary ledgers.', 'faisl', 'Subledger Accounting Options'),
];
})();
