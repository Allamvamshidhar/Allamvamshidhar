// Section quiz for 3 What's New.
(function () {
const R = 'https://docs.oracle.com/en/cloud/saas/readiness/erp-all.html';
const W = (rel, id, t) => ({ label: "Financials What's New " + rel.toUpperCase() + ' › ' + t, url: R + rel + '/fins' + rel + '/' + rel.toUpperCase() + '-fin-wn-' + id + '.htm' });
const Q = (id, level, q, options, answer, explain, source) => ({ id, type: 'mcq', level, topic: 'gl-3-1', q, options, answer, explain, source });
FFA.quizzes['gl/3'] = [
  Q('q-3-001', 'intermediate', 'Which 26B feature is permanent once you opt in?', ['Deep links for budgets', 'Optimized Maintenance for Account Balances', 'Payroll Encumbrance', 'Ledger Agent'], 1, 'The opt-in can\'t be reversed.', W('26b', 'f43348', 'Optimized Maintenance for Account Balances')),
  Q('q-3-002', 'basic', 'Which role is needed to open Ledger Agent (26B)?', ['General Accountant', 'Ledger Inquiry Assistant', 'Financial Analyst', 'Budget Manager'], 1, 'Without it the Ledger Agent page isn\'t accessible.', W('26b', 'f43814', 'Ledger Agent for Agentic AI-Powered General Ledger Experience')),
  Q('q-3-003', 'intermediate', 'How do you get Budget Adjustment Assistant with policy and approvals (26D)?', ['Opt in', 'Automatic', 'Log a service request (controlled release)', 'Profile option'], 2, 'It is a controlled release.', W('26d', 'f51221', 'Budget Adjustment Assistant with policy and approvals')),
  Q('q-3-004', 'advanced', 'The 26A cash basis method depends on which earlier feature?', ['Optimized Maintenance', 'Accounting Event Exclusion for Adjustment-Only Accounting Method Representation', 'Ledger Agent', 'Advanced Event Model'], 1, 'Its opt-in expired in 26C.', W('26a', 'f42086', 'Cash Basis Accounting Method for Payables and Receivables Subledgers')),
  Q('q-3-005', 'basic', 'Where is Permanently Close for a control budget from 26A?', ['Edit Control Budget', 'Manage Control Budgets', 'Budgetary Control Dashboard', 'Scheduled Processes'], 1, 'Moved to prevent accidental closure; set status Close first.', W('26a', 'f42090', 'Relocation of the Permanently Close Control Budget Action')),
];
})();
