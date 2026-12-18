(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, topic, level, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src, scenario });
FFA.quizzes['tx/1A'] = [
  Q('q-tx-1a-001', 'tx-1a-1', 'basic', 'Which comes first in tax determination?', ['Determine applicable tax regimes and candidate taxes', 'Determine tax rate', 'Determine tax recovery', 'Determine taxable basis'], 0, 'Recovery is last.', 'fautx', 'Tax Determination'),
  Q('q-tx-1a-002', 'tx-1a-1', 'intermediate', 'No tax jurisdiction exists for the place of supply. What happens to the tax?', ['It doesn\'t apply to the transaction', 'It uses the default rate', 'It errors', 'It goes to suspense'], 0, 'It is removed as a candidate.', 'fautx', 'Tax Determination'),
  Q('q-tx-1a-003', 'tx-1a-1', 'basic', 'Without any tax rules, what does Oracle Fusion Tax use?', ['The tax\'s default status, rate and recovery rate', 'Nothing', 'The supplier\'s rate', 'The ledger rate'], 0, 'Rules only change the defaults.', 'fautx', 'Tax Determination'),
  Q('q-tx-1a-004', 'tx-1a-1', 'intermediate', 'A jurisdiction rate and a status default rate both exist. Which wins?', ['The jurisdiction rate', 'The status default rate', 'The higher one', 'The lower one'], 0, 'Then exceptions or exemptions modify it.', 'fautx', 'Tax Calculation on Transactions'),
  Q('q-tx-1a-005', 'tx-1a-1', 'advanced', 'Which option on the business unit\'s party tax profile makes it use its legal entity\'s configuration?', ['Use subscription of the legal entity', 'Common Configuration', 'Allow tax applicability', 'Set as self-assessment'], 0, 'Decides the first party.', 'fautx', 'Tax Determination'),
  Q('q-tx-1a-006', 'tx-1a-1', 'basic', 'For purchases, what splits the tax into recoverable and nonrecoverable amounts?', ['The tax recovery rate', 'The tax status', 'The jurisdiction', 'The rounding rule'], 0, 'Applied to the calculated tax.', 'fautx', 'Tax Calculation on Transactions'),
  Q('q-tx-1a-007', 'tx-1a-2', 'basic', 'What is the default tax point basis?', ['Invoice', 'Payment', 'Accounting', 'Delivery'], 0, 'Reported as of the invoice date.', 'fautx', 'Tax Point Basis'),
  Q('q-tx-1a-008', 'tx-1a-2', 'intermediate', 'With Payment basis, where does recoverable tax go at invoice accounting?', ['An interim account', 'The recoverable account', 'Expense', 'Liability'], 0, 'Recovered as payments are accounted.', 'fautx', 'Tax Point Basis'),
  Q('q-tx-1a-009', 'tx-1a-2', 'advanced', 'Tax point basis is set on the tax and on the tax rate. Which is read first?', ['The tax rate', 'The tax', 'Whichever was set last', 'Neither'], 0, 'Order: registration rule, rate, registration, tax.', 'fautx', 'Tax Point Basis'),
  Q('q-tx-1a-010', 'tx-1a-2', 'intermediate', 'A Delivery-basis tax on an unmatched Payables standard invoice is adjusted to which basis?', ['Invoice', 'Payment', 'Accounting', 'It stays Delivery'], 0, 'Delivery isn\'t a valid event there.', 'fautx', 'Tax Point Basis Determination on Transactions'),
];
})();
