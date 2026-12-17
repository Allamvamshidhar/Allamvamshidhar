// Section quiz for AR 1A.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
FFA.quizzes['ar/1A'] = [
  Q('q-ar-1a-001', 'ar-1a-1', 'basic', 'Which work area do you use to apply receipts and manage remittance batches?', ['Billing', 'Receivables Balances', 'Revenue Management', 'Credit Management'], 1, 'Billing is for transactions and AutoInvoice.', 'fairp', 'Overview of Oracle Receivables'),
  Q('q-ar-1a-002', 'ar-1a-1', 'intermediate', 'Which setup comes first in Oracle\'s seven-step order?', ['Define AutoAccounting Rules', 'Set Receivables System Options', 'Define Remit-to Addresses', 'Define Statement Cycles'], 1, 'Then activities, AutoAccounting, receipt classes, remit-to, approval limits, statement cycles.', 'fairp', 'Simple Configuration to Operate Receivables'),
  Q('q-ar-1a-003', 'ar-1a-1', 'intermediate', 'AutoInvoice rejects transactions for one customer site. Which missing setup is a documented cause?', ['A remit-to address', 'A statement cycle', 'An approval limit', 'A lockbox'], 0, 'A remit-to address is required to complete a transaction.', 'fairp', 'Simple Configuration to Operate Receivables', 'Vision US'),
  Q('q-ar-1a-004', 'ar-1a-2', 'intermediate', 'Which reference data objects must use a BU-specific set?', ['Transaction types and sources', 'Customer sites and customer account relationships', 'Payment terms', 'Memo lines'], 1, 'All others can use the Common set.', 'fairp', 'Reference Data Sets in Receivables'),
  Q('q-ar-1a-005', 'ar-1a-2', 'advanced', 'Neither the transaction type nor the source has a legal entity. Which legal entity does the transaction get?', ['None', 'The BU\'s default legal entity', 'The ledger\'s first legal entity', 'The customer\'s'], 1, 'Type → source → BU default.', 'faofc', 'What legal entity is assigned to a transaction?'),
  Q('q-ar-1a-006', 'ar-1a-2', 'intermediate', 'Where does a receipt get its legal entity?', ['From the customer', 'From the remittance bank account through the receipt method', 'From the BU', 'From the invoice'], 1, 'Refunds take the original receipt\'s legal entity.', 'fairp', 'What legal entity is assigned to a receipt?'),
  Q('q-ar-1a-007', 'ar-1a-3', 'basic', 'Which is NOT a Receivables event entity?', ['Transactions', 'Receipts', 'Payments', 'Bills Receivable'], 2, 'The fourth is Adjustments.', 'fairp', 'Receivables Accounting Event Model'),
  Q('q-ar-1a-008', 'ar-1a-3', 'intermediate', 'Where does Create Receivables Accounting get its default accounts?', ['AutoAccounting', 'The GL account set', 'The customer profile', 'Payables options'], 0, 'You can override them with your own SLA rules.', 'fairp', 'Predefined Receivables Data in Subledger Accounting'),
];
})();
