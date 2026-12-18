(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, topic, level, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src, scenario });
FFA.quizzes['tx/1F'] = [
  Q('q-tx-1f-001', 'tx-1f-1', 'basic', 'What does every tax report call to get its data?', ['The Tax Reporting Ledger', 'The trial balance', 'OTBI only', 'The Close Monitor'], 0, 'Extracts from AR, AP and the repository.', 'fautx', 'Tax Reporting Ledger'),
  Q('q-tx-1f-002', 'tx-1f-1', 'intermediate', 'Which report lists input and output tax with accounting from AR, AP and the repository?', ['Financial Tax Register', 'Sales Tax Report', 'Tax Audit Trail', 'Interim Tax Register'], 0, 'Tax Register is Receivables only.', 'fautx', 'Tax Register and Financial Tax Register'),
  Q('q-tx-1f-003', 'tx-1f-1', 'intermediate', 'Which report groups Receivables taxable, exempt and tax amounts by jurisdiction?', ['Sales Tax Report', 'Tax Register', 'Tax Reconciliation Report', 'Tax Audit Trail'], 0, 'Sales tax type, accrual basis.', 'fautx', 'Sales Tax Report'),
  Q('q-tx-1f-004', 'tx-1f-1', 'intermediate', 'Which report shows Payables tax by tax rate code in entered and ledger currency?', ['Tax Audit Trail Report', 'Tax Register', 'Sales Tax Report', 'Financial Tax Register'], 0, 'Invoice and Tax Code layouts.', 'fautx', 'Tax Reconciliation and Audit Reports'),
  Q('q-tx-1f-005', 'tx-1f-2', 'basic', 'What does the Tax Allocation Process do?', ['Assigns tax box numbers to extracted transactions', 'Extracts transactions', 'Submits the return', 'Posts journals'], 0, 'Selection runs first.', 'fautx', 'Generate Tax Returns Based on Tax Box Allocation Rules'),
  Q('q-tx-1f-006', 'tx-1f-2', 'intermediate', 'Can tax box allocation rules be shared across legal entities?', ['Yes', 'No', 'Only in the US', 'Only annually'], 0, 'Or defined per legal entity.', 'fautx', 'Tax Box Allocations'),
];
})();
