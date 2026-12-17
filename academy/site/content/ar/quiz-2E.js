// Section quiz for AR 2E.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
FFA.quizzes['ar/2E'] = [
  Q('q-ar-2e-001', 'ar-2e-1', 'basic', 'Where are receipt sources used?', ['Every receipt', 'Receipt and remittance batches only', 'Transactions', 'Adjustments'], 1, 'Automatic, lockbox and spreadsheet receipts.', 'fairp', 'Where are receipt sources used?'),
  Q('q-ar-2e-002', 'ar-2e-1', 'basic', 'To number automatic receipt batches from 1000, what do you enter in Batch Number Starts After?', ['1000', '999', '1', '0'], 1, 'Each batch adds 1.', 'fairp', 'How does automatic batch numbering work?'),
  Q('q-ar-2e-003', 'ar-2e-1', 'intermediate', 'Which business function must the servicing business unit have?', ['Billing and Revenue Management', 'Customer Payments', 'Payables Payment', 'Collections'], 1, 'Client units need Billing and Revenue Management.', 'fairp', 'Create a Shared Service Model in Receivables'),
  Q('q-ar-2e-004', 'ar-2e-1', 'intermediate', 'What must be true of all business units in the shared service model?', ['Same legal entity', 'Same ledger', 'Same currency', 'Same country'], 1, 'All business units must belong to the same ledger.', 'fairp', 'Create a Shared Service Model in Receivables'),
  Q('q-ar-2e-005', 'ar-2e-1', 'advanced', 'A business unit outside the relationship wants any unit in the ledger to process its receipts. What do you enable?', ['Include transactions from all business units', 'Allow any business unit to process receipts', 'Customer Payments function', 'Lockbox'], 1, 'System options, Billing and Revenue tab.', 'fairp', 'Create a Shared Service Model in Receivables', 'Vision US adds a new billing unit.'),
  Q('q-ar-2e-006', 'ar-2e-1', 'intermediate', 'Which receipt creation methods does the shared service model support?', ['Manual only', 'Manual, spreadsheet, lockbox and automatic', 'Lockbox only', 'Automatic only'], 1, 'All Receivables receipt creation methods.', 'fairp', 'Create a Shared Service Model in Receivables'),
];
})();
