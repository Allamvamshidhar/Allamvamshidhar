(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, topic, level, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src, scenario });
FFA.quizzes['tx/1D'] = [
  Q('q-tx-1d-001', 'tx-1d-1', 'basic', 'No tax rule of a type evaluates true. What is used?', ['The default value', 'An error', 'Zero tax', 'The last rule'], 0, 'Defaults back every rule type.', 'faitx', 'Tax Rules'),
  Q('q-tx-1d-002', 'tx-1d-1', 'intermediate', 'Two rules of the same type both evaluate true. Which applies?', ['The first in rule order', 'Both', 'The newer one', 'The higher rate'], 0, 'Evaluation stops at the first true rule.', 'faitx', 'Tax Rules'),
  Q('q-tx-1d-003', 'tx-1d-1', 'intermediate', 'Which rules are evaluated first for the same rule type?', ['Event class rules', 'Generic rules', 'Rules with geography', 'Disabled rules'], 0, 'Then tax event class, then generic.', 'faitx', 'Tax Rules Processing Order'),
  Q('q-tx-1d-004', 'tx-1d-1', 'basic', 'When do you need a tax rule?', ['When a result differs from the default', 'For every tax', 'For every rate', 'Never'], 0, 'Keep rules few.', 'faitx', 'Considerations for Setting Up Tax Rules'),
  Q('q-tx-1d-005', 'tx-1d-1', 'advanced', 'A direct tax rate rule doesn\'t evaluate true. What runs next?', ['Tax applicability rules', 'Tax recovery rules', 'Nothing', 'Rounding'], 0, 'Then the tax may not apply.', 'faitx', 'Direct Tax Rate Rules'),
  Q('q-tx-1d-006', 'tx-1d-1', 'intermediate', 'Adding geography to the rule header does what?', ['Improves performance without changing order', 'Changes the order', 'Disables the rule', 'Nothing'], 0, 'Order is unchanged.', 'faitx', 'Tax Rules'),
  Q('q-tx-1d-007', 'tx-1d-2', 'intermediate', 'In procure to pay, which party is Bill-from?', ['Supplier', 'First-party legal entity', 'Customer', 'Legal reporting unit'], 0, 'In order to cash it is the first-party LE.', 'faitx', 'How Tax Zones Work in Tax Rules'),
  Q('q-tx-1d-008', 'tx-1d-2', 'basic', 'What four groups do determining factors fall into?', ['Party, product, place, process', 'Ledger, BU, LE, site', 'Rate, status, tax, regime', 'Debit, credit, tax, rounding'], 0, 'A conceptual grouping.', 'faitx', 'Tax Determining Factor Sets and Condition Sets'),
  Q('q-tx-1d-009', 'tx-1d-3', 'basic', 'Can a tax be tested in the simulator before it\'s enabled for transactions?', ['Yes, enable it for simulation', 'No', 'Only in production', 'Only with rules'], 0, 'Separate controls.', 'faitx', 'Tax Controls and Defaults'),
  Q('q-tx-1d-010', 'tx-1d-3', 'intermediate', 'Which is NOT copied into the Tax Simulator from a subledger transaction?', ['Tax-only lines', 'Header information', 'Line-level tax attributes', 'Freight lines'], 0, 'Also not canceled lines or applied documents.', 'faitx', 'How You Simulate Subledger Transactions'),
];
})();
