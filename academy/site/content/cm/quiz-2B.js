// Section quiz for CM 2B.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
FFA.quizzes['cm/2B'] = [
  Q('q-cm-2b-001', 'cm-2b-1', 'basic', 'Where is a parse rule set assigned?', ['Business unit', 'Bank account', 'Ledger', 'Payment method'], 1, 'It\'s part of the bank account setup.', 'fairp', 'Overview of Parse Rule Sets'),
  Q('q-cm-2b-002', 'cm-2b-1', 'intermediate', 'Which token extracts everything up to the end or the next literal?', ['N', 'X', '~', '.'], 2, 'X is alphanumeric, N is numeric.', 'fairp', 'Overview of Parse Rule Sets'),
  Q('q-cm-2b-003', 'cm-2b-2', 'intermediate', 'For BAI2, what decides whether a statement line is a debit or a credit?', ['The amount sign', 'The transaction code', 'The parse rule', 'The bank account'], 1, 'Map configurable codes to standard codes.', 'fairp', 'How You Map Configurable BAI2 Transaction Codes'),
  Q('q-cm-2b-004', 'cm-2b-2', 'advanced', 'In the BAI2 Bank Statements code map group, which field holds transaction code mappings?', ['CE_BAL_CODE', 'CE_TRX_CODE', 'CE_TRX_TYPE', 'IBY_CODE'], 1, 'Input 856 → Output 275 is Oracle\'s example.', 'fairp', 'How You Map Configurable BAI2 Transaction Codes'),
  Q('q-cm-2b-005', 'cm-2b-3', 'intermediate', 'Which usage rule transaction types apply to Cash Management?', ['Invoice and Refund', 'Bank Account Transfer and Ad Hoc Payment', 'Receipt and Payment', 'Payroll'], 1, 'Select Enable for use in Cash Management first.', 'fairp', 'How You Set Up Oracle Fusion Payments for Cash Management'),
];
})();
