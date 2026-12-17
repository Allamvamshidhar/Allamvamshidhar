// Section quiz for CM 1G.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
FFA.quizzes['cm/1G'] = [
  Q('q-cm-1g-001', 'cm-1g-1', 'basic', 'Which report lists transactions remitted to the bank but not yet cleared?', ['Bank Statement Report', 'Cash in Transit Report', 'Cash to GL Reconciliation', 'Payables Trial Balance'], 1, 'It excludes voided transactions and reversals on or before the As of Date.', 'faofc', 'Cash in Transit Report'),
  Q('q-cm-1g-002', 'cm-1g-1', 'intermediate', 'Which report compares the GL cash account balance with the bank balance?', ['Cash in Transit', 'Cash to General Ledger Reconciliation Report', 'Bank Statement Analysis', 'Cash Position'], 1, 'Run it by bank account for a range of accounting periods.', 'faofc', 'Cash to General Ledger Reconciliation Report'),
  Q('q-cm-1g-003', 'cm-1g-1', 'intermediate', 'What type of report is the Cash in Transit Report?', ['Oracle Analytics Publisher', 'Oracle Business Intelligence', 'Smart View', 'Financial Reporting Studio'], 1, 'The Bank Statement and Cash to GL reports are Analytics Publisher.', 'faofc', 'Cash in Transit Report'),
  Q('q-cm-1g-004', 'cm-1g-2', 'basic', 'Which subject area would you use to analyze bank fees?', ['Bank Statement Balances Real Time', 'Bank Statement Line Charges Real Time', 'External Cash Transactions Real Time', 'Payables Payments Real Time'], 1, 'There are four Cash Management subject areas.', 'faofc', 'Cash Management Subject Areas, Folders, and Attributes'),
];
})();
