(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, topic, level, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src, scenario });
FFA.quizzes['tx/1E'] = [
  Q('q-tx-1e-001', 'tx-1e-1', 'basic', 'When is tax calculated on a Payables invoice?', ['On validation, when you open tax lines, or with Calculate Taxes', 'Only at payment', 'Only at accounting', 'Only at period close'], 0, 'Automatic.', 'fautx', 'Examples of Tax Handling on Payables Transactions'),
  Q('q-tx-1e-002', 'tx-1e-1', 'intermediate', 'Tolerance is 15 USD and 10%. Tax 100 overridden to 112. Result?', ['Invoice hold', 'No hold', 'Tax recalculated', 'Invoice canceled'], 0, 'The lower limit (10) is exceeded.', 'fautx', 'Tax Overrides and Tolerances on Payables Transactions'),
  Q('q-tx-1e-003', 'tx-1e-1', 'intermediate', 'Is a self-assessed tax paid to the supplier?', ['No', 'Yes', 'Only if recoverable', 'Only on prepayments'], 0, 'No invoice line is created.', 'faitx', 'How Self-Assessed Taxes Are Processed'),
  Q('q-tx-1e-004', 'tx-1e-1', 'advanced', 'What does self-assessed tax credit instead of payables?', ['The tax liability account', 'Tax expense', 'Suspense', 'Clearing'], 0, 'Expense/recovery as normal.', 'faitx', 'How Self-Assessed Taxes Are Processed'),
  Q('q-tx-1e-005', 'tx-1e-2', 'intermediate', 'An adjustment uses an activity without the Recoverable option. Is it in the tax repository?', ['No, only in Receivables', 'Yes', 'Only for credit memos', 'Only after close'], 0, 'You still pay the original tax.', 'fautx', 'Example of Tax Treatment on Receivables Adjustments'),
  Q('q-tx-1e-006', 'tx-1e-2', 'basic', 'Which credit memos get tax calculated?', ['On Account and Applied', 'Only Applied', 'Only On Account', 'Neither'], 0, 'Both.', 'fautx', 'Examples of Tax Handling on Receivables Transactions'),
  Q('q-tx-1e-007', 'tx-1e-3', 'basic', 'For complex withholding requirements, which setup?', ['Oracle Fusion Tax', 'Payables withholding', 'Receivables', 'GL'], 0, 'Payables covers basic needs.', 'faitx', 'Considerations for Setting Up Withholding Tax'),
  Q('q-tx-1e-008', 'tx-1e-3', 'intermediate', 'Calculation Point is Payment. Which tax invoice creation points are allowed?', ['Blank or Payment', 'Invoice or Payment', 'Both', 'Any'], 0, 'Depends on the calculation point.', 'faitx', 'How You Set Up Configuration Owner Tax Options for Withholding Taxes'),
  Q('q-tx-1e-009', 'tx-1e-3', 'advanced', 'Can a withholding tax be enabled for simulation?', ['No, only for transactions', 'Yes', 'Only in test', 'Only with rules'], 0, 'A withholding difference.', 'faitx', 'Define Tax Configuration Setup for Withholding Tax'),
  Q('q-tx-1e-010', 'tx-1e-4', 'intermediate', 'Tax accounts exist for ledger and for ledger plus business unit. Which is used?', ['Ledger plus business unit', 'Ledger', 'Both', 'Neither'], 0, 'Ledger is the fallback.', 'fautx', 'Tax Account Configuration'),
  Q('q-tx-1e-011', 'tx-1e-4', 'intermediate', 'Where is the recoverable tax account derived from on an unmatched invoice?', ['Recovery setup, else the tax rate', 'The supplier', 'The ledger only', 'The bank'], 0, 'Recovery rate first.', 'fautx', 'Accounting for Tax on Payables Transactions'),
];
})();
