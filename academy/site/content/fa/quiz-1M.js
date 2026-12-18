// Section quiz for FA 1M.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
FFA.quizzes['fa/1M'] = [
  Q('q-fa-1m-001', 'fa-1m-1', 'basic', 'Where do you turn on approvals for a book?', ['Manage Asset Categories', 'Edit Book > Enable Approvals', 'Opt In only', 'Manage Workflow Rules'], 1, 'Choose Additions, Adjustments, Transfers, Retirements or All.', 'faalm', 'Enable Approvals'),
  Q('q-fa-1m-002', 'fa-1m-1', 'intermediate', 'When does approval start for a mass transaction?', ['On Save', 'When the queue status is Post', 'At period close', 'On Create Accounting'], 1, 'One notification per transaction group.', 'faalm', 'How Oracle Assets Transactions Are Approved'),
  Q('q-fa-1m-003', 'fa-1m-1', 'intermediate', 'Which adjustment types trigger approval?', ['All adjustments', 'Change Category and Cost and Rule Change', 'Descriptive changes', 'Unit adjustments'], 1, 'Other adjustment types don\'t start approval.', 'faalm', 'How You Initiate Approvals for Individual Asset Transactions'),
  Q('q-fa-1m-004', 'fa-1m-1', 'advanced', 'What happens when you upload a new rule file?', ['It adds rules', 'It replaces all existing rules for the workflow', 'It is queued', 'It merges by priority'], 1, 'Keep the rules you still need.', 'faalm', 'Download the Template to Modify Your Rules'),
  Q('q-fa-1m-005', 'fa-1m-1', 'advanced', 'Rules cover 500–1,000 only. What happens to a 1,200 addition?', ['Auto-approved', 'It can fail: rules must be exhaustive', 'Routed to admin', 'Skipped'], 1, 'Add rules below 500 and above 1,000.', 'faalm', 'Overview of the Asset Transactions Approval Rule Creation Template', 'Vision US'),
  Q('q-fa-1m-006', 'fa-1m-1', 'intermediate', 'Which routing sends to all group members, where one response is enough?', ['Group in Parallel', 'Group First Responder', 'Group in Serial', 'FYI'], 1, 'Parallel needs all members to act.', 'faalm', 'Define Approval Rules'),
  Q('q-fa-1m-007', 'fa-1m-1', 'intermediate', 'Approvers vary by book and cost. What do you use?', ['Separate workflows', 'A data set', 'Mapping set', 'Cross-validation'], 1, 'Data Sets tab of the rule template.', 'faalm', 'Data Sets'),
  Q('q-fa-1m-008', 'fa-1m-1', 'advanced', 'Manage Workflow Rules in Spreadsheet isn\'t visible. What do you enable?', ['Approval Routing Administration opt-in', 'FA_ENABLE_TAC', 'Allow approvals profile', 'BPM worklist'], 0, 'Done by a Financial Application Administrator.', 'faalm', 'Create a Workflow in a Spreadsheet'),
  Q('q-fa-1m-009', 'fa-1m-2', 'intermediate', 'Which lookup code enables the Transaction Console for Assets?', ['FA_ENABLE_TAC', 'FA_37408007', 'ORA_FA_ALLOW_OVERRIDE', 'FA_TAC_ON'], 0, 'Under lookup type FA_ADVANCE_DEV_CODE.', 'faalm', 'Enable the Transaction Console'),
  Q('q-fa-1m-010', 'fa-1m-2', 'intermediate', 'After fixing the cause of a failed approval, which action resumes it?', ['Withdraw', 'Recover', 'Terminate Process', 'Download'], 1, 'Recover picks up where it left off.', 'faalm', 'Actions for Managing Transactions'),
  Q('q-fa-1m-011', 'fa-1m-2', 'basic', 'The approver is away. Which action moves the task?', ['Reassign', 'Reject', 'Recover', 'Add Comment'], 0, 'Reassign to another approver.', 'faalm', 'Actions for Managing Transactions'),
  Q('q-fa-1m-012', 'fa-1m-2', 'advanced', 'How often do console statuses refresh automatically?', ['Every minute', 'Hourly', 'Daily', 'Never'], 1, 'Refresh Transaction Administrator Console Transaction Status runs hourly.', 'faalm', 'How You Find Transactions in the Transaction Console'),
];
})();
