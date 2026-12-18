(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, topic, level, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src, scenario });
FFA.quizzes['ex/1C'] = [
  Q('q-ex-1c-001', 'ex-1c-1', 'basic', 'With no audit selection rules, what happens to expense reports?', ['All are approved automatically', 'All are audited', 'All are held', 'All are rejected'], 0, 'Nothing selects them for audit.', 'faiex', 'Audit Selection Rules'),
  Q('q-ex-1c-002', 'ex-1c-1', 'intermediate', 'Cash limit 100, warning 5%, error 10%. A cash expense of 107?', ['Warning', 'Error', 'Passes', 'Auto-audit'], 0, 'Over 105 warns; over 110 blocks.', 'faiex', 'Options for Configuring Expense Policies'),
  Q('q-ex-1c-003', 'ex-1c-1', 'intermediate', 'Do conversion rate policies apply to corporate card expenses?', ['No, cash only', 'Yes', 'Only for Both Pay', 'Only in USD'], 0, 'Cash expenses only.', 'faiex', 'Options for Configuring Expense Policies'),
  Q('q-ex-1c-004', 'ex-1c-1', 'advanced', 'Which BPM task holds expense report approval rules?', ['FinExmWorkflowExpenseApproval', 'ExpenseReportRuleSet', 'CostCenterRuleSet', 'Manage Audit List Membership'], 0, 'Task Configuration tab.', 'faiex', 'How You Configure Approval Rules'),
  Q('q-ex-1c-005', 'ex-1c-1', 'intermediate', 'What does the predefined ExpenseReportRuleSet do?', ['Supervisor approval over 1000, automatic at or below', 'Cost center owner approval always', 'Project manager approval', 'No approval'], 0, 'Supervisory hierarchy.', 'faiex', 'How You Configure Approval Rules'),
  Q('q-ex-1c-006', 'ex-1c-1', 'advanced', 'The audit-over-amount rule has no daily rate for the submission date. Result?', ['The rule is ignored for that report', 'The report is audited', 'The report errors', 'The corporate rate is used'], 0, 'Not selected.', 'faiex', 'Audit Selection Rules'),
  Q('q-ex-1c-007', 'ex-1c-2', 'basic', 'Where does the base default expense account come from?', ['The employee record in HR', 'The supplier', 'The bank account', 'The card issuer'], 0, 'Then the expense type overlays the natural account.', 'faiex', 'How Expense Item Accounting Is Derived'),
  Q('q-ex-1c-008', 'ex-1c-2', 'intermediate', 'The Override Expense Account Allocation privilege lets an employee change which segments in Oracle\'s example?', ['Company and department', 'All segments', 'Natural account only', 'None'], 0, 'Full override needs the profile option.', 'faiex', 'How Expense Item Accounting Is Derived'),
  Q('q-ex-1c-009', 'ex-1c-2', 'advanced', 'Which profile option allows changing every segment?', ['EXM_ALLOW_FULL_ACCT_OVERRIDE', 'The Override Expense Account Allocation privilege', 'The expense type natural account', 'The HR default expense account'], 0, 'Enabled at accounting level.', 'faiex', 'How Expense Item Accounting Is Derived'),
];
})();
