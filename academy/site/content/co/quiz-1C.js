(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, topic, level, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src, scenario });
FFA.quizzes['co/1C'] = [
  Q('q-co-1c-001', 'co-1c-1', 'basic', 'A CEI closer to which value means more effective collections?', ['100%', '0%', '50%', '365'], 0, 'Shown as a percentage.', 'faofc', 'Collections Effectiveness Index Metrics'),
  Q('q-co-1c-002', 'co-1c-1', 'intermediate', 'Ending balance 8,000, credit sales 16,000, 91 days. DSO?', ['45.5', '17', '28.5', '91'], 0, 'Ending × N / credit sales.', 'faofc', 'Days Sales Outstanding'),
  Q('q-co-1c-003', 'co-1c-1', 'intermediate', 'How is Average Days Delinquent calculated?', ['DSO minus Best Possible DSO', 'DSO plus terms', 'CEI × 100', 'Ending minus beginning'], 0, '45.5 − 17 = 28.5.', 'faofc', 'Days Sales Outstanding'),
  Q('q-co-1c-004', 'co-1c-1', 'advanced', 'Open items exist before the metrics inception date. What happens to them?', ['They form the opening balance on the inception date', 'They are ignored', 'They are written off', 'They are counted twice'], 0, 'No balances before inception.', 'faofc', 'Collections Effectiveness Index Metrics'),
  Q('q-co-1c-005', 'co-1c-1', 'intermediate', '10 promises, 5 broken. Broken Promise Percent?', ['50%', '70%', '10%', '5%'], 0, 'Count based; amount percent differs.', 'faofc', 'Promise Metrics'),
  Q('q-co-1c-006', 'co-1c-2', 'basic', 'Which report finds missing email or fax details before dunning?', ['Validate Customer Dunning Setup Report', 'Promise Reconciliation Report', 'Aging 4 Bucket', 'Trial balance'], 0, 'Only customers with open transactions.', 'faofc', 'Validate Customer Dunning Setup Report'),
  Q('q-co-1c-007', 'co-1c-2', 'intermediate', 'Should Collections aging reports be used to reconcile to GL?', ['No, they carry no GL account information', 'Yes', 'Only the 7 bucket', 'Only in USD'], 0, 'Use Receivables aging by GL account.', 'faofc', 'Guidelines for Using the Receivables to General Ledger Reconciliation Report'),
  Q('q-co-1c-008', 'co-1c-2', 'intermediate', 'Which aging report converts everything to one currency?', ['Aging by Common Currency', 'Aging 4 Bucket', 'Aging by Collector 7 Bucket', 'Promise Reconciliation'], 0, 'Targeted Currency defaults to USD.', 'faofc', 'Aging Reports'),
];
})();
