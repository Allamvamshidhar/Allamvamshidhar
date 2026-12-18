(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, topic, level, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src, scenario });
FFA.quizzes['tx/1C'] = [
  Q('q-tx-1c-001', 'tx-1c-1', 'basic', 'Which parties get tax profiles?', ['First parties, third parties and tax authorities', 'Only customers', 'Only legal entities', 'Only suppliers'], 0, 'Three kinds.', 'faitx', 'Party Tax Profiles'),
  Q('q-tx-1c-002', 'tx-1c-1', 'intermediate', 'A customer also acts as a supplier. Which third-party option calculates tax then?', ['Allow tax applicability', 'Allow offset taxes', 'Use subscription of the legal entity', 'Allow exemptions'], 0, 'On the third-party profile.', 'faitx', 'Considerations for Specifying Third-Party Tax Profile Options'),
  Q('q-tx-1c-003', 'tx-1c-1', 'intermediate', 'At which levels can a tax registration be defined?', ['Tax regime, tax, tax jurisdiction', 'Ledger, BU, LE', 'Status, rate, rule', 'Only regime'], 0, 'Most specific wins at runtime.', 'faitx', 'Tax Registrations'),
  Q('q-tx-1c-004', 'tx-1c-1', 'basic', 'How do you change a bank\'s tax registration number?', ['Update the bank record', 'Edit its party tax profile', 'Create a new profile', 'You can\'t'], 0, 'Bank profiles are view only.', 'faitx', 'Considerations for Specifying Third-Party Tax Profile Options'),
  Q('q-tx-1c-005', 'tx-1c-2', 'intermediate', 'Which classification groups transaction business categories to reduce rules?', ['Transaction fiscal classification', 'Document fiscal classification', 'Intended use', 'User-defined fiscal classification'], 0, 'Fewer rules to maintain.', 'faitx', 'Overview of Transaction-Based Fiscal Classifications'),
  Q('q-tx-1c-006', 'tx-1c-2', 'intermediate', 'Without Oracle Inventory, what can classify products for tax?', ['Product category fiscal classifications', 'Item exceptions only', 'Nothing', 'Tax zones'], 0, 'Alternative to the catalog.', 'faitx', 'Overview of Product-Based Fiscal Classifications'),
  Q('q-tx-1c-007', 'tx-1c-3', 'basic', 'Which exemption status applies to all transactions?', ['Primary', 'Manual', 'Unapproved', 'Discontinued'], 0, 'Others need a certificate match.', 'faitx', 'Tax Exemptions'),
  Q('q-tx-1c-008', 'tx-1c-3', 'intermediate', 'Tax handling is Standard. Which exemptions are considered?', ['Primary only', 'All', 'Manual only', 'None'], 0, 'Exempt handling considers more.', 'faitx', 'Tax Exemptions'),
  Q('q-tx-1c-009', 'tx-1c-3', 'advanced', 'Can a tax exemption use the global configuration owner?', ['No', 'Yes', 'Only for suppliers', 'Only in the US'], 0, 'Exemptions are for a specific LE or BU.', 'faitx', 'Tax Exemptions'),
  Q('q-tx-1c-010', 'tx-1c-3', 'intermediate', 'A special rate for a product, not a customer, is a…', ['Tax exception', 'Tax exemption', 'Tax registration', 'Tax zone'], 0, 'Exemptions are customer based.', 'faitx', 'How Tax Exception is Applied to a Transaction Line'),
];
})();
