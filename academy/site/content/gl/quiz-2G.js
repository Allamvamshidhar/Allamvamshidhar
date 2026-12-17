// Section quiz for 2G Intercompany setup.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: S('faigl', src) });
const SY = 'Intercompany System Options', B = 'Intercompany Balancing Rules';
FFA.quizzes['gl/2G'] = [
  Q('q-2g-001', 'gl-2g-1', 'basic', 'You change an intercompany system option. What happens to transactions in progress?', ['Updated', 'Unaffected: only new transactions use it', 'Rejected', 'Reversed'], 1, 'System options aren\'t retroactive.', SY),
  Q('q-2g-002', 'gl-2g-1', 'intermediate', 'What must be set before a Minimum Transaction Amount works?', ['A calendar', 'An Intercompany Currency', 'A rate type', 'A default transaction type'], 1, 'The intercompany currency defaults into the minimum transaction currency.', SY),
  Q('q-2g-003', 'gl-2g-1', 'advanced', 'Stop new sales recharges after the 20th but allow other types until the 25th. How?', ['Close the GL period', 'Use an intercompany calendar and close that transaction type\'s period on the 20th', 'Disable the transaction type', 'Set minimum amount'], 1, 'Intercompany periods open and close by transaction type.', SY, 'Cut-off by transaction type'),
  Q('q-2g-004', 'gl-2g-1', 'intermediate', 'Which status blocks closing an intercompany period?', ['New', 'Complete', 'Sent', 'Approved'], 2, 'Sent, Error and Received transactions must be moved first.', 'Intercompany Period Status'),
  Q('q-2g-005', 'gl-2g-1', 'intermediate', 'When can you change an intercompany transaction type?', ['Any time', 'When all its transactions are New or Complete', 'Only at year end', 'Never'], 1, 'Process others to Complete first.', 'Intercompany Transaction Types'),
  Q('q-2g-006', 'gl-2g-2', 'basic', 'How many customer accounts can a legal entity have for intercompany invoicing?', ['Unlimited', 'One', 'One per BU', 'Two'], 1, 'One customer account and one supplier per legal entity.', 'Customer and Supplier Assignment'),
  Q('q-2g-007', 'gl-2g-2', 'intermediate', 'The intercompany customer account must be of which type?', ['External', 'Internal', 'Prospect', 'Any'], 1, 'Internal, with an active primary bill-to site.', 'Customer and Supplier Assignment'),
  Q('q-2g-008', 'gl-2g-2', 'intermediate', 'Until when can you correct an organization\'s receivables or payables BU?', ['Never', 'Until the organization is used in a transaction', 'Until period close', 'Any time'], 1, 'Correct them before first use.', 'Manage Intercompany Organizations'),
  Q('q-2g-009', 'gl-2g-3', 'basic', 'Which balancing rule level has the highest precedence?', ['Chart of accounts', 'Ledger', 'Legal entity', 'Primary balancing segment'], 3, 'Order: primary balancing segment, legal entity, ledger, chart of accounts.', B),
  Q('q-2g-010', 'gl-2g-3', 'intermediate', 'You need to change an intercompany balancing rule. What do you do?', ['Edit it', 'End-date it and create a new rule', 'Delete it', 'Change the ledger option'], 1, 'Rules can\'t be modified after creation.', B),
  Q('q-2g-011', 'gl-2g-3', 'advanced', 'Default Clearing Company Condition for many-to-many journals?', ['Use clearing company for all', 'Use only for intracompany', 'Error out if many-to-many journal', 'Summary Net'], 2, 'Oracle recommends setting clearing options to avoid failures.', B),
  Q('q-2g-012', 'gl-2g-3', 'intermediate', 'Rules exist for (Payables, Other) and (Other, Other). A Payables Invoice journal uses which?', ['(Other, Other)', '(Payables, Other)', 'Both', 'Neither'], 1, 'Specific source with category Other beats Other/Other.', B),
];
})();
