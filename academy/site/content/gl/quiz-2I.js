// Section quiz for 2I Budgetary control setup.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: S('faups', src) });
FFA.quizzes['gl/2I'] = [
  Q('q-2i-001', 'gl-2i-1', 'intermediate', 'Which enterprise option can\'t be disabled once enabled?', ['Secure Control Budget Definitions', 'Synchronize Hierarchy Maintenance', 'Additional Budgetary Control Liquidation Validation', 'Budget to Summary Accounts in GL'], 2, 'Additional liquidation validation is permanent.', 'Additional Budgetary Control Liquidation Validation'),
  Q('q-2i-002', 'gl-2i-1', 'basic', 'With Secure Control Budget Definitions on, who can update a control budget?', ['Anyone with the page', 'Creator, budget manager or users granted access', 'Only administrators', 'Nobody'], 1, 'Grant others with Manage Control Budget Data Access for Users.', 'Secure Control Budget Definitions'),
  Q('q-2i-003', 'gl-2i-1', 'intermediate', 'Which journal source is a predefined budgetary control exception?', ['Manual', 'Spreadsheet', 'Revaluation', 'Payables'], 2, 'Closing Journal, Cost Accounting, Open Balances, Initial Balances, Receipt Accounting and Revaluation.', 'Budgetary Control Journal Exceptions'),
  Q('q-2i-004', 'gl-2i-1', 'advanced', 'A new predefined journal source arrives after budgetary control was enabled. Is it added to exceptions?', ['Yes, automatically', 'No, add it yourself', 'Only for encumbrance ledgers', 'Only after a patch'], 1, 'New predefined sources must be added manually.', 'Budgetary Control Journal Exceptions'),
  Q('q-2i-005', 'gl-2i-1', 'advanced', 'The control budget lacks the Product segment but updates GL. What mapping choice do you set for Product?', ['Always budgeted, use segment values from budget data', 'Use a specified value when not provided in budget data', 'Leave blank', 'Disable budgetary control'], 1, 'Give a specified value for excluded segments.', 'Chart of Accounts and Budgets Accounts Mapping', 'Budget to GL mapping'),
];
})();
