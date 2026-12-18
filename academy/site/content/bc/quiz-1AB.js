(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, topic, level, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src, scenario });
FFA.quizzes['bc/1AB'] = [
  Q('q-bc-1ab-001', 'bc-1a-1', 'basic', 'Which feature stops overspending in real time?', ['Budgetary Control', 'Encumbrance accounting', 'Revaluation', 'Allocations'], 0, 'Encumbrance records obligations.', 'faups', 'Difference between Budgetary Control and Encumbrance Accounting'),
  Q('q-bc-1ab-002', 'bc-1a-1', 'intermediate', 'Does Budgetary Control create journal entries for its balances?', ['No', 'Yes', 'Only for POs', 'Only at year end'], 0, 'Balances without journals.', 'faups', 'Difference between Budgetary Control and Encumbrance Accounting'),
  Q('q-bc-1ab-003', 'bc-1a-1', 'intermediate', 'You want GL to show PO obligations. Which feature?', ['Encumbrance accounting', 'Budgetary Control', 'Neither', 'Revaluation'], 0, 'From the decision table.', 'faups', 'Deciding Between Budgetary Control and Encumbrance Accounting'),
  Q('q-bc-1ab-004', 'bc-1a-2', 'intermediate', 'By default, what happens to a transaction dated outside all control budget periods?', ['It passes', 'It fails', 'It is held', 'It is deleted'], 0, 'Set the failure option to Yes to fail.', 'faups', 'Enable Budgetary Control'),
  Q('q-bc-1ab-005', 'bc-1a-2', 'basic', 'Which Control Budget Filter values exist?', ['Ledger only, Project, Ledger or project', 'Absolute, Advisory, Track', 'Open, Closed', 'Header, Line'], 0, 'Decides the control budget.', 'faups', 'Enable Budgetary Control'),
  Q('q-bc-1ab-006', 'bc-1b-1', 'basic', 'Which control level warns but lets the transaction through?', ['Advisory', 'Absolute', 'Track', 'None'], 0, 'Absolute stops it.', 'faups', 'Control Budget Options'),
  Q('q-bc-1ab-007', 'bc-1b-1', 'intermediate', 'Which level reports consumption without any warnings?', ['Track', 'Advisory', 'None', 'Absolute'], 0, 'None doesn\'t track at all.', 'faups', 'Control Budget Options'),
  Q('q-bc-1ab-008', 'bc-1b-1', 'advanced', 'Budget is recorded at detail segment values. Do you need a tree?', ['No', 'Yes', 'Only for projects', 'Only for revenue'], 0, 'Trees for parent-level budgets.', 'faups', 'Control Budgets'),
  Q('q-bc-1ab-009', 'bc-1b-2', 'advanced', 'In Close pending, which passes?', ['GL and subledger journal entries', 'New purchase orders', 'Initial budget imports', 'New invoices'], 0, 'Also budget revisions and PO final close.', 'faups', 'Budget Period Status Options'),
  Q('q-bc-1ab-010', 'bc-1b-2', 'intermediate', 'With Ledger only, which transaction attributes pick the control budget?', ['Ledger and budget date', 'Project and task', 'Supplier and site', 'Amount and currency'], 0, 'Project added for project filters.', 'faups', 'How You Determine Applicable Control Budgets'),
];
})();
